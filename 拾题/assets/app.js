/* ==========================================================================
   拾题 · 本地刷题
   A local-first quiz app with bundled offline readers.
   Everything the learner imports or answers stays inside this browser.
   ========================================================================== */

(() => {
  "use strict";

  // ------------------------------------------------------------------------
  // Constants
  // ------------------------------------------------------------------------

  const APP_NAME = "拾题";
  const STORAGE_KEY = "shiti.local.state.v1";
  const BACKUP_APP_ID = "shiti-local";
  const IDB_NAME = "shiti_local_study";
  const IDB_STORE = "kv";
  const STATE_RECORD_KEY = "state";
  const MAX_IMPORT_BYTES = 20 * 1024 * 1024;
  const MAX_BACKUP_BYTES = 100 * 1024 * 1024;
  const MAX_OPTIONS = 8;

  const TYPE_META = {
    single: { label: "单选题", short: "单选" },
    multiple: { label: "多选题", short: "多选" },
    truefalse: { label: "判断题", short: "判断" },
    essay: { label: "简答题", short: "简答" },
    term: { label: "名词解释", short: "名词" },
    fill: { label: "填空题", short: "填空" },
  };

  const TYPE_ALIASES = new Map([
    ["essay", "essay"],
    ["简答题", "essay"],
    ["简答", "essay"],
    ["term", "term"],
    ["名词解释", "term"],
    ["single", "single"],
    ["singlechoice", "single"],
    ["单选", "single"],
    ["单选题", "single"],
    ["单项选择", "single"],
    ["单项选择题", "single"],
    ["单项选择题目", "single"],
    ["multiple", "multiple"],
    ["multiplechoice", "multiple"],
    ["multi", "multiple"],
    ["多选", "multiple"],
    ["多选题", "multiple"],
    ["多项选择", "multiple"],
    ["多项选择题", "multiple"],
    ["多项选择题目", "multiple"],
    ["truefalse", "truefalse"],
    ["trueorfalse", "truefalse"],
    ["tf", "truefalse"],
    ["judge", "truefalse"],
    ["boolean", "truefalse"],
    ["判断", "truefalse"],
    ["判断题", "truefalse"],
    ["是非", "truefalse"],
    ["是非题", "truefalse"],
    ["fill", "fill"],
    ["blank", "fill"],
    ["fillblank", "fill"],
    ["fillintheblank", "fill"],
    ["completion", "fill"],
    ["填空", "fill"],
    ["填空题", "fill"],
  ]);

  const COUNT_OPTIONS = [
    { value: "10", label: "10 题" },
    { value: "20", label: "20 题" },
    { value: "30", label: "30 题" },
    { value: "50", label: "50 题" },
    { value: "all", label: "全部" },
  ];

  const NAV_LABELS = {
    practice: "刷题",
    wrong: "错题本",
    review: "刷题回顾",
    reviewDetail: "刷题回顾",
    banks: "题库管理",
  };

  const DOC_TITLES = {
    practice: "刷题",
    wrong: "错题本",
    review: "刷题回顾",
    reviewDetail: "练习回顾",
    banks: "题库管理",
  };

  const TEMPLATE_CSV = "题型,题干,选项,答案,解析,标签,大类\r\n单选题,计算 $2^3$ 的结果,4|6|8|9,C,2×2×2 等于 8,乘方,数学\r\n多选题,下列哪些是偶数,2|3|4,\"A,C\",可被 2 整除,整数,数学\r\n判断题,零是偶数,,对,,整数,数学\r\n填空题,中国的首都是____,,北京|北京市,,城市,地理\r\n简答题,举例说明惯性,,汽车刹车时乘客身体前倾,,力学,物理\r\n名词解释,什么是惯性,,物体保持原有运动状态的性质,,力学,物理";
  const TEMPLATE_JSON = JSON.stringify(
    {
      name: "我的题库",
      questions: [
        {
          type: "single",
          stem: "在这里填写题干",
          options: ["选项一", "选项二", "选项三", "选项四"],
          answer: "A",
          explanation: "在这里填写解析（可选）",
          tags: ["章节一", "重点"],
        },
        {
          type: "multiple",
          stem: "在这里填写题干",
          options: ["选项一", "选项二", "选项三", "选项四"],
          answer: ["A", "C"],
          explanation: "在这里填写解析（可选）",
        },
        {
          type: "truefalse",
          stem: "在这里填写题干",
          answer: "对",
          explanation: "",
        },
        {
          type: "fill",
          stem: "在这里填写题干（空格处用 ____ 表示）",
          answer: ["答案", "可接受的另一种写法"],
          explanation: "",
        },
      ],
    },
    null,
    2,
  );

  const CSV_HEADER_ALIASES = {
    category: ["category", "大类"],
    image: ["image", "图片"],
    type: ["type", "题型", "类型"],
    stem: ["stem", "question", "题干", "题目", "问题"],
    options: ["options", "option", "选项"],
    answer: ["answer", "答案", "正确答案"],
    explanation: ["explanation", "analysis", "解析", "答案解析"],
    tags: ["tags", "tag", "标签"],
  };

  // ------------------------------------------------------------------------
  // Module state
  // ------------------------------------------------------------------------

  let state = createEmptyState();
  let modalState = null;
  let lastModalFocus = null;
  let importDraft = null;
  let reviewFilter = "all";

  const ui = {
    wrongTab: "active",
    wrongExpanded: new Set(),
  };

  const storage = {
    db: null,
    mirrorEnabled: true,
    usingMirrorOnly: false,
  };

  let saveChain = Promise.resolve();
  let saveRevision = 0;
  let saveErrorAnnounced = false;

  // ------------------------------------------------------------------------
  // Small helpers
  // ------------------------------------------------------------------------

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));

  const ESCAPE_MAP = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  function esc(value) {
    return String(value == null ? "" : value).replace(
      /[&<>"']/g,
      (char) => ESCAPE_MAP[char],
    );
  }

  function icon(name, extraClass = "") {
    const safeName = String(name || "info").replace(/[^a-z0-9-]/gi, "");
    const safeClass = extraClass
      ? " " + String(extraClass).replace(/[^a-z0-9 _-]/gi, "")
      : "";
    return `<svg class="icon${safeClass}" aria-hidden="true"><use href="#i-${safeName}"></use></svg>`;
  }

  function uid(prefix = "id") {
    try {
      if (
        globalThis.crypto &&
        typeof globalThis.crypto.randomUUID === "function"
      ) {
        return (
          prefix +
          "_" +
          globalThis.crypto.randomUUID().replace(/-/g, "").slice(0, 20)
        );
      }
    } catch (_) {
      // Fall through to a time-based identifier.
    }
    return (
      prefix +
      "_" +
      Date.now().toString(36) +
      Math.random().toString(36).slice(2, 12)
    );
  }

  function validId(value) {
    return typeof value === "string" && /^[A-Za-z0-9_-]{1,100}$/.test(value);
  }

  function isPlainObject(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
  }

  function scalarText(value) {
    if (typeof value === "string") return value.trim();
    if (typeof value === "number" && Number.isFinite(value))
      return String(value);
    return "";
  }

  function finiteTime(value, fallback = 0) {
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? n : fallback;
  }

  function refKey(bankId, questionId) {
    return String(bankId) + "::" + String(questionId);
  }

  function letterFor(index) {
    return String.fromCharCode(65 + index);
  }

  function letterIndex(letter) {
    return String(letter).toUpperCase().charCodeAt(0) - 65;
  }

  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function formatClock(ts) {
    const date = new Date(ts);
    return pad2(date.getHours()) + ":" + pad2(date.getMinutes());
  }

  function friendlyDate(ts) {
    const date = new Date(Number(ts) || Date.now());
    const now = new Date();
    const startOfDay = (value) =>
      new Date(
        value.getFullYear(),
        value.getMonth(),
        value.getDate(),
      ).getTime();
    const diffDays = Math.round(
      (startOfDay(now) - startOfDay(date)) / 86400000,
    );
    const clock = formatClock(ts);
    if (diffDays === 0) return "今天 " + clock;
    if (diffDays === 1) return "昨天 " + clock;
    if (date.getFullYear() === now.getFullYear()) {
      return `${date.getMonth() + 1}月${date.getDate()}日 ${clock}`;
    }
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
  }

  function fullDate(ts) {
    const date = new Date(Number(ts) || Date.now());
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${formatClock(ts)}`;
  }

  function shortDate(ts) {
    const date = new Date(Number(ts) || Date.now());
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  }

  function fileStamp(date = new Date()) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}_${pad2(date.getHours())}${pad2(date.getMinutes())}`;
  }

  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
    return (n / 1024 / 1024).toFixed(1) + " MB";
  }

  function stripExtension(fileName) {
    return String(fileName || "")
      .replace(/\.[^.]+$/, "")
      .trim();
  }

  function accuracyOf(correct, answered) {
    return answered > 0 ? Math.round((correct / answered) * 100) : 0;
  }

  function scoreTone(accuracy) {
    if (accuracy >= 80) return "good";
    if (accuracy >= 60) return "mid";
    return "low";
  }

  function scoreClass(accuracy) {
    if (accuracy >= 80) return "";
    if (accuracy >= 60) return "score-mid";
    return "score-low";
  }

  function typeLabel(type) {
    return TYPE_META[type] ? TYPE_META[type].label : "题目";
  }

  function normalizeFill(value) {
    return String(value == null ? "" : value)
      .normalize("NFKC")
      .trim()
      .replace(/\s+/g, " ")
      .toLocaleLowerCase();
  }

  function normalizeAnswerArray(answer) {
    if (!Array.isArray(answer)) return [];
    return answer
      .map((item) => String(item == null ? "" : item))
      .filter((item) => item.length > 0);
  }

  function snapshotQuestion(question) {
    return {
      image: picture(question.image),
      id: question.id,
      type: question.type,
      stem: question.stem,
      options: Array.isArray(question.options) ? question.options.slice() : [],
      answer: Array.isArray(question.answer) ? question.answer.slice() : [],
      explanation: question.explanation || "",
      tags: Array.isArray(question.tags) ? question.tags.slice() : [],
    };
  }

  function answerText(question, answer) {
    const values = Array.isArray(answer) ? answer : [];
    if (!question || !values.length) return "未作答";
    if (question.type === "single" || question.type === "multiple") {
      return values
        .map((letter) => {
          const index = letterIndex(letter);
          const text = question.options && question.options[index];
          return text ? `${letter}. ${text}` : String(letter);
        })
        .join("\n");
    }
    if (question.type === "truefalse") {
      return values[0] === "对"
        ? "正确"
        : values[0] === "错"
          ? "错误"
          : values.join(" / ");
    }
    return values.join(" / ");
  }

  function answerTextOneLine(question, answer) {
    return answerText(question, answer).replace(/\n/g, "；");
  }

  function randomInt(max) {
    if (max <= 1) return 0;
    try {
      if (
        globalThis.crypto &&
        typeof globalThis.crypto.getRandomValues === "function"
      ) {
        const limit = Math.floor(0x100000000 / max) * max;
        const bucket = new Uint32Array(1);
        let value;
        do {
          globalThis.crypto.getRandomValues(bucket);
          value = bucket[0];
        } while (value >= limit);
        return value % max;
      }
    } catch (_) {
      // Fall through to Math.random.
    }
    return Math.floor(Math.random() * max);
  }

  function shuffled(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ------------------------------------------------------------------------
  // State + local storage
  // ------------------------------------------------------------------------

  function createEmptyState() {
    return {
      version: 1,
      createdAt: Date.now(),
      updatedAt: 0,
      banks: [],
      activeSession: null,
      wrongBook: [],
      history: [],
      prefs: { lastScope: "all", practiceCount: "10" },
    };
  }

  function normalizeStoredQuestion(raw) {
    if (!isPlainObject(raw) || !TYPE_META[raw.type]) return null;
    const stem = scalarText(raw.stem);
    if (!stem) return null;
    const result = {
      id: validId(raw.id) ? raw.id : uid("q"),
      ...extraFields(raw),
      type: raw.type,
      stem,
      options: [],
      answer: [],
      explanation: scalarText(raw.explanation),
      tags: Array.isArray(raw.tags)
        ? raw.tags.map(scalarText).filter(Boolean).slice(0, 8)
        : [],
    };

    if (raw.type === "single" || raw.type === "multiple") {
      if (!Array.isArray(raw.options)) return null;
      result.options = raw.options.map(scalarText).filter(Boolean);
      if (result.options.length < 2 || result.options.length > MAX_OPTIONS)
        return null;
      if (!Array.isArray(raw.answer)) return null;
      result.answer = Array.from(
        new Set(
          raw.answer
            .map((item) => scalarText(item).toUpperCase())
            .filter((letter) => {
              return (
                /^[A-H]$/.test(letter) &&
                letterIndex(letter) < result.options.length
              );
            }),
        ),
      ).sort((a, b) => letterIndex(a) - letterIndex(b));
      if (!result.answer.length) return null;
      if (raw.type === "single" && result.answer.length !== 1) return null;
    } else if (raw.type === "truefalse") {
      const tf = normalizeTrueFalse(raw.answer);
      if (!tf) return null;
      result.answer = [tf];
    } else if (["fill", "essay", "term"].includes(raw.type)) {
      if (!Array.isArray(raw.answer)) return null;
      result.answer = Array.from(
        new Set(raw.answer.map(scalarText).filter(Boolean)),
      );
      if (!result.answer.length) return null;
    }
    return result;
  }

  function normalizeStoredHistoryItem(raw) {
    if (!isPlainObject(raw)) return null;
    const question = normalizeStoredQuestion(raw.question);
    if (!question) return null;
    const userAnswer = normalizeAnswerArray(raw.userAnswer);
    if (!userAnswer.length) return null;
    return {
      bankId: typeof raw.bankId === "string" ? raw.bankId : "",
      questionId:
        typeof raw.questionId === "string" ? raw.questionId : question.id,
      bankName: scalarText(raw.bankName) || "未知题库",
      question,
      userAnswer,
      isCorrect: !!raw.isCorrect,
      answeredAt: finiteTime(raw.answeredAt, Date.now()),
    };
  }

  function migrateState(raw) {
    if (!isPlainObject(raw) || !Array.isArray(raw.banks)) return null;

    const next = createEmptyState();
    next.createdAt = finiteTime(raw.createdAt, Date.now());
    next.updatedAt = finiteTime(raw.updatedAt, 0);
    const prefs = isPlainObject(raw.prefs) ? raw.prefs : {};
    next.prefs = {
      study: isPlainObject(prefs.study) ? prefs.study : {},
      lastScope: typeof prefs.lastScope === "string" ? prefs.lastScope : "all",
      practiceCount: COUNT_OPTIONS.some(
        (option) => option.value === String(prefs.practiceCount),
      )
        ? String(prefs.practiceCount)
        : "10",
    };

    const usedBankIds = new Set();
    const usedQuestionIds = new Set();
    for (const rawBank of raw.banks) {
      if (!isPlainObject(rawBank) || !Array.isArray(rawBank.questions))
        continue;
      let bankId =
        validId(rawBank.id) && !usedBankIds.has(rawBank.id)
          ? rawBank.id
          : uid("bank");
      usedBankIds.add(bankId);
      const questions = [];
      for (const rawQuestion of rawBank.questions) {
        const question = normalizeStoredQuestion(rawQuestion);
        if (!question) continue;
        while (usedQuestionIds.has(question.id)) question.id = uid("q");
        usedQuestionIds.add(question.id);
        questions.push(question);
      }
      const createdAt = finiteTime(rawBank.createdAt, Date.now());
      next.banks.push({
        id: bankId,
        name: scalarText(rawBank.name).slice(0, 80) || "未命名题库",
        createdAt,
        updatedAt: finiteTime(rawBank.updatedAt, createdAt),
        questions,
      });
    }

    const validKeys = new Set();
    for (const bank of next.banks) {
      for (const question of bank.questions)
        validKeys.add(refKey(bank.id, question.id));
    }

    if (Array.isArray(raw.wrongBook)) {
      const seen = new Set();
      for (const rawEntry of raw.wrongBook) {
        if (!isPlainObject(rawEntry)) continue;
        const key = refKey(rawEntry.bankId, rawEntry.questionId);
        if (!validKeys.has(key) || seen.has(key)) continue;
        seen.add(key);
        const lastWrongAt = finiteTime(rawEntry.lastWrongAt, Date.now());
        next.wrongBook.push({
          id: key,
          stage: Number(rawEntry.stage) || 0,
          due: Number(rawEntry.due) || 0,
          bankId: rawEntry.bankId,
          questionId: rawEntry.questionId,
          status: rawEntry.status === "mastered" ? "mastered" : "active",
          wrongCount: Math.max(1, Math.floor(Number(rawEntry.wrongCount) || 1)),
          firstWrongAt: finiteTime(rawEntry.firstWrongAt, lastWrongAt),
          lastWrongAt,
          lastWrongAnswer: normalizeAnswerArray(rawEntry.lastWrongAnswer),
          masteredAt: rawEntry.masteredAt
            ? finiteTime(rawEntry.masteredAt, lastWrongAt)
            : null,
          lastCorrectAt: rawEntry.lastCorrectAt
            ? finiteTime(rawEntry.lastCorrectAt, 0)
            : null,
        });
      }
    }

    if (Array.isArray(raw.history)) {
      for (const rawRecord of raw.history) {
        if (!isPlainObject(rawRecord) || !Array.isArray(rawRecord.items))
          continue;
        const items = rawRecord.items
          .map(normalizeStoredHistoryItem)
          .filter(Boolean);
        if (!items.length) continue;
        const answered = items.length;
        const correct = items.filter((item) => item.isCorrect).length;
        const finishedAt = finiteTime(rawRecord.finishedAt, Date.now());
        next.history.push({
          id: validId(rawRecord.id) ? rawRecord.id : uid("s"),
          kind: rawRecord.kind === "wrong" ? "wrong" : "random",
          scopeLabel:
            scalarText(rawRecord.scopeLabel) ||
            (rawRecord.kind === "wrong" ? "错题重练" : "随机练习"),
          startedAt: finiteTime(rawRecord.startedAt, finishedAt),
          finishedAt,
          total: Math.max(
            answered,
            Math.floor(Number(rawRecord.total) || answered),
          ),
          answered,
          correct,
          status: rawRecord.status === "partial" ? "partial" : "completed",
          items,
        });
      }
    }

    if (isPlainObject(raw.activeSession)) {
      const rawSession = raw.activeSession;
      const refs = Array.isArray(rawSession.questionRefs)
        ? rawSession.questionRefs
            .filter((ref) => {
              return (
                isPlainObject(ref) &&
                validKeys.has(refKey(ref.bankId, ref.questionId))
              );
            })
            .map((ref) => ({ bankId: ref.bankId, questionId: ref.questionId }))
        : [];
      if (refs.length) {
        const rawAnswers = Array.isArray(rawSession.answers)
          ? rawSession.answers
          : [];
        let answers = rawAnswers
          .map((rawAnswer) => {
            if (!isPlainObject(rawAnswer)) return null;
            const item = normalizeStoredHistoryItem(rawAnswer);
            if (!item) return null;
            return item;
          })
          .filter(Boolean)
          .slice(0, refs.length);

        let phase =
          rawSession.phase === "feedback" && answers.length > 0
            ? "feedback"
            : "answering";
        let currentIndex =
          phase === "feedback"
            ? Math.min(answers.length - 1, refs.length - 1)
            : Math.min(answers.length, refs.length - 1);
        answers =
          phase === "feedback"
            ? answers.slice(0, currentIndex + 1)
            : answers.slice(0, currentIndex);
        if (currentIndex < 0) currentIndex = 0;

        const drafts = {};
        if (isPlainObject(rawSession.drafts)) {
          for (const [key, value] of Object.entries(rawSession.drafts)) {
            if (typeof value === "string" || Array.isArray(value))
              drafts[key] = value;
          }
        }

        next.activeSession = {
          ...restoreStudy(rawSession, refs, next),
          id: validId(rawSession.id) ? rawSession.id : uid("s"),
          kind: rawSession.kind === "wrong" ? "wrong" : "random",
          scopeLabel:
            scalarText(rawSession.scopeLabel) ||
            (rawSession.kind === "wrong" ? "错题重练" : "随机练习"),
          startedAt: finiteTime(rawSession.startedAt, Date.now()),
          questionRefs: refs,
          currentIndex,
          phase,
          drafts,
          answers,
        };
      }
    }

    return next;
  }

  function allValidRefKeys() {
    const keys = new Set();
    for (const bank of state.banks) {
      for (const question of bank.questions)
        keys.add(refKey(bank.id, question.id));
    }
    return keys;
  }

  function repairStateAfterLoad() {
    const validKeys = allValidRefKeys();
    state.wrongBook = state.wrongBook.filter((entry) =>
      validKeys.has(refKey(entry.bankId, entry.questionId)),
    );
    if (state.activeSession) {
      const validRefs =
        state.activeSession.questionRefs.length > 0 &&
        state.activeSession.questionRefs.every((ref) => {
          return validKeys.has(refKey(ref.bankId, ref.questionId));
        });
      if (!validRefs) state.activeSession = null;
    }
    if (
      state.prefs.lastScope !== "all" &&
      !state.banks.some((bank) => bank.id === state.prefs.lastScope)
    ) {
      state.prefs.lastScope = "all";
    }
  }

  function setSaveStatus(status) {
    const textMap = {
      saved: "已自动保存",
      saving: "正在保存…",
      error: "保存失败",
    };
    $$("[data-save-status]").forEach((element) => {
      element.dataset.saveStatus = status;
      const text = $("[data-save-text]", element);
      if (text) text.textContent = textMap[status] || textMap.saved;
    });
  }

  function openStateDb() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) {
        reject(new Error("IndexedDB is not available"));
        return;
      }
      let request;
      try {
        request = indexedDB.open(IDB_NAME, 1);
      } catch (error) {
        reject(error);
        return;
      }
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(IDB_STORE))
          db.createObjectStore(IDB_STORE);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () =>
        reject(request.error || new Error("Unable to open local database"));
      request.onblocked = () => reject(new Error("Local database is blocked"));
    });
  }

  function idbRead(db, key) {
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(IDB_STORE, "readonly");
      const request = transaction.objectStore(IDB_STORE).get(key);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () =>
        reject(request.error || new Error("Unable to read local database"));
    });
  }

  function idbWrite(db, key, value) {
    return new Promise((resolve, reject) => {
      let transaction;
      try {
        transaction = db.transaction(IDB_STORE, "readwrite");
        transaction.objectStore(IDB_STORE).put(value, key);
      } catch (error) {
        reject(error);
        return;
      }
      transaction.oncomplete = () => resolve();
      transaction.onerror = () =>
        reject(
          transaction.error || new Error("Unable to write local database"),
        );
      transaction.onabort = () =>
        reject(
          transaction.error || new Error("Local database write was aborted"),
        );
    });
  }

  function readLocalMirror() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  async function loadStateFromStorage() {
    const mirror = readLocalMirror();
    let fromDb = null;

    try {
      storage.db = await openStateDb();
      const stored = await idbRead(storage.db, STATE_RECORD_KEY);
      if (typeof stored === "string") {
        try {
          fromDb = JSON.parse(stored);
        } catch (_) {
          fromDb = null;
        }
      }
    } catch (error) {
      console.warn("IndexedDB unavailable; using localStorage instead.", error);
      storage.db = null;
    }

    let chosen = null;
    if (fromDb && mirror) {
      chosen =
        finiteTime(mirror.updatedAt, 0) > finiteTime(fromDb.updatedAt, 0)
          ? mirror
          : fromDb;
    } else {
      chosen = fromDb || mirror || null;
    }

    const migrated = chosen ? migrateState(chosen) : null;
    state = migrated || createEmptyState();
    storage.usingMirrorOnly = !storage.db;
    repairStateAfterLoad();

    // If the only copy came from the localStorage fallback, make sure it reaches IndexedDB.
    if (migrated && !fromDb && storage.db) {
      idbWrite(storage.db, STATE_RECORD_KEY, JSON.stringify(state)).catch(
        (error) => {
          console.warn(
            "Could not move the localStorage copy into IndexedDB.",
            error,
          );
        },
      );
    }
  }

  function persist() {
    state.updatedAt = Math.max(Date.now(), (Number(state.updatedAt) || 0) + 1);
    let snapshot;
    try {
      snapshot = JSON.stringify(state);
    } catch (error) {
      setSaveStatus("error");
      return Promise.resolve(false);
    }

    let mirrored = false;
    if (storage.mirrorEnabled) {
      try {
        localStorage.setItem(STORAGE_KEY, snapshot);
        mirrored = true;
      } catch (error) {
        storage.mirrorEnabled = false;
        console.warn(
          "localStorage mirror is unavailable (quota or policy).",
          error,
        );
      }
    }

    const revision = ++saveRevision;
    setSaveStatus("saving");

    if (!storage.db) {
      const ok = mirrored;
      if (revision === saveRevision) setSaveStatus(ok ? "saved" : "error");
      if (!ok) announceSaveFailure();
      return Promise.resolve(ok);
    }

    const job = saveChain
      .catch(() => undefined)
      .then(async () => {
        try {
          await idbWrite(storage.db, STATE_RECORD_KEY, snapshot);
          return true;
        } catch (error) {
          console.warn("IndexedDB write failed.", error);
          return false;
        }
      });
    saveChain = job;

    return job.then((ok) => {
      const stored = ok || mirrored;
      if (revision === saveRevision) setSaveStatus(stored ? "saved" : "error");
      if (!stored) announceSaveFailure();
      else saveErrorAnnounced = false;
      return stored;
    });
  }

  function announceSaveFailure() {
    if (saveErrorAnnounced) return;
    saveErrorAnnounced = true;
    showToast(
      "自动保存失败。请立即到「题库管理」导出备份，避免丢失记录。",
      "error",
      6500,
    );
  }

  // ------------------------------------------------------------------------
  // App data helpers
  // ------------------------------------------------------------------------

  function getBank(bankId) {
    return state.banks.find((bank) => bank.id === bankId) || null;
  }

  function getQuestion(bankId, questionId) {
    const bank = getBank(bankId);
    if (!bank) return null;
    const question = bank.questions.find((item) => item.id === questionId);
    if (!question) return null;
    return {
      bank,
      bankId: bank.id,
      bankName: bank.name,
      question,
      key: refKey(bank.id, question.id),
    };
  }

  function getLiveRef(ref) {
    return getQuestion(ref.bankId, ref.questionId);
  }

  function getCurrentLive() {
    const active = state.activeSession;
    if (!active) return null;
    const ref = active.questionRefs[active.currentIndex];
    return ref ? getLiveRef(ref) : null;
  }

  function getWrongEntryByKey(key) {
    return state.wrongBook.find((entry) => entry.id === key) || null;
  }

  function getLiveWrongEntries(status) {
    const result = [];
    for (const entry of state.wrongBook) {
      if (entry.status !== status) continue;
      const live = getQuestion(entry.bankId, entry.questionId);
      if (!live) continue;
      result.push({
        ...entry,
        bank: live.bank,
        bankName: live.bankName,
        question: live.question,
        key: live.key,
      });
    }
    return result;
  }

  function getActiveWrongCount() {
    return getLiveWrongEntries("active").length;
  }

  function collectPool(bankIds) {
    const wanted = bankIds ? new Set(bankIds) : null;
    const pool = [];
    for (const bank of state.banks) {
      if (wanted && !wanted.has(bank.id)) continue;
      for (const question of bank.questions) {
        pool.push({
          bankId: bank.id,
          questionId: question.id,
          key: refKey(bank.id, question.id),
        });
      }
    }
    return pool;
  }

  function historyStats(records = state.history) {
    let attempted = 0;
    let correct = 0;
    for (const record of records) {
      for (const item of record.items || []) {
        attempted++;
        if (item.isCorrect) correct++;
      }
    }
    return { attempted, correct, accuracy: accuracyOf(correct, attempted) };
  }

  function bankStats(bankId) {
    let attempted = 0;
    let correct = 0;
    for (const record of state.history) {
      for (const item of record.items || []) {
        if (item.bankId !== bankId) continue;
        attempted++;
        if (item.isCorrect) correct++;
      }
    }
    return { attempted, correct, accuracy: accuracyOf(correct, attempted) };
  }

  function sortedHistory() {
    return state.history
      .slice()
      .sort(
        (a, b) => (Number(b.finishedAt) || 0) - (Number(a.finishedAt) || 0),
      );
  }

  function lastSevenDaysActivity() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dayNames = ["日", "一", "二", "三", "四", "五", "六"];
    const days = [];
    for (let offset = 6; offset >= 0; offset--) {
      const start = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate() - offset,
      ).getTime();
      const end = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate() - offset + 1,
      ).getTime();
      let count = 0;
      for (const record of state.history) {
        for (const item of record.items || []) {
          if (item.answeredAt >= start && item.answeredAt < end) count++;
        }
      }
      const date = new Date(start);
      days.push({
        count,
        label: offset === 0 ? "今" : dayNames[date.getDay()],
        isToday: offset === 0,
        title: `${date.getMonth() + 1}月${date.getDate()}日 · ${count} 题`,
      });
    }
    return days;
  }

  // ------------------------------------------------------------------------
  // Session management
  // ------------------------------------------------------------------------

  async function createSession(kind, refs, scopeLabel, setup = {}) {
    if (!refs.length) {
      showToast("没有可练习的题目。", "info");
      return;
    }
    const uniqueRefs = [];
    const seen = new Set();
    for (const ref of refs) {
      const key = refKey(ref.bankId, ref.questionId);
      if (seen.has(key)) continue;
      if (!getQuestion(ref.bankId, ref.questionId)) continue;
      seen.add(key);
      uniqueRefs.push({ bankId: ref.bankId, questionId: ref.questionId });
    }
    if (!uniqueRefs.length) {
      showToast("没有可练习的题目。", "info");
      return;
    }

    state.activeSession = {
      id: uid("s"),
      kind: kind === "wrong" ? "wrong" : "random",
      scopeLabel: scopeLabel,
      startedAt: Date.now(),
      questionRefs: uniqueRefs,
      study: newStudy(uniqueRefs, setup),
      currentIndex: 0,
      phase: "answering",
      drafts: {},
      answers: [],
    };
    await persist();
    // A new session always opens in the practice workspace, even when it was
    // launched from the wrong-book or question-bank pages.
    navigate("#/practice");
    scrollTop();
  }

  function openUnfinishedModal(nextAction) {
    const active = state.activeSession;
    if (!active) {
      nextAction();
      return;
    }
    const answered = active.answers.length;
    const total = active.questionRefs.length;
    const body = `
      <p>你正在进行「<strong>${esc(active.scopeLabel)}</strong>」，已完成 <strong>${answered} / ${total}</strong> 题。</p>
      <p>开始新的练习前，需要先结束这一组。要继续这一组，还是结束它并开始新的？</p>
      <div class="confirm-warning">${
        answered > 0
          ? "旧练习里已作答的题目会保存在「刷题回顾」中，错题也会保留在错题本里。"
          : "这一组还没有作答，结束后不会生成回顾记录。"
      }</div>
    `;
    openConfirm({
      title: "还有一组练习没有结束",
      subtitle: "每组练习的进度都会自动保存在本机",
      iconName: "book-open",
      iconTone: "",
      bodyHtml: body,
      confirmLabel: "结束旧的，开始新的",
      confirmClass: "btn-primary",
      cancelLabel: "继续上次练习",
      cancelAction: "continue-active",
      onConfirm: async () => {
        archiveActiveSession("partial");
        await persist();
        await nextAction();
      },
    });
  }

  function startSessionWithGuard(kind, refs, scopeLabel) {
    if (state.activeSession?.study) {
      showToast("请先返回刷题页结束当前练习", "info");
      navigate("#/practice");
      return;
    }
    if (state.activeSession) {
      openUnfinishedModal(() => createSession(kind, refs, scopeLabel));
    } else {
      createSession(kind, refs, scopeLabel);
    }
  }

  function archiveActiveSession(status) {
    const active = state.activeSession;
    if (!active) return null;
    state.activeSession = null;
    if (!active.answers.length) return null;
    const now = Date.now();
    const items = active.answers.map((answer) => ({
      bankId: answer.bankId,
      questionId: answer.questionId,
      bankName: answer.bankName,
      question: snapshotQuestion(answer.question),
      userAnswer: answer.userAnswer.slice(),
      isCorrect: !!answer.isCorrect,
      answeredAt: finiteTime(answer.answeredAt, now),
    }));
    const record = {
      id: active.id,
      kind: active.kind === "wrong" ? "wrong" : "random",
      scopeLabel:
        active.scopeLabel ||
        (active.kind === "wrong" ? "错题重练" : "随机练习"),
      startedAt: finiteTime(active.startedAt, now),
      finishedAt: now,
      total: active.questionRefs.length,
      answered: items.length,
      correct: items.filter((item) => item.isCorrect).length,
      status:
        status === "partial" && items.length < active.questionRefs.length
          ? "partial"
          : "completed",
      items,
    };
    state.history.push(record);
    return record;
  }

  function draftFor(live, active = state.activeSession) {
    if (!active || !live) return "";
    const raw = active.drafts[live.key];
    if (live.question.type === "fill")
      return typeof raw === "string" ? raw : "";
    return Array.isArray(raw) ? raw.slice() : [];
  }

  function canSubmitDraft(question, draft) {
    if (question.type === "fill")
      return typeof draft === "string" && draft.trim().length > 0;
    return Array.isArray(draft) && draft.length > 0;
  }

  function checkAnswer(question, userAnswer) {
    if (question.type === "fill") {
      const given = normalizeFill(userAnswer[0]);
      return question.answer.some(
        (accepted) => normalizeFill(accepted) === given,
      );
    }
    const expected = question.answer.slice().sort();
    const actual = normalizeAnswerArray(userAnswer).slice().sort();
    return (
      expected.length === actual.length &&
      expected.every((value, index) => value === actual[index])
    );
  }

  function markWrong(live, userAnswer, when) {
    let entry = getWrongEntryByKey(live.key);
    if (entry) {
      entry.status = "active";
      entry.wrongCount = Math.max(1, Number(entry.wrongCount) || 1) + 1;
      entry.lastWrongAt = when;
      entry.lastWrongAnswer = userAnswer.slice();
      entry.masteredAt = null;
    } else {
      entry = {
        id: live.key,
        bankId: live.bankId,
        questionId: live.question.id,
        status: "active",
        wrongCount: 1,
        firstWrongAt: when,
        lastWrongAt: when,
        lastWrongAnswer: userAnswer.slice(),
        masteredAt: null,
        lastCorrectAt: null,
      };
      state.wrongBook.push(entry);
    }
    entry.stage = 0;
    entry.due = when + intervals()[0] * 60000;
  }

  async function submitCurrentAnswer() {
    const active = state.activeSession;
    if (!active || active.phase !== "answering") return;
    const live = getCurrentLive();
    if (!live) {
      showToast("这道题所在的题库已不可用，请结束本次练习。", "error");
      return;
    }

    const draft = draftFor(live, active);
    if (!canSubmitDraft(live.question, draft)) {
      showToast(
        live.question.type === "fill" ? "请先填写答案。" : "请先选择答案。",
        "info",
      );
      return;
    }

    let userAnswer;
    if (live.question.type === "fill") {
      userAnswer = [draft.trim()];
    } else {
      userAnswer = normalizeAnswerArray(draft);
      if (live.question.type === "multiple") {
        userAnswer.sort((a, b) => letterIndex(a) - letterIndex(b));
      }
    }

    const now = Date.now();
    const isCorrect = checkAnswer(live.question, userAnswer);
    const record = {
      bankId: live.bankId,
      questionId: live.question.id,
      bankName: live.bankName,
      question: snapshotQuestion(live.question),
      userAnswer,
      isCorrect,
      answeredAt: now,
    };

    active.answers.push(record);
    active.phase = "feedback";
    delete active.drafts[live.key];

    if (isCorrect) {
      if (active.kind === "wrong") {
        const entry = getWrongEntryByKey(live.key);
        if (entry) {
          advance(entry, now);
          entry.lastCorrectAt = now;
        }
      }
    } else {
      markWrong(live, userAnswer, now);
    }

    await persist();
    renderApp();
    requestAnimationFrame(() => {
      const feedback = $(".feedback");
      if (feedback)
        feedback.scrollIntoView({
          block: "nearest",
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
    });
  }

  async function nextOrFinish() {
    const active = state.activeSession;
    if (!active || active.phase !== "feedback") return;
    if (active.currentIndex >= active.questionRefs.length - 1) {
      const record = archiveActiveSession("completed");
      await persist();
      renderApp();
      if (record) {
        navigate(`#/review/${encodeURIComponent(record.id)}`);
        showToast("练习已完成，已保存到「刷题回顾」。", "success");
      } else {
        navigate("#/practice");
      }
      return;
    }
    active.currentIndex += 1;
    active.phase = "answering";
    await persist();
    renderApp();
    scrollTop();
  }

  function openEndSessionModal() {
    const active = state.activeSession;
    if (!active) return;
    const answered = active.answers.length;
    const total = active.questionRefs.length;
    const body =
      answered > 0
        ? `<p>你已作答 <strong>${answered}</strong> 题，还有 <strong>${total - answered}</strong> 题未完成。</p>
         <p>结束后，已作答的题目会保留在「刷题回顾」中，未作答的题目不会记录。</p>
         <div class="confirm-warning">错题本不会丢失。下次可以从题库或错题本重新开始一组。</div>`
        : `<p>这一组还没有作答，结束后不会生成回顾记录。</p>
         <div class="confirm-warning">离开后，本次尚未作答的抽题顺序不会保留。</div>`;
    openConfirm({
      title: "结束本次练习？",
      subtitle: "已经写下的答案不会消失",
      iconName: "book-open",
      iconTone: "",
      bodyHtml: body,
      confirmLabel: "结束练习",
      confirmClass: "btn-primary",
      cancelLabel: "继续做题",
      onConfirm: async () => {
        const record = archiveActiveSession("partial");
        await persist();
        renderApp();
        scrollTop();
        showToast(
          record ? "已结束练习，作答记录已保存。" : "已结束本次练习。",
          record ? "success" : "info",
        );
      },
    });
  }

  // ------------------------------------------------------------------------
  // Parsing: JSON / CSV -> normalized questions
  // ------------------------------------------------------------------------

  function normalizeTypeToken(value) {
    return String(value == null ? "" : value)
      .normalize("NFKC")
      .trim()
      .toLowerCase()
      .replace(/[\s_\-·]+/g, "");
  }

  function normalizeTrueFalse(raw) {
    let value = raw;
    if (Array.isArray(raw)) {
      if (raw.length !== 1) return null;
      value = raw[0];
    }
    if (typeof value === "boolean") return value ? "对" : "错";
    if (typeof value === "number") {
      if (value === 1) return "对";
      if (value === 0) return "错";
      return null;
    }
    const token = String(value == null ? "" : value)
      .normalize("NFKC")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "");
    if (["对", "正确", "是", "true", "t", "√", "1", "yes", "y"].includes(token))
      return "对";
    if (
      ["错", "错误", "否", "false", "f", "×", "x", "0", "no", "n"].includes(
        token,
      )
    )
      return "错";
    return null;
  }

  function normalizeOptions(raw) {
    if (raw == null || raw === "") return [];
    if (Array.isArray(raw)) {
      return raw.map((item) => scalarText(item)).filter(Boolean);
    }
    if (isPlainObject(raw)) {
      return Object.keys(raw)
        .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
        .map((key) => scalarText(raw[key]))
        .filter(Boolean);
    }
    if (typeof raw === "string" || typeof raw === "number") {
      return String(raw)
        .split(/[|｜]/)
        .map((item) => item.trim())
        .filter(Boolean);
    }
    return [];
  }

  function resolveOptionToken(token, options) {
    const cleaned = String(token == null ? "" : token)
      .normalize("NFKC")
      .trim();
    if (!cleaned) return -1;

    const exact = options.findIndex(
      (option) => String(option).normalize("NFKC").trim() === cleaned,
    );
    if (exact >= 0) return exact;

    if (/^[1-9]$/.test(cleaned)) {
      const numericIndex = Number(cleaned) - 1;
      if (numericIndex >= 0 && numericIndex < options.length)
        return numericIndex;
    }

    if (/^[A-Ha-h]$/.test(cleaned)) {
      const index = cleaned.toUpperCase().charCodeAt(0) - 65;
      if (index >= 0 && index < options.length) return index;
    }
    // Accept a letter followed by its option text ("A. 北京"), but do not
    // silently treat "A、B" as a single-choice answer just because it starts
    // with A. The trailing text must match the option at that index.
    const prefixed = cleaned.match(
      /^([A-Ha-h])(?:\s*[.、．:：)\]]\s*|\s+)(.+)$/,
    );
    if (prefixed) {
      const index = prefixed[1].toUpperCase().charCodeAt(0) - 65;
      if (index >= 0 && index < options.length) {
        const rest = prefixed[2].normalize("NFKC").trim();
        const option = String(options[index]).normalize("NFKC").trim();
        if (rest && rest === option) return index;
      }
    }
    return -1;
  }

  function parseChoiceLetters(raw, type, options) {
    let tokens = [];
    if (Array.isArray(raw)) {
      const items = raw.map((item) => scalarText(item)).filter(Boolean);
      if (type === "multiple") {
        for (const item of items) {
          if (options.some((option) => option.trim() === item)) {
            tokens.push(item);
          } else {
            tokens.push(
              ...item
                .split(/[\s,，、;；/|｜]+/)
                .map((part) => part.trim())
                .filter(Boolean),
            );
          }
        }
      } else {
        tokens = items;
      }
    } else if (typeof raw === "string" || typeof raw === "number") {
      const text = String(raw).trim();
      if (!text) return { error: "缺少答案" };
      if (type === "multiple") {
        if (options.some((option) => option.trim() === text)) {
          tokens = [text];
        } else {
          const parts = text
            .split(/[\s,，、;；/|｜]+/)
            .map((part) => part.trim())
            .filter(Boolean);
          if (parts.length === 1) {
            const compact = parts[0].normalize("NFKC");
            if (/^[A-Ha-h]{2,}$/.test(compact)) tokens = compact.split("");
            else tokens = [parts[0]];
          } else {
            tokens = parts;
          }
        }
      } else {
        tokens = [text];
      }
    } else {
      return { error: "答案格式无法识别" };
    }

    if (!tokens.length) return { error: "缺少答案" };
    if (type === "single" && tokens.length !== 1)
      return { error: "单选题只能有一个正确答案" };

    const expanded = [];
    for (const token of tokens) {
      const normalized = token.normalize("NFKC");
      if (
        type === "multiple" &&
        /^[A-Ha-h]{2,}$/.test(normalized) &&
        !options.some((option) => option.trim() === token)
      ) {
        expanded.push(...normalized.split(""));
      } else {
        expanded.push(token);
      }
    }

    const letters = [];
    for (const token of expanded) {
      const index = resolveOptionToken(token, options);
      if (index < 0) {
        return {
          error: `答案「${token}」无法对应到 A–${letterFor(options.length - 1)} 选项`,
        };
      }
      letters.push(letterFor(index));
    }
    const unique = Array.from(new Set(letters)).sort(
      (a, b) => letterIndex(a) - letterIndex(b),
    );
    return { letters: unique };
  }

  function inferQuestionType(options, rawAnswer) {
    if (options.length >= 2) {
      if (Array.isArray(rawAnswer) && rawAnswer.length > 1) return "multiple";
      if (typeof rawAnswer === "string") {
        const text = rawAnswer.trim();
        if (!options.includes(text)) {
          const parts = text.split(/[\s,，、;；]+/).filter(Boolean);
          if (parts.length > 1 || /^[A-Ha-h]{2,}$/.test(text.normalize("NFKC")))
            return "multiple";
        }
      }
      return "single";
    }
    if (normalizeTrueFalse(rawAnswer)) return "truefalse";
    return "fill";
  }

  function optionalText(value) {
    if (value == null) return "";
    if (typeof value === "string") return value.trim();
    if (typeof value === "number" && Number.isFinite(value))
      return String(value);
    if (Array.isArray(value))
      return value.map(optionalText).filter(Boolean).join("\n");
    return "";
  }

  function normalizeTags(raw) {
    let values = [];
    if (Array.isArray(raw)) values = raw.map(scalarText).filter(Boolean);
    else if (typeof raw === "string")
      values = raw
        .split(/[|｜,，]/)
        .map((item) => item.trim())
        .filter(Boolean);
    return Array.from(new Set(values))
      .slice(0, 8)
      .map((item) => item.slice(0, 24));
  }

  function pickField(raw, aliases) {
    for (const alias of aliases) {
      if (raw[alias] !== undefined && raw[alias] !== null) return raw[alias];
    }
    return undefined;
  }

  function normalizeImportedQuestion(raw) {
    if (!isPlainObject(raw)) return { error: "题目必须是 JSON 对象" };
    const stem = scalarText(
      pickField(raw, ["stem", "题干", "题目", "question", "问题"]),
    );
    if (!stem) return { error: "缺少题干" };

    const rawType = pickField(raw, ["type", "题型", "类型"]);
    const rawOptions = pickField(raw, ["options", "选项"]);
    const rawAnswer = pickField(raw, ["answer", "答案", "正确答案"]);
    const options = normalizeOptions(rawOptions);

    let type = "";
    if (rawType !== undefined && String(rawType).trim() !== "") {
      type = TYPE_ALIASES.get(normalizeTypeToken(rawType)) || "";
      if (!type)
        return {
          error: `不支持的题型「${scalarText(rawType) || String(rawType)}」`,
        };
    } else {
      type = inferQuestionType(options, rawAnswer);
    }

    const result = {
      id: uid("q"),
      ...extraFields(raw),
      type,
      stem,
      options: [],
      answer: [],
      explanation: optionalText(
        pickField(raw, ["explanation", "analysis", "解析", "答案解析"]),
      ),
      tags: normalizeTags(pickField(raw, ["tags", "tag", "标签"])),
    };

    if (type === "single" || type === "multiple") {
      if (options.length < 2)
        return { error: "选择题至少需要 2 个选项（多个选项请用 | 分隔）" };
      if (options.length > MAX_OPTIONS)
        return { error: `每题最多支持 ${MAX_OPTIONS} 个选项` };
      const parsed = parseChoiceLetters(rawAnswer, type, options);
      if (parsed.error) return { error: parsed.error };
      if (type === "single" && parsed.letters.length !== 1)
        return { error: "单选题只能有一个正确答案" };
      if (!parsed.letters.length) return { error: "缺少正确答案" };
      result.options = options;
      result.answer = parsed.letters;
    } else if (type === "truefalse") {
      const tf = normalizeTrueFalse(rawAnswer);
      if (!tf)
        return { error: "判断题答案应为“对”或“错”（也可写 true / false）" };
      result.answer = [tf];
    } else if (["fill", "essay", "term"].includes(type)) {
      let values = [];
      if (Array.isArray(rawAnswer))
        values = rawAnswer.map(scalarText).filter(Boolean);
      else if (type !== "fill" && typeof rawAnswer === "string")
        values = [rawAnswer.trim()].filter(Boolean);
      else if (typeof rawAnswer === "string" || typeof rawAnswer === "number") {
        values = String(rawAnswer)
          .split(/[|｜]/)
          .map((item) => item.trim())
          .filter(Boolean);
      }
      result.answer = Array.from(new Set(values));
      if (!result.answer.length)
        return { error: "填空题缺少答案（多个可接受答案用 | 分隔）" };
    }
    return { question: result };
  }

  function fatalParse(message, format) {
    return {
      fatal: message,
      format,
      questions: [],
      issues: [],
      total: 0,
      defaultName: "",
    };
  }

  function parseBankJson(text, defaultName) {
    let data;
    try {
      data = JSON.parse(text);
    } catch (error) {
      return fatalParse(
        "JSON 解析失败：" +
          (error && error.message ? error.message : "请检查括号、引号和逗号。"),
        "json",
      );
    }
    let items = [];
    let rootName = "";
    if (Array.isArray(data)) {
      items = data;
    } else if (isPlainObject(data) && Array.isArray(data.questions)) {
      items = data.questions;
      rootName =
        scalarText(data.name) ||
        scalarText(data.title) ||
        scalarText(data["题库名称"]);
    } else {
      return fatalParse(
        "JSON 顶层需要是题目数组，或者包含 questions 数组的对象。",
        "json",
      );
    }
    if (!items.length)
      return fatalParse(
        "这个 JSON 里还没有题目。请按格式说明填写后再导入。",
        "json",
      );

    const questions = [];
    const issues = [];
    items.forEach((raw, index) => {
      const parsed = normalizeImportedQuestion(raw);
      if (parsed.error) issues.push(`第 ${index + 1} 题：${parsed.error}`);
      else questions.push(parsed.question);
    });
    return {
      format: "json",
      questions,
      issues,
      total: items.length,
      defaultName: (rootName || defaultName || "我的题库").slice(0, 60),
    };
  }

  function parseCsvRecords(text) {
    const records = [];
    let row = [];
    let field = "";
    let inQuotes = false;
    let line = 1;
    let recordLine = 1;

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      if (inQuotes) {
        if (char === '"') {
          if (text[i + 1] === '"') {
            field += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else if (char === "\r" || char === "\n") {
          if (char === "\r" && text[i + 1] === "\n") i++;
          field += "\n";
          line++;
        } else {
          field += char;
        }
      } else if (char === '"' && field === "") {
        inQuotes = true;
      } else if (char === ",") {
        row.push(field);
        field = "";
      } else if (char === "\r" || char === "\n") {
        if (char === "\r" && text[i + 1] === "\n") i++;
        row.push(field);
        records.push({ cells: row, line: recordLine });
        row = [];
        field = "";
        line++;
        recordLine = line;
      } else {
        field += char;
      }
    }
    if (inQuotes) return { error: "CSV 里有未闭合的引号，请检查文件内容。" };
    if (field !== "" || row.length) {
      row.push(field);
      records.push({ cells: row, line: recordLine });
    }
    return {
      records: records.filter((record) =>
        record.cells.some((cell) => cell.trim() !== ""),
      ),
    };
  }

  function headerKeyFor(cell) {
    const normalized = String(cell == null ? "" : cell)
      .replace(/^\uFEFF/, "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "");
    for (const [canonical, aliases] of Object.entries(CSV_HEADER_ALIASES)) {
      if (aliases.includes(normalized)) return canonical;
    }
    return "";
  }

  function parseBankCsv(text, defaultName) {
    const parsedRows = parseCsvRecords(text);
    if (parsedRows.error) return fatalParse(parsedRows.error, "csv");
    const records = parsedRows.records;
    if (!records.length) return fatalParse("CSV 里没有可读取的内容。", "csv");

    const headerCells = records[0].cells;
    const columnMap = {};
    headerCells.forEach((cell, index) => {
      const key = headerKeyFor(cell);
      if (key && columnMap[key] === undefined) columnMap[key] = index;
    });
    const missing = [];
    if (columnMap.stem === undefined) missing.push("题干");
    if (columnMap.answer === undefined) missing.push("答案");
    if (missing.length) {
      return fatalParse(
        `CSV 表头缺少必需列：${missing.join("、")}。请使用模板中的表头（题型、题干、选项、答案、解析、标签）。`,
        "csv",
      );
    }
    if (records.length === 1)
      return fatalParse(
        "CSV 只有表头，还没有题目。请填写题目后再导入。",
        "csv",
      );

    const questions = [];
    const issues = [];
    for (let i = 1; i < records.length; i++) {
      const record = records[i];
      const raw = {};
      for (const [key, index] of Object.entries(columnMap))
        raw[key] = record.cells[index] === undefined ? "" : record.cells[index];
      const parsed = normalizeImportedQuestion(raw);
      if (parsed.error) issues.push(`第 ${record.line} 行：${parsed.error}`);
      else questions.push(parsed.question);
    }
    return {
      format: "csv",
      questions,
      issues,
      total: records.length - 1,
      defaultName: (defaultName || "我的题库").slice(0, 60),
    };
  }

  function detectFormat(text) {
    return /^[\[{]/.test(text.trim()) ? "json" : "csv";
  }

  function parseBankText(text, options = {}) {
    const cleaned = String(text == null ? "" : text)
      .replace(/^\uFEFF/, "")
      .trim();
    if (!cleaned)
      return fatalParse(
        "内容是空的。请选择题库文件，或粘贴 JSON / CSV 内容。",
        options.formatHint || "csv",
      );
    if (!options.formatHint && /^(题干|题目)[：:]/.test(cleaned))
      return parseBankJson(blockText(cleaned), options.defaultName);
    const format = options.formatHint || detectFormat(cleaned);
    return format === "json"
      ? parseBankJson(cleaned, options.defaultName || "")
      : parseBankCsv(cleaned, options.defaultName || "");
  }

  function decodeBytes(buffer) {
    const bytes = new Uint8Array(buffer);
    if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
      return new TextDecoder("utf-16le").decode(buffer.slice(2));
    }
    if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
      return new TextDecoder("utf-16be").decode(buffer.slice(2));
    }
    let text;
    try {
      text = new TextDecoder("utf-8", { fatal: true }).decode(buffer);
    } catch (_) {
      try {
        text = new TextDecoder("gb18030").decode(buffer);
      } catch (__) {
        text = new TextDecoder().decode(buffer);
      }
    }
    return text.replace(/^\uFEFF/, "");
  }

  function uniqueBankName(base, excludeId = null) {
    const cleaned = scalarText(base).slice(0, 60) || "未命名题库";
    const names = new Set(
      state.banks
        .filter((bank) => bank.id !== excludeId)
        .map((bank) => bank.name),
    );
    if (!names.has(cleaned)) return cleaned;
    let number = 2;
    while (names.has(`${cleaned}（${number}）`)) number++;
    return `${cleaned}（${number}）`;
  }

  // ------------------------------------------------------------------------
  // URL + navigation
  // ------------------------------------------------------------------------

  function parseRoute() {
    const raw = (location.hash || "#/practice").replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean);
    let first = parts[0] || "practice";
    try {
      first = decodeURIComponent(first);
    } catch (_) {
      first = "practice";
    }
    if (first === "wrong") return { name: "wrong" };
    if (first === "banks") return { name: "banks" };
    if (first === "review") {
      if (parts[1]) {
        let id = parts[1];
        try {
          id = decodeURIComponent(id);
        } catch (_) {
          return { name: "review" };
        }
        return { name: "reviewDetail", id };
      }
      return { name: "review" };
    }
    return { name: "practice" };
  }

  function navigate(hash) {
    if (location.hash === hash || (!location.hash && hash === "#/practice")) {
      renderApp({ scroll: true });
    } else {
      location.hash = hash;
    }
  }

  function scrollTop() {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }

  function prefersReducedMotion() {
    return !!(
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  // ------------------------------------------------------------------------
  // Rendering: shared chrome
  // ------------------------------------------------------------------------

  function updateChrome(route) {
    const navName = route.name === "reviewDetail" ? "review" : route.name;
    $$("[data-nav]").forEach((link) => {
      const on = link.dataset.nav === navName;
      link.classList.toggle("active", on);
      if (on) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    $$("[data-mobile-nav]").forEach((link) => {
      const on = link.dataset.mobileNav === navName;
      link.classList.toggle("active", on);
      if (on) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    const topbarLabel = $("#topbar-current");
    if (topbarLabel) topbarLabel.textContent = NAV_LABELS[navName] || "刷题";
    document.title = `${DOC_TITLES[route.name] || "刷题"} · ${APP_NAME} · 本地刷题`;

    const activeWrong = getActiveWrongCount();
    $$('[data-nav-badge="wrong"]').forEach((badge) => {
      if (activeWrong > 0) {
        badge.hidden = false;
        badge.textContent = activeWrong > 99 ? "99+" : String(activeWrong);
      } else {
        badge.hidden = true;
        badge.textContent = "0";
      }
    });
  }

  function renderApp(options = {}) {
    const route = parseRoute();
    let html;
    switch (route.name) {
      case "wrong":
        html = renderWrongbookView();
        break;
      case "review":
        html = renderReviewListView();
        break;
      case "reviewDetail":
        html = renderReviewDetailView(route.id);
        break;
      case "banks":
        html = renderBanksView() + managerDialog();
        break;
      case "practice":
      default:
        html = state.activeSession
          ? state.activeSession.study
            ? studyView()
            : renderQuizView()
          : renderPracticeHome();
        break;
    }
    const app = $("#app");
    if (app) {
      app.innerHTML = html;
      applyTheme();
      math(app);
      if ($("#planner")) selection();
    }
    updateChrome(route);
    if (options.scroll) scrollTop();
  }

  // ------------------------------------------------------------------------
  // Rendering: shared snippets
  // ------------------------------------------------------------------------

  function tagRow(question, bankName, includeType = true) {
    const parts = [];
    if (includeType)
      parts.push(
        `<span class="badge badge-type">${esc(typeLabel(question.type))}</span>`,
      );
    if (bankName)
      parts.push(`<span class="badge badge-neutral">${esc(bankName)}</span>`);
    for (const tag of question.tags || [])
      parts.push(`<span class="badge badge-tag">${esc(tag)}</span>`);
    return parts.join("");
  }

  function emptyState(iconName, title, text, actionsHtml, tone = "") {
    return `
      <div class="panel empty-state">
        <div class="empty-icon ${tone === "coral" ? "coral" : ""}">${icon(iconName)}</div>
        <h3>${esc(title)}</h3>
        <p>${esc(text)}</p>
        <div class="empty-actions">${actionsHtml || ""}</div>
      </div>
    `;
  }

  function answerBlock(label, value, tone = "") {
    return `<div class="answer-block"><span>${esc(label)}</span><strong class="${tone === "bad" ? "answer-bad" : tone === "good" ? "answer-good" : ""}">${esc(value)}</strong></div>`;
  }

  function renderChoiceButtons(question, draft, record, feedback) {
    const correctSet = new Set(question.answer);
    const selectedSet = new Set(record ? record.userAnswer : draft || []);
    const isMultiple = question.type === "multiple";
    const rows = question.options
      .map((option, index) => {
        const value = letterFor(index);
        const selected = selectedSet.has(value);
        let className = "option" + (isMultiple ? " multi" : "");
        let state = "";
        if (feedback) {
          if (correctSet.has(value)) {
            className += " is-correct";
            state = `<span class="option-state">${icon("check")}${selected ? "你的选择 · 正确" : "正确答案"}</span>`;
          } else if (selected) {
            className += " is-wrong-pick";
            state = `<span class="option-state">${icon("x")}你的选择</span>`;
          }
        } else if (selected) {
          className += " selected";
          state = `<span class="option-state">${icon("check")}已选择</span>`;
        }
        return `
        <button type="button" class="${className}" data-action="select-option" data-value="${value}" aria-pressed="${selected}" ${feedback ? "disabled" : ""}>
          <span class="option-key">${value}</span>
          <span class="option-body">${esc(option)}</span>
          ${state}
        </button>
      `;
      })
      .join("");
    return `<div class="options" role="group" aria-label="选项">${rows}</div>${isMultiple && !feedback ? `<p class="question-tip">${icon("info")}多选题：选出所有正确选项后提交，少选、错选均不得分。</p>` : ""}`;
  }

  function renderTrueFalseButtons(question, draft, record, feedback) {
    const correctValue = question.answer[0];
    const selectedSet = new Set(record ? record.userAnswer : draft || []);
    const entries = [
      { value: "对", label: "正确", iconName: "check" },
      { value: "错", label: "错误", iconName: "x" },
    ];
    const rows = entries
      .map((entry) => {
        const selected = selectedSet.has(entry.value);
        let className = "option tf-option";
        let state = "";
        if (feedback) {
          if (entry.value === correctValue) {
            className += " is-correct";
            state = `<span class="option-state">${icon("check")}${selected ? "你的选择 · 正确" : "正确答案"}</span>`;
          } else if (selected) {
            className += " is-wrong-pick";
            state = `<span class="option-state">${icon("x")}你的选择</span>`;
          }
        } else if (selected) {
          className += " selected";
          state = `<span class="option-state">${icon("check")}已选择</span>`;
        }
        return `
        <button type="button" class="${className}" data-action="select-option" data-value="${entry.value}" aria-pressed="${selected}" ${feedback ? "disabled" : ""}>
          <span class="option-key">${icon(entry.iconName)}</span>
          <span class="option-body">${entry.label}</span>
          ${state}
        </button>
      `;
      })
      .join("");
    return `<div class="tf-options options" role="group" aria-label="判断题选项">${rows}</div>`;
  }

  // ------------------------------------------------------------------------
  // Rendering: practice
  // ------------------------------------------------------------------------

  function renderPracticeHome() {
    if (!state.banks.length) return renderOnboarding();

    const totalQuestions = state.banks.reduce(
      (sum, bank) => sum + bank.questions.length,
      0,
    );
    const stats = historyStats();
    const activeWrong = getActiveWrongCount();
    const history = sortedHistory();
    const days = lastSevenDaysActivity();
    const maxDay = Math.max(1, ...days.map((day) => day.count));

    const chartHtml = days
      .map((day) => {
        const height =
          day.count > 0
            ? Math.max(8, Math.round((day.count / maxDay) * 100))
            : 6;
        return `
        <div class="activity-col ${day.isToday ? "is-today" : ""}" title="${esc(day.title)}">
          <div class="activity-track"><span class="activity-fill" style="height:${height}%"></span></div>
          <span class="activity-day">${day.label}</span>
        </div>
      `;
      })
      .join("");

    const todayCount = days[days.length - 1].count;
    const recentHtml = history.length
      ? history
          .slice(0, 3)
          .map((record) => {
            const answered = record.items.length;
            const correct = record.items.filter(
              (item) => item.isCorrect,
            ).length;
            const acc = accuracyOf(correct, answered);
            const isWrong = record.kind === "wrong";
            return `
            <a class="recent-row" href="#/review/${encodeURIComponent(record.id)}">
              <span class="recent-icon ${isWrong ? "wrong" : ""}">${icon(isWrong ? "rotate" : "shuffle")}</span>
              <span class="recent-copy">
                <span class="recent-title">${esc(record.scopeLabel)}</span>
                <span class="recent-meta">${esc(friendlyDate(record.finishedAt))} · ${correct}/${answered} 题</span>
              </span>
              <span class="recent-score">${acc}%</span>
            </a>
          `;
          })
          .join("")
      : `<p class="recent-empty">还没有练习记录。完成第一组练习后，它会出现在这里。</p>`;

    return `
      <div class="page-head">
        <div class="page-head-copy">
          <p class="eyebrow">自主练习</p>
          <h1>刷题</h1>
          <p>已导入 <strong>${state.banks.length}</strong> 个题库，共 <strong>${totalQuestions}</strong> 道题。</p>
        </div>
      </div>

      ${dashboard()}<div class="home-grid">
        <section class="panel start-panel" aria-labelledby="quick-start-title">
          <div class="start-head">
            <div>
              <span class="mini-label">QUICK START</span>
              <h2 id="quick-start-title">今天，练哪一组？</h2>
              <p>可跨题库多选大类，再按题型和标签细分。</p>
            </div>
            <span class="icon-tile" aria-hidden="true">${icon("shuffle")}</span>
          </div>
          <div class="start-form">${planner()}
            <p class="auto-save-note">${icon("lock")}抽题后自动保存进度，刷新或重新打开页面也不会丢失。</p>
          </div>
        </section>

        <aside class="home-side" aria-label="学习概览">
          <section class="panel overview-panel">
            <div class="section-heading">
              <h2>学习概览</h2>
              <span>全部题库</span>
            </div>
            <div class="overview-metrics">
              <div class="overview-metric">
                <strong>${stats.attempted}</strong>
                <span>累计作答</span>
              </div>
              <div class="overview-metric">
                <strong class="green">${stats.attempted ? stats.accuracy + "<small>%</small>" : "—"}</strong>
                <span>整体正确率</span>
              </div>
              <div class="overview-metric">
                <strong class="coral">${activeWrong}</strong>
                <span>待巩固错题</span>
              </div>
            </div>
            <div class="activity-box">
              <div class="activity-head">
                <span>近 7 天作答</span>
                <span>今天 <strong>${todayCount}</strong> 题</span>
              </div>
              <div class="activity-chart" role="img" aria-label="近 7 天作答数量，今天 ${todayCount} 题">${chartHtml}</div>
            </div>
          </section>

          <section class="panel recent-panel">
            <div class="section-heading">
              <h2>最近练习</h2>
              <a href="#/review">全部回顾 ${icon("arrow-right")}</a>
            </div>
            <div class="recent-list">${recentHtml}</div>
          </section>
        </aside>
      </div>
    `;
  }

  function renderOnboarding() {
    return `
      <section class="onboarding" aria-labelledby="welcome-title">
        <div class="onboarding-copy">
          <div class="kicker"><span class="kicker-dot"></span>PRIVATE BY DESIGN · 本地优先</div>
          <h1 id="welcome-title">把题库留在本地，<br><em>把进步留给自己。</em></h1>
          <p class="onboarding-lead">拾题是一款无需联网也能用的刷题工具。导入你自己的题库，随机抽题、自动记错，再把每一次作答都变成看得见的进步。</p>
          <div class="hero-actions">
            <button type="button" class="btn btn-primary btn-lg" data-action="open-import">${icon("upload")}导入我的题库${icon("arrow-right")}</button>
            <button type="button" class="btn btn-ghost btn-lg" data-action="open-format">${icon("file-text")}了解导入格式</button>
          </div>
          <ul class="privacy-points">
            <li>${icon("check")}题库由你提供</li>
            <li>${icon("check")}数据只存在当前浏览器</li>
            <li>${icon("check")}无账号 · 无上传 · 无追踪</li>
          </ul>
        </div>
        <div class="onboarding-art" aria-hidden="true">
          <div class="art-halo"></div>
          <div class="art-ring"></div>
          <div class="paper-stack">
            <div class="paper-card back-two"></div>
            <div class="paper-card back-one"></div>
            <div class="paper-card front">
              <div class="paper-top">
                <span class="paper-chip">${icon("book-open")}你的题库</span>
                <span class="paper-lock">${icon("lock")}</span>
              </div>
              <div class="paper-index-row"><span>01</span><span class="rule"></span><span class="dots">···</span></div>
              <div class="skeleton tall w-94"></div>
              <div class="skeleton w-68"></div>
              <div class="paper-options">
                <div class="paper-option picked"><span class="paper-option-letter">A</span><span class="skeleton w-68"></span></div>
                <div class="paper-option"><span class="paper-option-letter">B</span><span class="skeleton w-48"></span></div>
                <div class="paper-option"><span class="paper-option-letter">C</span><span class="skeleton w-72"></span></div>
                <div class="paper-option"><span class="paper-option-letter">D</span><span class="skeleton w-56"></span></div>
              </div>
              <div class="paper-foot"><span>仅保存在本机 · 不会上传</span></div>
            </div>
          </div>
          <span class="float-tag float-json">${icon("file-text")}.JSON</span>
          <span class="float-tag float-csv">${icon("file-text")}.CSV</span>
          <span class="float-note">${icon("sparkles")}随机抽题 · 自动记错</span>
        </div>
      </section>

      <section class="steps-grid" aria-label="使用步骤">
        <article class="step-card">
          <span class="step-num">01</span>
          <div><h3>导入自己的题库</h3><p>支持 Excel、Word、TXT、JSON、CSV。没有现成文件？下载模板，用 Excel 或记事本填写。</p></div>
        </article>
        <article class="step-card">
          <span class="step-num">02</span>
          <div><h3>随机抽题，专注作答</h3><p>从所选题库里不放回地随机抽题，实时看到进度；中途离开也会自动保存。</p></div>
        </article>
        <article class="step-card">
          <span class="step-num">03</span>
          <div><h3>错题重练，回顾复盘</h3><p>答错的题自动进入错题本。完成后可以在刷题回顾里逐题对照、查看正确率。</p></div>
        </article>
      </section>
    `;
  }

  function renderQuizView() {
    const active = state.activeSession;
    const live = getCurrentLive();
    if (!active || !live) {
      return emptyState(
        "alert",
        "这道题暂时无法载入",
        "题目所在的题库可能已经变化。请结束本次练习后重新开始。",
        `<button type="button" class="btn btn-primary" data-action="end-session">结束本次练习</button>`,
      );
    }
    const { question, bankName, key } = live;
    const total = active.questionRefs.length;
    const index = active.currentIndex;
    const answered = active.answers.length;
    const feedback = active.phase === "feedback";
    const record = feedback
      ? active.answers[index] || active.answers[active.answers.length - 1]
      : null;
    const draft = draftFor(live, active);
    const canSubmit = canSubmitDraft(question, draft);
    const percent = accuracyOf(answered, total);
    const isLast = index >= total - 1;
    const isWrongKind = active.kind === "wrong";
    const tone = isWrongKind ? "wrong" : "random";
    const circumference = 2 * Math.PI * 48;
    const ringOffset = circumference * (1 - percent / 100);

    let inputHtml;
    if (question.type === "single" || question.type === "multiple") {
      inputHtml = renderChoiceButtons(question, draft, record, feedback);
    } else if (question.type === "truefalse") {
      inputHtml = renderTrueFalseButtons(question, draft, record, feedback);
    } else {
      inputHtml = `
        <div class="fill-wrap">
          <label class="sr-only" for="fill-answer" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;">填写答案</label>
          <input class="fill-input" id="fill-answer" data-draft-input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="${feedback ? "done" : "send"}" placeholder="在这里输入你的答案…" value="${esc(feedback && record ? record.userAnswer[0] || "" : draft)}" aria-labelledby="question-stem" ${feedback ? "disabled" : ""}>
          <p class="fill-hint">${feedback ? "你的作答已记录。填空题按标准答案自动判定；空格、大小写与全角半角不影响结果。" : "填写后提交；空格、大小写与全角半角不影响判定。"}</p>
        </div>
      `;
    }

    let shortcutHint;
    if (!feedback) {
      if (question.type === "fill") {
        shortcutHint = `<span class="shortcut-hint">按 <kbd>Enter</kbd> 提交答案</span>`;
      } else if (question.type === "truefalse") {
        shortcutHint = `<span class="shortcut-hint">按 <kbd>1</kbd> / <kbd>2</kbd> 选择，<kbd>Enter</kbd> 提交</span>`;
      } else {
        shortcutHint = `<span class="shortcut-hint">按 <kbd>A</kbd>–<kbd>${letterFor(question.options.length - 1)}</kbd> 选择，<kbd>Enter</kbd> 提交</span>`;
      }
    } else {
      shortcutHint = `<span class="shortcut-hint">按 <kbd>Enter</kbd> 进入${isLast ? "总结" : "下一题"}</span>`;
    }

    let feedbackHtml = "";
    if (feedback && record) {
      const userDisplay = answerText(question, record.userAnswer);
      const correctDisplay = answerText(question, question.answer);
      const entry = getWrongEntryByKey(key);
      let footHtml = "";
      if (
        isWrongKind &&
        record.isCorrect &&
        entry &&
        entry.status === "mastered"
      ) {
        footHtml = `<div class="feedback-foot mastered">${icon("check")}已归入错题本的「已掌握」。</div>`;
      } else if (!record.isCorrect) {
        footHtml = `<div class="feedback-foot added-wrong">${icon("info")}已加入错题本，之后可以重新巩固。</div>`;
      }
      feedbackHtml = `
        <div class="feedback ${record.isCorrect ? "correct" : "wrong"}" role="status">
          <div class="feedback-head">
            <span class="feedback-icon" aria-hidden="true">${icon(record.isCorrect ? "check" : "x")}</span>
            <div>
              <h3>${record.isCorrect ? "答对了，继续保持。" : "差一点，把它记牢。"}</h3>
              <p>${record.isCorrect ? "这一题已经记入本次进度。" : "看看正确答案和解析，下次遇到别再掉进同一个坑。"}</p>
            </div>
          </div>
          <div class="answer-compare">
            ${answerBlock("你的答案", userDisplay, record.isCorrect ? "good" : "bad")}
            ${answerBlock("正确答案", correctDisplay, "good")}
          </div>
          ${
            question.explanation
              ? `
            <div class="explanation">
              <div class="explanation-title">${icon("sparkles")}解析</div>
              <p>${esc(question.explanation)}</p>
            </div>
          `
              : ""
          }
          ${footHtml}
        </div>
      `;
    }

    let dotMapHtml = "";
    if (total <= 40) {
      const dots = active.questionRefs
        .map((ref, dotIndex) => {
          let stateClass = "";
          if (dotIndex < active.answers.length) {
            stateClass =
              active.answers[dotIndex] && active.answers[dotIndex].isCorrect
                ? "dot-correct"
                : "dot-wrong";
          } else if (dotIndex === index) {
            stateClass = "dot-current";
          }
          return `<span class="dot ${stateClass}" title="第 ${dotIndex + 1} 题">${dotIndex + 1}</span>`;
        })
        .join("");
      dotMapHtml = `
        <div class="dot-map" aria-label="题目进度">${dots}</div>
        <div class="dot-legend">
          <span><i></i>答对</span>
          <span><i class="legend-wrong"></i>答错</span>
          <span><i class="legend-current"></i>当前</span>
        </div>
      `;
    } else {
      dotMapHtml = `<p class="rail-long-note">共 ${total} 题，已完成 ${answered} 题${answered ? `，答对 ${correctAnsweredCount(active)} 题` : ""}。</p>`;
    }

    return `
      <div class="page-head session-head">
        <div class="page-head-copy">
          <p class="eyebrow">${isWrongKind ? "错题重练" : "自主练习"}</p>
          <h1>${isWrongKind ? "把错题，再做对。" : "一题一题，慢慢来。"}</h1>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-action="end-session">结束练习</button>
      </div>

      <div class="quiz-layout">
        <section class="panel quiz-card" id="quiz-card" aria-label="当前题目">
          <div class="quiz-topline">
            <div class="q-counter">第 <strong>${index + 1}</strong> 题 <span>/ 共 ${total} 题</span></div>
            <div class="inline-progress" aria-label="已完成 ${answered} / ${total} 题">
              <div class="inline-progress-bar"><span class="inline-progress-fill" style="width:${percent}%"></span></div>
              <span class="inline-progress-text">已完成 ${answered}/${total}</span>
            </div>
          </div>
          <div class="q-tags">${tagRow(question, bankName)}</div>
          <h2 class="question-stem" id="question-stem">${esc(question.stem)}${illustration(question)}</h2>
          ${inputHtml}
          ${feedbackHtml}
          <div class="quiz-actions">
            ${shortcutHint}
            ${
              feedback
                ? `<button type="button" class="btn btn-primary btn-lg quiz-primary-action" data-action="next-question">${isLast ? "完成练习" : "下一题"}${icon("arrow-right")}</button>`
                : `<button type="button" class="btn btn-primary btn-lg quiz-primary-action" data-action="submit-answer" ${canSubmit ? "" : "disabled"}>提交答案${icon("arrow-right")}</button>`
            }
          </div>
        </section>

        <aside class="quiz-rail">
          <section class="panel progress-panel" aria-label="本次练习进度">
            <div class="rail-title-row">
              <h2>本次进度</h2>
              <span class="rail-kind">${isWrongKind ? "错题重练" : "自主练习"}</span>
            </div>
            <div class="progress-ring">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle class="ring-track" cx="60" cy="60" r="48"></circle>
                <circle class="ring-value" cx="60" cy="60" r="48" stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="${ringOffset.toFixed(2)}"></circle>
              </svg>
              <div class="progress-ring-copy"><strong>${percent}<small>%</small></strong><span>已完成</span></div>
            </div>
            <p class="rail-summary">已作答 <strong>${answered}</strong> / ${total} 题</p>
            ${dotMapHtml}
            <div class="rail-note">${icon("lock")}进度已自动保存在本机</div>
          </section>
        </aside>
      </div>
    `;
  }

  function correctAnsweredCount(active) {
    return active.answers.filter((answer) => answer.isCorrect).length;
  }

  // ------------------------------------------------------------------------
  // Rendering: wrong notebook
  // ------------------------------------------------------------------------

  function renderWrongDetails(entry) {
    const question = entry.question;
    const correctSet = new Set(question.answer);
    let content = "";

    if (
      question.type === "single" ||
      question.type === "multiple" ||
      question.type === "truefalse"
    ) {
      const options =
        question.type === "truefalse"
          ? [
              { value: "对", label: "正确" },
              { value: "错", label: "错误" },
            ]
          : question.options.map((text, index) => ({
              value: letterFor(index),
              label: text,
            }));
      content += `
        <div class="wrong-detail-options">
          <div class="wrong-detail-options-label">选项（正确答案已标出）</div>
          <ul class="wrong-mini-options">
            ${options.map((option) => `<li data-letter="${esc(question.type === "truefalse" ? (option.value === "对" ? "✓" : "×") : option.value)}" class="${correctSet.has(option.value) ? "is-correct" : ""}">${esc(option.label)}</li>`).join("")}
          </ul>
        </div>
      `;
    }

    const userAnswer =
      entry.lastWrongAnswer && entry.lastWrongAnswer.length
        ? entry.lastWrongAnswer
        : [];
    content += `
      <div class="wrong-detail-answers">
        ${answerBlock("上次你的答案", answerText(question, userAnswer), "bad")}
        ${answerBlock("正确答案", answerTextOneLine(question, question.answer), "good")}
      </div>
      ${question.explanation ? `<div class="explanation"><div class="explanation-title">${icon("sparkles")}解析</div><p>${esc(question.explanation)}</p></div>` : `<div class="explanation"><div class="explanation-title">${icon("info")}解析</div><p>这道题没有附带解析。可以再练一次，把思路记下来。</p></div>`}
    `;

    return content;
  }

  function renderWrongCard(entry, isActive, expanded) {
    const question = entry.question;
    const keyAttr = esc(entry.id);
    const statusHtml = isActive
      ? `<span class="wrong-status">${icon("x")}答错 ${entry.wrongCount} 次 · 第 ${Number(entry.stage) || 0}/5 阶段 · ${entry.due > Date.now() ? esc(new Date(entry.due).toLocaleString()) + " 复习" : "可复习"} · 最近 ${esc(friendlyDate(entry.lastWrongAt))}</span>`
      : `<span class="wrong-status mastered">${icon("check")}已掌握${entry.masteredAt ? " · " + esc(friendlyDate(entry.masteredAt)) : ""}</span>`;

    const extraActions = isActive
      ? `<span class="spacer"></span><button type="button" class="text-btn" data-action="master-wrong" data-key="${keyAttr}">${icon("check")}标为已掌握</button>`
      : `<span class="spacer"></span><button type="button" class="text-btn" data-action="reopen-wrong" data-key="${keyAttr}">${icon("rotate")}重新待巩固</button><button type="button" class="text-btn danger" data-action="remove-wrong" data-key="${keyAttr}">${icon("trash")}移出</button>`;

    return `
      <article class="panel wrong-card">
        <div class="wrong-top">
          <div class="wrong-tags">
            <span class="badge badge-type">${esc(typeLabel(question.type))}</span>
            <span class="badge badge-neutral">${esc(entry.bankName)}</span>
            ${(question.tags || []).map((tag) => `<span class="badge badge-tag">${esc(tag)}</span>`).join("")}
          </div>
          ${statusHtml}
        </div>
        <h3 class="wrong-stem">${esc(question.stem)}${illustration(question)}</h3>
        <div class="wrong-actions">
          <button type="button" class="btn btn-primary btn-sm" data-action="practice-wrong" data-key="${keyAttr}">${icon("rotate")}${isActive ? "重练本题" : "再做一次"}</button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-wrong-detail" data-key="${keyAttr}" aria-expanded="${expanded}">${icon("eye")}${expanded ? "收起解析" : "答案与解析"}</button>
          ${extraActions}
        </div>
        ${expanded ? `<div class="wrong-detail">${renderWrongDetails(entry)}</div>` : ""}
      </article>
    `;
  }

  function renderWrongbookView() {
    const activeEntries = getLiveWrongEntries("active").sort(
      (a, b) => (b.lastWrongAt || 0) - (a.lastWrongAt || 0),
    );
    const masteredEntries = getLiveWrongEntries("mastered").sort(
      (a, b) =>
        (b.masteredAt || b.lastWrongAt || 0) -
        (a.masteredAt || a.lastWrongAt || 0),
    );
    const activeCount = activeEntries.length;
    const masteredCount = masteredEntries.length;
    const tab = ui.wrongTab === "mastered" ? "mastered" : "active";
    const currentEntries = tab === "mastered" ? masteredEntries : activeEntries;

    const head = `
      <div class="page-head">
        <div class="page-head-copy">
          <p class="eyebrow">错题本</p>
          <h1>错题本</h1>
          <p>把做错的地方，变成下次的底气。按间隔重练，连续五次达标后归入「已掌握」。</p>
        </div>
        <div class="page-head-actions">
          <button type="button" class="btn btn-primary" data-action="start-wrong" ${activeCount === 0 ? "disabled" : ""}>${icon("rotate")}随机重练待巩固${activeCount ? ` · ${activeCount}` : ""}</button>
        </div>
      </div>
    `;

    if (!activeCount && !masteredCount) {
      return (
        head +
        emptyState(
          "notebook",
          "错题本还是空的",
          "刷题时答错的题目会自动收进这里，并保留你的答案与解析。等第一道错题出现，再来把它变成得分点。",
          `<a class="btn btn-primary" href="#/practice">${icon("book-open")}去刷题</a>`,
          "coral",
        )
      );
    }

    let body;
    if (!currentEntries.length) {
      if (tab === "active") {
        body = emptyState(
          "circle-check",
          "待巩固的错题已经清空",
          "目前没有需要重新巩固的题目。那些已经答对的错题，都安安静静地躺在「已掌握」里。",
          `<button type="button" class="btn btn-ghost" data-action="set-wrong-tab" data-tab="mastered">${icon("eye")}看看已掌握（${masteredCount}）</button>`,
        );
      } else {
        body = emptyState(
          "sparkles",
          "还没有已掌握的错题",
          "按计划连续答对五次后，题目会移到这里。或者手动把已经吃透的题标为已掌握。",
          `<button type="button" class="btn btn-ghost" data-action="set-wrong-tab" data-tab="active">${icon("arrow-left")}回到待巩固（${activeCount}）</button>`,
        );
      }
    } else {
      body = `<div class="wrong-list">${currentEntries.map((entry) => renderWrongCard(entry, entry.status === "active", ui.wrongExpanded.has(entry.id))).join("")}</div>`;
    }

    return (
      head +
      `
      <div class="wrong-toolbar">
        <div class="segmented" role="tablist" aria-label="错题分类">
          <button type="button" class="seg-tab ${tab === "active" ? "active" : ""}" role="tab" aria-selected="${tab === "active"}" data-action="set-wrong-tab" data-tab="active">待巩固 <span class="seg-count">${activeCount}</span></button>
          <button type="button" class="seg-tab ${tab === "mastered" ? "active" : ""}" role="tab" aria-selected="${tab === "mastered"}" data-action="set-wrong-tab" data-tab="mastered">已掌握 <span class="seg-count">${masteredCount}</span></button>
        </div>
        <span class="wrong-tip">${icon("info")}普通刷题中答对不会自动移出错题本；提前重练答对不跳过复习间隔。</span>
      </div>
      ${body}
    `
    );
  }

  // ------------------------------------------------------------------------
  // Rendering: review
  // ------------------------------------------------------------------------

  function historyRecordAccuracy(record) {
    const items = record.items || [];
    const correct = items.filter((item) => item.isCorrect).length;
    return {
      answered: items.length,
      correct,
      wrong: items.length - correct,
      accuracy: accuracyOf(correct, items.length),
    };
  }

  function renderHistoryCard(record) {
    const scoped = historyRecordAccuracy(record);
    const isWrong = record.kind === "wrong";
    return `
      <a class="panel history-card" href="#/review/${encodeURIComponent(record.id)}">
        <span class="history-kind-icon ${isWrong ? "is-wrong" : ""}">${icon(isWrong ? "rotate" : "shuffle")}</span>
        <span class="history-copy">
          <span class="history-tags">
            <span class="badge ${isWrong ? "badge-coral" : "badge-success"}">${isWrong ? "错题重练" : "自主练习"}</span>
            ${record.status === "partial" ? `<span class="badge badge-amber">提前结束</span>` : ""}
          </span>
          <h3 class="history-title">${esc(record.scopeLabel)}</h3>
          <p class="history-meta">${esc(friendlyDate(record.finishedAt))} · 作答 ${scoped.answered} / ${record.total} 题</p>
        </span>
        <span class="history-score">
          <strong class="${scoreClass(scoped.accuracy)}">${scoped.accuracy}%</strong>
          <span>${scoped.correct} 题答对 · ${scoped.wrong} 题答错</span>
        </span>
        ${icon("chevron-right", "history-chevron")}
      </a>
    `;
  }

  function renderReviewListView() {
    const history = sortedHistory();
    const stats = historyStats(history);
    const head = `
      <div class="page-head">
        <div class="page-head-copy">
          <p class="eyebrow">刷题回顾</p>
          <h1>刷题回顾</h1>
          <p>每一次落笔都有迹可循。回看之前刷过的题，分清哪题答对、哪题答错，再把准确率一点点提上去。</p>
        </div>
      </div>
    `;

    const activeBanner = state.activeSession
      ? `
      <a class="active-banner" href="#/practice">
        <span class="active-banner-icon">${icon("book-open")}</span>
        <span class="active-banner-text"><strong>还有一组练习正在进行中</strong><span>「${esc(state.activeSession.scopeLabel)}」· 已完成 ${state.activeSession.study ? Object.keys(state.activeSession.study.results).length : state.activeSession.answers.length} / ${state.activeSession.questionRefs.length} 题</span></span>
        ${icon("chevron-right")}
      </a>
    `
      : "";

    if (!history.length) {
      return (
        head +
        activeBanner +
        emptyState(
          "history",
          "还没有刷题记录",
          "完成一组随机练习或错题重练后，这里会留下每一次作答。你会看到每道题的对错、自己的答案和正确率。",
          `<a class="btn btn-primary" href="#/practice">${icon("book-open")}去刷题</a>`,
          "coral",
        )
      );
    }

    return (
      head +
      activeBanner +
      `
      <section class="panel review-summary-band" aria-label="总体刷题数据">
        <div class="summary-stat"><span>累计作答</span><strong>${stats.attempted}<small>题</small></strong></div>
        <div class="summary-stat"><span>总体正确率</span><strong>${stats.accuracy}<small>%</small></strong></div>
        <div class="summary-stat"><span>练习记录</span><strong>${history.length}<small>组</small></strong></div>
      </section>
      <div class="history-list">${history.map(renderHistoryCard).join("")}</div>
    `
    );
  }

  function renderReviewOptions(question, record) {
    const userSet = new Set(record.userAnswer || []);
    const correctSet = new Set(question.answer || []);
    const isTrueFalse = question.type === "truefalse";
    const entries = isTrueFalse
      ? [
          { value: "对", label: "正确" },
          { value: "错", label: "错误" },
        ]
      : (question.options || []).map((text, index) => ({
          value: letterFor(index),
          label: text,
        }));

    const rows = entries
      .map((entry) => {
        const isCorrect = correctSet.has(entry.value);
        const selected = userSet.has(entry.value);
        let className = "review-option";
        let mark = "";
        if (isCorrect && selected) {
          className += " correct";
          mark = `<span class="review-option-mark">${icon("check")}你的选择 · 正确</span>`;
        } else if (isCorrect) {
          className += " correct";
          mark = `<span class="review-option-mark">${icon("check")}正确答案</span>`;
        } else if (selected) {
          className += " wrong-pick";
          mark = `<span class="review-option-mark">${icon("x")}你的选择</span>`;
        }
        const keyHtml = isTrueFalse
          ? icon(entry.value === "对" ? "check" : "x")
          : esc(entry.value);
        return `
        <div class="${className}">
          <span class="option-key">${keyHtml}</span>
          <span class="option-body">${esc(entry.label)}</span>
          ${mark}
        </div>
      `;
      })
      .join("");
    return `<div class="review-options">${rows}</div>`;
  }

  function renderReviewItem(item, index) {
    const question = item.question;
    const isChoice =
      question.type === "single" ||
      question.type === "multiple" ||
      question.type === "truefalse";
    const userDisplay = answerText(question, item.userAnswer);
    const correctDisplay = answerText(question, question.answer);
    const tags = question.tags || [];
    return `
      <article class="panel review-item ${item.isCorrect ? "is-correct" : "is-wrong"}">
        <div class="review-item-head">
          <div class="review-item-left">
            <span class="item-index">第 ${index} 题</span>
            <span class="badge badge-type">${esc(typeLabel(question.type))}</span>
            ${tags.map((tag) => `<span class="badge badge-tag">${esc(tag)}</span>`).join("")}
          </div>
          <span class="result-badge ${item.isCorrect ? "correct" : "wrong"}">${icon(item.isCorrect ? "check" : "x")}${item.isCorrect ? "答对" : "答错"}</span>
        </div>
        <h3 class="review-stem">${esc(question.stem)}${illustration(question)}</h3>
        ${
          isChoice
            ? renderReviewOptions(question, item)
            : `
          <div class="review-answer-grid">
            ${answerBlock("你的答案", userDisplay, item.isCorrect ? "good" : "bad")}
            ${answerBlock("正确答案", correctDisplay, "good")}
          </div>
        `
        }
        ${
          question.explanation
            ? `
          <div class="review-explanation">
            <div class="explanation-title">${icon("sparkles")}解析</div>
            <p>${esc(question.explanation)}</p>
          </div>
        `
            : ""
        }
        <div class="review-item-foot">
          ${icon("library")}<span>${esc(item.bankName || "未知题库")}</span>
          <span class="dot-sep">·</span><span>作答于 ${esc(friendlyDate(item.answeredAt))}</span>
        </div>
      </article>
    `;
  }

  function renderReviewDetailView(id) {
    const record = state.history.find((item) => item.id === id);
    if (!record) {
      return `
        <a class="back-link" href="#/review">${icon("arrow-left")}返回刷题回顾</a>
        ${emptyState("history", "没有找到这条练习记录", "它可能已经被删除，或者不属于当前这份本地数据。", `<a class="btn btn-primary" href="#/review">返回刷题回顾</a>`)}
      `;
    }
    const scoped = historyRecordAccuracy(record);
    const accuracy = scoped.accuracy;
    const tone = scoreTone(accuracy);
    const toneClass = tone === "good" ? "" : `tone-${tone}`;
    const isPartial = record.status === "partial";
    const isWrongKind = record.kind === "wrong";
    const total = Math.max(
      Number(record.total) || scoped.answered,
      scoped.answered,
    );
    const remaining = Math.max(0, total - scoped.answered);
    const circumference = 2 * Math.PI * 47;
    const offset = circumference * (1 - accuracy / 100);
    const items = record.items.map((item, index) => ({
      item,
      index: index + 1,
    }));
    const filtered = items.filter(
      ({ item }) =>
        reviewFilter === "all" ||
        (reviewFilter === "correct" ? item.isCorrect : !item.isCorrect),
    );
    const correctCount = scoped.correct;
    const wrongCount = scoped.wrong;

    let headline;
    if (isPartial) headline = "这一组，先练到这里。";
    else if (accuracy >= 90) headline = "这一组，很稳。";
    else if (accuracy >= 70) headline = "这一组，完成啦。";
    else headline = "这一组，先记牢错题。";

    const description = isPartial
      ? `计划 ${total} 题，已作答 ${scoped.answered} 题；答对 ${correctCount} 题，答错 ${wrongCount} 题，剩余 ${remaining} 题未作答。`
      : `本组共 ${total} 题，答对 ${correctCount} 题，答错 ${wrongCount} 题。`;

    const filterButtons = [
      { value: "all", label: "全部", count: items.length },
      { value: "correct", label: "答对", count: correctCount },
      { value: "wrong", label: "答错", count: wrongCount },
    ]
      .map(
        (filter) =>
          `<button type="button" class="filter-btn ${reviewFilter === filter.value ? "active" : ""}" data-action="set-review-filter" data-filter="${filter.value}" aria-pressed="${reviewFilter === filter.value}">${filter.label} <span>${filter.count}</span></button>`,
      )
      .join("");

    const itemsHtml = filtered.length
      ? filtered
          .map(({ item, index }) => renderReviewItem(item, index))
          .join("")
      : `<div class="panel empty-state"><div class="empty-icon">${icon("history")}</div><h3>${reviewFilter === "wrong" ? "这一组没有答错的题" : reviewFilter === "correct" ? "这一组还没有答对的题" : "还没有可回顾的题目"}</h3><p>${reviewFilter === "wrong" ? "全都答对了，做得很棒。" : "每一种对错都是线索，继续练习就好。"}</p><button type="button" class="btn btn-ghost btn-sm" data-action="set-review-filter" data-filter="all">查看全部题目</button></div>`;

    return `
      <a class="back-link" href="#/review">${icon("arrow-left")}返回刷题回顾</a>
      <div class="detail-head">
        <div>
          <p class="eyebrow">${esc(isWrongKind ? "错题重练" : "自主练习")} · ${isPartial ? "提前结束" : "已完成"}</p>
          <h1>${esc(record.scopeLabel)}</h1>
          <p>${esc(fullDate(record.finishedAt))} · 作答 ${scoped.answered} / ${total} 题</p>
        </div>
        <div class="page-head-actions">
          <a class="btn btn-ghost btn-sm" href="#/practice">${icon("book-open")}去刷题</a>
          <button type="button" class="text-btn danger" data-action="delete-history" data-id="${esc(record.id)}">${icon("trash")}删除此记录</button>
        </div>
      </div>

      <section class="result-hero ${toneClass}" aria-label="本次练习结果">
        <div class="result-ring" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <circle class="ring-track" cx="60" cy="60" r="47"></circle>
            <circle class="ring-value" cx="60" cy="60" r="47" stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"></circle>
          </svg>
          <div class="result-ring-copy"><strong>${accuracy}<small>%</small></strong><span>正确率</span></div>
        </div>
        <div class="result-copy">
          <span class="result-kicker">${icon(isWrongKind ? "rotate" : "shuffle")}${isWrongKind ? "错题重练" : "自主练习"} · ${isPartial ? "提前结束" : "已完成"}</span>
          <h2>${headline}</h2>
          <p>${description}</p>
          <div class="result-pills">
            <span class="result-pill pill-good">${icon("check")}答对 <strong>${correctCount}</strong></span>
            <span class="result-pill pill-bad">${icon("x")}答错 <strong>${wrongCount}</strong></span>
            <span class="result-pill">已作答 <strong>${scoped.answered}</strong> / ${total}</span>
          </div>
        </div>
      </section>

      <div class="review-filter-row">
        <h2>逐题回顾</h2>
        <div class="filter-pills" role="group" aria-label="筛选答题结果">${filterButtons}</div>
      </div>
      <div class="review-items">${itemsHtml}</div>
    `;
  }

  // ------------------------------------------------------------------------
  // Rendering: banks
  // ------------------------------------------------------------------------

  function renderBankCard(bank, index) {
    const tones = ["", "tone-green", "tone-coral", "tone-blue"];
    const counts = {
      essay: 0,
      term: 0,
      single: 0,
      multiple: 0,
      truefalse: 0,
      fill: 0,
    };
    for (const question of bank.questions)
      counts[question.type] = (counts[question.type] || 0) + 1;
    const dist = Object.keys(TYPE_META)
      .filter((type) => counts[type] > 0)
      .map((type) => {
        return `<span class="dist-chip"><strong>${TYPE_META[type].short}</strong> ${counts[type]}</span>`;
      })
      .join("");
    const stats = bankStats(bank.id);
    const isActive =
      !!state.activeSession &&
      state.activeSession.questionRefs.some((ref) => ref.bankId === bank.id);
    const note = isActive
      ? "正在本次练习中使用"
      : stats.attempted > 0
        ? `历史作答 ${stats.attempted} 题 · 正确率 ${stats.accuracy}%`
        : "还没有作答记录";
    return `
      <article class="panel bank-card">
        <div class="bank-card-head">
          <span class="bank-icon ${tones[index % tones.length]}">${icon("library")}</span>
          <div class="bank-title-wrap">
            <h3 class="bank-title">${esc(bank.name)}</h3>
            <p class="bank-meta">${bank.questions.length} 道题 · 导入于 ${esc(shortDate(bank.createdAt))}</p>
          </div>
        </div>
        <div class="sx">${bankTools(bank)}</div><div class="bank-dist">${dist || `<span class="dist-chip">暂无有效题目</span>`}</div>
        <div class="bank-foot">
          <span class="bank-foot-note">${esc(note)}</span>
          <div class="bank-actions">
            <button type="button" class="btn btn-primary btn-sm" data-action="start-bank-practice" data-bank-id="${esc(bank.id)}">${icon("arrow-right")}去刷题</button>
            <button type="button" class="text-btn" data-action="rename-bank" data-bank-id="${esc(bank.id)}">${icon("pencil")}重命名</button>
            <button type="button" class="text-btn danger" data-action="delete-bank" data-bank-id="${esc(bank.id)}">${icon("trash")}删除</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderBackupPanel() {
    return `
      <section class="backup-panel" aria-label="本地备份">
        <span class="backup-icon">${icon("hard-drive")}</span>
        <div class="backup-copy">
          <h3>给数据留一份本地备份</h3>
          <p>备份包含全部题库、错题本、刷题回顾和未完成的练习。导出的 JSON 文件保存在你选择的位置，不会上传网络。</p>
        </div>
        <div class="backup-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-action="export-backup">${icon("download")}导出备份</button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="import-backup">${icon("upload")}恢复备份</button>
        </div>
      </section>
    `;
  }

  function renderBanksView() {
    const totalQuestions = state.banks.reduce(
      (sum, bank) => sum + bank.questions.length,
      0,
    );
    const head = `
      <div class="page-head">
        <div class="page-head-copy">
          <p class="eyebrow">题库管理</p>
          <h1>题库管理</h1>
          <p>你的题库，只属于你。导入自己的 XLSX、DOCX、TXT、JSON 或 CSV 题库文件，随时查看、重命名或移除；拾题不内置任何题库。</p>
        </div>
        <div class="page-head-actions">
          <button type="button" class="btn btn-primary" data-action="open-import">${icon("upload")}导入题库</button>
        </div>
      </div>
      <div class="privacy-banner">
        <span class="privacy-banner-icon">${icon("shield")}</span>
        <div class="privacy-banner-copy">
          <strong>本地存储，不上传服务器</strong>
          <span>题目和作答记录只保存在当前浏览器。退出网页或重启浏览器不会丢失；但清除浏览器数据会一并删除，记得定期导出备份。</span>
        </div>
      </div>
    `;

    const empty = emptyState(
      "library",
      "还没有自己的题库",
      "拾题不提供预置题目。把你自己整理的习题做成 JSON 或 CSV 导入，或者直接下载模板，用 Excel / 记事本填写都可以。",
      `<button type="button" class="btn btn-primary" data-action="open-import">${icon("upload")}导入第一份题库</button><button type="button" class="btn btn-ghost" data-action="open-format">${icon("file-text")}查看格式说明</button>`,
    );

    const content = state.banks.length
      ? `<div class="bank-grid">${state.banks.map(renderBankCard).join("")}</div>`
      : empty;

    return head + content + renderBackupPanel();
  }

  // ------------------------------------------------------------------------
  // Modal: base + confirm + import
  // ------------------------------------------------------------------------

  function wrapModalHtml(innerHtml, extraClass = "") {
    return `<div class="modal-layer"><div class="modal-backdrop" data-action="close-modal" aria-hidden="true"></div><section class="modal ${extraClass}" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">${innerHtml}</section></div>`;
  }

  function openModalHtml({
    html,
    type = "generic",
    extraClass = "",
    focusSelector = null,
    data = {},
  }) {
    const wasOpen = !!modalState;
    if (!wasOpen) {
      lastModalFocus =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      document.body.classList.add("modal-open");
    }
    modalState = { type, ...data };
    modalRoot().innerHTML = wrapModalHtml(html, extraClass);
    requestAnimationFrame(() => {
      const target = focusSelector
        ? $(focusSelector, modalRoot())
        : $(".modal", modalRoot());
      if (target) target.focus({ preventScroll: true });
    });
  }

  function modalRoot() {
    return document.getElementById("modal-root");
  }

  function closeModal(restoreFocus = true) {
    if (!modalState) return;
    const restore = lastModalFocus;
    modalState = null;
    lastModalFocus = null;
    importDraft = null;
    const root = modalRoot();
    if (root) root.innerHTML = "";
    document.body.classList.remove("modal-open");
    if (restoreFocus && restore && restore.isConnected) {
      try {
        restore.focus({ preventScroll: true });
      } catch (_) {
        // The original element may have been replaced by a re-render.
      }
    }
  }

  function trapModalFocus(event) {
    const modal = $(".modal", modalRoot());
    if (!modal) return;
    const focusable = $$(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      modal,
    ).filter((element) => element.getClientRects().length > 0);
    if (!focusable.length) {
      event.preventDefault();
      modal.focus({ preventScroll: true });
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey) {
      if (
        document.activeElement === first ||
        document.activeElement === modal ||
        !modal.contains(document.activeElement)
      ) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      }
    } else if (document.activeElement === last) {
      event.preventDefault();
      first.focus({ preventScroll: true });
    }
  }

  function openConfirm(options) {
    const {
      title,
      subtitle = "",
      iconName = "help",
      iconTone = "",
      bodyHtml = "",
      confirmLabel = "确认",
      confirmClass = "btn-primary",
      cancelLabel = "取消",
      cancelAction = null,
      onConfirm = null,
    } = options;
    const cancelAttr = cancelAction
      ? `data-action="${esc(cancelAction)}"`
      : 'data-action="close-modal"';
    const html = `
      <div class="modal-scroll">
        <div class="modal-header">
          <span class="modal-header-icon ${esc(iconTone)}">${icon(iconName)}</span>
          <div class="modal-heading">
            <h2 id="modal-title">${esc(title)}</h2>
            ${subtitle ? `<p>${esc(subtitle)}</p>` : ""}
          </div>
          <button type="button" class="modal-close" data-action="close-modal" aria-label="关闭">${icon("x")}</button>
        </div>
        <div class="confirm-copy">${bodyHtml}</div>
        <div class="modal-body">
          <div class="modal-actions">
            <button type="button" class="btn btn-ghost modal-cancel" ${cancelAttr}>${esc(cancelLabel)}</button>
            <button type="button" class="btn ${esc(confirmClass)}" data-action="confirm-modal-action">${esc(confirmLabel)}</button>
          </div>
        </div>
      </div>
    `;
    openModalHtml({
      html,
      type: "confirm",
      extraClass: "modal-confirm",
      focusSelector: ".modal-cancel",
      data: { onConfirm },
    });
  }

  function openImportModal(tab = "upload") {
    importDraft = {
      tab: ["upload", "paste", "guide"].includes(tab) ? tab : "upload",
      step: "input",
      parsed: null,
      sourceText: "",
      bankName: "",
      error: null,
      loading: false,
      fileName: "",
      fileSize: 0,
    };
    renderImportModal();
  }

  function renderImportModal() {
    if (!importDraft) return;
    const draft = importDraft;
    const tabs = [
      { value: "upload", label: "上传文件", iconName: "upload" },
      { value: "paste", label: "粘贴文本", iconName: "clipboard" },
      { value: "guide", label: "格式说明", iconName: "file-text" },
    ];
    const tabsHtml = tabs
      .map(
        (tab) => `
      <button type="button" class="modal-tab ${draft.tab === tab.value ? "active" : ""}" role="tab" aria-selected="${draft.tab === tab.value}" data-action="import-tab" data-tab="${tab.value}">${icon(tab.iconName)}${tab.label}</button>
    `,
      )
      .join("");

    let bodyHtml;
    if (draft.tab === "guide") bodyHtml = renderImportGuide();
    else if (draft.loading)
      bodyHtml = `<div class="loading-line"><span class="spinner"></span>正在读取并解析题库…</div>`;
    else if (draft.step === "preview" && draft.parsed)
      bodyHtml = renderImportPreview();
    else if (draft.tab === "paste") bodyHtml = renderImportPaste();
    else bodyHtml = renderImportUpload();

    const html = `
      <div class="modal-scroll">
        <div class="modal-header">
          <span class="modal-header-icon">${icon("upload")}</span>
          <div class="modal-heading">
            <h2 id="modal-title">导入题库</h2>
            <p>支持 JSON / CSV / TXT / XLSX / DOCX · 文件只在本机浏览器中解析，不会上传</p>
          </div>
          <button type="button" class="modal-close" data-action="close-modal" aria-label="关闭">${icon("x")}</button>
        </div>
        <div class="modal-tabs" role="tablist" aria-label="导入方式">${tabsHtml}</div>
        <div class="modal-body" id="import-body">${bodyHtml}</div>
      </div>
    `;
    openModalHtml({ html, type: "import", extraClass: "modal-wide" });
  }

  function renderImportUpload() {
    const error = importDraft.error
      ? `<div class="issue-box is-error"><div class="issue-title">${icon("alert")}${esc(importDraft.error)}</div></div>`
      : "";
    return `
      ${error}
      <button type="button" class="dropzone" id="bank-dropzone" data-action="pick-bank-file">
        <span class="dropzone-icon">${icon("upload")}</span>
        <span class="dropzone-title">把题库文件拖到这里，或点击选择</span>
        <span class="dropzone-sub">支持 JSON、CSV、TXT、Excel、Word，单个文件不超过 20 MB<br>CSV 可使用 UTF-8 或 Excel 常见的 GBK 编码</span>
        <span class="dropzone-cta">${icon("file-text")}选择题库文件</span>
      </button>
      <input type="file" id="bank-file-input" accept=".xlsx,.docx,.txt,.json,.csv,application/json,text/csv" hidden>
      <div class="import-aside">
        <span>还没有整理好题库？下载模板，照着格式填写即可。</span>
        <div class="import-aside-links">
          <button type="button" class="text-btn" data-action="download-template" data-format="csv">${icon("download")}CSV 模板</button>
          <button type="button" class="text-btn" data-action="download-template" data-format="json">${icon("download")}JSON 模板</button>
        </div>
      </div>
    `;
  }

  function renderImportPaste() {
    return `
      ${importDraft.error ? `<div class="issue-box is-error"><div class="issue-title">${icon("alert")}${esc(importDraft.error)}</div></div>` : ""}
      <div class="paste-tip">${icon("info")}<span>直接粘贴 JSON 或 CSV 的文本。第一行是表头（CSV），或从 <code>[</code> / <code>{</code> 开始（JSON）。内容同样只在本机解析。</span></div>
      <div class="field">
        <label class="field-label" for="import-paste-name">题库名称（可选）</label>
        <input class="input" id="import-paste-name" data-import-name type="text" maxlength="60" autocomplete="off" placeholder="例如：高等数学 · 第一章" value="${esc(importDraft.bankName)}">
      </div>
      <div class="field">
        <label class="field-label" for="import-paste-text">粘贴题库内容</label>
        <textarea class="textarea mono wrap" id="import-paste-text" data-import-paste spellcheck="false" placeholder="在这里粘贴 JSON 或 CSV 内容…">${esc(importDraft.sourceText)}</textarea>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" data-action="import-tab" data-tab="guide">${icon("help")}看看格式说明</button>
        <span class="spacer"></span>
        <button type="button" class="btn btn-primary" data-action="parse-paste">${icon("sparkles")}解析并预览</button>
      </div>
    `;
  }

  function renderImportGuide() {
    return `
      <p class="guide-intro">题库由你自己提供。每道题需要「题型」「题干」「答案」；选择题还需要选项，解析和标签可选。点击导入窗口里的「格式说明」，可以随时再看这份指南。</p>
      <div class="guide-section">
        <h3><span class="num">1</span>六种题型怎么写</h3>
        <p>表格可增加「大类」列，Excel 读取首张表。Word 支持表格，或与 TXT 一样按以下格式逐行填写，每道题从题干开始。</p>
<pre class="guide-code">题干：举例说明惯性
题型：简答题
答案：车辆刹车时乘客向前倾
大类：物理</pre>
<div class="guide-types"><div class="guide-type"><strong>简答题 / 名词解释</strong>填写参考答案，提交后自行评分。</div>
          <div class="guide-type"><strong>单选题</strong><code>single</code> / 单选：选项用 <code>|</code> 分隔（CSV），答案是 <code>A</code> 这样的选项字母。</div>
          <div class="guide-type"><strong>多选题</strong><code>multiple</code> / 多选：答案是 <code>A,C</code> 或 <code>["A","C"]</code>，少选、错选均不得分。</div>
          <div class="guide-type"><strong>判断题</strong><code>truefalse</code> / 判断：不需要选项，答案写 <code>对</code> 或 <code>错</code>（也接受 true / false）。</div>
          <div class="guide-type"><strong>填空题</strong><code>fill</code> / 填空：答案可有多个可接受写法，用 <code>|</code> 分隔，例如 <code>答案|另一种写法</code>。</div>
        </div>
      </div>
      <div class="guide-section">
        <h3><span class="num">2</span>CSV：适合用 Excel / WPS 填写</h3>
        <pre class="guide-code">题型,题干,选项,答案,解析,标签,大类
单选题,你的题干,选项一|选项二|选项三|选项四,A,可选解析,章节一|重点
多选题,你的题干,选项一|选项二|选项三|选项四,"A,C",可选解析,
判断题,你的题干,,对,可选解析,
填空题,你的题干,,答案|另一种写法,可选解析,章节三</pre>
        <p class="guide-note">另存为 CSV 时请保留表头。选项之间用竖线 <code>|</code> 分隔；多选题的 <code>A,C</code> 建议用英文引号包住。题型也可以直接写中文。</p>
      </div>
      <div class="guide-section">
        <h3><span class="num">3</span>JSON：适合从其他工具导出</h3>
        <pre class="guide-code">{
  "name": "我的题库",
  "questions": [
    {
      "type": "single",
      "stem": "你的题干",
      "options": ["选项一", "选项二", "选项三", "选项四"],
      "answer": "A",
      "explanation": "可选解析",
      "tags": ["章节一"]
    },
    { "type": "truefalse", "stem": "你的题干", "answer": "对" },
    { "type": "fill", "stem": "你的题干", "answer": ["答案", "另一种写法"] }
  ]
}</pre>
        <p class="guide-note">JSON 的顶层可以是题目数组，也可以是带 <code>name</code> 和 <code>questions</code> 的对象。字段名也接受中文：<code>题型、题干、选项、答案、解析、标签</code>。</p>
      </div>
      <div class="guide-download">
        <button type="button" class="btn btn-soft btn-sm" data-action="download-template" data-format="csv">${icon("download")}下载 CSV 模板</button>
        <button type="button" class="btn btn-soft btn-sm" data-action="download-template" data-format="json">${icon("download")}下载 JSON 模板</button>
      </div>
      <div class="guide-footer">
        <span class="guide-safety">${icon("shield")}安全提示：题目以纯文本显示，导入内容不会作为网页代码执行。</span>
        <button type="button" class="btn btn-primary btn-sm" data-action="import-tab" data-tab="upload">${icon("upload")}去导入题库</button>
      </div>
    `;
  }

  function renderImportPreview() {
    const parsed = importDraft.parsed;
    const isFatal = !!parsed.fatal;
    const valid = parsed.questions.length;
    const issues = parsed.issues || [];
    const formatLabel = String(parsed.format || "").toUpperCase();
    const fileInfo =
      importDraft.tab === "upload" && importDraft.fileName
        ? `<div class="file-picked"><span class="file-picked-icon">${icon("file-text")}</span><span class="file-picked-copy"><strong>${esc(importDraft.fileName)}</strong><span>${formatLabel} · ${formatBytes(importDraft.fileSize)}</span></span></div>`
        : "";
    const backLabel = importDraft.tab === "paste" ? "返回修改" : "重新选择文件";
    const actions = `
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" data-action="import-back">${icon("arrow-left")}${backLabel}</button>
        <span class="spacer"></span>
        ${isFatal ? "" : `<button type="button" class="btn btn-primary" data-action="confirm-import" ${valid === 0 ? "disabled" : ""}>${icon("check")}导入 ${valid} 道题</button>`}
      </div>
    `;

    if (isFatal) {
      return `
        <div class="issue-box is-error">
          <div class="issue-title">${icon("alert")}暂时无法读取这份题库</div>
          <div>${esc(parsed.fatal)}</div>
        </div>
        ${actions}
      `;
    }

    const sampleCount = Math.min(valid, 3);
    const previewList = parsed.questions
      .slice(0, sampleCount)
      .map(
        (question, index) => `
      <div class="preview-item">
        <div class="preview-item-head"><span class="preview-item-index">${String(index + 1).padStart(2, "0")}</span><span class="badge badge-type">${esc(typeLabel(question.type))}</span>${(
          question.tags || []
        )
          .slice(0, 2)
          .map((tag) => `<span class="badge badge-tag">${esc(tag)}</span>`)
          .join("")}</div>
        <div class="preview-item-stem">${esc(question.stem)}${illustration(question)}</div>
      </div>
    `,
      )
      .join("");
    const issueHtml = issues.length
      ? `<div class="issue-box">
           <div class="issue-title">${icon("alert")}已跳过 ${issues.length} 条无法识别的内容</div>
           <ul>${issues
             .slice(0, 8)
             .map((issue) => `<li>${esc(issue)}</li>`)
             .join("")}</ul>
           ${issues.length > 8 ? `<p class="issue-more">还有 ${issues.length - 8} 条问题未在列表中显示。</p>` : ""}
         </div>`
      : "";
    const emptyValid =
      valid === 0
        ? `<div class="issue-box is-error"><div class="issue-title">${icon("alert")}没有可导入的题目</div><div>请根据上面的提示修正内容，或重新选择文件。</div></div>`
        : "";

    return `
      ${fileInfo}
      <div class="preview-head"><span class="preview-head-icon">${icon("check")}</span><span><strong>解析完成</strong> · 已识别 ${formatLabel} 格式</span></div>
      <div class="preview-stats">
        <div class="preview-stat"><strong>${valid}</strong><span>可导入题目</span></div>
        <div class="preview-stat"><strong>${parsed.total}</strong><span>原始记录数</span></div>
        <div class="preview-stat"><strong>${issues.length}</strong><span>需注意的问题</span></div>
      </div>
      ${emptyValid}
      ${issueHtml}
      ${
        valid > 0
          ? `
        <div class="field">
          ${categoryInput("importCategory", "", "大类 · 选择已有或输入新名称，留空保留原分类")}<label class="field-label" for="import-bank-name">导入后的题库名称</label>
          <input class="input" id="import-bank-name" data-import-name type="text" maxlength="60" autocomplete="off" value="${esc(importDraft.bankName || parsed.defaultName || "我的题库")}">
        </div>
        <div class="preview-list" aria-label="题目预览">${previewList}</div>
        ${valid > 3 ? `<p class="field-note">仅预览前 3 道题，其余 ${valid - 3} 道题会在导入后完整保存。</p>` : ""}
      `
          : ""
      }
      ${actions}
    `;
  }

  // ------------------------------------------------------------------------
  // Import / backup / export operations
  // ------------------------------------------------------------------------

  function downloadBlob(content, fileName, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fileName;
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function downloadTemplate(format) {
    if (format === "json") {
      downloadBlob(
        TEMPLATE_JSON,
        "拾题_题库模板.json",
        "application/json;charset=utf-8",
      );
    } else {
      downloadBlob(
        "\uFEFF" + TEMPLATE_CSV,
        "拾题_题库模板.csv",
        "text/csv;charset=utf-8",
      );
    }
    showToast("模板已下载，填写后回到这里导入即可。", "success");
  }

  async function handleBankFile(file) {
    if (!file || !importDraft) return;
    if (importDraft.loading) return;
    const extension = (String(file.name).split(".").pop() || "").toLowerCase();
    if (!["json", "csv", "txt", "xlsx", "docx"].includes(extension)) {
      importDraft.error =
        "仅支持 JSON、CSV、TXT、XLSX 和 DOCX 文件。请检查文件扩展名，或改成支持的格式后再试。";
      importDraft.step = "input";
      importDraft.parsed = null;
      renderImportModal();
      return;
    }
    if (file.size > MAX_IMPORT_BYTES) {
      importDraft.error = `文件超过 20 MB（当前 ${formatBytes(file.size)}）。请拆分后再导入。`;
      importDraft.step = "input";
      importDraft.parsed = null;
      renderImportModal();
      return;
    }

    importDraft.error = null;
    importDraft.loading = true;
    importDraft.fileName = file.name;
    importDraft.fileSize = file.size;
    renderImportModal();

    try {
      const buffer = await file.arrayBuffer();
      const text = await fileText(buffer, extension);
      const defaultName = stripExtension(file.name) || "我的题库";
      const parsed = parseBankText(text, {
        formatHint: ["json", "csv", "xlsx"].includes(extension)
          ? extension === "xlsx"
            ? "csv"
            : extension
          : undefined,
        defaultName,
      });
      importDraft.loading = false;
      importDraft.parsed = parsed;
      importDraft.step = "preview";
      importDraft.sourceText = text;
      importDraft.bankName = parsed.fatal
        ? defaultName
        : parsed.defaultName || defaultName;
      renderImportModal();
    } catch (error) {
      importDraft.loading = false;
      importDraft.step = "input";
      importDraft.parsed = null;
      importDraft.error = "读取文件时出错，请确认文件没有损坏后再试。";
      renderImportModal();
      console.error(error);
    }
  }

  function confirmImport() {
    if (!importDraft || !importDraft.parsed || importDraft.parsed.fatal) return;
    const parsed = importDraft.parsed;
    if (!parsed.questions.length) {
      showToast("没有可导入的题目。", "info");
      return;
    }
    const nameInput = $("#import-bank-name");
    if (nameInput) importDraft.bankName = nameInput.value;
    const name = uniqueBankName(
      importDraft.bankName || parsed.defaultName || "我的题库",
    );
    const now = Date.now();
    const bank = {
      id: uid("bank"),
      name,
      createdAt: now,
      updatedAt: now,
      questions: parsed.questions.map((question) => ({
        ...question,
        category:
          $("#importCategory").value.trim() || question.category || "未分类",
        id: uid("q"),
      })),
    };
    state.banks.push(bank);
    const count = bank.questions.length;
    closeModal(false);
    persist();
    renderApp();
    showToast(
      `成功导入 ${count} 道题到「${name}」。现在可以开始刷题了。`,
      "success",
      3600,
    );
  }

  function openRenameBankModal(bankId) {
    const bank = getBank(bankId);
    if (!bank) return;
    const html = `
      <div class="modal-scroll">
        <div class="modal-header">
          <span class="modal-header-icon">${icon("pencil")}</span>
          <div class="modal-heading">
            <h2 id="modal-title">重命名题库</h2>
            <p>只改变显示名称，不会影响题目和已有记录</p>
          </div>
          <button type="button" class="modal-close" data-action="close-modal" aria-label="关闭">${icon("x")}</button>
        </div>
        <div class="modal-body">
          <div class="field">
            <label class="field-label" for="rename-bank-input">题库名称</label>
            <input class="input" id="rename-bank-input" type="text" maxlength="60" autocomplete="off" value="${esc(bank.name)}">
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-ghost" data-action="close-modal">取消</button>
            <button type="button" class="btn btn-primary" data-action="confirm-rename-bank">${icon("check")}保存名称</button>
          </div>
        </div>
      </div>
    `;
    openModalHtml({ html, type: "rename", extraClass: "", data: { bankId } });
    requestAnimationFrame(() => {
      const input = $("#rename-bank-input");
      if (input) {
        input.focus({ preventScroll: true });
        input.select();
      }
    });
  }

  function confirmRenameBank() {
    if (!modalState || modalState.type !== "rename") return;
    const bank = getBank(modalState.bankId);
    const input = $("#rename-bank-input");
    if (!bank || !input) return;
    const name = scalarText(input.value).slice(0, 60);
    if (!name) {
      showToast("题库名称不能为空。", "info");
      input.focus({ preventScroll: true });
      return;
    }
    if (state.banks.some((item) => item.id !== bank.id && item.name === name)) {
      showToast("已经有同名题库了，请换一个名称。", "info");
      input.focus({ preventScroll: true });
      input.select();
      return;
    }
    bank.name = name;
    bank.updatedAt = Date.now();
    closeModal(false);
    persist();
    renderApp();
    showToast("题库名称已更新。", "success");
  }

  function requestDeleteBank(bankId) {
    const bank = getBank(bankId);
    if (!bank) return;
    if (
      state.activeSession &&
      state.activeSession.questionRefs.some((ref) => ref.bankId === bankId)
    ) {
      showToast(
        "这个题库正用于当前练习，请先在「刷题」里完成或结束本次练习，再删除它。",
        "info",
        4500,
      );
      return;
    }
    const wrongCount = state.wrongBook.filter(
      (entry) => entry.bankId === bankId,
    ).length;
    openConfirm({
      title: "删除这个题库？",
      subtitle: "删除后不会进入回收站",
      iconName: "trash",
      iconTone: "danger",
      bodyHtml: `
        <p>将永久删除题库「<strong>${esc(bank.name)}</strong>」以及其中的 <strong>${bank.questions.length}</strong> 道题。</p>
        ${wrongCount > 0 ? `<p>对应的 <strong>${wrongCount}</strong> 条错题本记录也会一并移除。</p>` : ""}
        <div class="confirm-warning danger">刷题回顾里的历史记录会保留。此操作无法撤销，建议先导出备份。</div>
      `,
      confirmLabel: "删除题库",
      confirmClass: "btn-danger",
      cancelLabel: "先不删除",
      onConfirm: async () => {
        state.banks = state.banks.filter((item) => item.id !== bankId);
        state.wrongBook = state.wrongBook.filter(
          (entry) => entry.bankId !== bankId,
        );
        if (state.prefs.lastScope === bankId) state.prefs.lastScope = "all";
        await persist();
        renderApp();
        showToast("题库已删除。", "success");
      },
    });
  }

  function requestDeleteHistory(recordId) {
    const record = state.history.find((item) => item.id === recordId);
    if (!record) return;
    openConfirm({
      title: "删除这条刷题记录？",
      subtitle: "只会删除「刷题回顾」里的这一条记录",
      iconName: "trash",
      iconTone: "danger",
      bodyHtml: `
        <p>将删除 <strong>${esc(record.scopeLabel)}</strong>（${esc(fullDate(record.finishedAt))}）的回顾记录。</p>
        <div class="confirm-warning">不会影响你的题库、错题本和其他练习记录。此操作无法撤销。</div>
      `,
      confirmLabel: "删除记录",
      confirmClass: "btn-danger",
      cancelLabel: "保留记录",
      onConfirm: async () => {
        state.history = state.history.filter((item) => item.id !== recordId);
        await persist();
        navigate("#/review");
        showToast("这条刷题记录已删除。", "success");
      },
    });
  }

  function exportBackup() {
    const backup = {
      app: BACKUP_APP_ID,
      version: 1,
      exportedAt: new Date().toISOString(),
      state,
    };
    downloadBlob(
      JSON.stringify(backup, null, 2),
      `拾题备份_${fileStamp()}.json`,
      "application/json;charset=utf-8",
    );
    showToast("备份已导出，请保存到安全的位置。", "success", 3400);
  }

  async function handleBackupFile(file) {
    if (!file) return;
    if (file.size > MAX_BACKUP_BYTES) {
      showToast("备份文件过大，无法读取。", "error");
      return;
    }
    let text;
    try {
      text = (await file.text()).replace(/^\uFEFF/, "");
    } catch (_) {
      showToast("无法读取这个备份文件，请重试。", "error");
      return;
    }
    let data;
    try {
      data = JSON.parse(text);
    } catch (_) {
      showToast("这不是有效的备份文件：JSON 格式有误。", "error", 4200);
      return;
    }
    const rawState =
      isPlainObject(data) &&
      data.app === BACKUP_APP_ID &&
      isPlainObject(data.state)
        ? data.state
        : isPlainObject(data) && Array.isArray(data.banks)
          ? data
          : null;
    if (!rawState) {
      showToast("这不是拾题的备份文件，或文件内容不完整。", "error", 4200);
      return;
    }
    let incoming;
    try {
      incoming = migrateState(rawState);
    } catch (_) {
      incoming = null;
    }
    if (!incoming) {
      showToast("这不是可恢复的拾题备份文件。", "error", 4200);
      return;
    }
    const questionCount = incoming.banks.reduce(
      (sum, bank) => sum + bank.questions.length,
      0,
    );
    const activeWrong = incoming.wrongBook.filter(
      (entry) => entry.status === "active",
    ).length;
    openConfirm({
      title: "恢复这份本地备份？",
      subtitle: "恢复前请确认要替换当前数据",
      iconName: "rotate",
      iconTone: "coral",
      bodyHtml: `
        <p>备份里包含 <strong>${incoming.banks.length}</strong> 个题库（<strong>${questionCount}</strong> 道题）、<strong>${incoming.history.length}</strong> 条刷题回顾和 <strong>${activeWrong}</strong> 道待巩固错题${incoming.activeSession ? "，以及一组未完成的练习" : ""}。</p>
        <div class="confirm-warning danger">恢复后会用这份备份替换当前浏览器里的全部拾题数据，且无法撤销。当前数据不会自动合并。</div>
      `,
      confirmLabel: "恢复备份",
      confirmClass: "btn-danger",
      cancelLabel: "取消",
      onConfirm: async () => {
        state = incoming;
        repairStateAfterLoad();
        await persist();
        renderApp();
        scrollTop();
        showToast("备份已恢复。", "success");
      },
    });
  }

  // ------------------------------------------------------------------------
  // Toast
  // ------------------------------------------------------------------------

  function showToast(message, tone = "success", duration = 3000) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    const toast = document.createElement("div");
    toast.className =
      "toast" +
      (tone === "error"
        ? " toast-error"
        : tone === "info"
          ? " toast-info"
          : "");
    const iconName =
      tone === "error" ? "alert" : tone === "info" ? "info" : "check";
    const mark = document.createElement("span");
    mark.innerHTML = icon(iconName);
    if (mark.firstElementChild) toast.appendChild(mark.firstElementChild);
    const text = document.createElement("span");
    text.textContent = message;
    toast.appendChild(text);
    root.appendChild(toast);
    while (root.children.length > 3) root.firstElementChild.remove();
    setTimeout(() => {
      toast.classList.add("is-leaving");
      setTimeout(() => toast.remove(), 230);
    }, duration);
  }

  // ------------------------------------------------------------------------
  // Event handlers
  // ------------------------------------------------------------------------

  function selectedOptionValue(live, value) {
    const active = state.activeSession;
    if (!active || active.phase !== "answering") return;
    const type = live.question.type;
    if (!["single", "multiple", "truefalse"].includes(type)) return;
    if (type === "single" || type === "truefalse") {
      active.drafts[live.key] = [value];
    } else {
      const current = draftFor(live, active);
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : current.concat(value);
      next.sort((a, b) => letterIndex(a) - letterIndex(b));
      active.drafts[live.key] = next;
    }
    persist();
    renderApp();
  }

  async function handleAction(action, target) {
    switch (action) {
      case "open-import":
        openImportModal("upload");
        break;
      case "open-format":
        openImportModal("guide");
        break;
      case "import-tab": {
        if (!importDraft) break;
        const nextTab = target.dataset.tab;
        if (!["upload", "paste", "guide"].includes(nextTab)) break;
        const pasteText = $("#import-paste-text");
        if (pasteText) importDraft.sourceText = pasteText.value;
        if (nextTab !== importDraft.tab) {
          importDraft.tab = nextTab;
          importDraft.step = "input";
          importDraft.parsed = null;
          importDraft.loading = false;
          importDraft.error = null;
        }
        renderImportModal();
        break;
      }
      case "pick-bank-file": {
        const input = $("#bank-file-input");
        if (input) input.click();
        break;
      }
      case "download-template":
        downloadTemplate(target.dataset.format === "json" ? "json" : "csv");
        break;
      case "import-back":
        if (importDraft) {
          importDraft.step = "input";
          importDraft.parsed = null;
          importDraft.error = null;
          renderImportModal();
        }
        break;
      case "parse-paste": {
        if (!importDraft) break;
        const textarea = $("#import-paste-text");
        const nameInput = $("#import-paste-name");
        importDraft.sourceText = textarea ? textarea.value : "";
        importDraft.bankName = nameInput
          ? nameInput.value.trim().slice(0, 60)
          : "";
        if (!importDraft.sourceText.trim()) {
          importDraft.error =
            "请先粘贴 JSON 或 CSV 内容，再点击「解析并预览」。";
          renderImportModal();
          break;
        }
        const parsed = parseBankText(importDraft.sourceText, {
          defaultName: importDraft.bankName || "粘贴的题库",
        });
        importDraft.error = null;
        importDraft.parsed = parsed;
        importDraft.step = "preview";
        importDraft.bankName = parsed.fatal
          ? importDraft.bankName || "粘贴的题库"
          : importDraft.bankName || parsed.defaultName || "粘贴的题库";
        renderImportModal();
        break;
      }
      case "confirm-import":
        confirmImport();
        break;
      case "close-modal":
        closeModal(true);
        break;
      case "confirm-modal-action": {
        const handler =
          modalState && typeof modalState.onConfirm === "function"
            ? modalState.onConfirm
            : null;
        if (!handler) break;
        closeModal(false);
        await handler();
        break;
      }
      case "continue-active":
        closeModal(false);
        navigate("#/practice");
        break;
      case "set-count": {
        const count = target.dataset.count;
        if (!COUNT_OPTIONS.some((option) => option.value === count)) break;
        state.prefs.practiceCount = count;
        persist();
        renderApp();
        break;
      }
      case "start-random": {
        if (state.activeSession) {
          navigate("#/practice");
          break;
        }
        const scopeSelect = $("#practice-scope");
        const scope =
          scopeSelect &&
          scopeSelect.value !== "all" &&
          getBank(scopeSelect.value)
            ? scopeSelect.value
            : "all";
        const banks =
          scope === "all"
            ? state.banks
            : state.banks.filter((bank) => bank.id === scope);
        const pool = collectPool(banks.map((bank) => bank.id));
        if (!pool.length) {
          showToast("所选范围里没有题目。", "info");
          break;
        }
        const chosen = state.prefs.practiceCount;
        const numeric =
          chosen === "all"
            ? pool.length
            : Math.max(1, parseInt(chosen, 10) || 10);
        const count = Math.min(numeric, pool.length);
        const scopeLabel =
          scope === "all"
            ? `全部题库 · 随机 ${count} 题`
            : `${banks[0].name} · 随机 ${count} 题`;
        await createSession(
          "random",
          shuffled(pool).slice(0, count),
          scopeLabel,
        );
        break;
      }
      case "select-option": {
        const live = getCurrentLive();
        if (live) selectedOptionValue(live, target.dataset.value || "");
        break;
      }
      case "submit-answer":
        await submitCurrentAnswer();
        break;
      case "next-question":
        await nextOrFinish();
        break;
      case "end-session":
        openEndSessionModal();
        break;
      case "set-wrong-tab": {
        const tab = target.dataset.tab === "mastered" ? "mastered" : "active";
        ui.wrongTab = tab;
        ui.wrongExpanded.clear();
        renderApp();
        break;
      }
      case "toggle-wrong-detail": {
        const key = target.dataset.key;
        if (!key) break;
        if (ui.wrongExpanded.has(key)) ui.wrongExpanded.delete(key);
        else ui.wrongExpanded.add(key);
        renderApp();
        break;
      }
      case "master-wrong": {
        const entry = getWrongEntryByKey(target.dataset.key);
        if (!entry) break;
        entry.status = "mastered";
        entry.masteredAt = Date.now();
        await persist();
        renderApp();
        showToast("已标为已掌握，可以在「已掌握」里找到它。", "success");
        break;
      }
      case "reopen-wrong": {
        const entry = getWrongEntryByKey(target.dataset.key);
        if (!entry) break;
        entry.status = "active";
        entry.stage = 0;
        entry.due = 0;
        entry.masteredAt = null;
        await persist();
        ui.wrongTab = "active";
        renderApp();
        showToast("已重新加入「待巩固」。", "success");
        break;
      }
      case "remove-wrong": {
        const entry = getWrongEntryByKey(target.dataset.key);
        if (!entry) break;
        const live = getQuestion(entry.bankId, entry.questionId);
        openConfirm({
          title: "把它移出错题本？",
          subtitle: "之后不会再出现在错题重练里",
          iconName: "trash",
          iconTone: "danger",
          bodyHtml: `
            <p>将把「<strong>${esc(live ? live.question.stem.slice(0, 70) : "这道题")}${live && live.question.stem.length > 70 ? "…" : ""}</strong>」移出错题本。</p>
            <div class="confirm-warning">不会删除题库里的这道题，也不会影响刷题回顾。</div>
          `,
          confirmLabel: "移出错题本",
          confirmClass: "btn-danger",
          cancelLabel: "取消",
          onConfirm: async () => {
            state.wrongBook = state.wrongBook.filter(
              (item) => item.id !== entry.id,
            );
            await persist();
            ui.wrongExpanded.delete(entry.id);
            renderApp();
            showToast("已移出错题本。", "success");
          },
        });
        break;
      }
      case "practice-wrong": {
        const entry = getWrongEntryByKey(target.dataset.key);
        if (!entry) break;
        const live = getQuestion(entry.bankId, entry.questionId);
        if (!live) {
          showToast("这道题所在的题库已不存在。", "error");
          break;
        }
        startSessionWithGuard(
          "wrong",
          [{ bankId: live.bankId, questionId: live.question.id }],
          "错题重练 · 单题",
        );
        break;
      }
      case "start-wrong": {
        const entries = getLiveWrongEntries("active");
        if (!entries.length) {
          showToast("现在没有待巩固的错题。", "info");
          break;
        }
        const pool = shuffled(entries).map((entry) => ({
          bankId: entry.bankId,
          questionId: entry.questionId,
        }));
        startSessionWithGuard(
          "wrong",
          pool,
          `错题重练 · 随机 ${pool.length} 题`,
        );
        break;
      }
      case "set-review-filter": {
        const filter = target.dataset.filter;
        reviewFilter = ["all", "correct", "wrong"].includes(filter)
          ? filter
          : "all";
        renderApp();
        break;
      }
      case "delete-history":
        requestDeleteHistory(target.dataset.id || "");
        break;
      case "start-bank-practice": {
        const bank = getBank(target.dataset.bankId || "");
        if (!bank) break;
        state.prefs.lastScope = bank.id;
        persist();
        if (state.activeSession) {
          showToast("先完成当前练习；结束后，这个题库会被选中。", "info", 3600);
        }
        navigate("#/practice");
        break;
      }
      case "rename-bank":
        openRenameBankModal(target.dataset.bankId || "");
        break;
      case "confirm-rename-bank":
        confirmRenameBank();
        break;
      case "delete-bank":
        requestDeleteBank(target.dataset.bankId || "");
        break;
      case "export-backup":
        exportBackup();
        break;
      case "import-backup": {
        const input = $("#backup-file-input");
        if (input) {
          input.value = "";
          input.click();
        }
        break;
      }
      default:
        break;
    }
  }

  function bindEvents() {
    document.addEventListener("click", (event) => {
      const target =
        event.target instanceof Element
          ? event.target.closest("[data-action]")
          : null;
      if (!target) return;
      const action = target.dataset.action;
      if (!action) return;
      if (target.tagName === "A") event.preventDefault();
      Promise.resolve(handleAction(action, target)).catch((error) => {
        console.error(error);
        showToast("操作没有完成，请再试一次。", "error");
      });
    });

    document.addEventListener("input", (event) => {
      const element = event.target;
      if (!(element instanceof HTMLElement)) return;
      if (element.matches("[data-draft-input]")) {
        const active = state.activeSession;
        const live = getCurrentLive();
        if (!active || !live || active.phase !== "answering") return;
        active.drafts[live.key] = element.value;
        persist();
        const button = $('[data-action="submit-answer"]');
        if (button)
          button.disabled = !canSubmitDraft(live.question, element.value);
        return;
      }
      if (element.matches("[data-import-name]") && importDraft) {
        importDraft.bankName = element.value.slice(0, 60);
        return;
      }
      if (element.matches("[data-import-paste]") && importDraft) {
        importDraft.sourceText = element.value;
      }
    });

    document.addEventListener("change", (event) => {
      const element = event.target;
      if (!(element instanceof HTMLElement)) return;
      if (
        element.id === "practice-scope" &&
        element instanceof HTMLSelectElement
      ) {
        const value = element.value;
        state.prefs.lastScope =
          value !== "all" && getBank(value) ? value : "all";
        persist();
        renderApp();
        return;
      }
      if (
        element.id === "bank-file-input" &&
        element instanceof HTMLInputElement
      ) {
        const file = element.files && element.files[0];
        element.value = "";
        if (file) handleBankFile(file);
        return;
      }
      if (
        element.id === "backup-file-input" &&
        element instanceof HTMLInputElement
      ) {
        const file = element.files && element.files[0];
        element.value = "";
        if (file)
          handleBackupFile(file).catch((error) => {
            console.error(error);
            showToast("恢复备份时出错，请检查文件。", "error");
          });
      }
    });

    document.addEventListener("keydown", (event) => {
      if (state.activeSession?.study && !modalState) return;
      if (modalState) {
        if (event.key === "Escape") {
          event.preventDefault();
          closeModal(true);
          return;
        }
        if (event.key === "Tab") {
          trapModalFocus(event);
          return;
        }
        if (
          event.key === "Enter" &&
          event.target instanceof HTMLElement &&
          event.target.id === "rename-bank-input"
        ) {
          event.preventDefault();
          confirmRenameBank();
          return;
        }
        if (
          event.key === "Enter" &&
          event.target instanceof HTMLTextAreaElement &&
          event.target.id === "import-paste-text" &&
          (event.ctrlKey || event.metaKey)
        ) {
          event.preventDefault();
          const button = $('[data-action="parse-paste"]');
          if (button) button.click();
        }
        return;
      }

      const target = event.target instanceof HTMLElement ? event.target : null;
      const typing =
        !!target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);
      const active = state.activeSession;
      if (!active || parseRoute().name !== "practice") return;

      if (typing) {
        if (
          target &&
          target.matches("[data-draft-input]") &&
          event.key === "Enter" &&
          !event.isComposing
        ) {
          event.preventDefault();
          if (active.phase === "answering") submitCurrentAnswer();
          else nextOrFinish();
        }
        return;
      }

      if (event.key === "Enter") {
        if (target && target.closest("button, a, input, textarea, select"))
          return;
        event.preventDefault();
        if (active.phase === "answering") submitCurrentAnswer();
        else nextOrFinish();
        return;
      }

      if (
        active.phase !== "answering" ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      )
        return;
      const live = getCurrentLive();
      if (!live) return;
      const key = event.key.toLowerCase();
      let index = -1;
      if (/^[a-h]$/.test(key)) index = key.charCodeAt(0) - 97;
      else if (/^[1-8]$/.test(key)) index = Number(key) - 1;
      if (index < 0) return;
      if (
        live.question.type === "single" ||
        live.question.type === "multiple"
      ) {
        if (index < live.question.options.length) {
          event.preventDefault();
          selectedOptionValue(live, letterFor(index));
        }
      } else if (live.question.type === "truefalse" && index < 2) {
        event.preventDefault();
        selectedOptionValue(live, index === 0 ? "对" : "错");
      }
    });

    window.addEventListener("hashchange", () => {
      ui.wrongTab = "active";
      ui.wrongExpanded = new Set();
      reviewFilter = "all";
      renderApp({ scroll: true });
    });

    document.addEventListener("dragover", (event) => {
      const zone =
        event.target instanceof Element
          ? event.target.closest("#bank-dropzone")
          : null;
      if (!zone) return;
      event.preventDefault();
      zone.classList.add("is-dragging");
      if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
    });

    document.addEventListener("dragleave", (event) => {
      const zone =
        event.target instanceof Element
          ? event.target.closest("#bank-dropzone")
          : null;
      if (!zone) return;
      if (!event.relatedTarget || !zone.contains(event.relatedTarget))
        zone.classList.remove("is-dragging");
    });

    document.addEventListener("drop", (event) => {
      const zone =
        event.target instanceof Element
          ? event.target.closest("#bank-dropzone")
          : null;
      if (!zone) return;
      event.preventDefault();
      zone.classList.remove("is-dragging");
      const file =
        event.dataTransfer &&
        event.dataTransfer.files &&
        event.dataTransfer.files[0];
      if (file) handleBankFile(file);
    });
  }

  // ------------------------------------------------------------------------
  // Init
  // ------------------------------------------------------------------------

  async function init() {
    bindEvents();
    window.addEventListener("pagehide", () => {
      // LocalStorage is written synchronously on every change; IndexedDB writes are already queued.
      void saveChain.catch(() => undefined);
    });
    await loadStateFromStorage();
    if (!location.hash || location.hash === "#" || location.hash === "#/") {
      try {
        history.replaceState(null, "", "#/practice");
      } catch (_) {
        location.hash = "#/practice";
      }
    }
    renderApp();
    setSaveStatus("saved");
  }

  const prefs = () => (state.prefs.study ||= {});
  const allQuestions = () => state.banks.flatMap((b) => b.questions);
  const picture = (v) =>
    typeof v === "string" &&
    /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(v)
      ? v
      : "";
  const illustration = (q) =>
    picture(q.image)
      ? `<img class="diagram" alt="题目配图" src="${q.image}">`
      : "";
  function extraFields(r) {
    return {
      category: scalarText(r.category || r.大类).slice(0, 40) || "未分类",
      image: picture(r.image || r.图片),
      note: scalarText(r.note),
      star: !!r.star,
    };
  }
  const intervals = () =>
    Array.isArray(prefs().times) && prefs().times.length === 5
      ? prefs().times
      : [10, 1440, 4320, 10080, 21600];
  function advance(e, t) {
    if (!e || e.due > t) return;
    e.stage = (e.stage || 0) + 1;
    e.lastCorrectAt = t;
    if (e.stage >= 5) {
      e.status = "mastered";
      e.masteredAt = t;
    } else e.due = t + intervals()[e.stage] * 60000;
  }
  function math(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT),
      nodes = [];
    while (walker.nextNode())
      if (
        walker.currentNode.data.includes("$") &&
        !walker.currentNode.parentElement.closest(
          "textarea,option,script,style,.katex",
        )
      )
        nodes.push(walker.currentNode);
    for (const node of nodes) {
      const parts = node.data.split(/(\$[^$\n]+\$)/g);
      if (parts.length > 1)
        node.replaceWith(
          ...parts.map((p, i) => {
            if (!(i % 2)) return p;
            const span = document.createElement("span");
            try {
              StudyLib.katex.render(p.slice(1, -1), span, {
                throwOnError: false,
                output: "mathml",
                maxSize: 10,
                maxExpand: 300,
              });
            } catch {
              span.textContent = p;
            }
            return span;
          }),
        );
    }
  }
  function blockText(text) {
    return JSON.stringify(
      text.split(/\n(?=题(?:目|干)[：:])/).map((block) => {
        const row = {};
        let key = "";
        for (const line of block.split(/\r?\n/)) {
          const m = line
            .trim()
            .match(/^(题干|题目|题型|答案|选项|解析|标签|大类)[：:]\s*(.*)$/);
          if (m) {
            key = m[1];
            row[key] = m[2];
          } else if (key && line.trim()) row[key] += "\n" + line.trim();
        }
        return row;
      }),
    );
  }
  async function fileText(buffer, ext) {
    const csv = (rows) =>
      rows
        .map((row) =>
          row
            .map((x) => '"' + String(x ?? "").replaceAll('"', '""') + '"')
            .join(","),
        )
        .join("\n");
    if (ext === "xlsx") return csv(await StudyLib.readSheet(buffer, 1));
    if (ext !== "docx") return decodeBytes(buffer);
    const bytes = StudyLib.unzipSync(new Uint8Array(buffer), {
      filter: (f) =>
        f.name === "word/document.xml" && f.originalSize < 30000000,
    })["word/document.xml"];
    if (!bytes) throw Error("无正文");
    const xml = new DOMParser().parseFromString(
      new TextDecoder().decode(bytes),
      "application/xml",
    );
    const elements = (n, k) => Array.from(n.getElementsByTagNameNS("*", k));
    const value = (n) =>
      elements(n, "t")
        .map((t) => t.textContent)
        .join("");
    const rows = elements(xml, "tr");
    return rows.length
      ? csv(rows.map((r) => elements(r, "tc").map(value)))
      : elements(xml, "p").map(value).join("\n");
  }
  const btn = (k, label, v = "", primary = false) =>
    `<button type="button" class="${primary ? "solid" : ""}" data-study="${k}" data-value="${esc(v)}">${esc(label)}</button>`;
  const opt = (v, t = v, sel = false) =>
    `<option value="${esc(v)}" ${sel ? "selected" : ""}>${esc(t)}</option>`;
  const categories = () => [...new Set(allQuestions().map((q) => q.category))];
  function categoryInput(id, v = "", label = "大类") {
    return `<label>${label}<input class="input" id="${id}" maxlength="40" list="${id}List" value="${esc(v)}" placeholder="如 高等数学"></label><datalist id="${id}List">${categories()
      .map((c) => opt(c))
      .join("")}</datalist>`;
  }
  function applyTheme() {
    document.documentElement.classList.toggle("night", !!prefs().night);
    document.documentElement.style.setProperty(
      "--reading",
      Number(prefs().font || 20) + "px",
    );
  }
  const records = () => state.history.flatMap((h) => h.items);
  const dueNow = () =>
    state.wrongBook.filter(
      (e) => e.status === "active" && !(e.due > Date.now()),
    );
  function dashboard() {
    const rows = records(),
      days = new Map(),
      rates = new Map(),
      weak = new Map(),
      done = new Set();
    const day = (d) => new Date(d).toLocaleDateString("sv-SE");
    const add = (m, k, ok) => {
      const a = m.get(k) || [0, 0];
      a[0] += Number(ok);
      a[1]++;
      m.set(k, a);
    };
    for (const r of rows) {
      if (r.userAnswer[0] === "（未作答）") continue;
      const date = day(r.answeredAt);
      days.set(date, (days.get(date) || 0) + 1);
      done.add(r.questionId);
      add(rates, typeLabel(r.question.type), r.isCorrect);
      for (const tag of r.question.tags) add(weak, tag, r.isCorrect);
    }
    const today = days.get(day(Date.now())) || 0,
      goal = Number(prefs().goal) || 30;
    const ago = (i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return day(d);
    };
    let streak = 0;
    while (days.has(ago(streak))) streak++;
    const qs = allQuestions(),
      n = qs.filter((q) => done.has(q.id)).length;
    const stats = (m) =>
      [...m]
        .sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])
        .slice(0, 6)
        .map(
          ([k, [c, t]]) =>
            `${esc(k)} ${Math.round((100 * c) / t)}%（${c}/${t}）`,
        )
        .join(" · ") || "暂无记录";
    return `<section class="sx panel dash"><div class="lineup"><strong>今日 ${today} / ${goal} 题</strong><span>连续 ${streak} 天</span><span>已练 ${n} / ${qs.length} 题</span><span>累计 ${Math.floor((Number(prefs().seconds) || 0) / 60)} 分钟</span>${btn("due", "到期复习 · " + dueNow().length, "", true)}${btn("theme", prefs().night ? "浅色" : "深色")}</div>
 <progress value="${today}" max="${goal}"></progress><details><summary>学习日历与薄弱点 · 目标与复习设置</summary>
 近 35 天 · 从左至右，颜色越深答题越多<div class="heat">${Array.from(
   { length: 35 },
   (_, i) => {
     const d = ago(34 - i),
       t = days.get(d) || 0;
     return `<i title="${d} · ${t}题" style="opacity:${t ? Math.min(1, 0.32 + t / goal) : 0.09}"></i>`;
   },
 ).join("")}</div>
 <p>题型正确率　${stats(rates)}</p><p>薄弱标签　${stats(weak)}</p>
 <div class="lineup"><label>每日目标<input id="goal" type="number" min="1" value="${goal}"></label><label>复习间隔（5 个分钟数）<input id="times" value="${esc(intervals().join(","))}"></label>${btn("settings", "保存设置")}</div></details></section>`;
  }
  const modes = [
    "随机刷题",
    "顺序刷题",
    "专项练习",
    "未做题",
    "我的收藏",
    "背题模式",
    "模拟考试",
    "到期复习",
  ];
  const typeOptions = (v) =>
    Object.keys(TYPE_META)
      .map((t) => opt(t, typeLabel(t), t === v))
      .join("");
  function planner() {
    const tags = [...new Set(allQuestions().flatMap((q) => q.tags))];
    return `<div class="sx" id="planner"><strong>选择大类 · 可多选</strong><div class="lineup">${btn("all", "全部大类")}${categories()
      .map(
        (c) =>
          `<label class="pill"><input type="checkbox" name="cat" value="${esc(c)}">${esc(c)}</label>`,
      )
      .join("")}</div>
 <div class="pairs"><label>题库<select id="pool">${opt("all", "全部题库")}${state.banks.map((b) => opt(b.id, b.name, b.id === state.prefs.lastScope)).join("")}</select></label>
 <label>模式<select id="mode">${modes.map((m) => opt(m)).join("")}</select></label>
 <label>题型<select id="kind">${opt("", "全部题型")}${typeOptions()}</select></label>
 <label>标签 / 章节<select id="tag">${opt("", "全部标签")}${tags.map((t) => opt(t)).join("")}</select></label>
 <label>题量（0 为全部）<input id="amount" type="number" min="0" value="10"></label>
 <label id="duration" hidden>考试时长（分钟）<input id="mins" type="number" min="1" max="600" value="45"></label></div>
 <div class="lineup"><label><input type="checkbox" id="mix"> 选项乱序</label><label><input type="checkbox" id="auto" ${prefs().auto ? "checked" : ""}> 答对自动下一题</label></div>
 <p id="scopeSummary">全部大类 · ${allQuestions().length} 道候选题</p>${btn("launch", "开始练习", "", true)}</div>`;
  }
  function selection() {
    const cats = $$('input[name="cat"]:checked').map((e) => e.value),
      mode = $("#mode").value;
    const seen = new Set(
        records()
          .filter((r) => r.userAnswer[0] !== "（未作答）")
          .map((r) => r.questionId),
      ),
      due = new Set(dueNow().map((e) => e.questionId));
    const refs = [];
    for (const b of state.banks) {
      if ($("#pool").value !== "all" && $("#pool").value !== b.id) continue;
      for (const q of b.questions) {
        if (
          (cats.length && !cats.includes(q.category)) ||
          ($("#kind").value && $("#kind").value !== q.type) ||
          ($("#tag").value && !q.tags.includes($("#tag").value))
        )
          continue;
        if (
          (mode === modes[3] && seen.has(q.id)) ||
          (mode === modes[4] && !q.star) ||
          (mode === modes[7] && !due.has(q.id))
        )
          continue;
        refs.push({ bankId: b.id, questionId: q.id });
      }
    }
    const scope = cats.join("、") || "全部大类";
    $("#duration").hidden = mode !== modes[6];
    $("#scopeSummary").textContent = scope + " · " + refs.length + " 道候选题";
    return { refs, scope, mode };
  }
  document.addEventListener("change", (e) => {
    if (e.target.closest("#planner")) selection();
  });

  function newStudy(refs, setup, source = state) {
    const byId = new Map(
      source.banks.flatMap((b) => b.questions.map((q) => [q.id, q])),
    );
    return {
      mode: setup.mode || modes[0],
      deadline:
        setup.mode === modes[6] ? Date.now() + setup.minutes * 60000 : 0,
      index: 0,
      results: {},
      orders: refs.map((r) => {
        const order = byId
          .get(r.questionId)
          .options.map((_, i) => letterFor(i));
        return setup.mix ? shuffled(order) : order;
      }),
    };
  }
  function restoreStudy(raw, refs, next) {
    const x = raw.study;
    if (!isPlainObject(x)) return {};
    const study = newStudy(
      refs,
      { mode: modes.includes(x.mode) ? x.mode : modes[0] },
      next,
    );
    study.index = Math.max(
      0,
      Math.min(refs.length - 1, Math.floor(+x.index || 0)),
    );
    study.deadline = Number(x.deadline) || 0;
    study.grading = !!x.grading;
    refs.forEach((ref, i) => {
      const order = x.orders?.[i];
      if (
        Array.isArray(order) &&
        order.slice().sort().join() === study.orders[i].join()
      )
        study.orders[i] = order;
      const r = x.results?.[i];
      if (r && typeof r.isCorrect === "boolean")
        study.results[i] = {
          isCorrect: r.isCorrect,
          answeredAt: Number(r.answeredAt) || Date.now(),
        };
    });
    return { study };
  }
  const subjective = (q) => ["essay", "term"].includes(q.type);
  function response(a, i) {
    const ref = a.questionRefs[i],
      d = a.drafts[refKey(ref.bankId, ref.questionId)];
    return Array.isArray(d)
      ? d.map(String)
      : typeof d === "string" && d.trim()
        ? [d.trim()]
        : [];
  }
  function grade(i, manual) {
    const a = state.activeSession,
      x = a.study,
      live = getLiveRef(a.questionRefs[i]),
      q = live.question,
      ans = response(a, i);
    if (x.results[i]) return;
    const ok = !!ans.length && (subjective(q) ? !!manual : checkAnswer(q, ans)),
      now = Date.now();
    x.results[i] = { isCorrect: ok, answeredAt: now };
    if (!ok) markWrong(live, ans, now);
    else if (a.kind === "wrong") advance(getWrongEntryByKey(live.key), now);
  }
  function finish(exam = false) {
    const a = state.activeSession,
      x = a.study;
    if (exam) {
      x.grading = true;
      a.questionRefs.forEach((r, i) => {
        if (!subjective(getLiveRef(r).question) || !response(a, i).length)
          grade(i);
      });
      const next = a.questionRefs.findIndex((_, i) => !x.results[i]);
      if (next >= 0) {
        x.index = next;
        refresh();
        return;
      }
    }
    a.answers = a.questionRefs.flatMap((ref, i) => {
      if (!x.results[i]) return [];
      const live = getLiveRef(ref),
        ans = response(a, i);
      return [
        {
          ...ref,
          bankName: live.bankName,
          question: snapshotQuestion(live.question),
          userAnswer: ans.length ? ans : ["（未作答）"],
          ...x.results[i],
        },
      ];
    });
    const record = archiveActiveSession("partial");
    persist();
    if (record) navigate("#/review/" + record.id);
    else renderApp();
  }
  function studyView() {
    const a = state.activeSession,
      x = a.study,
      i = x.index,
      live = getLiveRef(a.questionRefs[i]),
      q = live.question,
      n = a.questionRefs.length;
    const ans = response(a, i),
      r = x.results[i],
      exam = x.mode === modes[6],
      read = x.mode === modes[5],
      locked = r || x.grading || read || x.reveal;
    const order = x.orders[i],
      values = q.type === "truefalse" ? ["对", "错"] : order;
    const choices = values
      .map((v, j) => {
        const text = order.length
          ? letterFor(j) + ". " + q.options[letterIndex(v)]
          : v;
        return `<button data-study="pick" data-value="${esc(v)}" aria-pressed="${ans.includes(v)}" ${locked ? "disabled" : ""} class="answer ${locked && q.answer.includes(v) ? "right" : r && ans.includes(v) ? "miss" : ""} ${ans.includes(v) ? "chosen" : ""}">${esc(text)}${locked && q.answer.includes(v) ? " ✓" : ""}</button>`;
      })
      .join("");
    const solution = order.length
      ? order
          .map((v, j) =>
            q.answer.includes(v)
              ? letterFor(j) + ". " + q.options[letterIndex(v)]
              : "",
          )
          .filter(Boolean)
          .join("；")
      : answerText(q, q.answer);
    const self = subjective(q) && (x.reveal || x.grading) && !r && !read;
    return `<section class="sx panel session"><div class="lineup"><strong>${esc(a.scopeLabel)}</strong><b>${i + 1} / ${n}</b>${exam && !x.grading ? '<b id="clock"></b>' : ""}${btn("theme", prefs().night ? "浅色" : "深色")}${btn("font", "A−", -2)}${btn("font", "A+", 2)}${btn("star", q.star ? "★ 已收藏" : "☆ 收藏")}</div>
 <progress max="${n}" value="${i + 1}"></progress>
 <p>${esc([live.bankName, q.category, typeLabel(q.type), ...q.tags].join("　/　"))}</p>
 <h2>${esc(q.stem)}</h2>${illustration(q)}
 ${choices || `<textarea id="written" placeholder="写下你的答案" ${locked ? "readonly" : ""}>${esc(ans[0] || "")}</textarea>`}
 ${locked ? `<div role="status" class="solution ${r && !r.isCorrect ? "miss" : ""}"><strong>${r ? (r.isCorrect ? "回答正确" : "⚠ 回答有误") : self ? "请对照参考答案自评" : "参考答案"}</strong><p>${r ? (subjective(q) ? "参考答案：" : "正确答案：") : ""}${esc(q.type === "truefalse" ? q.answer[0] : solution)}</p>${esc(q.explanation)}</div>` : ""}
 <div class="lineup">${
   self
     ? btn("evaluate", "未掌握", "no") + btn("evaluate", "答对了", "yes", true)
     : (i ? btn("jump", "上一题", i - 1) : "") +
       (!exam && !read && !locked
         ? btn("submit", subjective(q) ? "查看参考答案" : "提交答案", "", true)
         : "") +
       (i < n - 1 ? btn("jump", "下一题", i + 1, !!locked) : "") +
       btn(
         "finish",
         exam ? "交卷" : read ? "结束背题" : "结束练习",
         "",
         i === n - 1 && !!locked,
       )
 }</div>
 ${exam ? "" : `<details ${q.note ? "open" : ""}><summary>个人笔记</summary><textarea id="memo" placeholder="记录解题思路">${esc(q.note)}</textarea></details>`}
 ${self ? "" : `<details ${x.card ? "open" : ""} id="card"><summary>答题卡 · 已${exam ? "填写" : "提交"} ${exam ? a.questionRefs.filter((_, j) => response(a, j).length).length : Object.keys(x.results).length} / ${n}</summary><div class="lineup">${a.questionRefs.map((_, j) => btn("jump", (x.results[j] ? "✓ " : response(a, j).length ? "• " : "") + (j + 1), j, i === j)).join("")}</div></details>`}
 </section>`;
  }
  function refresh() {
    persist();
    renderApp();
    tick();
  }
  function tick() {
    const a = state.activeSession,
      x = a?.study;
    if (!x || !x.deadline || x.grading) return;
    const left = Math.ceil((x.deadline - Date.now()) / 1000);
    if (left <= 0) {
      finish(true);
      return;
    }
    if ($("#clock"))
      $("#clock").textContent =
        "剩余 " + Math.floor(left / 60) + ":" + pad2(left % 60);
  }
  let seconds = 0;
  setInterval(() => {
    tick();
    if (
      document.visibilityState === "visible" &&
      $(".session") &&
      state.activeSession?.study
    ) {
      prefs().seconds = (Number(prefs().seconds) || 0) + 1;
      if (++seconds % 30 === 0) persist();
    }
  }, 1000);
  document.addEventListener("input", ({ target: t }) => {
    if (t.id === "searchQuestions") {
      listQuestions();
      return;
    }
    if (!["written", "memo"].includes(t.id)) return;
    const a = state.activeSession,
      l = getLiveRef(a.questionRefs[a.study.index]);
    if (t.id === "memo") l.question.note = t.value;
    else if (!a.study.results[a.study.index] && !a.study.grading)
      a.drafts[l.key] = t.value;
    persist();
  });
  async function action(k, v) {
    const a = state.activeSession,
      x = a?.study,
      i = x?.index,
      l = x && getLiveRef(a.questionRefs[i]),
      q = l?.question;
    if (k === "theme") {
      prefs().night = !prefs().night;
      applyTheme();
      persist();
      document
        .querySelectorAll('[data-study="theme"]')
        .forEach((b) => (b.textContent = prefs().night ? "浅色" : "深色"));
      return;
    }
    if (k === "settings") {
      const times = $("#times").value.split(/[,，]/).map(Number),
        goal = +$("#goal").value;
      if (
        times.length !== 5 ||
        times.some((t) => !(t > 0 && t <= 525600)) ||
        !Number.isInteger(goal) ||
        goal < 1
      )
        return alert("请填写正整数目标与五个有效的间隔分钟数");
      Object.assign(prefs(), { times, goal });
      refresh();
      return;
    }
    if (k === "all") {
      $$('input[name="cat"]').forEach((c) => (c.checked = false));
      selection();
      return;
    }
    if (k === "due") {
      if (!dueNow().length) return showToast("暂无到期错题", "info");
      return createSession("wrong", dueNow(), "到期复习", { mode: modes[7] });
    }
    if (k === "launch") {
      const { refs, mode, scope } = selection(),
        count = +$("#amount").value,
        minutes = +$("#mins").value;
      if (
        !Number.isInteger(count) ||
        count < 0 ||
        (mode === modes[6] && !(minutes >= 1 && minutes <= 600))
      )
        return alert("请检查题量或考试时长");
      prefs().auto = $("#auto").checked;
      const pool = [modes[1], modes[5]].includes(mode) ? refs : shuffled(refs);
      return createSession(
        mode === modes[7] ? "wrong" : "random",
        pool.slice(0, count || pool.length),
        scope + " · " + mode,
        { mode, minutes, mix: $("#mix").checked },
      );
    }
    if (!x || !$(".session")) return manage(k, v);
    if (x.deadline && !x.grading && Date.now() >= x.deadline) return tick();
    x.card = !!$("#card")?.open;
    if (k === "font") {
      prefs().font = Math.min(
        34,
        Math.max(16, Number(prefs().font || 20) + Number(v)),
      );
    }
    if (k === "star") q.star = !q.star;
    if (k === "pick") {
      const ans = response(a, i);
      a.drafts[l.key] =
        q.type === "multiple"
          ? ans.includes(v)
            ? ans.filter((z) => z !== v)
            : [...ans, v]
          : [v];
    }
    if (k === "jump") {
      x.index = +v;
      x.reveal = false;
    }
    if (k === "finish") {
      const exam = x.mode === modes[6],
        pending = a.questionRefs.filter((_, j) =>
          exam ? !response(a, j).length : !x.results[j],
        ).length;
      if (
        x.mode !== modes[5] &&
        pending &&
        !confirm(
          "还有 " +
            pending +
            " 题未提交。" +
            (exam ? "未答计错，确认交卷？" : "仅保存已提交题，确认结束？"),
        )
      )
        return;
      return finish(exam);
    }
    if (k === "submit" || k === "evaluate") {
      if (!response(a, i).length) return showToast("请先作答", "info");
      if (subjective(q) && k === "submit") {
        x.reveal = true;
        refresh();
        return;
      }
      grade(i, v === "yes");
      x.reveal = false;
      if (x.grading) return finish(true);
      if (
        prefs().auto &&
        x.results[i].isCorrect &&
        i < a.questionRefs.length - 1
      )
        setTimeout(() => {
          if (state.activeSession === a && x.index === i && $(".session")) {
            x.index++;
            refresh();
          }
        }, 1100);
    }
    refresh();
  }
  document.addEventListener("keydown", (e) => {
    if (
      !$(".session") ||
      modalState ||
      e.altKey ||
      e.metaKey ||
      e.ctrlKey ||
      e.target.closest("textarea,input,select,summary")
    )
      return;
    const key = e.key.toLowerCase();
    if (key === "enter" && !e.target.closest("button")) {
      const button =
        $('[data-study="submit"]') || $('.session .solid[data-study="jump"]');
      if (button) {
        e.preventDefault();
        button.click();
      }
    } else if (/^[1-8a-h]$/.test(key)) {
      const i = Number(key) ? Number(key) - 1 : key.charCodeAt(0) - 97;
      $$(".session .answer")[i]?.click();
    }
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-study]");
    if (!b) return;
    action(b.dataset.study, b.dataset.value).catch((err) => {
      console.error(err);
      alert("操作未完成，请检查输入");
    });
  });

  function bankTools(b) {
    return `<p>${esc([...new Set(b.questions.map((q) => q.category))].join(" · "))}</p><div class="lineup">${btn("manage", "管理题目", b.id)}${btn("export", "导出 JSON", b.id)}</div>`;
  }
  let bankEdit;
  function managerDialog() {
    return '<dialog class="sx" id="manager"></dialog>';
  }
  function duplicates() {
    const seen = new Set(),
      ids = new Set();
    for (const q of bankEdit.questions) {
      const key = JSON.stringify([
        q.type,
        q.stem.trim(),
        q.options,
        q.answer,
        q.image,
      ]);
      if (seen.has(key)) ids.add(q.id);
      else seen.add(key);
    }
    return ids;
  }
  function listQuestions() {
    const query = $("#searchQuestions").value.trim().toLowerCase(),
      dup = duplicates();
    $("#questionList").innerHTML =
      bankEdit.questions
        .filter((q) =>
          [q.category, q.stem, ...q.answer, ...q.options, ...q.tags]
            .join(" ")
            .toLowerCase()
            .includes(query),
        )
        .map(
          (q) =>
            `<div class="qrow"><label><input type="checkbox" name="qid" value="${q.id}" ${dup.has(q.id) ? "data-dup" : ""}>${dup.has(q.id) ? "（重复）" : ""}${esc(q.category)} · ${typeLabel(q.type)}　${esc(q.stem)}</label>${btn("edit", "编辑", q.id)}</div>`,
        )
        .join("") || "没有匹配题目";
  }
  function manager() {
    const el = $("#manager");
    el.innerHTML = `<div class="lineup"><h2>${esc(bankEdit.name)}</h2>${btn("close", "关闭")}${btn("add", "新增题目", "", true)}</div>
 <input id="searchQuestions" placeholder="搜索题干、答案、标签或大类">
 <div class="lineup">${btn("check", "全选当前结果")}${btn("dup", "勾选重复项 · " + duplicates().size)}${btn("delete", "删除所选")}</div>
 <div id="questionList"></div>
 <div class="pairs">${categoryInput("batch")}<label>标签（用 | 分隔）<input id="batchTags"></label></div>${btn("batch", "更新所选的非空字段")}
 <hr><div class="lineup"><select id="merge">${state.banks
   .filter((b) => b !== bankEdit)
   .map((b) => opt(b.id, b.name))
   .join("")}</select>${btn("merge", "与该库合并为新题库")}</div>`;
    listQuestions();
    if (!el.open) {
      el.oncancel = () => setTimeout(() => renderApp(), 0);
      el.showModal();
    }
  }
  function editor(q = {}) {
    $("#manager").innerHTML = `<h2>${q.id ? "编辑" : "新增"}题目</h2>
 <div class="pairs"><label>题型<select id="editType">${typeOptions(q.type)}</select></label>${categoryInput("editCat", q.category || bankEdit.questions[0]?.category)}</div>
 <label>题干 · 公式用 $ 包围<textarea id="stem">${esc(q.stem)}</textarea></label>
 ${illustration(q)}<label>配图（最多 1 MB）<input type="file" id="pic" accept="image/png,image/jpeg,image/webp,image/gif"></label><label><input type="checkbox" id="removePic">移除配图</label>
 <label>选择题选项，每行一个<textarea id="options">${esc(q.options?.join("\n"))}</textarea></label>
 <label>答案 · 多选用 A,C，填空的可接受答案用 | 分隔<textarea id="answer">${esc(q.answer?.join(q.type === "multiple" ? "," : "|"))}</textarea></label>
 <label>解析<textarea id="explanation">${esc(q.explanation)}</textarea></label>
 <label>标签<input id="tags" value="${esc(q.tags?.join("|"))}"></label>
 <div class="lineup">${btn("save", "保存题目", q.id, true)}${btn("back", "返回")}</div>`;
  }
  async function manage(k, v) {
    if (k === "export") {
      const b = getBank(v);
      downloadBlob(
        JSON.stringify({ name: b.name, questions: b.questions }, null, 2),
        b.name + ".json",
        "application/json",
      );
      return;
    }
    if (k === "manage") {
      if (state.activeSession?.questionRefs.some((ref) => ref.bankId === v))
        return alert("请先结束使用这个题库的练习");
      bankEdit = getBank(v);
      manager();
      return;
    }
    if (k === "close") {
      $("#manager").close();
      renderApp();
      return;
    }
    if (k === "back") return manager();
    const b = bankEdit,
      q = b.questions.find((z) => z.id === v);
    if (k === "add" || k === "edit") return editor(q);
    if (k === "dup" || k === "check") {
      const boxes = $$('input[name="qid"]'),
        select = !boxes.every((c) => c.checked);
      boxes.forEach(
        (c) => (c.checked = k === "dup" ? c.hasAttribute("data-dup") : select),
      );
      return;
    }
    const ids = new Set($$('input[name="qid"]:checked').map((c) => c.value));
    if (["delete", "batch"].includes(k) && !ids.size)
      return alert("请先勾选题目");
    if (k === "delete") {
      if (!confirm("删除所选 " + ids.size + " 道题及其关联错题记录？")) return;
      b.questions = b.questions.filter((z) => !ids.has(z.id));
      repairStateAfterLoad();
    }
    if (k === "batch") {
      const cat = $("#batch").value.trim(),
        tags = $("#batchTags").value.trim();
      for (const item of b.questions)
        if (ids.has(item.id)) {
          if (cat) item.category = cat;
          if (tags) item.tags = normalizeTags(tags);
        }
    }
    if (k === "merge") {
      const other = getBank($("#merge").value);
      if (!other) return alert("需要另一个题库");
      state.banks.push({
        id: uid("bank"),
        name: uniqueBankName(b.name + " + " + other.name),
        createdAt: Date.now(),
        updatedAt: Date.now(),
        questions: [...b.questions, ...other.questions].map((z) => ({
          ...z,
          id: uid("q"),
        })),
      });
      persist();
      renderApp();
      return;
    }
    if (k === "save") {
      const parsed = normalizeImportedQuestion({
        type: $("#editType").value,
        stem: $("#stem").value,
        options: $("#options")
          .value.split("\n")
          .filter((z) => z.trim()),
        answer: $("#answer").value,
        category: $("#editCat").value,
        explanation: $("#explanation").value,
        tags: $("#tags").value,
      });
      if (parsed.error) return alert(parsed.error);
      const z = parsed.question,
        file = $("#pic").files[0];
      z.image = $("#removePic").checked ? "" : q?.image || "";
      if (file) {
        if (file.size > 1048576) return alert("请选用 1 MB 以内的配图");
        z.image = picture(
          await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          }),
        );
        if (!z.image) return alert("图片格式不支持");
      }
      if (q) Object.assign(q, z, { id: q.id, note: q.note, star: q.star });
      else b.questions.push(z);
    }
    b.updatedAt = Date.now();
    persist();
    manager();
  }

  init().catch((error) => {
    console.error(error);
    const app = document.getElementById("app");
    if (app) {
      app.innerHTML = `<div class="panel empty-state"><div class="empty-icon coral">${icon("alert")}</div><h3>本地学习空间未能载入</h3><p>请刷新页面后重试。如果问题持续出现，请确认浏览器允许运行本地 JavaScript，且没有禁用本地存储。</p></div>`;
    }
  });
})();

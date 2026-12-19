[拾题.html](https://github.com/user-attachments/files/36582199/default.html)


<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#153d32">
  <meta name="description" content="拾题：题库由你提供，数据只存本机的离线刷题工具。">
  <title>拾题 · 本地刷题</title>
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='12' fill='%23153d32'/%3E%3Cpath d='M13 9h11l3 3v19l-7-4-7 4V9z' fill='%23f3e8d4'/%3E%3Cpath d='m16 18 3 3 5-6' fill='none' stroke='%23d8794f' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E">
  <style>/* ==========================================================================
   拾题 · 本地刷题
   Warm paper, deep forest green, and a little terracotta.
   No external assets, fonts, or network requests.
   ========================================================================== */

:root {
  --bg: #f3efe5;
  --bg-deep: #ebe5d8;
  --surface: #fffdf8;
  --surface-2: #f9f6ef;
  --surface-3: #f4efe5;
  --ink: #1b2d27;
  --ink-2: #384941;
  --muted: #777a70;
  --muted-2: #96978b;
  --line: #e2dbcd;
  --line-strong: #cec5b4;
  --green: #1e5a47;
  --green-dark: #143e32;
  --green-deep: #0f3127;
  --green-soft: #e8f1ea;
  --green-softer: #f0f6f1;
  --coral: #d87349;
  --coral-dark: #b5532f;
  --coral-soft: #fae9df;
  --amber: #a87324;
  --amber-soft: #faf0d9;
  --red: #b14838;
  --red-dark: #8f3528;
  --red-soft: #faeae5;
  --blue-soft: #e8eff3;
  --shadow-sm: 0 1px 2px rgba(27, 45, 39, 0.04);
  --shadow-md: 0 22px 50px -34px rgba(27, 45, 39, 0.35);
  --shadow-lg: 0 34px 80px -34px rgba(18, 43, 34, 0.45);
  --radius-xl: 26px;
  --radius-lg: 22px;
  --radius-md: 16px;
  --radius-sm: 12px;
  --font-sans:
    "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB",
    "Noto Sans SC", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-serif: "Songti SC", "STSong", "Noto Serif SC", "SimSun", serif;
  --font-mono:
    "Cascadia Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  --sidebar-w: 252px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  min-height: 100%;
  -webkit-text-size-adjust: 100%;
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-height: 100vh;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 15px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

body.modal-open {
  overflow: hidden;
}

button,
input,
select,
textarea {
  font: inherit;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

button {
  color: inherit;
}

a {
  color: var(--green);
}

img,
svg {
  max-width: 100%;
}

::selection {
  background: #f1cdb0;
  color: var(--ink);
}

:where(a, button, input, select, textarea, [tabindex]):focus-visible {
  outline: 3px solid rgba(210, 128, 78, 0.7);
  outline-offset: 2px;
}

[hidden] {
  display: none !important;
}

.icon {
  width: 20px;
  height: 20px;
  flex: 0 0 auto;
  display: inline-block;
  vertical-align: middle;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.svg-sprite {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}

.skip-link {
  position: fixed;
  top: 10px;
  left: 10px;
  z-index: 500;
  transform: translateY(-160%);
  background: var(--green-dark);
  color: #fff9ed;
  padding: 10px 14px;
  border-radius: 10px;
  text-decoration: none;
}

.skip-link:focus {
  transform: none;
}

/* ---------- App frame ---------- */

.app-shell {
  display: grid;
  grid-template-columns: var(--sidebar-w) minmax(0, 1fr);
  min-height: 100vh;
}

.sidebar {
  position: sticky;
  top: 0;
  z-index: 30;
  height: 100vh;
  height: 100dvh;
  padding: 30px 20px 22px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  background:
    radial-gradient(
      260px 200px at 10% 0%,
      rgba(232, 143, 95, 0.16),
      transparent 65%
    ),
    radial-gradient(
      320px 280px at 110% 86%,
      rgba(181, 210, 188, 0.09),
      transparent 68%
    ),
    var(--green-dark);
  color: #f9f3e6;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 7px;
  margin-bottom: 38px;
  color: inherit;
  text-decoration: none;
  border-radius: 14px;
}

.brand-mark {
  width: 43px;
  height: 43px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: #e58a5e;
  color: #16392f;
  transform: rotate(-4deg);
  box-shadow: 0 10px 22px -8px rgba(4, 19, 14, 0.55);
}

.brand-mark svg {
  width: 34px;
  height: 34px;
  display: block;
}

.brand-mark-sm {
  width: 34px;
  height: 34px;
  border-radius: 11px;
  box-shadow: none;
  transform: rotate(-4deg);
}

.brand-mark-sm svg {
  width: 27px;
  height: 27px;
}

.brand-copy {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brand-name {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 800;
  letter-spacing: 0.08em;
  line-height: 1.08;
  color: #fffcf4;
}

.brand-sub {
  margin-top: 5px;
  font-size: 9px;
  line-height: 1;
  font-weight: 700;
  letter-spacing: 0.24em;
  color: rgba(250, 243, 228, 0.45);
}

.nav-label {
  margin: 0 0 11px;
  padding: 0 13px;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: rgba(251, 244, 228, 0.39);
}

.side-nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.nav-link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
  padding: 11px 14px;
  border-radius: 13px;
  color: rgba(253, 247, 233, 0.73);
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.01em;
  transition:
    background 0.17s ease,
    color 0.17s ease,
    transform 0.17s ease;
}

.nav-link .icon {
  width: 20px;
  height: 20px;
  opacity: 0.86;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.065);
  color: #fffdf6;
}

.nav-link.active {
  background: #f3eddf;
  color: #173d32;
  font-weight: 700;
  box-shadow: 0 14px 26px -16px rgba(0, 0, 0, 0.62);
}

.nav-link.active .icon {
  opacity: 1;
  color: var(--green);
}

.nav-badge {
  margin-left: auto;
  min-width: 23px;
  height: 23px;
  padding: 0 7px;
  display: inline-grid;
  place-items: center;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  color: #fff9ed;
  font-size: 11px;
  line-height: 1;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.nav-link.active .nav-badge {
  background: #df8257;
  color: #fffaf2;
}

.sidebar-bottom {
  margin-top: auto;
  padding-top: 26px;
}

.local-card {
  padding: 16px 15px 15px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 17px;
  background: rgba(255, 255, 255, 0.055);
}

.local-card-head {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #fff9ed;
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.4;
}

.local-card-head .icon {
  width: 17px;
  height: 17px;
  color: #f0b28e;
}

.local-card p {
  margin: 8px 0 0;
  font-size: 11.5px;
  line-height: 1.75;
  color: rgba(250, 244, 229, 0.55);
}

.sidebar-sign {
  margin: 16px 0 0;
  text-align: center;
  font-size: 10.5px;
  letter-spacing: 0.1em;
  color: rgba(250, 244, 229, 0.29);
}

.workspace {
  min-width: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(
      900px 480px at 88% -6%,
      rgba(225, 191, 157, 0.25),
      transparent 62%
    ),
    radial-gradient(
      820px 460px at 12% 105%,
      rgba(191, 212, 194, 0.2),
      transparent 67%
    );
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  width: 100%;
  max-width: 1264px;
  margin: 0 auto;
  padding: 21px 40px 12px;
  min-height: 66px;
}

.mobile-brand {
  display: none;
  align-items: center;
  gap: 9px;
  color: var(--ink);
  text-decoration: none;
}

.mobile-brand-name {
  font-family: var(--font-serif);
  font-size: 23px;
  font-weight: 800;
  letter-spacing: 0.06em;
}

.topbar-context {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-size: 12px;
  color: var(--muted);
}

.topbar-context strong {
  color: var(--ink-2);
  font-weight: 600;
}

.context-sep {
  color: var(--line-strong);
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 12px;
  color: var(--muted);
}

.local-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(255, 253, 248, 0.58);
  border: 1px solid rgba(214, 204, 188, 0.72);
  white-space: nowrap;
}

.local-chip i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4f936f;
  box-shadow: 0 0 0 3px rgba(79, 147, 111, 0.12);
}

.save-indicator {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.save-indicator i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #5b9978;
  transition:
    background 0.2s ease,
    opacity 0.2s ease;
}

.save-indicator[data-save-status="saving"] i {
  background: #c6944d;
  animation: pulse 1.1s ease infinite;
}

.save-indicator[data-save-status="error"] {
  color: var(--red);
}

.save-indicator[data-save-status="error"] i {
  background: var(--red);
}

.main {
  flex: 1;
  width: 100%;
  padding: 10px 40px 64px;
  outline: none;
}

.main-inner {
  width: 100%;
  max-width: 1184px;
  margin: 0 auto;
}

.mobile-nav {
  display: none;
}

/* ---------- Shared building blocks ---------- */

.panel {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  max-width: 100%;
  min-height: 42px;
  padding: 10px 15px;
  border: 1px solid transparent;
  border-radius: 12px;
  background: transparent;
  color: var(--ink);
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background 0.17s ease,
    border-color 0.17s ease,
    color 0.17s ease,
    box-shadow 0.17s ease,
    transform 0.17s ease;
}

.btn .icon {
  width: 17px;
  height: 17px;
  stroke-width: 2;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn:active {
  transform: translateY(0);
}

.btn:disabled {
  cursor: not-allowed;
  transform: none;
  opacity: 0.56;
}

.btn-primary {
  background: var(--green);
  border-color: var(--green);
  color: #fffaf0;
  box-shadow: 0 11px 22px -14px rgba(20, 62, 50, 0.85);
}

.btn-primary:hover:not(:disabled) {
  background: var(--green-dark);
  border-color: var(--green-dark);
  box-shadow: 0 14px 26px -14px rgba(20, 62, 50, 0.85);
}

.btn-primary:disabled {
  background: #9aa9a0;
  border-color: #9aa9a0;
  box-shadow: none;
}

.btn-ghost {
  background: var(--surface);
  border-color: var(--line-strong);
  color: var(--ink-2);
}

.btn-ghost:hover:not(:disabled) {
  border-color: #b4ac9c;
  background: #ffffff;
  color: var(--ink);
}

.btn-soft {
  background: var(--green-soft);
  border-color: transparent;
  color: var(--green-dark);
}

.btn-soft:hover:not(:disabled) {
  background: #dcebe0;
}

.btn-coral {
  background: var(--coral-soft);
  border-color: transparent;
  color: var(--coral-dark);
}

.btn-coral:hover:not(:disabled) {
  background: #f6ddcf;
}

.btn-danger {
  background: var(--red);
  border-color: var(--red);
  color: #fffaf5;
}

.btn-danger:hover:not(:disabled) {
  background: var(--red-dark);
  border-color: var(--red-dark);
}

.btn-danger-ghost {
  background: var(--surface);
  border-color: #e5c5bd;
  color: var(--red);
}

.btn-danger-ghost:hover:not(:disabled) {
  background: var(--red-soft);
}

.btn-lg {
  min-height: 52px;
  padding: 14px 22px;
  border-radius: 15px;
  font-size: 15px;
}

.btn-lg .icon {
  width: 19px;
  height: 19px;
}

.btn-sm {
  min-height: 36px;
  padding: 8px 12px;
  border-radius: 10px;
  font-size: 12.5px;
}

.btn-wide {
  width: 100%;
}

.text-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 6px 7px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.3;
  text-decoration: none;
  cursor: pointer;
  transition:
    background 0.16s ease,
    color 0.16s ease;
}

.text-btn .icon {
  width: 15px;
  height: 15px;
}

.text-btn:hover {
  background: var(--surface-3);
  color: var(--ink);
}

.text-btn.danger:hover {
  background: var(--red-soft);
  color: var(--red);
}

.icon-btn {
  width: 38px;
  height: 38px;
  display: inline-grid;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 11px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  transition:
    background 0.16s ease,
    color 0.16s ease;
}

.icon-btn:hover {
  background: var(--surface-3);
  color: var(--ink);
}

.icon-btn .icon {
  width: 19px;
  height: 19px;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 25px;
  padding: 4px 9px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface-2);
  color: var(--ink-2);
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
}

.badge .icon {
  width: 13px;
  height: 13px;
  stroke-width: 2.3;
}

.badge-type {
  border-color: transparent;
  background: var(--green-soft);
  color: var(--green-dark);
}

.badge-neutral {
  background: var(--surface-2);
  color: var(--muted);
  font-weight: 500;
}

.badge-tag {
  border-color: transparent;
  background: #f1e8d9;
  color: #7e6a54;
  font-weight: 500;
}

.badge-coral {
  border-color: transparent;
  background: var(--coral-soft);
  color: var(--coral-dark);
}

.badge-success {
  border-color: transparent;
  background: var(--green-soft);
  color: #246349;
}

.badge-danger {
  border-color: transparent;
  background: var(--red-soft);
  color: var(--red);
}

.badge-amber {
  border-color: transparent;
  background: var(--amber-soft);
  color: var(--amber);
}

.page-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin: 16px 0 26px;
}

.page-head-copy {
  min-width: 0;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 9px;
  color: var(--green);
  font-size: 11.5px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.12em;
}

.eyebrow::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--coral);
}

.page-head h1 {
  margin: 0 0 9px;
  color: var(--ink);
  font-family: var(--font-serif);
  font-size: clamp(36px, 4vw, 50px);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.02em;
}

.page-head p {
  max-width: 620px;
  margin: 0;
  color: var(--muted);
  font-size: 14.5px;
  line-height: 1.75;
}

.page-head-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding-bottom: 4px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 58px 28px;
  text-align: center;
}

.empty-icon {
  position: relative;
  width: 74px;
  height: 74px;
  display: grid;
  place-items: center;
  margin-bottom: 21px;
  border-radius: 25px;
  background: var(--green-soft);
  color: var(--green);
  transform: rotate(-3deg);
}

.empty-icon::after {
  content: "";
  position: absolute;
  inset: -8px;
  border: 1px dashed rgba(30, 90, 71, 0.26);
  border-radius: 29px;
  transform: rotate(7deg);
}

.empty-icon .icon {
  width: 32px;
  height: 32px;
  stroke-width: 1.6;
}

.empty-icon.coral {
  background: var(--coral-soft);
  color: var(--coral-dark);
}

.empty-icon.coral::after {
  border-color: rgba(216, 115, 73, 0.3);
}

.empty-state h3 {
  margin: 0 0 9px;
  font-size: 21px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.empty-state p {
  max-width: 450px;
  margin: 0 0 23px;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.8;
}

.empty-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 6px 0 20px;
  color: var(--muted);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.16s ease;
}

.back-link:hover {
  color: var(--green);
}

.back-link .icon {
  width: 16px;
  height: 16px;
}

/* ---------- First-run landing ---------- */

.onboarding {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(340px, 0.82fr);
  align-items: center;
  gap: 36px;
  min-height: 500px;
  padding: 28px 10px 26px;
}

.onboarding-copy {
  min-width: 0;
}

.kicker {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 21px;
  color: var(--green);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.kicker-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--coral);
  box-shadow: 0 0 0 4px rgba(216, 115, 73, 0.12);
}

.onboarding h1 {
  margin: 0 0 22px;
  color: var(--ink);
  font-family: var(--font-serif);
  font-size: clamp(42px, 4.8vw, 65px);
  font-weight: 800;
  line-height: 1.17;
  letter-spacing: -0.035em;
}

.onboarding h1 em {
  position: relative;
  color: var(--green);
  font-style: normal;
  white-space: nowrap;
}

.onboarding h1 em::after {
  content: "";
  position: absolute;
  left: 2%;
  right: -1%;
  bottom: 4px;
  z-index: -1;
  height: 12px;
  border-radius: 8px 30px 8px 18px;
  background: rgba(226, 143, 92, 0.25);
  transform: rotate(-1.2deg);
}

.onboarding-lead {
  max-width: 540px;
  margin: 0 0 28px;
  color: var(--ink-2);
  font-size: 15.5px;
  line-height: 1.95;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 11px;
  margin-bottom: 26px;
}

.privacy-points {
  display: flex;
  flex-wrap: wrap;
  gap: 9px 22px;
  margin: 0;
  padding: 0;
  list-style: none;
  color: var(--muted);
  font-size: 12.5px;
}

.privacy-points li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.privacy-points .icon {
  width: 15px;
  height: 15px;
  color: var(--green);
  stroke-width: 2;
}

.onboarding-art {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 435px;
  isolation: isolate;
}

.art-halo {
  position: absolute;
  z-index: -2;
  width: 380px;
  height: 380px;
  border-radius: 50%;
  background: radial-gradient(
    circle at 38% 30%,
    #f0cfab,
    #e7ddc7 58%,
    rgba(231, 221, 199, 0) 72%
  );
  opacity: 0.86;
}

.art-ring {
  position: absolute;
  z-index: -1;
  width: 405px;
  height: 405px;
  border: 1px dashed rgba(30, 90, 71, 0.2);
  border-radius: 50%;
  transform: rotate(-11deg);
}

.art-ring::before,
.art-ring::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  background: var(--coral);
}

.art-ring::before {
  top: 42px;
  right: 42px;
  width: 8px;
  height: 8px;
  box-shadow: 0 0 0 5px rgba(216, 115, 73, 0.14);
}

.art-ring::after {
  left: 23px;
  bottom: 93px;
  width: 6px;
  height: 6px;
  background: var(--green);
  opacity: 0.55;
}

.paper-stack {
  position: relative;
  width: 286px;
  height: 392px;
  transform: rotate(-4deg);
}

.paper-card {
  position: absolute;
  inset: 0;
  border: 1px solid #d9d0bf;
  border-radius: 19px;
  background: var(--surface);
  box-shadow: 0 28px 48px -26px rgba(35, 54, 43, 0.45);
}

.paper-card.back-two {
  transform: translate(24px, -12px) rotate(9deg);
  background: #e5dece;
  box-shadow: none;
}

.paper-card.back-one {
  transform: translate(13px, -7px) rotate(4.5deg);
  background: #f1ebde;
  box-shadow: none;
}

.paper-card.front {
  display: flex;
  flex-direction: column;
  padding: 22px 22px 20px;
}

.paper-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.paper-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border-radius: 999px;
  background: var(--green-soft);
  color: var(--green-dark);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.paper-chip .icon {
  width: 13px;
  height: 13px;
}

.paper-lock {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: 9px;
  background: #f5efe3;
  color: var(--green);
}

.paper-lock .icon {
  width: 15px;
  height: 15px;
}

.paper-index-row {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 21px 0 15px;
  color: var(--coral-dark);
  font-family: var(--font-serif);
  font-size: 14px;
  font-weight: 700;
}

.paper-index-row span.rule {
  flex: 1;
  height: 1px;
  background: var(--line);
}

.paper-index-row span.dots {
  letter-spacing: 2px;
  color: var(--line-strong);
}

.skeleton {
  height: 9px;
  margin-bottom: 10px;
  border-radius: 99px;
  background: #e9e2d5;
}

.skeleton.w-90 {
  width: 90%;
}
.skeleton.w-96 {
  width: 96%;
}
.skeleton.w-94 {
  width: 94%;
}
.skeleton.w-72 {
  width: 72%;
}
.skeleton.w-68 {
  width: 68%;
}
.skeleton.w-56 {
  width: 56%;
}
.skeleton.w-48 {
  width: 48%;
}
.skeleton.tall {
  height: 12px;
  background: #dbd4c5;
}

.paper-options {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 16px;
}

.paper-option {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border: 1px solid #ebe4d8;
  border-radius: 11px;
  background: #fdfbf6;
}

.paper-option-letter {
  width: 21px;
  height: 21px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border: 1px solid #d9d1c2;
  border-radius: 50%;
  color: #8f8a7d;
  font-size: 9.5px;
  font-weight: 700;
}

.paper-option .skeleton {
  margin: 0;
  height: 7px;
}

.paper-option.picked {
  border-color: #aac5b6;
  background: var(--green-softer);
}

.paper-option.picked .paper-option-letter {
  border-color: var(--green);
  background: var(--green);
  color: white;
}

.paper-option.picked .skeleton {
  background: #b9d3c3;
}

.paper-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 13px;
  border-top: 1px solid #eee7da;
  color: #9b978c;
  font-size: 9.5px;
  letter-spacing: 0.04em;
}

.paper-foot strong {
  color: var(--green);
  font-weight: 700;
  letter-spacing: 0;
}

.float-tag {
  position: absolute;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 12px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: rgba(255, 253, 248, 0.96);
  box-shadow: 0 14px 28px -16px rgba(30, 48, 38, 0.42);
  color: var(--ink-2);
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.float-tag .icon {
  width: 15px;
  height: 15px;
}

.float-json {
  top: 40px;
  left: 6px;
  transform: rotate(-6deg);
  color: var(--coral-dark);
}

.float-csv {
  right: 2px;
  bottom: 78px;
  transform: rotate(5deg);
  color: var(--green);
}

.float-note {
  position: absolute;
  z-index: 4;
  right: 14px;
  bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 13px;
  border-radius: 13px;
  background: var(--green);
  color: #fff9ed;
  box-shadow: 0 16px 28px -14px rgba(20, 62, 50, 0.7);
  font-size: 11.5px;
  font-weight: 600;
  transform: rotate(-2deg);
}

.float-note .icon {
  width: 15px;
  height: 15px;
  color: #f2bd9f;
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-top: 6px;
}

.step-card {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  padding: 20px 6px 4px;
  border-top: 1px solid var(--line-strong);
}

.step-num {
  flex: 0 0 auto;
  color: var(--coral-dark);
  font-family: var(--font-serif);
  font-size: 23px;
  font-weight: 700;
  line-height: 1.15;
}

.step-card h3 {
  margin: 1px 0 5px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 700;
}

.step-card p {
  margin: 0;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.7;
}

/* ---------- Practice home ---------- */

.home-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.24fr) minmax(300px, 0.76fr);
  align-items: start;
  gap: 22px;
}

.start-panel {
  position: relative;
  overflow: hidden;
  padding: 31px 33px 28px;
}

.start-panel::before {
  content: "";
  position: absolute;
  top: -96px;
  right: -74px;
  width: 230px;
  height: 230px;
  border-radius: 50%;
  border: 1px dashed rgba(30, 90, 71, 0.15);
  pointer-events: none;
}

.start-panel::after {
  content: "";
  position: absolute;
  right: 38px;
  bottom: -78px;
  width: 158px;
  height: 158px;
  border-radius: 50%;
  background: rgba(230, 168, 124, 0.13);
  pointer-events: none;
}

.start-head {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 26px;
}

.mini-label {
  display: block;
  margin-bottom: 8px;
  color: var(--coral-dark);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
}

.start-head h2 {
  margin: 0 0 7px;
  font-family: var(--font-serif);
  font-size: 31px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.start-head p {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.75;
}

.icon-tile {
  width: 49px;
  height: 49px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 15px;
  background: var(--green);
  color: #fff9ec;
  box-shadow: 0 12px 20px -14px rgba(20, 62, 50, 0.8);
  transform: rotate(4deg);
}

.icon-tile .icon {
  width: 23px;
  height: 23px;
}

.start-form {
  position: relative;
  z-index: 1;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 19px;
}

.field-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.field-label {
  color: var(--ink-2);
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.4;
}

.field-extra {
  color: var(--muted-2);
  font-size: 11.5px;
}

.input,
.textarea,
.select {
  width: 100%;
  color: var(--ink);
  background: #fcfaf5;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  font: inherit;
  transition:
    border-color 0.16s ease,
    box-shadow 0.16s ease,
    background 0.16s ease;
}

.input,
.select {
  min-height: 46px;
  padding: 11px 14px;
  line-height: 1.4;
}

.textarea {
  min-height: 150px;
  padding: 12px 14px;
  line-height: 1.65;
  resize: vertical;
}

.input::placeholder,
.textarea::placeholder {
  color: #a6a396;
}

.input:hover,
.textarea:hover,
.select:hover {
  border-color: #b7ad9b;
}

.input:focus,
.textarea:focus,
.select:focus {
  outline: none;
  border-color: var(--green);
  background: #fffefb;
  box-shadow: 0 0 0 4px rgba(30, 90, 71, 0.1);
}

.select-wrap {
  position: relative;
}

.select {
  appearance: none;
  -webkit-appearance: none;
  padding-right: 42px;
  font-weight: 600;
  cursor: pointer;
}

.select-wrap > .icon {
  position: absolute;
  top: 50%;
  right: 14px;
  width: 17px;
  height: 17px;
  color: var(--muted);
  pointer-events: none;
  transform: translateY(-50%);
}

.count-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip-btn {
  min-width: 59px;
  min-height: 41px;
  padding: 8px 14px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: #fbf8f2;
  color: var(--ink-2);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.16s ease,
    border-color 0.16s ease,
    color 0.16s ease,
    box-shadow 0.16s ease;
}

.chip-btn:hover {
  border-color: #b9b09f;
  background: #fffdf8;
}

.chip-btn.active {
  border-color: var(--green);
  background: var(--green);
  color: #fffaf0;
  box-shadow: 0 10px 16px -12px rgba(20, 62, 50, 0.8);
}

.form-hint {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  margin: 2px 0 22px;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.7;
}

.form-hint .icon {
  width: 15px;
  height: 15px;
  margin-top: 3px;
  color: var(--coral-dark);
}

.form-hint strong {
  color: var(--ink-2);
  font-weight: 700;
}

.start-cta-row {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.start-cta-row .btn {
  flex: 1 1 220px;
}

.auto-save-note {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 15px;
  color: var(--muted-2);
  font-size: 11.5px;
  line-height: 1.6;
}

.auto-save-note .icon {
  width: 14px;
  height: 14px;
}

.home-side {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
}

.overview-panel,
.recent-panel {
  padding: 23px 24px;
}

.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.section-heading h2 {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.section-heading span,
.section-heading a {
  color: var(--muted-2);
  font-size: 11.5px;
  text-decoration: none;
  white-space: nowrap;
}

.section-heading a:hover {
  color: var(--green);
}

.overview-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0;
  margin: 3px 0 21px;
}

.overview-metric {
  min-width: 0;
  padding-right: 9px;
}

.overview-metric + .overview-metric {
  padding-left: 13px;
  border-left: 1px solid var(--line);
}

.overview-metric strong {
  display: block;
  color: var(--ink);
  font-size: 25px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.overview-metric strong small {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0;
  color: var(--muted);
}

.overview-metric span {
  display: block;
  margin-top: 5px;
  color: var(--muted);
  font-size: 11.5px;
  line-height: 1.3;
  white-space: nowrap;
}

.overview-metric .coral {
  color: var(--coral-dark);
}

.overview-metric .green {
  color: var(--green);
}

.activity-box {
  padding-top: 16px;
  border-top: 1px solid var(--line);
}

.activity-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 11px;
  color: var(--muted);
  font-size: 11.5px;
}

.activity-head strong {
  color: var(--ink-2);
  font-weight: 600;
}

.activity-chart {
  display: flex;
  align-items: flex-end;
  gap: 9px;
  height: 94px;
}

.activity-col {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  height: 100%;
}

.activity-track {
  position: relative;
  width: 100%;
  max-width: 26px;
  flex: 1;
  display: flex;
  align-items: flex-end;
  border-radius: 8px;
  background: rgba(226, 219, 205, 0.5);
  overflow: hidden;
}

.activity-fill {
  display: block;
  width: 100%;
  min-height: 6px;
  border-radius: 8px;
  background: #b7cbbd;
  transition: height 0.3s ease;
}

.activity-col.is-today .activity-fill {
  background: var(--green);
}

.activity-col.is-today .activity-day {
  color: var(--green);
  font-weight: 700;
}

.activity-day {
  color: var(--muted-2);
  font-size: 10.5px;
  line-height: 1;
}

.recent-list {
  display: flex;
  flex-direction: column;
}

.recent-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 0;
  border-top: 1px solid var(--line);
  color: inherit;
  text-decoration: none;
  transition: color 0.16s ease;
}

.recent-row:first-child {
  padding-top: 1px;
  border-top: 0;
}

.recent-row:hover .recent-title {
  color: var(--green);
}

.recent-icon {
  width: 33px;
  height: 33px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: var(--green-soft);
  color: var(--green);
}

.recent-icon.wrong {
  background: var(--coral-soft);
  color: var(--coral-dark);
}

.recent-icon .icon {
  width: 16px;
  height: 16px;
}

.recent-copy {
  min-width: 0;
  flex: 1;
}

.recent-title {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ink-2);
  font-size: 12.5px;
  font-weight: 600;
  transition: color 0.16s ease;
}

.recent-meta {
  display: block;
  margin-top: 2px;
  color: var(--muted-2);
  font-size: 10.5px;
}

.recent-score {
  flex: 0 0 auto;
  color: var(--green);
  font-size: 13px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.recent-empty {
  margin: 0;
  padding: 9px 0 3px;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.8;
}

/* ---------- Quiz session ---------- */

.session-head {
  align-items: center;
  margin-bottom: 22px;
}

.session-head h1 {
  margin-bottom: 0;
  font-size: clamp(30px, 3.2vw, 39px);
}

.quiz-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 278px;
  align-items: start;
  gap: 22px;
}

.quiz-card {
  display: flex;
  flex-direction: column;
  min-height: 555px;
  padding: 28px 34px 28px;
}

.quiz-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 23px;
}

.q-counter {
  color: var(--muted);
  font-size: 12.5px;
  white-space: nowrap;
}

.q-counter strong {
  margin: 0 2px;
  color: var(--ink);
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -0.025em;
  font-variant-numeric: tabular-nums;
}

.q-counter span {
  color: var(--muted-2);
}

.inline-progress {
  display: flex;
  align-items: center;
  gap: 10px;
  width: min(208px, 45%);
}

.inline-progress-bar {
  flex: 1;
  height: 7px;
  border-radius: 999px;
  background: #ece6da;
  overflow: hidden;
}

.inline-progress-fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--green);
  transition: width 0.28s ease;
}

.inline-progress-text {
  flex: 0 0 auto;
  color: var(--muted);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.q-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  margin-bottom: 15px;
}

.question-stem {
  margin: 0 0 25px;
  color: var(--ink);
  font-size: clamp(20px, 2vw, 24px);
  font-weight: 700;
  line-height: 1.68;
  letter-spacing: -0.005em;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.question-tip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin: -13px 0 16px;
  color: var(--muted);
  font-size: 12px;
}

.question-tip .icon {
  width: 14px;
  height: 14px;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.option {
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 13px;
  padding: 15px 16px;
  border: 1.5px solid var(--line);
  border-radius: 15px;
  background: #fdfbf6;
  color: var(--ink);
  text-align: left;
  line-height: 1.65;
  cursor: pointer;
  transition:
    border-color 0.16s ease,
    background 0.16s ease,
    box-shadow 0.16s ease,
    transform 0.16s ease;
}

.option:hover:not(:disabled) {
  border-color: #a6b8aa;
  background: #ffffff;
  transform: translateY(-1px);
}

.option:disabled {
  cursor: default;
}

.option-key {
  flex: 0 0 auto;
  width: 29px;
  height: 29px;
  display: grid;
  place-items: center;
  border: 1.5px solid #ccc4b5;
  border-radius: 50%;
  background: #fffefa;
  color: var(--ink-2);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  transition:
    background 0.16s ease,
    border-color 0.16s ease,
    color 0.16s ease;
}

.option.multi .option-key {
  border-radius: 9px;
}

.option-key .icon {
  width: 15px;
  height: 15px;
  stroke-width: 2.4;
}

.option-body {
  flex: 1 1 auto;
  min-width: 0;
  padding-top: 1px;
  font-size: 15px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.option-state {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 3px;
  color: var(--muted-2);
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.16s ease;
}

.option-state .icon {
  width: 13px;
  height: 13px;
  stroke-width: 2.3;
}

.option.selected {
  border-color: var(--green);
  background: var(--green-soft);
  box-shadow: inset 0 0 0 1px var(--green);
}

.option.selected .option-key {
  border-color: var(--green);
  background: var(--green);
  color: #fffaf0;
}

.option.selected .option-state {
  color: var(--green);
  opacity: 1;
}

.option.is-correct {
  border-color: #8fbea4;
  background: #eef7f1;
  box-shadow: inset 0 0 0 1px #8fbea4;
}

.option.is-correct .option-key {
  border-color: #2d7b5b;
  background: #2d7b5b;
  color: #fff;
}

.option.is-correct .option-state {
  color: #256b50;
  opacity: 1;
}

.option.is-wrong-pick {
  border-color: #dba596;
  background: #fcf0ec;
  box-shadow: inset 0 0 0 1px #dba596;
}

.option.is-wrong-pick .option-key {
  border-color: var(--red);
  background: var(--red);
  color: #fff;
}

.option.is-wrong-pick .option-state {
  color: var(--red);
  opacity: 1;
}

.option:disabled.is-correct,
.option:disabled.is-wrong-pick,
.option:disabled.selected {
  opacity: 1;
}

.tf-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 11px;
}

.option.tf-option {
  align-items: center;
  padding: 18px 17px;
}

.option.tf-option .option-body {
  padding-top: 0;
  font-size: 15.5px;
  font-weight: 600;
}

.option.tf-option .option-state {
  margin-top: 0;
}

.fill-wrap {
  margin-top: 2px;
}

.fill-input {
  width: 100%;
  min-height: 57px;
  padding: 15px 17px;
  border: 1.5px solid var(--line-strong);
  border-radius: 14px;
  background: #fdfbf6;
  color: var(--ink);
  font: inherit;
  font-size: 17px;
  line-height: 1.5;
  transition:
    border-color 0.16s ease,
    box-shadow 0.16s ease,
    background 0.16s ease;
}

.fill-input::placeholder {
  color: #aba79b;
  font-size: 14px;
}

.fill-input:hover:not(:disabled) {
  border-color: #b4a997;
}

.fill-input:focus {
  outline: none;
  border-color: var(--green);
  background: #fffefb;
  box-shadow: 0 0 0 4px rgba(30, 90, 71, 0.1);
}

.fill-input:disabled {
  opacity: 1;
  color: var(--ink-2);
  background: #f8f5ee;
}

.fill-hint {
  margin: 10px 2px 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.65;
}

.feedback {
  margin-top: 24px;
  padding: 19px 20px 18px;
  border: 1px solid;
  border-radius: 17px;
  animation: rise 0.25s ease both;
}

.feedback.correct {
  border-color: #c4ddce;
  background: #eff7f1;
}

.feedback.wrong {
  border-color: #efcfc5;
  background: #fcf0ec;
}

.feedback-head {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.feedback-icon {
  flex: 0 0 auto;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: #fff;
}

.feedback.correct .feedback-icon {
  background: #2e7d5c;
}

.feedback.wrong .feedback-icon {
  background: var(--red);
}

.feedback-icon .icon {
  width: 19px;
  height: 19px;
  stroke-width: 2.4;
}

.feedback-head h3 {
  margin: 1px 0 3px;
  color: var(--ink);
  font-size: 16.5px;
  font-weight: 700;
  line-height: 1.4;
}

.feedback-head p {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.65;
}

.answer-compare {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 28px;
  margin-top: 14px;
  padding-top: 13px;
  border-top: 1px dashed rgba(53, 78, 64, 0.19);
}

.answer-block {
  min-width: 0;
  max-width: 100%;
}

.answer-block > span {
  display: block;
  margin-bottom: 4px;
  color: var(--muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.answer-block > strong {
  display: block;
  color: var(--ink-2);
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.65;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.answer-block > strong.answer-bad {
  color: var(--red-dark);
}

.answer-block > strong.answer-good {
  color: #24664d;
}

.explanation {
  margin-top: 13px;
  padding-top: 13px;
  border-top: 1px dashed rgba(53, 78, 64, 0.19);
}

.explanation-title {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 5px;
  color: var(--ink-2);
  font-size: 11.5px;
  font-weight: 700;
}

.explanation-title .icon {
  width: 14px;
  height: 14px;
  color: var(--coral-dark);
}

.explanation p {
  margin: 0;
  color: var(--ink-2);
  font-size: 13.5px;
  line-height: 1.8;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.feedback-foot {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin-top: 11px;
  color: var(--muted);
  font-size: 11.5px;
  line-height: 1.6;
}

.feedback-foot .icon {
  width: 14px;
  height: 14px;
  margin-top: 2px;
  color: currentColor;
}

.feedback-foot.mastered {
  color: #276e51;
  font-weight: 600;
}

.feedback-foot.added-wrong {
  color: var(--red-dark);
}

.quiz-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: auto;
  padding-top: 23px;
}

.shortcut-hint {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--muted-2);
  font-size: 11.5px;
}

.shortcut-hint kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 21px;
  height: 21px;
  padding: 0 5px;
  border: 1px solid var(--line);
  border-bottom-width: 2px;
  border-radius: 5px;
  background: #fbf8f1;
  color: var(--muted);
  font-family: var(--font-sans);
  font-size: 10px;
  line-height: 1;
}

.quiz-primary-action {
  margin-left: auto;
  min-width: 148px;
}

.quiz-rail {
  min-width: 0;
}

.progress-panel {
  position: sticky;
  top: 18px;
  padding: 23px 22px 21px;
}

.rail-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.rail-title-row h2 {
  margin: 0;
  font-size: 14.5px;
  font-weight: 700;
}

.rail-kind {
  color: var(--muted-2);
  font-size: 10.5px;
  letter-spacing: 0.03em;
}

.progress-ring {
  position: relative;
  width: 154px;
  height: 154px;
  margin: 14px auto 5px;
}

.progress-ring svg {
  display: block;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.ring-track {
  fill: none;
  stroke: #eee8dc;
  stroke-width: 9;
}

.ring-value {
  fill: none;
  stroke: var(--green);
  stroke-width: 9;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.35s ease;
}

.progress-ring-copy {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.progress-ring-copy strong {
  color: var(--ink);
  font-size: 33px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}

.progress-ring-copy strong small {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0;
}

.progress-ring-copy span {
  margin-top: 5px;
  color: var(--muted);
  font-size: 11px;
}

.rail-summary {
  margin: 3px 0 16px;
  text-align: center;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.6;
}

.rail-summary strong {
  color: var(--ink-2);
  font-weight: 700;
}

.dot-map {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 7px;
  width: min(100%, 186px);
  margin: 0 auto 15px;
}

.dot {
  aspect-ratio: 1;
  min-height: 29px;
  display: grid;
  place-items: center;
  border-radius: 9px;
  background: #f0ebe1;
  color: #9d978a;
  font-size: 11.5px;
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.dot-correct {
  background: #dceee4;
  color: #24694f;
}

.dot-wrong {
  background: #f7e0da;
  color: #a94535;
}

.dot-current {
  background: #fffdf8;
  color: var(--green);
  box-shadow:
    0 0 0 2px var(--surface),
    0 0 0 4px var(--green);
}

.dot-legend {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px 12px;
  color: var(--muted);
  font-size: 10.5px;
}

.dot-legend span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}

.dot-legend i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #dceee4;
}

.dot-legend i.legend-wrong {
  background: #f0c4b9;
}

.dot-legend i.legend-current {
  background: var(--green);
}

.rail-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 17px;
  padding-top: 15px;
  border-top: 1px solid var(--line);
  color: var(--muted-2);
  font-size: 11px;
  line-height: 1.5;
  text-align: center;
}

.rail-note .icon {
  width: 13px;
  height: 13px;
}

.rail-long-note {
  margin: 17px 0 0;
  padding: 13px 12px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface-2);
  color: var(--muted);
  font-size: 11.5px;
  line-height: 1.7;
  text-align: center;
}

/* ---------- Wrong notebook ---------- */

.wrong-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 18px;
}

.segmented {
  display: inline-flex;
  gap: 3px;
  padding: 4px;
  border-radius: 13px;
  background: #e9e3d6;
}

.seg-tab {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 37px;
  padding: 8px 14px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.16s ease,
    color 0.16s ease,
    box-shadow 0.16s ease;
}

.seg-tab:hover {
  color: var(--ink);
}

.seg-tab.active {
  background: var(--surface);
  color: var(--ink);
  box-shadow: 0 2px 8px rgba(34, 47, 40, 0.09);
}

.seg-count {
  min-width: 21px;
  height: 20px;
  display: inline-grid;
  place-items: center;
  padding: 0 6px;
  border-radius: 999px;
  background: rgba(121, 121, 108, 0.13);
  color: inherit;
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.seg-tab.active .seg-count {
  background: var(--green-soft);
  color: var(--green);
}

.wrong-tip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--muted);
  font-size: 11.5px;
  line-height: 1.5;
}

.wrong-tip .icon {
  width: 15px;
  height: 15px;
  color: var(--coral-dark);
}

.wrong-list {
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.wrong-card {
  padding: 22px 25px 21px;
  transition:
    border-color 0.16s ease,
    box-shadow 0.16s ease;
}

.wrong-card:hover {
  border-color: #d5ccba;
  box-shadow: var(--shadow-md);
}

.wrong-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

.wrong-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
}

.wrong-status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: 999px;
  background: var(--red-soft);
  color: var(--red-dark);
  font-size: 11px;
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
}

.wrong-status.mastered {
  background: var(--green-soft);
  color: #25674e;
}

.wrong-status .icon {
  width: 13px;
  height: 13px;
}

.wrong-stem {
  margin: 13px 0 17px;
  color: var(--ink);
  font-size: 18px;
  font-weight: 650;
  line-height: 1.68;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.wrong-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
}

.wrong-actions .spacer {
  flex: 1 1 12px;
}

.wrong-detail {
  margin-top: 17px;
  padding: 17px 18px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface-2);
  animation: rise 0.2s ease both;
}

.wrong-detail-answers {
  display: flex;
  flex-wrap: wrap;
  gap: 11px 30px;
}

.wrong-detail .explanation {
  border-top-color: var(--line);
}

.wrong-detail .wrong-detail-options {
  margin-top: 15px;
  padding-top: 14px;
  border-top: 1px dashed var(--line-strong);
}

.wrong-detail-options-label {
  margin-bottom: 8px;
  color: var(--muted);
  font-size: 11.5px;
  font-weight: 600;
}

.wrong-mini-options {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.wrong-mini-options li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: var(--ink-2);
  font-size: 13px;
  line-height: 1.65;
}

.wrong-mini-options li::before {
  content: attr(data-letter);
  flex: 0 0 auto;
  width: 22px;
  height: 22px;
  display: grid;
  place-items: center;
  border-radius: 7px;
  background: #ece5d7;
  color: var(--muted);
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
}

.wrong-mini-options li.is-correct {
  color: #24664d;
  font-weight: 600;
}

.wrong-mini-options li.is-correct::before {
  background: #d5eadc;
  color: #24664d;
}

/* ---------- Review ---------- */

.review-summary-band {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-bottom: 22px;
  padding: 22px 8px;
}

.summary-stat {
  min-width: 0;
  padding: 0 25px;
}

.summary-stat + .summary-stat {
  border-left: 1px solid var(--line);
}

.summary-stat span {
  display: block;
  margin-bottom: 5px;
  color: var(--muted);
  font-size: 12px;
}

.summary-stat strong {
  display: block;
  color: var(--ink);
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.summary-stat strong small {
  margin-left: 2px;
  color: var(--muted);
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0;
}

.active-banner {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-bottom: 18px;
  padding: 15px 18px;
  border: 1px solid #c9dccf;
  border-radius: 16px;
  background: var(--green-softer);
  color: var(--ink-2);
  text-decoration: none;
  transition:
    border-color 0.16s ease,
    background 0.16s ease;
}

.active-banner:hover {
  border-color: #a9c7b3;
  background: #edf5ef;
}

.active-banner-icon {
  width: 35px;
  height: 35px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 11px;
  background: var(--green);
  color: #fff9ed;
}

.active-banner-icon .icon {
  width: 17px;
  height: 17px;
}

.active-banner-text {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  line-height: 1.5;
}

.active-banner-text strong {
  display: block;
  font-weight: 700;
  color: var(--ink);
}

.active-banner-text span {
  color: var(--muted);
  font-size: 11.5px;
}

.active-banner > .icon {
  width: 17px;
  height: 17px;
  color: var(--green);
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.history-card {
  display: flex;
  align-items: center;
  gap: 17px;
  padding: 20px 22px;
  color: inherit;
  text-decoration: none;
  transition:
    border-color 0.17s ease,
    box-shadow 0.17s ease,
    transform 0.17s ease;
}

.history-card:hover {
  border-color: #d1c8b6;
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.history-kind-icon {
  width: 45px;
  height: 45px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: var(--green-soft);
  color: var(--green);
}

.history-kind-icon.is-wrong {
  background: var(--coral-soft);
  color: var(--coral-dark);
}

.history-kind-icon .icon {
  width: 21px;
  height: 21px;
}

.history-copy {
  flex: 1 1 auto;
  min-width: 0;
}

.history-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
}

.history-title {
  margin: 0;
  color: var(--ink);
  font-size: 16px;
  font-weight: 700;
  line-height: 1.45;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.history-meta {
  margin: 5px 0 0;
  color: var(--muted);
  font-size: 11.5px;
  line-height: 1.5;
}

.history-score {
  flex: 0 0 auto;
  text-align: right;
  padding-left: 12px;
}

.history-score strong {
  display: block;
  color: var(--green);
  font-size: 25px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}

.history-score strong.score-mid {
  color: var(--amber);
}

.history-score strong.score-low {
  color: var(--red);
}

.history-score span {
  display: block;
  margin-top: 3px;
  color: var(--muted);
  font-size: 10.5px;
  line-height: 1.4;
  white-space: nowrap;
}

.history-chevron {
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  color: var(--muted-2);
}

.detail-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 22px;
}

.detail-head h1 {
  margin: 0 0 7px;
  color: var(--ink);
  font-family: var(--font-serif);
  font-size: clamp(30px, 3.3vw, 42px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

.detail-head p {
  margin: 0;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.6;
}

.result-hero {
  --result-accent: #f1c497;
  position: relative;
  display: flex;
  align-items: center;
  gap: 30px;
  overflow: hidden;
  margin-bottom: 25px;
  padding: 28px 34px;
  border-radius: var(--radius-lg);
  background:
    radial-gradient(
      340px 220px at 92% 0%,
      rgba(231, 145, 98, 0.24),
      transparent 65%
    ),
    radial-gradient(
      260px 200px at 6% 110%,
      rgba(161, 197, 172, 0.14),
      transparent 65%
    ),
    var(--green-dark);
  color: #fcf7eb;
  box-shadow: var(--shadow-md);
}

.result-hero.tone-mid {
  --result-accent: #f1cf8d;
}

.result-hero.tone-low {
  --result-accent: #f0ae9c;
}

.result-hero::after {
  content: "";
  position: absolute;
  top: -90px;
  right: 130px;
  width: 210px;
  height: 210px;
  border: 1px dashed rgba(255, 247, 228, 0.15);
  border-radius: 50%;
  pointer-events: none;
}

.result-ring {
  position: relative;
  flex: 0 0 auto;
  width: 142px;
  height: 142px;
}

.result-ring svg {
  display: block;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.result-ring .ring-track {
  stroke: rgba(255, 249, 235, 0.14);
  stroke-width: 8;
}

.result-ring .ring-value {
  stroke: var(--result-accent);
  stroke-width: 8;
}

.result-ring-copy {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.result-ring-copy strong {
  font-size: 36px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}

.result-ring-copy strong small {
  margin-left: 1px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0;
}

.result-ring-copy span {
  margin-top: 6px;
  color: rgba(252, 247, 235, 0.67);
  font-size: 11px;
}

.result-copy {
  position: relative;
  z-index: 1;
  min-width: 0;
}

.result-kicker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 7px;
  color: var(--result-accent);
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.05em;
}

.result-kicker .icon {
  width: 15px;
  height: 15px;
}

.result-copy h2 {
  margin: 0 0 8px;
  font-family: var(--font-serif);
  font-size: clamp(25px, 2.6vw, 32px);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.01em;
}

.result-copy p {
  margin: 0 0 15px;
  color: rgba(252, 247, 235, 0.72);
  font-size: 13px;
  line-height: 1.75;
}

.result-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.result-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border: 1px solid rgba(255, 249, 235, 0.17);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 250, 240, 0.86);
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1.4;
}

.result-pill strong {
  font-weight: 700;
  color: #fffaf0;
}

.result-pill .icon {
  width: 13px;
  height: 13px;
}

.result-pill.pill-good .icon {
  color: #b5dfc2;
}

.result-pill.pill-bad .icon {
  color: #f3b6a6;
}

.review-filter-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 13px;
}

.review-filter-row h2 {
  margin: 0;
  color: var(--ink);
  font-family: var(--font-serif);
  font-size: 23px;
  font-weight: 800;
  line-height: 1.3;
}

.filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 33px;
  padding: 6px 11px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(255, 253, 248, 0.55);
  color: var(--muted);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background 0.16s ease,
    border-color 0.16s ease,
    color 0.16s ease;
}

.filter-btn:hover {
  border-color: var(--line-strong);
  background: var(--surface);
  color: var(--ink);
}

.filter-btn.active {
  border-color: var(--green);
  background: var(--green);
  color: #fffaf0;
  font-weight: 600;
}

.filter-btn span {
  opacity: 0.7;
  font-variant-numeric: tabular-nums;
}

.review-items {
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.review-item {
  padding: 22px 25px 21px;
}

.review-item.is-wrong {
  border-left: 3px solid #d89b8d;
}

.review-item.is-correct {
  border-left: 3px solid #9dc2aa;
}

.review-item-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.review-item-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.item-index {
  color: var(--muted);
  font-size: 12px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.result-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
}

.result-badge .icon {
  width: 14px;
  height: 14px;
  stroke-width: 2.3;
}

.result-badge.correct {
  background: var(--green-soft);
  color: #24654c;
}

.result-badge.wrong {
  background: var(--red-soft);
  color: var(--red);
}

.review-stem {
  margin: 12px 0 15px;
  color: var(--ink);
  font-size: 18px;
  font-weight: 650;
  line-height: 1.68;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.review-options {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-bottom: 14px;
}

.review-option {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #fcfaf5;
  color: var(--ink-2);
  font-size: 13.5px;
  line-height: 1.65;
}

.review-option .option-key {
  width: 25px;
  height: 25px;
  font-size: 10.5px;
  border-width: 1px;
}

.review-option .option-key .icon {
  width: 14px;
  height: 14px;
}

.review-option .option-body {
  font-size: inherit;
  padding-top: 1px;
}

.review-option .review-option-mark {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin: 2px 0 0 auto;
  padding-left: 10px;
  color: var(--muted);
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
}

.review-option .review-option-mark .icon {
  width: 13px;
  height: 13px;
  stroke-width: 2.3;
}

.review-option.correct {
  border-color: #bcd8c6;
  background: #eff7f1;
  color: var(--ink);
}

.review-option.correct .option-key {
  border-color: #2e7a5a;
  background: #2e7a5a;
  color: #fff;
}

.review-option.correct .review-option-mark {
  color: #256a4e;
}

.review-option.wrong-pick {
  border-color: #ebc8be;
  background: #fcf0ec;
  color: var(--ink);
}

.review-option.wrong-pick .option-key {
  border-color: var(--red);
  background: var(--red);
  color: #fff;
}

.review-option.wrong-pick .review-option-mark {
  color: var(--red);
}

.review-answer-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 11px 34px;
  margin-bottom: 13px;
  padding: 13px 15px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: var(--surface-2);
}

.review-explanation {
  padding-top: 13px;
  border-top: 1px dashed var(--line-strong);
}

.review-explanation p {
  margin: 4px 0 0;
  color: var(--ink-2);
  font-size: 13.5px;
  line-height: 1.8;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.review-item-foot {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 15px;
  color: var(--muted-2);
  font-size: 11px;
  line-height: 1.5;
}

.review-item-foot .icon {
  width: 13px;
  height: 13px;
}

.review-item-foot .dot-sep {
  color: var(--line-strong);
}

/* ---------- Banks ---------- */

.privacy-banner {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-bottom: 21px;
  padding: 14px 17px;
  border: 1px solid #cddfd2;
  border-radius: 16px;
  background: rgba(235, 244, 237, 0.78);
}

.privacy-banner-icon {
  width: 36px;
  height: 36px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 11px;
  background: var(--green);
  color: #fff9ee;
}

.privacy-banner-icon .icon {
  width: 18px;
  height: 18px;
}

.privacy-banner-copy {
  min-width: 0;
  flex: 1;
}

.privacy-banner-copy strong {
  display: block;
  margin-bottom: 2px;
  color: var(--ink-2);
  font-size: 12.5px;
  font-weight: 700;
}

.privacy-banner-copy span {
  display: block;
  color: var(--muted);
  font-size: 11.5px;
  line-height: 1.65;
}

.bank-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
  margin-bottom: 23px;
}

.bank-card {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 22px 23px 18px;
  transition:
    border-color 0.16s ease,
    box-shadow 0.16s ease;
}

.bank-card:hover {
  border-color: #d5ccba;
  box-shadow: var(--shadow-md);
}

.bank-card-head {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.bank-icon {
  width: 42px;
  height: 42px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 13px;
  background: var(--amber-soft);
  color: #9a6a24;
}

.bank-icon.tone-green {
  background: var(--green-soft);
  color: var(--green);
}

.bank-icon.tone-coral {
  background: var(--coral-soft);
  color: var(--coral-dark);
}

.bank-icon.tone-blue {
  background: var(--blue-soft);
  color: #456f88;
}

.bank-icon .icon {
  width: 21px;
  height: 21px;
}

.bank-title-wrap {
  flex: 1;
  min-width: 0;
}

.bank-title {
  margin: 1px 0 4px;
  color: var(--ink);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.45;
  overflow-wrap: anywhere;
}

.bank-meta {
  margin: 0;
  color: var(--muted);
  font-size: 11.5px;
  line-height: 1.55;
}

.bank-dist {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.dist-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 8px;
  background: var(--surface-3);
  color: var(--muted);
  font-size: 11px;
  line-height: 1.4;
  white-space: nowrap;
}

.dist-chip strong {
  color: var(--ink-2);
  font-weight: 700;
}

.bank-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}

.bank-foot-note {
  color: var(--muted-2);
  font-size: 11px;
  line-height: 1.5;
}

.bank-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
}

.backup-panel {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 22px;
  border: 1px dashed var(--line-strong);
  border-radius: var(--radius-lg);
  background: rgba(255, 253, 248, 0.46);
}

.backup-icon {
  width: 43px;
  height: 43px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 13px;
  background: var(--surface-3);
  color: var(--green);
}

.backup-icon .icon {
  width: 21px;
  height: 21px;
}

.backup-copy {
  flex: 1 1 auto;
  min-width: 0;
}

.backup-copy h3 {
  margin: 0 0 4px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 700;
}

.backup-copy p {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.7;
}

.backup-actions {
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  gap: 7px;
}

/* ---------- Modals & import ---------- */

.modal-layer {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(13, 28, 23, 0.58);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  animation: fade-in 0.16s ease both;
}

.modal {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: min(100%, 620px);
  max-height: calc(100vh - 48px);
  max-height: calc(100dvh - 48px);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 24px;
  background: var(--surface);
  box-shadow: 0 34px 90px -26px rgba(4, 18, 13, 0.62);
  animation: modal-in 0.21s ease both;
}

.modal.modal-wide {
  width: min(100%, 800px);
}

.modal.modal-confirm {
  width: min(100%, 485px);
}

.modal:focus {
  outline: none;
}

.modal-scroll {
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.modal-header {
  display: flex;
  align-items: flex-start;
  gap: 13px;
  padding: 23px 25px 0;
}

.modal-header-icon {
  width: 42px;
  height: 42px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 13px;
  background: var(--green-soft);
  color: var(--green);
}

.modal-header-icon.coral {
  background: var(--coral-soft);
  color: var(--coral-dark);
}

.modal-header-icon.danger {
  background: var(--red-soft);
  color: var(--red);
}

.modal-header-icon .icon {
  width: 21px;
  height: 21px;
}

.modal-heading {
  flex: 1;
  min-width: 0;
  padding-top: 1px;
}

.modal-heading h2 {
  margin: 0 0 4px;
  color: var(--ink);
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.01em;
}

.modal-heading p {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.65;
}

.modal-close {
  flex: 0 0 auto;
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  margin: -3px -5px 0 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  transition:
    background 0.16s ease,
    color 0.16s ease;
}

.modal-close:hover {
  background: var(--surface-3);
  color: var(--ink);
}

.modal-close .icon {
  width: 19px;
  height: 19px;
}

.modal-body {
  padding: 20px 25px 25px;
}

.modal-tabs {
  display: flex;
  gap: 4px;
  margin: 18px 25px 0;
  padding: 4px;
  border-radius: 13px;
  background: #efe9dd;
}

.modal-tab {
  flex: 1;
  min-height: 37px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 7px 10px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.16s ease,
    color 0.16s ease,
    box-shadow 0.16s ease;
}

.modal-tab .icon {
  width: 16px;
  height: 16px;
}

.modal-tab:hover {
  color: var(--ink);
}

.modal-tab.active {
  background: var(--surface);
  color: var(--ink);
  box-shadow: 0 2px 7px rgba(35, 48, 40, 0.1);
}

.dropzone {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 30px 22px 27px;
  border: 1.5px dashed #b9c3b6;
  border-radius: 18px;
  background: #faf7f0;
  color: var(--ink);
  text-align: center;
  cursor: pointer;
  transition:
    border-color 0.17s ease,
    background 0.17s ease,
    transform 0.17s ease;
}

.dropzone:hover,
.dropzone.is-dragging {
  border-color: var(--green);
  background: var(--green-softer);
}

.dropzone.is-dragging {
  transform: scale(1.006);
}

.dropzone-icon {
  width: 52px;
  height: 52px;
  display: grid;
  place-items: center;
  margin-bottom: 6px;
  border-radius: 17px;
  background: var(--green-soft);
  color: var(--green);
}

.dropzone-icon .icon {
  width: 25px;
  height: 25px;
}

.dropzone-title {
  display: block;
  color: var(--ink);
  font-size: 15px;
  font-weight: 700;
  line-height: 1.5;
}

.dropzone-sub {
  display: block;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.65;
}

.dropzone-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  padding: 8px 13px;
  border-radius: 10px;
  background: var(--green);
  color: #fffaf0;
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.3;
}

.dropzone-cta .icon {
  width: 15px;
  height: 15px;
}

.import-aside {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin-top: 15px;
  color: var(--muted);
  font-size: 11.5px;
  line-height: 1.7;
}

.import-aside-links {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.import-aside .text-btn {
  padding: 3px 5px;
  color: var(--green);
  font-weight: 600;
}

.import-aside .text-btn:hover {
  background: var(--green-soft);
  color: var(--green-dark);
}

.paste-tip {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  margin: 0 0 15px;
  padding: 10px 12px;
  border-radius: 11px;
  background: var(--green-softer);
  color: var(--ink-2);
  font-size: 11.5px;
  line-height: 1.7;
}

.paste-tip .icon {
  width: 15px;
  height: 15px;
  margin-top: 2px;
  color: var(--green);
}

.textarea.mono {
  min-height: 208px;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 1.65;
  tab-size: 2;
  white-space: pre;
  overflow-wrap: normal;
  overflow-x: auto;
}

.textarea.mono.wrap {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.field-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: 10px;
  margin-bottom: 15px;
}

.field-row .field {
  margin-bottom: 0;
}

.field-note {
  margin: -3px 0 14px;
  color: var(--muted);
  font-size: 11.5px;
  line-height: 1.65;
}

.file-picked {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 15px;
  padding: 11px 13px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: var(--surface-2);
}

.file-picked-icon {
  width: 34px;
  height: 34px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: var(--surface);
  color: var(--green);
}

.file-picked-icon .icon {
  width: 18px;
  height: 18px;
}

.file-picked-copy {
  flex: 1;
  min-width: 0;
}

.file-picked-copy strong {
  display: block;
  overflow: hidden;
  color: var(--ink-2);
  font-size: 12.5px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.file-picked-copy span {
  display: block;
  margin-top: 2px;
  color: var(--muted);
  font-size: 11px;
}

.preview-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  color: var(--ink-2);
  font-size: 13px;
  line-height: 1.5;
}

.preview-head-icon {
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  border-radius: 9px;
  background: var(--green-soft);
  color: var(--green);
}

.preview-head-icon .icon {
  width: 16px;
  height: 16px;
}

.preview-head strong {
  font-weight: 700;
}

.preview-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 9px;
  margin-bottom: 15px;
}

.preview-stat {
  min-width: 0;
  padding: 11px 12px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface-2);
}

.preview-stat strong {
  display: block;
  color: var(--ink);
  font-size: 20px;
  font-weight: 800;
  line-height: 1.25;
  font-variant-numeric: tabular-nums;
}

.preview-stat span {
  display: block;
  margin-top: 2px;
  overflow: hidden;
  color: var(--muted);
  font-size: 10.5px;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.issue-box {
  margin-bottom: 15px;
  padding: 12px 14px;
  border: 1px solid #ecd9b9;
  border-radius: 12px;
  background: var(--amber-soft);
  color: #72592e;
  font-size: 11.5px;
  line-height: 1.7;
}

.issue-box.is-error {
  border-color: #ecc9be;
  background: var(--red-soft);
  color: var(--red-dark);
}

.issue-title {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin-bottom: 4px;
  font-weight: 700;
}

.issue-title .icon {
  width: 15px;
  height: 15px;
  margin-top: 2px;
}

.issue-box ul {
  margin: 0;
  padding-left: 17px;
  max-height: 105px;
  overflow-y: auto;
}

.issue-box li {
  margin: 1px 0;
  overflow-wrap: anywhere;
}

.issue-more {
  margin: 5px 0 0;
  color: inherit;
  opacity: 0.8;
  font-size: 11px;
}

.preview-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-height: 170px;
  overflow-y: auto;
  padding-right: 3px;
}

.preview-item {
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: #fcfaf5;
}

.preview-item-head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
}

.preview-item-index {
  color: var(--muted-2);
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
}

.preview-item-stem {
  display: -webkit-box;
  overflow: hidden;
  color: var(--ink-2);
  font-size: 12px;
  line-height: 1.65;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow-wrap: anywhere;
}

.modal-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 20px;
}

.modal-actions .spacer {
  flex: 1 1 auto;
}

.modal-body .field:last-child {
  margin-bottom: 0;
}

.confirm-copy {
  padding: 4px 25px 0;
  color: var(--ink-2);
  font-size: 13.5px;
  line-height: 1.85;
}

.confirm-copy p {
  margin: 0 0 12px;
}

.confirm-copy p:last-child {
  margin-bottom: 0;
}

.confirm-copy .confirm-warning {
  padding: 11px 13px;
  border: 1px solid #ebd4b4;
  border-radius: 12px;
  background: var(--amber-soft);
  color: #70572d;
  font-size: 12px;
  line-height: 1.75;
}

.confirm-copy .confirm-warning.danger {
  border-color: #ecc9be;
  background: var(--red-soft);
  color: var(--red-dark);
}

.confirm-copy strong {
  color: var(--ink);
  font-weight: 700;
  overflow-wrap: anywhere;
}

.guide-intro {
  margin: 0 0 16px;
  color: var(--ink-2);
  font-size: 12.5px;
  line-height: 1.8;
}

.guide-section {
  margin-top: 19px;
}

.guide-section:first-of-type {
  margin-top: 0;
}

.guide-section h3 {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 0 0 9px;
  color: var(--ink);
  font-size: 13.5px;
  font-weight: 700;
}

.guide-section h3 .num {
  width: 21px;
  height: 21px;
  display: inline-grid;
  place-items: center;
  border-radius: 7px;
  background: var(--green-soft);
  color: var(--green);
  font-size: 10.5px;
  font-weight: 800;
}

.guide-types {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
}

.guide-type {
  padding: 10px 11px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: var(--surface-2);
  color: var(--muted);
  font-size: 11px;
  line-height: 1.7;
}

.guide-type strong {
  display: block;
  margin-bottom: 2px;
  color: var(--ink-2);
  font-size: 12px;
  font-weight: 700;
}

.guide-type code {
  padding: 1px 4px;
  border-radius: 4px;
  background: #ece4d4;
  color: #725f4d;
  font-family: var(--font-mono);
  font-size: 10px;
}

.guide-code {
  margin: 0;
  padding: 13px 14px;
  overflow-x: auto;
  border: 1px solid #ddd6c8;
  border-radius: 12px;
  background: #f5f0e6;
  color: #425349;
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.75;
  white-space: pre;
  tab-size: 2;
}

.guide-note {
  margin: 8px 0 0;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.75;
}

.guide-download {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
}

.guide-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
}

.guide-safety {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.5;
}

.guide-safety .icon {
  width: 14px;
  height: 14px;
  color: var(--green);
}

.loading-line {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 40px 15px;
  color: var(--muted);
  font-size: 13px;
}

.spinner {
  width: 17px;
  height: 17px;
  border: 2px solid #d9d3c6;
  border-top-color: var(--green);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

/* ---------- Toast / misc ---------- */

.toast-root {
  position: fixed;
  left: 50%;
  bottom: 27px;
  z-index: 200;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: min(92vw, 470px);
  transform: translateX(-50%);
  pointer-events: none;
}

.toast {
  display: flex;
  align-items: center;
  gap: 9px;
  max-width: 100%;
  padding: 12px 15px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
  background: var(--green-dark);
  color: #fffaf0;
  box-shadow: 0 18px 40px -18px rgba(10, 25, 19, 0.65);
  font-size: 12.5px;
  line-height: 1.6;
  animation: toast-in 0.22s ease both;
}

.toast.is-leaving {
  opacity: 0;
  transform: translateY(8px);
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.toast .icon {
  width: 17px;
  height: 17px;
  flex: 0 0 auto;
  color: #b5dfc3;
  stroke-width: 2.1;
}

.toast.toast-error {
  background: #793126;
}

.toast.toast-error .icon {
  color: #ffd4c8;
}

.toast.toast-info .icon {
  color: #f2d09d;
}

.noscript {
  position: fixed;
  inset: 0;
  z-index: 999;
  display: grid;
  place-items: center;
  padding: 30px;
  background: var(--bg);
  color: var(--ink);
  text-align: center;
}

.page-fade {
  animation: page-in 0.24s ease both;
}

/* ---------- Animations ---------- */

@keyframes page-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(7px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes modal-in {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes toast-in {
  from {
    opacity: 0;
    transform: translateY(9px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ---------- Responsive ---------- */

@media (max-width: 1180px) {
  :root {
    --sidebar-w: 226px;
  }

  .sidebar {
    padding-left: 16px;
    padding-right: 16px;
  }

  .topbar,
  .main {
    padding-left: 30px;
    padding-right: 30px;
  }

  .onboarding {
    gap: 20px;
  }

  .onboarding h1 {
    font-size: clamp(39px, 4.5vw, 56px);
  }

  .home-grid {
    grid-template-columns: minmax(0, 1.17fr) minmax(280px, 0.83fr);
    gap: 18px;
  }

  .start-panel {
    padding: 28px 27px 25px;
  }

  .quiz-layout {
    grid-template-columns: minmax(0, 1fr) 254px;
    gap: 18px;
  }

  .quiz-card {
    padding-left: 28px;
    padding-right: 28px;
  }
}

@media (max-width: 980px) {
  .app-shell {
    display: block;
  }

  .sidebar {
    display: none;
  }

  .topbar {
    position: sticky;
    top: 0;
    z-index: 20;
    min-height: 62px;
    padding: 13px 22px 10px;
    background: rgba(243, 239, 229, 0.87);
    -webkit-backdrop-filter: blur(12px);
    backdrop-filter: blur(12px);
  }

  .mobile-brand {
    display: inline-flex;
  }

  .topbar-context {
    display: none;
  }

  .main {
    padding: 17px 22px 110px;
  }

  .mobile-nav {
    position: fixed;
    left: 50%;
    bottom: 13px;
    z-index: 60;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 4px;
    width: min(calc(100vw - 28px), 560px);
    padding: 6px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 21px;
    background: rgba(20, 62, 50, 0.96);
    box-shadow: 0 19px 40px -14px rgba(12, 32, 24, 0.65);
    -webkit-backdrop-filter: blur(12px);
    backdrop-filter: blur(12px);
    transform: translateX(-50%);
  }

  .mobile-nav-link {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    min-height: 49px;
    border-radius: 15px;
    color: rgba(253, 247, 233, 0.67);
    font-size: 10.5px;
    font-weight: 500;
    line-height: 1.25;
    text-decoration: none;
    transition:
      background 0.16s ease,
      color 0.16s ease;
  }

  .mobile-nav-link .icon {
    width: 19px;
    height: 19px;
  }

  .mobile-nav-link.active {
    background: #f3eddf;
    color: var(--green-dark);
    font-weight: 700;
  }

  .mobile-nav-icon-wrap {
    position: relative;
    display: inline-flex;
  }

  .mobile-badge {
    position: absolute;
    top: -6px;
    right: -11px;
    min-width: 15px;
    height: 15px;
    display: grid;
    place-items: center;
    padding: 0 4px;
    border-radius: 999px;
    background: #e1855a;
    color: #fffaf0;
    font-size: 9px;
    font-style: normal;
    font-weight: 700;
    line-height: 1;
  }

  .toast-root {
    bottom: 85px;
  }

  .onboarding {
    grid-template-columns: minmax(0, 1.07fr) minmax(300px, 0.93fr);
    min-height: 0;
    padding-top: 24px;
  }

  .onboarding h1 {
    font-size: clamp(38px, 5.3vw, 52px);
  }

  .onboarding-art {
    min-height: 380px;
    transform: scale(0.88);
  }

  .home-grid {
    grid-template-columns: 1fr;
  }

  .home-side {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
  }

  .quiz-layout {
    grid-template-columns: 1fr;
  }

  .quiz-rail {
    order: -1;
  }

  .progress-panel {
    position: static;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 4px 22px;
    padding: 15px 19px;
  }

  .rail-title-row {
    grid-column: 1 / -1;
  }

  .progress-ring {
    width: 80px;
    height: 80px;
    grid-row: 2 / span 3;
    margin: 0;
  }

  .progress-ring .ring-track,
  .progress-ring .ring-value {
    stroke-width: 11;
  }

  .progress-ring-copy strong {
    font-size: 20px;
  }

  .progress-ring-copy strong small {
    font-size: 10px;
  }

  .progress-ring-copy span {
    margin-top: 0;
    font-size: 8.5px;
  }

  .rail-summary {
    grid-column: 2;
    margin: 0;
    text-align: left;
  }

  .dot-map {
    grid-column: 2;
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    margin: 0;
    gap: 5px;
    max-height: 64px;
    overflow: hidden;
  }

  .dot {
    width: 23px;
    min-height: 23px;
    aspect-ratio: auto;
    height: 23px;
    border-radius: 7px;
    font-size: 9.5px;
  }

  .dot-legend {
    grid-column: 2;
    justify-content: flex-start;
  }

  .rail-note,
  .rail-long-note {
    grid-column: 1 / -1;
    margin-top: 9px;
    padding-top: 10px;
  }

  .rail-long-note {
    padding: 9px 11px;
  }

  .bank-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .onboarding {
    grid-template-columns: 1fr;
    gap: 12px;
    padding-top: 16px;
  }

  .onboarding h1 {
    font-size: clamp(38px, 8.8vw, 54px);
  }

  .onboarding-lead {
    font-size: 14.5px;
  }

  .onboarding-art {
    min-height: 386px;
    margin: 0 auto -4px;
    transform: scale(0.95);
    width: 100%;
    max-width: 430px;
  }

  .steps-grid {
    grid-template-columns: 1fr;
    gap: 0;
    margin-top: 2px;
  }

  .step-card {
    padding: 16px 5px;
  }

  .step-card:last-child {
    border-bottom: 1px solid var(--line-strong);
  }

  .page-head {
    align-items: flex-start;
    flex-direction: column;
    gap: 15px;
    margin-top: 10px;
  }

  .page-head-actions {
    width: 100%;
  }

  .session-head {
    flex-direction: row;
    align-items: center;
  }

  .session-head .page-head-copy .eyebrow {
    margin-bottom: 3px;
  }

  .session-head h1 {
    font-size: 27px;
  }

  .session-head > .btn {
    flex: 0 0 auto;
  }

  .quiz-card {
    padding: 22px 21px 23px;
    min-height: 0;
  }

  .quiz-actions {
    padding-top: 19px;
  }

  .shortcut-hint {
    display: none;
  }

  .quiz-primary-action {
    width: 100%;
    margin-left: 0;
  }

  .question-stem {
    font-size: 20px;
  }

  .bank-grid {
    grid-template-columns: 1fr;
  }

  .backup-panel {
    align-items: flex-start;
    flex-wrap: wrap;
  }

  .backup-actions {
    width: 100%;
    padding-left: 59px;
  }

  .history-card {
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 12px;
    padding: 18px;
  }

  .history-copy {
    flex-basis: calc(100% - 64px);
  }

  .history-title {
    white-space: normal;
  }

  .history-score {
    flex: 1 1 auto;
    padding-left: 57px;
    text-align: left;
    display: flex;
    align-items: baseline;
    gap: 9px;
  }

  .history-score strong {
    font-size: 22px;
  }

  .history-chevron {
    margin-left: auto;
    align-self: center;
  }

  .result-hero {
    gap: 19px;
    padding: 24px 22px;
  }

  .result-ring {
    width: 112px;
    height: 112px;
  }

  .result-ring-copy strong {
    font-size: 29px;
  }

  .result-copy h2 {
    font-size: 24px;
  }

  .review-option {
    flex-wrap: wrap;
  }

  .review-option .review-option-mark {
    flex-basis: 100%;
    padding-left: 35px;
    margin-top: -4px;
  }

  .summary-stat {
    padding: 0 16px;
  }
}

@media (max-width: 560px) {
  .topbar {
    padding: 11px 16px 8px;
  }

  .topbar-actions {
    gap: 10px;
  }

  .local-chip {
    display: none;
  }

  .main {
    padding: 11px 16px 108px;
  }

  .mobile-brand-name {
    font-size: 21px;
  }

  .brand-mark-sm {
    width: 31px;
    height: 31px;
    border-radius: 10px;
  }

  .onboarding {
    padding: 12px 2px 16px;
  }

  .kicker {
    margin-bottom: 16px;
    font-size: 10px;
  }

  .onboarding h1 {
    font-size: clamp(35px, 10.4vw, 46px);
    margin-bottom: 17px;
  }

  .onboarding h1 em::after {
    height: 9px;
    bottom: 2px;
  }

  .onboarding-lead {
    font-size: 14px;
    line-height: 1.85;
    margin-bottom: 22px;
  }

  .hero-actions {
    gap: 9px;
  }

  .hero-actions .btn {
    flex: 1 1 155px;
    min-height: 49px;
    padding-left: 12px;
    padding-right: 12px;
    font-size: 14px;
  }

  .privacy-points {
    gap: 7px 14px;
    font-size: 11.5px;
  }

  .onboarding-art {
    min-height: 350px;
    transform: scale(0.84);
    margin-top: -26px;
    margin-bottom: -28px;
  }

  .page-head {
    margin-top: 5px;
    margin-bottom: 19px;
  }

  .page-head h1 {
    font-size: 38px;
  }

  .page-head p {
    font-size: 13px;
  }

  .start-panel {
    padding: 23px 20px 22px;
  }

  .start-head h2 {
    font-size: 26px;
  }

  .icon-tile {
    width: 42px;
    height: 42px;
    border-radius: 13px;
  }

  .start-cta-row .btn {
    flex-basis: 100%;
  }

  .home-side {
    display: flex;
  }

  .overview-panel,
  .recent-panel {
    padding: 20px 19px;
  }

  .overview-metric strong {
    font-size: 23px;
  }

  .overview-metric + .overview-metric {
    padding-left: 11px;
  }

  .session-head h1 {
    font-size: 25px;
  }

  .quiz-topline {
    gap: 10px;
    margin-bottom: 19px;
  }

  .inline-progress {
    width: 43%;
  }

  .inline-progress-text {
    display: none;
  }

  .option {
    gap: 10px;
    padding: 13px 12px;
  }

  .option-state {
    font-size: 10px;
  }

  .option-state .icon {
    width: 12px;
    height: 12px;
  }

  .tf-options {
    gap: 8px;
  }

  .option.tf-option {
    padding: 14px 11px;
    gap: 8px;
  }

  .tf-option .option-state {
    display: none;
  }

  .feedback {
    padding: 16px 15px;
  }

  .wrong-card,
  .review-item {
    padding: 18px 17px;
  }

  .wrong-stem,
  .review-stem {
    font-size: 17px;
  }

  .wrong-actions {
    gap: 6px;
  }

  .wrong-toolbar {
    align-items: flex-start;
    gap: 10px;
  }

  .wrong-tip {
    flex-basis: 100%;
  }

  .review-summary-band {
    padding: 17px 2px;
    margin-bottom: 16px;
  }

  .summary-stat {
    padding: 0 12px;
  }

  .summary-stat strong {
    font-size: 25px;
  }

  .summary-stat span {
    font-size: 10.5px;
  }

  .result-hero {
    flex-wrap: wrap;
    gap: 15px 19px;
    padding: 21px 19px;
  }

  .result-ring {
    width: 98px;
    height: 98px;
  }

  .result-ring-copy strong {
    font-size: 25px;
  }

  .result-copy {
    flex: 1;
    flex-basis: calc(100% - 120px);
  }

  .result-copy h2 {
    font-size: 22px;
  }

  .result-copy p {
    font-size: 12px;
    margin-bottom: 0;
  }

  .result-pills {
    width: 100%;
  }

  .detail-head {
    align-items: flex-start;
  }

  .review-item-head {
    align-items: flex-start;
  }

  .bank-card {
    padding: 19px 18px 16px;
  }

  .bank-foot {
    flex-direction: column;
    align-items: flex-start;
  }

  .bank-actions {
    width: 100%;
  }

  .bank-actions .btn {
    flex: 1;
  }

  .bank-actions .text-btn {
    padding-left: 8px;
    padding-right: 8px;
  }

  .backup-actions {
    padding-left: 0;
  }

  .backup-actions .btn {
    flex: 1 1 120px;
  }

  .privacy-banner {
    align-items: flex-start;
    padding: 13px;
  }

  .modal-layer {
    align-items: flex-end;
    padding: 0;
  }

  .modal,
  .modal.modal-wide,
  .modal.modal-confirm {
    width: 100%;
    max-height: 92vh;
    max-height: 92dvh;
    border-radius: 23px 23px 0 0;
    animation: sheet-in 0.23s ease both;
  }

  .modal-header {
    padding: 20px 19px 0;
  }

  .modal-heading h2 {
    font-size: 23px;
  }

  .modal-tabs {
    margin: 15px 19px 0;
  }

  .modal-body {
    padding: 17px 19px calc(21px + env(safe-area-inset-bottom, 0px));
  }

  .confirm-copy {
    padding-left: 19px;
    padding-right: 19px;
  }

  .modal .modal-actions {
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }

  .dropzone {
    padding: 25px 14px 23px;
  }

  .field-row {
    grid-template-columns: 1fr;
  }

  .field-row .btn {
    width: 100%;
  }

  .guide-types {
    grid-template-columns: 1fr;
  }

  .modal-tab {
    font-size: 11.5px;
    padding-left: 6px;
    padding-right: 6px;
  }

  .preview-stats {
    gap: 6px;
  }

  .preview-stat {
    padding: 9px 8px;
  }

  .preview-stat strong {
    font-size: 18px;
  }

  .modal-actions .btn {
    flex: 1 1 125px;
  }

  .modal-actions .spacer {
    display: none;
  }

  .empty-state {
    padding: 43px 18px;
  }

  .detail-head .text-btn {
    align-self: flex-start;
  }
}

@keyframes sheet-in {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

.sx {
  color: var(--ink);
  line-height: 1.7;
  overflow-wrap: anywhere;
  min-width: 0;
}
.sx.panel,
dialog.sx {
  padding: clamp(15px, 3vw, 32px);
  margin-bottom: 20px;
}
.sx :where(button, select, input:not([type="checkbox"]), textarea, .pill) {
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  background: var(--surface);
  color: var(--ink);
  padding: 9px 13px;
  font: inherit;
  max-width: 100%;
}
.sx :is(input:not([type="checkbox"]), textarea, select) {
  display: block;
  width: 100%;
  margin: 5px 0 12px;
}
.sx input[type="checkbox"],
.sx progress {
  accent-color: var(--green);
}
.sx button,
.sx summary,
.sx .pill {
  cursor: pointer;
  font-weight: 600;
}
.sx button:hover,
.sx .pill:has(:checked),
.sx .chosen,
.sx .solution {
  background: var(--green-soft);
  border-color: var(--green);
}
.sx .solid,
.sx .solid:hover {
  color: white;
  background: var(--green);
}
#planner > .solid {
  width: 100%;
  margin-top: 12px;
}
.sx .pairs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px 14px;
}
.sx .lineup,
.qrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin: 12px 0;
}
.sx .lineup strong {
  margin-right: auto;
}
.sx label {
  min-width: 0;
  font-size: 14px;
}
.sx progress {
  width: 100%;
  height: 10px;
}
.sx details {
  margin-top: 16px;
}
.sx p,
.sx summary {
  margin: 8px 0;
  color: var(--ink-2);
}
.heat {
  display: grid;
  grid-template-columns: repeat(35, 1fr);
  gap: 3px;
  margin: 10px 0;
}
.heat i {
  background: var(--green);
  aspect-ratio: 1;
  border-radius: 4px;
}
.sx.session {
  max-width: 860px;
  margin: auto;
}
.sx.session :is(h2, .answer, .solution, textarea) {
  font-size: var(--reading);
  white-space: pre-wrap;
  margin: 16px 0;
}
.sx .answer {
  display: block;
  text-align: left;
  width: 100%;
  padding: 15px;
}
.sx .solution {
  padding: 18px;
  border-radius: 16px;
}
.diagram {
  display: block;
  max-height: 360px;
  max-width: 100%;
  margin: 12px auto;
  object-fit: contain;
}
dialog.sx {
  margin: auto;
  width: min(740px, 95vw);
  max-height: 90dvh;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 22px;
}
dialog.sx::backdrop {
  background: #122b2466;
  backdrop-filter: blur(4px);
}
#questionList {
  max-height: 34vh;
  overflow: auto;
  margin-bottom: 14px;
}
.qrow {
  border-bottom: 1px solid var(--line);
  padding-bottom: 10px;
}
.qrow label {
  flex: 1;
}
.night {
  filter: invert(0.91) hue-rotate(180deg);
  background: #171a18;
}
.night img {
  filter: hue-rotate(180deg) invert(1);
}
@media (max-width: 550px) {
  .heat {
    grid-template-columns: repeat(7, 1fr);
  }
  .sx .pairs {
    grid-template-columns: 1fr;
  }
  .sx .lineup {
    gap: 6px;
  }
  .sx button {
    padding: 9px;
  }
}

.sx.session button.answer[aria-pressed="true"] {
  background: var(--green-soft);
  border-color: var(--green);
  box-shadow: inset 0 0 0 1px var(--green);
  color: var(--green-dark);
}
.sx.session .answer[aria-pressed="true"]::after {
  content: "已选";
  display: inline-block;
  margin-inline-start: 12px;
  padding: 2px 9px;
  border-radius: 12px;
  background: var(--green);
  color: white;
  font-size: 14px;
  vertical-align: middle;
}

.sx.session button.answer.right {
  background: var(--green-soft);
  color: var(--green-dark);
  border-color: var(--green);
}
.sx.session button.answer.miss[aria-pressed="true"],
.sx.session .solution.miss {
  background: #fff1b3;
  color: #643b00;
  border: 2px solid #df9e00;
  box-shadow: none;
}
.sx.session .solution.miss {
  border-inline-start-width: 7px;
}
.sx.session .solution.miss strong {
  font-size: 1.15em;
}
.sx.session .solution.miss p { color: inherit; }
.sx.session .answer.miss[aria-pressed="true"]::after {
  content: "选错";
  background: #ffce38;
  color: #513100;
}
</style>
</head>
<body>
  <a class="skip-link" href="#main">跳到主要内容</a>

  <svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite" aria-hidden="true" focusable="false">
    <symbol id="i-book-open" viewBox="0 0 24 24"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></symbol>
    <symbol id="i-notebook" viewBox="0 0 24 24"><path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/></symbol>
    <symbol id="i-history" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></symbol>
    <symbol id="i-library" viewBox="0 0 24 24"><path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/></symbol>
    <symbol id="i-upload" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/></symbol>
    <symbol id="i-download" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></symbol>
    <symbol id="i-lock" viewBox="0 0 24 24"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1 1 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
    <symbol id="i-x" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></symbol>
    <symbol id="i-chevron-right" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></symbol>
    <symbol id="i-chevron-down" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
    <symbol id="i-arrow-right" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></symbol>
    <symbol id="i-arrow-left" viewBox="0 0 24 24"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></symbol>
    <symbol id="i-shuffle" viewBox="0 0 24 24"><path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/></symbol>
    <symbol id="i-rotate" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></symbol>
    <symbol id="i-trash" viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/></symbol>
    <symbol id="i-pencil" viewBox="0 0 24 24"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></symbol>
    <symbol id="i-file-text" viewBox="0 0 24 24"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></symbol>
    <symbol id="i-alert" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></symbol>
    <symbol id="i-sparkles" viewBox="0 0 24 24"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="M12 5v14"/></symbol>
    <symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></symbol>
    <symbol id="i-help" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></symbol>
    <symbol id="i-hard-drive" viewBox="0 0 24 24"><path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M6 16h.01"/><path d="M10 16h.01"/></symbol>
    <symbol id="i-circle-check" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></symbol>
    <symbol id="i-circle-x" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></symbol>
    <symbol id="i-clipboard" viewBox="0 0 24 24"><rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></symbol>
    <symbol id="i-bookmark" viewBox="0 0 24 24"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></symbol>
  </svg>

  <div class="app-shell">
    <aside class="sidebar" aria-label="侧边导航">
      <a class="brand" href="#/practice" aria-label="拾题 · 返回刷题">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32"><path d="M10 7.5h9.5a3 3 0 0 1 3 3V24a1 1 0 0 1-1.6.8L16 20.7l-4.9 4.1A1 1 0 0 1 9.5 24V9.5a2 2 0 0 1 .5-2Z" fill="currentColor"/><path d="m13 14.8 2.2 2.2 4-4.4" fill="none" stroke="#fff5e3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span class="brand-copy">
          <span class="brand-name">拾题</span>
          <span class="brand-sub">LOCAL STUDY</span>
        </span>
      </a>

      <p class="nav-label">学习空间</p>
      <nav class="side-nav" aria-label="主要导航">
        <a class="nav-link" href="#/practice" data-nav="practice">
          <svg class="icon" aria-hidden="true"><use href="#i-book-open"></use></svg>
          <span>刷题</span>
        </a>
        <a class="nav-link" href="#/wrong" data-nav="wrong">
          <svg class="icon" aria-hidden="true"><use href="#i-notebook"></use></svg>
          <span>错题本</span>
          <span class="nav-badge" data-nav-badge="wrong" hidden>0</span>
        </a>
        <a class="nav-link" href="#/review" data-nav="review">
          <svg class="icon" aria-hidden="true"><use href="#i-history"></use></svg>
          <span>刷题回顾</span>
        </a>
        <a class="nav-link" href="#/banks" data-nav="banks">
          <svg class="icon" aria-hidden="true"><use href="#i-library"></use></svg>
          <span>题库管理</span>
        </a>
      </nav>

      <div class="sidebar-bottom">
        <div class="local-card">
          <div class="local-card-head">
            <svg class="icon" aria-hidden="true"><use href="#i-shield"></use></svg>
            <span>只属于你的学习空间</span>
          </div>
          <p>无需账号，题库与记录仅保存在当前浏览器，不会上传到任何服务器。</p>
        </div>
        <p class="sidebar-sign">拾题 · 一题一得</p>
      </div>
    </aside>

    <div class="workspace">
      <header class="topbar">
        <a class="mobile-brand" href="#/practice" aria-label="拾题 · 返回刷题">
          <span class="brand-mark brand-mark-sm" aria-hidden="true">
            <svg viewBox="0 0 32 32"><path d="M10 7.5h9.5a3 3 0 0 1 3 3V24a1 1 0 0 1-1.6.8L16 20.7l-4.9 4.1A1 1 0 0 1 9.5 24V9.5a2 2 0 0 1 .5-2Z" fill="currentColor"/><path d="m13 14.8 2.2 2.2 4-4.4" fill="none" stroke="#fff5e3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
          <span class="mobile-brand-name">拾题</span>
        </a>
        <div class="topbar-context" aria-label="当前位置">
          <span>本地学习空间</span>
          <span class="context-sep">/</span>
          <strong id="topbar-current">刷题</strong>
        </div>
        <div class="topbar-actions">
          <span class="local-chip"><i aria-hidden="true"></i>离线可用</span>
          <span class="save-indicator" data-save-status="saved" role="status" aria-live="polite">
            <i aria-hidden="true"></i><span data-save-text>已自动保存</span>
          </span>
        </div>
      </header>

      <main class="main" id="main" tabindex="-1">
        <div class="main-inner" id="app">
          <div class="loading-line"><span class="spinner"></span>正在打开你的本地学习空间…</div>
        </div>
      </main>
    </div>
  </div>

  <nav class="mobile-nav" aria-label="手机端主导航">
    <a class="mobile-nav-link" href="#/practice" data-mobile-nav="practice">
      <svg class="icon" aria-hidden="true"><use href="#i-book-open"></use></svg><span>刷题</span>
    </a>
    <a class="mobile-nav-link" href="#/wrong" data-mobile-nav="wrong">
      <span class="mobile-nav-icon-wrap"><svg class="icon" aria-hidden="true"><use href="#i-notebook"></use></svg><i class="mobile-badge" data-nav-badge="wrong" hidden>0</i></span><span>错题本</span>
    </a>
    <a class="mobile-nav-link" href="#/review" data-mobile-nav="review">
      <svg class="icon" aria-hidden="true"><use href="#i-history"></use></svg><span>回顾</span>
    </a>
    <a class="mobile-nav-link" href="#/banks" data-mobile-nav="banks">
      <svg class="icon" aria-hidden="true"><use href="#i-library"></use></svg><span>题库</span>
    </a>
  </nav>

  <div id="modal-root"></div>
  <div id="toast-root" class="toast-root" role="status" aria-live="polite" aria-atomic="false"></div>
  <input type="file" id="backup-file-input" accept=".json,application/json" hidden>

  <noscript>
    <div class="noscript">拾题需要启用 JavaScript 才能运行。请允许本页面运行脚本后刷新，所有数据仍然只保存在你的设备上。</div>
  </noscript>
  <script>var StudyLib=(()=>{var Jr=Object.defineProperty;var N1=Object.getOwnPropertyDescriptor;var B1=Object.getOwnPropertyNames;var F1=Object.prototype.hasOwnProperty;var R1=(t,e)=>{for(var r in e)Jr(t,r,{get:e[r],enumerable:!0})},P1=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of B1(e))!F1.call(t,a)&&a!==r&&Jr(t,a,{get:()=>e[a],enumerable:!(n=N1(e,a))||n.enumerable});return t};var q1=t=>P1(Jr({},"__esModule",{value:!0}),t);var Tc={};R1(Tc,{katex:()=>C1,readSheet:()=>wr,unzipSync:()=>lr});var L1=/^[$_\u0080-\uFFFFa-zA-Z][$_\u0080-\uFFFF\w]*$/;function Qr(t){let e={},r={},n=t(),a=t.toString(),i=a.slice(a.indexOf("[")+1,a.lastIndexOf("]")).split(",").map(u=>u.trim());for(let u of i)if(!L1.test(u))throw new Error(`Invalid dependency name: ${u}`);let s=0;for(;s<n.length;){let u=i[s],c=n[s];typeof c=="function"?e[u]=j1(c,u):r[u]=c,s++}return{functions:e,variables:r}}function j1(t,e){let r=t.toString();if(t.prototype)if(r.indexOf("[native code]")>=0){let n=r.indexOf(" ",8)+1,a=r.indexOf("(",n);return r.slice(n,a)}else{let n=r;for(let a in t.prototype)n+=";"+e+".prototype."+a+"="+t.prototype[a].toString();return n}else return r}function en(t,e,r,n,a,i){let s=!1,u,c=()=>{u.stop()},h=(p,v)=>{try{u.ingest(p,v)}catch(b){throw c(),b}};return{start:(p,v)=>{if(s)throw new Error("Was started");s=!0;let b=a();b||(b=V1(e,p),i(b));let[S,A]=b;u=t(S,r,n),A&&h(A,v)},stop:c,ingest:h}}var H1="var onMessage = function(data) {for (var key in data) {self[key] = data[key]}onMessage = (",U1=")(postMessage)}";function V1(t,e){let[r,n]=G1(e);return[r+";"+H1+t.toString()+U1,n]}function G1(t){let e={},r={};for(let a of t){let{functions:i,variables:s}=Qr(a);e=Object.assign(Object.assign({},e),i),r=Object.assign(Object.assign({},r),s)}return[Object.keys(e).map(a=>a+"="+e[a]).join(";"),r]}function tn(t,e,r,n,a,i){let s=!1,u=!1,c=[],h=void 0,d=()=>[],p=()=>[],v,b,S=V=>Xa[V],A=(V,se)=>{Xa[V]=se},z=()=>{if(!s)throw new Error("Not started")},E=()=>{if(s)throw new Error("Was started")},O=()=>{if(u)throw new Error("Was stopped")},F=()=>{if(v)throw new Error("Has alias")},U=V=>{if(typeof V!="function")throw new TypeError("Argument must be a function")},G;if(typeof e=="string"){if(v=e,b=S(v),!b||!b.$)throw new Error("Not found");G=b.$[0],c=b.$[1],d=b.$[2],p=b.$[3],b.$[4]}else G=e;U(G);let k,R=V=>{O(),E(),U(V),c.push(V)},B=()=>{O(),E(),R(()=>[G,p,n]),s=!0,k.start(c,h)},P=()=>{u=!0,k.stop()},K=V=>{k.ingest([Date.now(),V],d(...V))},W,$=Object.assign({inputLatency:W,outputLatency:W,addDependencies(V){F(),R(V)},inputTransferList:V=>{O(),E(),F(),U(V),d=V},outputTransferList:V=>{O(),E(),F(),U(V),p=V},alias(V){O(),E(),F(),v=V,A(v,{$:[G,c,d,p]})},start:B,stop:P},r(B,P,s,u,K,z,E,O));return k=en(t,V=>{let se=-1,ae=-1,Me=n(G,xe=>{V([se,ae,Date.now(),xe],p(xe))});return([xe,De])=>(se=xe,ae=Date.now(),Me(De))},V=>{u||a(V)},([V,se,ae,Ee])=>{u||(V!==-1&&($.inputLatency=se-V),$.outputLatency=Date.now()-ae,i(Ee,P))},()=>{if(v){let V=S(v);if(V)return V.other}},V=>{v&&A(v,Object.assign(Object.assign({},S(v)),{other:V}))}),$}var Xa={};function rn(t,e){let r,n;return tn(t,e,(c,h,d,p,v,b,S,A)=>({call(...z){if(A(),b(),r||n)throw new Error("Previous call not finished");return new Promise((E,O)=>{r=E,n=O,v(z)})},callOnce(...z){return c(),this.call(...z).finally(h)}}),(c,h)=>{let d=p=>p!==null&&typeof p=="object"&&typeof p.then=="function";return p=>{let v=c(...p);d(v)?v.then(h):h(v)}},c=>{if(n)n(c),r=void 0,n=void 0;else throw new Error("`reject` callback not found")},(c,h)=>{if(r)r(c),r=void 0,n=void 0;else throw new Error("`resolve` callback not found")})}function nn(t,e,r){let n=_1(t),a=new Worker(n),i=()=>{n&&(URL.revokeObjectURL(n),n="")};return a.onmessage=s=>{i();let u=s.data,c=u?u[$a]:void 0;if(c){let h=new Error(c[0]);h.stack=c[1];let d=2;for(;d<c.length;)h[c[d][0]]=c[d][1],d++;e(h)}else r(u)},a.onerror=s=>{i(),e(s instanceof ErrorEvent&&s.error instanceof Error?s.error:new Error(s.message||s.type)),a.terminate()},{stop(){a.terminate(),i()},ingest:a.postMessage.bind(a)}}function _1(t){return URL.createObjectURL(new Blob([t+";"+W1],{type:"text/javascript"}))}var $a="$err$",W1="self.onmessage = function(evt) {onMessage(evt.data)};function onErr(err_, msg) {var err = err_ instanceof Error ? err_ : new Error(msg);postMessage({"+$a+':[err.message,err.stack].concat(Object.keys(err).map(function(k){return[k,err[k]]}))})};var postMessage = self.postMessage;addEventListener("error",function(evt) {evt.preventDefault();onErr(evt.error, evt.message);self.close()});addEventListener("unhandledrejection",function(evt) {evt.preventDefault();onErr(evt.reason, String(evt.reason));self.close()})';function Qt(t){return rn(nn,t)}function an(t){"@babel/helpers - typeof";return an=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},an(t)}function on(t){var e=String.fromCodePoint,r=Object.prototype.hasOwnProperty,n=/&#(\d+);|&#x([0-9a-fA-F]+);|&(\w+);/g,a={amp:"&",apos:"'",gt:">",lt:"<",quot:'"'};Object.keys(a).forEach(function(k){a[k.toUpperCase()]=a[k]});function i(k,R,B,P){return P?r.call(a,P)?a[P]:"&"+P+";":e(R||parseInt(B,16))}function s(k){return k.length>3&&k.indexOf("&")!==-1?k.replace(n,i):k}var u="non-whitespace outside of root node";function c(k){return new Error(k)}function h(k){return"missing namespace for prefix <"+k+">"}function d(k){return{get:k,enumerable:!0}}function p(k,R,B,P){B in R||(R[B]=B in k?k[B]:null),k[B]=P}function v(k,R){var B,P;for(B in R)P=R[B],P===null?delete k[B]:k[B]=P}function b(k){return k+"$uri"}function S(k){var R=Object.create(null),B,P;for(B in k)P=k[B],R[P]=P,R[b(P)]=B;return R}function A(k,R){for(var B=k.charCodeAt(R+2)===120,P=R+(B?3:2),K=P,W=0,$;P<k.length;P++){if($=k.charCodeAt(P),$===59)return P!==K&&(W===9||W===10||W===13||W>=32&&W<=55295||W>=57344&&W<=65533||W>=65536&&W<=1114111);if($>=48&&$<=57)$-=48;else if(B&&$>=65&&$<=70)$-=55;else if(B&&$>=97&&$<=102)$-=87;else return!1;W=W*(B?16:10)+$}return!1}function z(k,R){for(var B=k.indexOf("&#",R);B!==-1;){if(!A(k,B))return B;B=k.indexOf("&#",B+2)}return-1}function E(k){return k>191&&k<215||k>215&&k<247||k>247&&k<768||k>879&&k<894||k>894&&k<8192||k>8203&&k<8206||k>8303&&k<8592||k>11263&&k<12272||k>12288&&k<55296||k>55295&&k<56192||k>63743&&k<64976||k>65007&&k<65534}function O(k){return E(k)||k===183||k>767&&k<880||k>8254&&k<8257||k>56319&&k<57344}function F(){return{line:0,column:0}}function U(k){throw k}function G(k){if(!this)return new G(k);var R=k&&k.proxy,B,P,K,W,$=U,Oe,pe,V,se,ae=F,Ee=!1,Me=!1,xe="",De=!1,Be=!1,T=null,x=!1,H,ne,ie,ye;function J(L){L instanceof Error||(L=c(L)),T=L,$(L,ae)}function he(L){Oe&&(L instanceof Error||(L=c(L)),Oe(L,ae))}this.on=function(L,ve){if(typeof ve!="function")throw c("required args <name, cb>");switch(L){case"openTag":P=ve;break;case"text":B=ve;break;case"closeTag":K=ve;break;case"error":$=ve;break;case"warn":Oe=ve;break;case"cdata":W=ve;break;case"attention":se=ve;break;case"question":V=ve;break;case"comment":pe=ve;break;default:throw c("unsupported event: "+L)}return this},this.ns=function(L){if(typeof L>"u"&&(L={}),an(L)!=="object")throw c("required args <nsMap={}>");var ve=Object.create(null),o0;for(o0 in L)ve[o0]=L[o0];return Be=!0,ye=ve,this};function Ge(){H=Be?[]:null,ne=Be?S(ye):null,ie=[],ae=F,x=!1,T=null,Me=!1,xe=""}this.parse=function(L){if(typeof L!="string")throw c("required args <xml=string>");if(Ee)throw c("parse during stream; call end() first");return Ge(),qe(L),ae=F,x=!1,T},this.write=function(L){if(typeof L!="string")throw c("required args <xml=string>");return Ee||(Ge(),Ee=!0),T||(xe=qe(xe+L,!0)||""),this},this.end=function(){return Ee||Ge(),Ee=!1,T||qe(xe),xe="",ae=F,x=!1,T},this.stop=function(){x=!0};function qe(L){var ve=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,o0=null,Qe,W0,Kt=0,p0=!1,e0=!1,Q=0,Z=0,fe,R0,me,te,X0,v0,Se,Jt,Xr,$r,Yr="",Zr=0,tt;function Ga(_e,M0){var t0=_e.indexOf(":");if(t0===-1)return _e;var s0=ne[_e.substring(0,t0)];return s0?M0===s0?_e.substr(t0+1):s0+_e.substr(t0):(he(h(_e.substring(0,t0))),null)}function Kr(){if(tt!==null)return tt;var _e,M0,t0=Be&&ne.xmlns,s0=Be&&De?[]:null,ge=Zr,Le=Yr,l0=Le.length,P0,O0,y0,Ce,bt={},Wa=new Set,h0,ee,le;e:for(;ge<l0;ge++)if(h0=!1,ee=Le.charCodeAt(ge),!(ee===32||ee<14&&ee>8)){for((ee<65||ee>122||ee>90&&ee<97)&&ee!==95&&ee!==58&&!(ee>127&&E(ee))&&(he("illegal first char attribute name"),h0=!0),le=ge+1;le<l0;le++)if(ee=Le.charCodeAt(le),!(ee>96&&ee<123||ee>64&&ee<91||ee>47&&ee<59||ee===46||ee===45||ee===95||ee>127&&O(ee))){if(ee===32||ee<14&&ee>8){he("missing attribute value"),ge=le;continue e}if(ee===61)break;he("illegal attribute name char"),h0=!0}if(Ce=Le.substring(ge,le),Ce==="xmlns:xmlns"&&(he("illegal declaration of xmlns"),h0=!0),ee=Le.charCodeAt(le+1),ee===34)le=Le.indexOf('"',ge=le+2),le===-1&&(le=Le.indexOf("'",ge),le!==-1&&(he("attribute value quote missmatch"),h0=!0));else if(ee===39)le=Le.indexOf("'",ge=le+2),le===-1&&(le=Le.indexOf('"',ge),le!==-1&&(he("attribute value quote missmatch"),h0=!0));else for(he("missing attribute value quotes"),h0=!0,le=le+1;le<l0&&(ee=Le.charCodeAt(le+1),!(ee===32||ee<14&&ee>8));le++);for(le===-1&&(he("missing closing quotes"),le=l0,h0=!0),h0||(O0=Le.substring(ge,le)),Ce==="xmlns:xml"&&O0!=="http://www.w3.org/XML/1998/namespace"&&J("illegal value of xmlns:xml"),ge=le;le+1<l0&&(ee=Le.charCodeAt(le+1),!(ee===32||ee<14&&ee>8));le++)ge===le&&(he("illegal character after attribute end"),h0=!0);if(ge=le+1,h0)continue e;if(Wa.has(Ce)){he("attribute <"+Ce+"> already defined");continue}if(Wa.add(Ce),!Be){bt[Ce]=O0;continue}if(De){if(P0=Ce==="xmlns"?"xmlns":Ce.charCodeAt(0)===120&&Ce.substr(0,6)==="xmlns:"?Ce.substr(6):null,P0!==null){if(_e=s(O0),M0=b(P0),y0=ye[_e],!y0){if(P0==="xmlns"||M0 in ne&&ne[M0]!==_e)do y0="ns"+Kt++;while(typeof ne[y0]<"u");else y0=P0;ye[_e]=y0}ne[P0]!==y0&&(Qe||(Qe=Object.create(null)),o0=null,W0=null,p(ne,Qe,P0,y0),P0==="xmlns"&&(p(ne,Qe,b(y0),_e),t0=y0),p(ne,Qe,M0,_e)),bt[Ce]=O0;continue}s0.push(Ce,O0);continue}Ce=Ga(Ce,t0),Ce!==null&&(bt[Ce]=O0)}if(De)for(ge=0,l0=s0.length;ge<l0;ge++)Ce=Ga(s0[ge++],t0),O0=s0[ge],Ce!==null&&(bt[Ce]=O0);return tt=bt}function I1(){for(var _e=/(\r\n|\r|\n)/g,M0=0,t0=0,s0=0,ge=Z,Le,l0;Q>=s0&&(Le=_e.exec(L),!(!Le||(ge=Le[0].length+Le.index,ge>Q)));)M0+=1,s0=ge;return Q==-1?(t0=ge,l0=L.substring(Z)):Z===0?l0=L.substring(Z,Q):(t0=Q-s0,l0=Z==-1?L.substring(Q):L.substring(Q,Z+1)),{data:l0,line:M0,column:t0}}for(ae=I1,R&&(Xr=Object.create({},{name:d(function(){return Se}),originalName:d(function(){return Jt}),attrs:d(Kr),ns:d(function(){return W0||(W0=Object.assign(Object.create(null),ne)),W0})}));Z!==-1;){if(L.charCodeAt(Z)===60?Q=Z:Q=L.indexOf("<",Z),Q===-1){if(ve)return L.substring(Z);if(ie.length)return J("unexpected end of file");if(!Me)return J("missing start tag");Z<L.length&&L.substring(Z).trim()&&he(u);return}if(Me||(Me=!0),Z!==Q){if(ie.length){if($r=L.substring(Z,Q),fe=z($r,0),fe!==-1)return Q=Z+fe,J("invalid character reference");if(B&&(B($r,s,ae),x))return}else if(L.substring(Z,Q).trim()&&(he(u),x))return}if(te=L.charCodeAt(Q+1),te===33){if(me=L.charCodeAt(Q+2),me===91&&L.substr(Q+3,6)==="CDATA["){if(Z=L.indexOf("]]>",Q),Z===-1)return ve?L.substring(Q):J("unclosed cdata");if(W&&(W(L.substring(Q+9,Z),ae),x))return;Z+=3;continue}if(me===45&&L.charCodeAt(Q+3)===45){if(Z=L.indexOf("-->",Q),Z===-1)return ve?L.substring(Q):J("unclosed comment");if(pe&&(pe(L.substring(Q+4,Z),s,ae),x))return;Z+=3;continue}}if(te===63){if(Z=L.indexOf("?>",Q),Z===-1)return ve?L.substring(Q):J("unclosed question");if(V&&(V(L.substring(Q,Z+2),ae),x))return;Z+=2;continue}for(fe=Q+1;;fe++){if(X0=L.charCodeAt(fe),isNaN(X0))return ve?L.substring(Q):(Z=-1,J("unclosed tag"));if(X0===34){if(me=L.indexOf('"',fe+1),me===-1&&ve)return L.substring(Q);fe=me!==-1?me:fe}else if(X0===39){if(me=L.indexOf("'",fe+1),me===-1&&ve)return L.substring(Q);fe=me!==-1?me:fe}else if(X0===62){Z=fe;break}}if(te===33){if(se&&(se(L.substring(Q,Z+1),s,ae),x))return;Z+=1;continue}if(tt={},te===47){if(p0=!1,e0=!0,!ie.length)return J("missing open tag");if(fe=Se=ie.pop(),me=Q+2+fe.length,L.substring(Q+2,me)!==fe)return J("closing tag mismatch");for(;me<Z;me++)if(te=L.charCodeAt(me),!(te===32||te>8&&te<14))return J("close tag")}else{if(L.charCodeAt(Z-1)===47?(fe=Se=L.substring(Q+1,Z-1),p0=!0,e0=!0):(fe=Se=L.substring(Q+1,Z),p0=!0,e0=!1),!(te>96&&te<123||te>64&&te<91||te===95||te===58||te>127&&E(te)))return J("illegal first char nodeName");for(me=1,R0=fe.length;me<R0;me++)if(te=fe.charCodeAt(me),!(te>96&&te<123||te>64&&te<91||te>47&&te<59||te===45||te===95||te==46||te>127&&O(te))){if(te===32||te<14&&te>8){Se=fe.substring(0,me),tt=null;break}return J("invalid nodeName")}if(R0=z(fe,me),R0!==-1)return Q+=R0+1,J("invalid character reference");e0||ie.push(Se)}if(Be){p0&&(Qe=null,tt===null&&(De=fe.indexOf("xmlns",me)!==-1)&&(Zr=me,Yr=fe,Kr(),De=!1),e0||H.push(Qe)),Jt=Se,o0===null&&(o0=Object.create(null));var _a=o0[Se];if(_a!==void 0)Se=_a;else{if(te=Se.indexOf(":"),te!==-1){if(v0=ne[Se.substring(0,te)],!v0)return J("missing namespace on <"+Jt+">");Se=Se.substr(te+1)}else v0=ne.xmlns;v0&&(Se=v0+":"+Se),o0[Jt]=Se}}if(p0&&(Zr=me,Yr=fe,P&&(R?P(Xr,s,e0,ae):P(Se,Kr,s,e0,ae),x)))return;if(e0){if(K&&(K(R?Xr:Se,s,p0,ae),x))return;Be&&(p0||(Qe=H.pop()),Qe&&(v(ne,Qe),Qe=null,o0=null,W0=null))}Z+=1}}}return new G(t)}function er(t,e,r,n){var a=!1,i=function(){if(a)throw new Error("Errored")},s,u=new on,c=function(v){i(),u.write(v)},h=function(){i(),u.end(),s()},d=new Promise(function(p,v){s=p;var b=function(O){throw a=!0,O},S=function(O,F){n&&n(F(O),t)},A=function(O,F,U,G,k){if(e){var R=F();for(var B in R)R[sn(B,!0)]=U(R[B]);e(sn(O),R,t)}},z=function(O){r&&r(sn(O),t)};u.on("error",b),u.on("text",S),u.on("openTag",A),u.on("closeTag",z)});return{promise:d,write:c,end:h}}function sn(t,e){for(var r=0;r<t.length;){if(t[r]===":"&&!(e&&r===5&&t.slice(0,5)==="xmlns"))return t.slice(r+1);r++}return t}function rt(t){"@babel/helpers - typeof";return rt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},rt(t)}function Ya(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,$1(n.key),n)}}function X1(t,e,r){return e&&Ya(t.prototype,e),r&&Ya(t,r),Object.defineProperty(t,"prototype",{writable:!1}),t}function $1(t){var e=Y1(t,"string");return rt(e)==="symbol"?e:String(e)}function Y1(t,e){if(rt(t)!=="object"||t===null)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var n=r.call(t,e||"default");if(rt(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function Z1(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function K1(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&wt(t,e)}function J1(t){var e=Za();return function(){var n=xt(t),a;if(e){var i=xt(this).constructor;a=Reflect.construct(n,arguments,i)}else a=n.apply(this,arguments);return Q1(this,a)}}function Q1(t,e){if(e&&(rt(e)==="object"||typeof e=="function"))return e;if(e!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return es(t)}function es(t){if(t===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function ln(t){var e=typeof Map=="function"?new Map:void 0;return ln=function(n){if(n===null||!ts(n))return n;if(typeof n!="function")throw new TypeError("Super expression must either be null or a function");if(typeof e<"u"){if(e.has(n))return e.get(n);e.set(n,a)}function a(){return tr(n,arguments,xt(this).constructor)}return a.prototype=Object.create(n.prototype,{constructor:{value:a,enumerable:!1,writable:!0,configurable:!0}}),wt(a,n)},ln(t)}function tr(t,e,r){return Za()?tr=Reflect.construct.bind():tr=function(a,i,s){var u=[null];u.push.apply(u,i);var c=Function.bind.apply(a,u),h=new c;return s&&wt(h,s.prototype),h},tr.apply(null,arguments)}function Za(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}}function ts(t){return Function.toString.call(t).indexOf("[native code]")!==-1}function wt(t,e){return wt=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},wt(t,e)}function xt(t){return xt=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},xt(t)}var g0=(function(t){K1(r,t);var e=J1(r);function r(n){var a;return Z1(this,r),a=e.call(this,n),a.name="InvalidSpreadsheetError",a}return X1(r)})(ln(Error));function un(t,e,r,n,a,i){var s=er(e,r,n,a);return i?u(s,t,i):(s.write(t),s.end()),s.promise.then(function(c){return c},function(c){var h=new g0(c.message);throw h.stack=c.stack,h.cause=c,h});function u(c,h,d){for(var p=7,v=64*1024,b=0,S=v,A=function(){b++;var E=Date.now();if(h.length>S){c.write(h.slice(0,S)),d&&d(!1),h=h.slice(S);var O=Date.now()-E;return O<p*.5?S*=2:O>p&&S>=2*v&&(S/=2),!0}else return c.write(h),c.end(),d&&d(!0),!1};A(););}}var Ka={},rs=(function(t,e,r,n){var a=new Worker(Ka[e]||(Ka[e]=URL.createObjectURL(new Blob([t+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return a.onmessage=function(i){var s=i.data,u=s.$e$;if(u){var c=new Error(u[0]);c.code=u[1],c.stack=u[2],n(c,null)}else n(null,s)},a.postMessage(r),a}),He=Uint8Array,$0=Uint16Array,Ja=Int32Array,hn=new He([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),mn=new He([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Qa=new He([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ei=function(t,e){for(var r=new $0(31),n=0;n<31;++n)r[n]=e+=1<<t[n-1];for(var a=new Ja(r[30]),n=1;n<30;++n)for(var i=r[n];i<r[n+1];++i)a[i]=i-r[n]<<5|n;return{b:r,r:a}},ti=ei(hn,2),dn=ti.b,ns=ti.r;dn[28]=258,ns[258]=28;var ri=ei(mn,0),ni=ri.b,Yc=ri.r,ir=new $0(32768);for(ue=0;ue<32768;++ue)E0=(ue&43690)>>1|(ue&21845)<<1,E0=(E0&52428)>>2|(E0&13107)<<2,E0=(E0&61680)>>4|(E0&3855)<<4,ir[ue]=((E0&65280)>>8|(E0&255)<<8)>>1;var E0,ue,nt=(function(t,e,r){for(var n=t.length,a=0,i=new $0(e);a<n;++a)t[a]&&++i[t[a]-1];var s=new $0(e);for(a=1;a<e;++a)s[a]=s[a-1]+i[a-1]<<1;var u;if(r){u=new $0(1<<e);var c=15-e;for(a=0;a<n;++a)if(t[a])for(var h=a<<4|t[a],d=e-t[a],p=s[t[a]-1]++<<d,v=p|(1<<d)-1;p<=v;++p)u[ir[p]>>c]=h}else for(u=new $0(n),a=0;a<n;++a)t[a]&&(u[a]=ir[s[t[a]-1]++]>>15-t[a]);return u}),St=new He(288);for(ue=0;ue<144;++ue)St[ue]=8;var ue;for(ue=144;ue<256;++ue)St[ue]=9;var ue;for(ue=256;ue<280;++ue)St[ue]=7;var ue;for(ue=280;ue<288;++ue)St[ue]=8;var ue,ai=new He(32);for(ue=0;ue<32;++ue)ai[ue]=5;var ue;var ii=nt(St,9,1);var oi=nt(ai,5,1),nr=function(t){for(var e=t[0],r=1;r<t.length;++r)t[r]>e&&(e=t[r]);return e},u0=function(t,e,r){var n=e/8|0;return(t[n]|t[n+1]<<8)>>(e&7)&r},ar=function(t,e){var r=e/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(e&7)},si=function(t){return(t+7)/8|0},at=function(t,e,r){return(e==null||e<0)&&(e=0),(r==null||r>t.length)&&(r=t.length),new He(t.subarray(e,r))};var li=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Fe=function(t,e,r){var n=new Error(e||li[t]);if(n.code=t,Error.captureStackTrace&&Error.captureStackTrace(n,Fe),!r)throw n;return n},ui=function(t,e,r,n){var a=t.length,i=n?n.length:0,s=a*8,u=!r,c=e.i,h=u||c!=2,d=e.f||0,p=e.p||0,v=e.b||0,b=e.l,S=e.d,A=e.m,z=e.n;if(!a||d&&!b)return u?new He(0):r.subarray(0,e.b||0);u&&(r=new He(a*3));var E=function(Ge){var qe=r.length;if(Ge>qe){var L=new He(Math.max(qe*2,Ge));L.set(r),r=L}};do{if(!b){d=u0(t,p,1);var O=u0(t,p+1,3);if(p+=3,O)if(O==1)b=ii,S=oi,A=9,z=5;else if(O==2){var k=u0(t,p,31)+257,R=u0(t,p+10,15)+4,B=k+u0(t,p+5,31)+1;p+=14;for(var P=new He(B),K=new He(19),W=0;W<R;++W)K[Qa[W]]=u0(t,p+W*3,7);p+=R*3;for(var $=nr(K),Oe=(1<<$)-1,pe=nt(K,$,1),W=0;W<B;){var V=pe[u0(t,p,Oe)];p+=V&15;var F=V>>4;if(F<16)P[W++]=F;else{var se=0,ae=0;for(F==16?(ae=3+u0(t,p,3),p+=2,se=P[W-1]):F==17?(ae=3+u0(t,p,7),p+=3):F==18&&(ae=11+u0(t,p,127),p+=7);ae--;)P[W++]=se}}var Ee=P.subarray(0,k),Me=P.subarray(k);A=nr(Ee),z=nr(Me),b=nt(Ee,A,1),S=nt(Me,z,1)}else Fe(1);else{var F=si(p)+4,U=t[F-4]|t[F-3]<<8,G=F+U;if(G>a){c&&Fe(0);break}h&&E(v+U),r.set(t.subarray(F,Math.min(G,F+r.length-v)),v),e.b=v+=U,e.p=p=G*8,e.f=d;continue}if(p>s){c&&Fe(0);break}}h&&E(v+131072);for(var xe=(1<<A)-1,De=(1<<z)-1,Be=p;;Be=p){var se=b[ar(t,p)&xe],T=se>>4;if(p+=se&15,p>s){c&&Fe(0);break}if(se||Fe(2),T<256)r[v++]=T;else if(T==256){Be=p,b=null;break}else{var x=T-254;if(T>264){var W=T-257,H=hn[W];x=u0(t,p,(1<<H)-1)+dn[W],p+=H}var ne=S[ar(t,p)&De],ie=ne>>4;ne||Fe(3),p+=ne&15;var Me=ni[ie];if(ie>3){var H=mn[ie];Me+=ar(t,p)&(1<<H)-1,p+=H}if(p>s){c&&Fe(0);break}h&&E(v+131072);var ye=v+x;if(v<Me){var J=i-Me,he=Math.min(Me,ye);for(J+v<0&&Fe(3);v<he;++v)r[v]=n[J+v]}for(;v<ye;++v)r[v]=r[v-Me]}}e.l=b,e.p=Be,e.b=v,e.f=d,b&&(d=1,e.m=A,e.d=S,e.n=z)}while(!d&&(h||v<r.length));return v!=r.length&&u?at(r,0,v):r.subarray(0,v)};var as=new He(0);var is=function(t,e){var r={};for(var n in t)r[n]=t[n];for(var n in e)r[n]=e[n];return r},os=function(t,e,r){for(var n=t(),a=t.toString(),i=a.slice(a.indexOf("[")+1,a.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<n.length;++s){var u=n[s],c=i[s];if(typeof u=="function"){e+=";"+c+"=";var h=u.toString();if(u.prototype)if(h.indexOf("[native code]")!=-1){var d=h.indexOf(" ",8)+1;e+=h.slice(d,h.indexOf("(",d))}else{e+=h;for(var p in u.prototype)e+=";"+c+".prototype."+p+"="+u.prototype[p].toString()}else e+=h}else r[c]=u}return e},rr=[],ss=function(t,e,r,n,a){if(!rr[n]){for(var i="",s={},u=0;u<t.length;++u)i=os(t[u],i,s);rr[n]={c:i,e:s}}var c=is({},rr[n].e);return rs(rr[n].c+";$x$="+r.toString()+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];"+e+"}",n,c,a)},ls=function(){return[He,$0,Ja,hn,mn,Qa,dn,ni,ii,oi,ir,li,nt,nr,u0,ar,si,at,Fe,ui,sr,ci,fi]};var ci=function(t){return postMessage(t,[t.buffer])},fi=function(t){return t&&{out:t.size&&new He(t.size),dictionary:t.dictionary}},us=function(t,e,r,n,a,i){var s=ss(r,"onmessage=$x$",n,a,function(u,c){s.terminate(),i(u,c)});return s.postMessage([t,e],e.consume?[t.buffer]:[]),function(){s.terminate()}};var m0=function(t,e){return t[e]|t[e+1]<<8},je=function(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0},Y0=function(t,e){return je(t,e)+je(t,e+4)*4294967296};function cs(t,e,r){return r||(r=e,e={}),typeof r!="function"&&Fe(7),us(t,e,[ls],function(n){return ci(sr(n.data[0],fi(n.data[1])))},1,r)}function sr(t,e){return ui(t,{i:2},e&&e.out,e&&e.dictionary)}var fn=typeof TextDecoder<"u"&&new TextDecoder,fs=0;try{fn.decode(as,{stream:!0}),fs=1}catch{}var hs=function(t){for(var e="",r=0;;){var n=t[r++],a=(n>127)+(n>223)+(n>239);if(r+a>t.length)return{s:e,r:at(t,r-1)};a?a==3?(n=((n&15)<<18|(t[r++]&63)<<12|(t[r++]&63)<<6|t[r++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):a&1?e+=String.fromCharCode((n&31)<<6|t[r++]&63):e+=String.fromCharCode((n&15)<<12|(t[r++]&63)<<6|t[r++]&63):e+=String.fromCharCode(n)}};function or(t,e){if(e){for(var r="",n=0;n<t.length;n+=16384)r+=String.fromCharCode.apply(null,t.subarray(n,n+16384));return r}else{if(fn)return fn.decode(t);var a=hs(t),i=a.s,r=a.r;return r.length&&Fe(8),i}}var hi=function(t,e){return e+30+m0(t,e+26)+m0(t,e+28)},ms=function(t,e,r){return e?or(t):r?r(t):or(t,!0)},ds=function(t){return new Date((t>>25)+1980,(t>>21&15)-1,t>>16&31,t>>11&31,t>>5&63,(t&31)<<1)},mi=function(t,e,r){var n=m0(t,e+28),a=m0(t,e+30),i=ms(t.subarray(e+46,e+46+n),m0(t,e+8)&2048,r),s=e+46+n,u=ps(t,s,a,je(t,e+20),je(t,e+24),je(t,e+42)),c=u[0],h=u[1],d=u[2];return[m0(t,e+10),ds(je(t,e+12)),c,h,i,s+a+m0(t,e+32),je(t,e+38),d]},ps=function(t,e,r,n,a,i){var s=n==4294967295,u=a==4294967295,c=i==4294967295,h=e+r,d=s+u+c;if(d){for(;e+4<h;e+=4+m0(t,e+2))if(m0(t,e)==1)return[s?Y0(t,e+4+8*u):n,u?Y0(t,e+4):a,c?Y0(t,e+4+8*(u+s)):i,1]}return[n,a,i,0]};var cn=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(t){t()};function di(t,e,r){r||(r=e,e={}),typeof r!="function"&&Fe(7);var n=[],a=function(){for(var O=0;O<n.length;++O)n[O]()},i=Object.create(null),s=function(O,F){cn(function(){r(O,F)})};cn(function(){s=r});for(var u=t.length,c=u-22;je(t,c)!=101010256;--c)if(c<0||u-c>65558)return s(Fe(13,0,1),null),a;var h=m0(t,c+8),d=je(t,c+16);if(je(t,c-20)==117853008){var p=Y0(t,c-12);je(t,p)==101075792&&(h=je(t,p+32),d=Y0(t,p+48))}if(h)for(var v=h,b=e&&e.filter,S=e&&e.filenameDecoder,A=function(O){var F,U=function(V,se){V?(O=v,a(),s(V,null)):(se&&(i[F]=se),--h||s(null,i))};try{var G=mi(t,d,S),k=G[0],R=G[1],B=G[2],P=G[3],K=G[4],W=G[5],$=G[6],Oe=G[7],pe=hi(t,Oe);F=K,d=W,(d>u||pe+B>u||k==8&&P>B*1032)&&Fe(13),!b||b({name:F,compression:k,mtime:R,attrs:$,size:B,originalSize:P})?k?k==8?P<524288||B>.8*P?cn(function(){try{U(null,sr(t.subarray(pe,pe+B),{out:new He(P)}))}catch(V){U(V,null)}}):n.push(cs(at(t,pe,pe+B),{size:P,consume:!0},U)):Fe(14,"unknown compression type "+k):U(null,at(t,pe,pe+B)):U(null,null)}catch(V){U(V,null)}z=O},z,E=0;E<v;++E)A(E),E=z;else s(null,i);return a}function lr(t,e){for(var r=Object.create(null),n=t.length,a=n-22;je(t,a)!=101010256;--a)(a<0||n-a>65558)&&Fe(13);var i=m0(t,a+8),s=je(t,a+16);if(je(t,a-20)==117853008){var u=Y0(t,a-12);je(t,u)==101075792&&(i=je(t,u+32),s=Y0(t,u+48))}if(!i)return r;for(var c=e&&e.filter,h=e&&e.filenameDecoder,d=0;d<i;++d){var p=mi(t,s,h),v=p[0],b=p[1],S=p[2],A=p[3],z=p[4],E=p[5],O=p[6],F=p[7],U=hi(t,F);s=E,(s>n||U+S>n||v==8&&A>S*1032)&&Fe(13),(!c||c({name:z,compression:v,mtime:b,attrs:O,size:S,originalSize:A}))&&(v?v==8?r[z]=sr(t.subarray(U,U+S),{out:new He(A)}):Fe(14,"unknown compression type "+v):r[z]=at(t,U,U+S))}return r}function it(t){"@babel/helpers - typeof";return it=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},it(t)}function pi(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,ys(n.key),n)}}function vs(t,e,r){return e&&pi(t.prototype,e),r&&pi(t,r),Object.defineProperty(t,"prototype",{writable:!1}),t}function ys(t){var e=gs(t,"string");return it(e)==="symbol"?e:String(e)}function gs(t,e){if(it(t)!=="object"||t===null)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var n=r.call(t,e||"default");if(it(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function bs(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function ws(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&kt(t,e)}function xs(t){var e=vi();return function(){var n=At(t),a;if(e){var i=At(this).constructor;a=Reflect.construct(n,arguments,i)}else a=n.apply(this,arguments);return Ss(this,a)}}function Ss(t,e){if(e&&(it(e)==="object"||typeof e=="function"))return e;if(e!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return ks(t)}function ks(t){if(t===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function pn(t){var e=typeof Map=="function"?new Map:void 0;return pn=function(n){if(n===null||!As(n))return n;if(typeof n!="function")throw new TypeError("Super expression must either be null or a function");if(typeof e<"u"){if(e.has(n))return e.get(n);e.set(n,a)}function a(){return ur(n,arguments,At(this).constructor)}return a.prototype=Object.create(n.prototype,{constructor:{value:a,enumerable:!1,writable:!0,configurable:!0}}),kt(a,n)},pn(t)}function ur(t,e,r){return vi()?ur=Reflect.construct.bind():ur=function(a,i,s){var u=[null];u.push.apply(u,i);var c=Function.bind.apply(a,u),h=new c;return s&&kt(h,s.prototype),h},ur.apply(null,arguments)}function vi(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}}function As(t){return Function.toString.call(t).indexOf("[native code]")!==-1}function kt(t,e){return kt=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},kt(t,e)}function At(t){return At=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},At(t)}var vn=(function(t){ws(r,t);var e=xs(r);function r(){return bs(this,r),e.apply(this,arguments)}return vs(r)})(pn(Error));function Tt(t){var e=new vn(t.message);return t.stack&&(e.stack=t.stack),Error.captureStackTrace&&Error.captureStackTrace(e,Tt),e.cause=t,e}function yn(t,e){return Ts(t,e).then(function(r){return r},Ms)}function Ts(t,e){return new Promise(function(r,n){di(t,zs(e),function(a,i){a?n(a):r(i)})})}function zs(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},e=t.filter;return{filter:function(n){return e?e({path:n.name}):!0}}}function Ms(t){throw typeof t.code=="number"?Tt(t):t}function gn(t,e){try{return lr(t,Os(e))}catch(r){Es(r)}}function Os(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},e=t.filter;return{filter:function(n){return e?e({path:n.name}):!0}}}function Es(t){throw typeof t.code=="number"?Tt(t):t}function bn(t){var e=t.path;return e.endsWith(".xml")||e.endsWith(".xml.rels")}function ot(t){"@babel/helpers - typeof";return ot=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},ot(t)}function yi(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,Cs(n.key),n)}}function Ds(t,e,r){return e&&yi(t.prototype,e),r&&yi(t,r),Object.defineProperty(t,"prototype",{writable:!1}),t}function Cs(t){var e=Is(t,"string");return ot(e)==="symbol"?e:String(e)}function Is(t,e){if(ot(t)!=="object"||t===null)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var n=r.call(t,e||"default");if(ot(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function Ns(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function Bs(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&zt(t,e)}function Fs(t){var e=gi();return function(){var n=Mt(t),a;if(e){var i=Mt(this).constructor;a=Reflect.construct(n,arguments,i)}else a=n.apply(this,arguments);return Rs(this,a)}}function Rs(t,e){if(e&&(ot(e)==="object"||typeof e=="function"))return e;if(e!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Ps(t)}function Ps(t){if(t===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function wn(t){var e=typeof Map=="function"?new Map:void 0;return wn=function(n){if(n===null||!qs(n))return n;if(typeof n!="function")throw new TypeError("Super expression must either be null or a function");if(typeof e<"u"){if(e.has(n))return e.get(n);e.set(n,a)}function a(){return cr(n,arguments,Mt(this).constructor)}return a.prototype=Object.create(n.prototype,{constructor:{value:a,enumerable:!1,writable:!0,configurable:!0}}),zt(a,n)},wn(t)}function cr(t,e,r){return gi()?cr=Reflect.construct.bind():cr=function(a,i,s){var u=[null];u.push.apply(u,i);var c=Function.bind.apply(a,u),h=new c;return s&&zt(h,s.prototype),h},cr.apply(null,arguments)}function gi(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}}function qs(t){return Function.toString.call(t).indexOf("[native code]")!==-1}function zt(t,e){return zt=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},zt(t,e)}function Mt(t){return Mt=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},Mt(t)}var Ls={XLS_FILE_NOT_SUPPORTED:"You passed a legacy `.xls` file. Only `.xlsx` files are supported",FILE_NOT_SUPPORTED:"Doesn't look like an `.xlsx` file",INVALID_ZIP:"Couldn't unzip `.xlsx` file contents",NO_DATA:"No data"},Z0=(function(t){Bs(r,t);var e=Fs(r);function r(n,a){var i;return Ns(this,r),i=e.call(this,Ls[n]||n),i.code=n,i.name="InvalidInputError",i.cause=a,i}return Ds(r)})(wn(Error));var bi=[80,75],wi=[208,207,17,224],Ot=[bi,wi],sf=Ot.indexOf(bi),xi=Ot.indexOf(wi);function xn(){var t,e=js(Ot),r=0;return function(n){if(isNaN(t)){var a;e=e.filter(function(i){if(n===Ot[i][r])return Ot[i].length===r+1&&(a=i),!0}),e.length===1?t=a:e.length===0&&(t=-1)}return r++,t}}function js(t){for(var e=[],r=0;r<t.length;)e.push(r),r++;return e}function Hs(t,e){var r=typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(r)return(r=r.call(t)).next.bind(r);if(Array.isArray(t)||(r=Us(t))||e&&t&&typeof t.length=="number"){r&&(t=r);var n=0;return function(){return n>=t.length?{done:!0}:{done:!1,value:t[n++]}}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Us(t,e){if(t){if(typeof t=="string")return Si(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);if(r==="Object"&&t.constructor&&(r=t.constructor.name),r==="Map"||r==="Set")return Array.from(t);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return Si(t,e)}}function Si(t,e){(e==null||e>t.length)&&(e=t.length);for(var r=0,n=new Array(e);r<e;r++)n[r]=t[r];return n}function Sn(t){for(var e=xn(),r=Hs(t),n;!(n=r()).done;){var a=n.value;if(Vs(a,e))return}Gs(t.length)}function Vs(t,e){var r=e(t);if(r!==void 0){if(r===xi)throw new Z0("XLS_FILE_NOT_SUPPORTED");if(r<0)throw new Z0("FILE_NOT_SUPPORTED");return!0}}function Gs(t){throw new Z0(t===0?"NO_DATA":"FILE_NOT_SUPPORTED")}function fr(t){return ArrayBuffer.isView(t)?new Uint8Array(t.buffer,t.byteOffset,t.byteLength):new Uint8Array(t)}var hr;function r0(t){var e=Date.now(),r=typeof global<"u"?!!global.READ_EXCEL_FILE_CHECKPOINTS:typeof window<"u"?!!window.READ_EXCEL_FILE_CHECKPOINTS:!1;r&&(hr&&console.log("  -",e-hr,"ms"),console.log("*",t)),hr=e}function ki(){hr=void 0}function kn(t,e){return ki(),r0("unpack files"),_s(t).then(function(r){return Sn(r),(e===!1?gn:yn)(r,{filter:bn})}).then(function(r){return r},function(r){throw r instanceof vn?new Z0("INVALID_ZIP",r.cause):r})}function _s(t){return t instanceof Blob?t.arrayBuffer().then(fr):t instanceof ArrayBuffer||ArrayBuffer.isView(t)?Promise.resolve(t).then(fr):Promise.reject(new Z0("INPUT_TYPE_NOT_SUPPORTED"))}function b0(t){return t.indexOf("_x")<0?t:t.replace(/_x([0-9A-Fa-f]{4})_/g,function(e,r){return String.fromCharCode(parseInt(r,16))})}function Et(t){if(t==="1"||t==="true")return!0;if(t==="0"||t==="false")return!1;throw new g0("Not a boolean: ".concat(t))}function An(t,e){var r=n();return e(t,r,i,null,null).then(function(){return a(r)});function n(){return{workbookPr:void 0,sheets:[]}}function a(s){return{epoch1904:s.workbookPr?s.workbookPr.epoch1904:!1,sheets:s.sheets}}function i(s,u,c){s==="workbookPr"?c.workbookPr||(c.workbookPr={},u.date1904&&(c.workbookPr.epoch1904=Et(u.date1904))):s==="sheet"&&u.name&&c.sheets.push({id:Number(u.sheetId),name:b0(u.name),relationId:u.id})}}function Tn(t,e){var r="http://schemas.openxmlformats.org/officeDocument/2006/relationships/",n="http://purl.oclc.org/ooxml/officeDocument/relationships/",a=i();return e(t,a,u,null,null).then(function(){return a});function i(){return{sheets:Object.create(null),sharedStrings:void 0,styles:void 0}}function s(d){return d}function u(d,p,v){d==="Relationship"&&c(v,p.Id,p.Type,p.Target)}function c(d,p,v,b){switch(v){case r+"styles":case n+"styles":d.styles=h(b);break;case r+"sharedStrings":case n+"sharedStrings":d.sharedStrings=h(b);break;case r+"worksheet":case n+"worksheet":d.sheets[p]=h(b);break}}function h(d){return d[0]==="/"?d.slice(1):"xl/"+d}}function Dt(t){"@babel/helpers - typeof";return Dt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Dt(t)}var Ws=["xfId"];function Ai(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(t,a).enumerable})),r.push.apply(r,n)}return r}function Ti(t){for(var e=1;e<arguments.length;e++){var r=arguments[e]!=null?arguments[e]:{};e%2?Ai(Object(r),!0).forEach(function(n){Xs(t,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):Ai(Object(r)).forEach(function(n){Object.defineProperty(t,n,Object.getOwnPropertyDescriptor(r,n))})}return t}function Xs(t,e,r){return e=$s(e),e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function $s(t){var e=Ys(t,"string");return Dt(e)==="symbol"?e:String(e)}function Ys(t,e){if(Dt(t)!=="object"||t===null)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var n=r.call(t,e||"default");if(Dt(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function Zs(t,e){if(t==null)return{};var r=Ks(t,e),n,a;if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);for(a=0;a<i.length;a++)n=i[a],!(e.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(t,n)&&(r[n]=t[n])}return r}function Ks(t,e){if(t==null)return{};var r={},n=Object.keys(t),a,i;for(i=0;i<n.length;i++)a=n[i],!(e.indexOf(a)>=0)&&(r[a]=t[a]);return r}function zn(t,e){var r=n();return e(t,r,i,s,null).then(function(){return a(r)});function n(){return{numberFormats:[],baseStyles:[],styles:[],cellStyleXfs:!1,cellXfs:!1}}function a(c){return c.styles.map(function(h){if(h.xfId){var d=h.xfId,p=Zs(h,Ws);return Ti(Ti({},c.baseStyles[d]),p)}else return h})}function i(c,h,d){if(c==="numFmt"){var p=Number(h.numFmtId),v={id:p};p>=100&&(v.template=b0(h.formatCode)),d.numberFormats[p]=v}else if(c==="cellStyleXfs")d.cellStyleXfs=!0;else if(c==="cellXfs")d.cellXfs=!0;else if(c==="xf"){if(d.cellStyleXfs)d.baseStyles.push(u(h));else if(d.cellXfs){var b=u(h,d.numberFormats);h.xfId&&(b.xfId=Number(h.xfId)),d.styles.push(b)}}}function s(c,h){c==="cellStyleXfs"?h.cellStyleXfs=!1:c==="cellXfs"&&(h.cellXfs=!1)}function u(c,h){var d={};if(c.numFmtId){var p=Number(c.numFmtId);h&&h[p]?d.numberFormat=h[p]:d.numberFormat={id:p}}return d}}function Mn(t,e){var r=n();return e(t,r,i,s,u).then(function(){return a(r)});function n(){return{si:void 0,strings:[]}}function a(v){return v.strings}function i(v,b,S){v==="si"?S.si=c():S.si&&h(v,b,S.si)}function s(v,b){v==="si"?(b.strings.push(b0(b.si.string)),b.si=void 0):b.si&&d(v,b.si)}function u(v,b){b.si&&p(v,b.si)}function c(){return{t:!1,r:!1,rPh:!1,string:""}}function h(v,b,S){v==="t"?S.t=!0:v==="r"?S.r=!0:v==="rPh"&&(S.rPh=!0)}function d(v,b){v==="t"?b.t=!1:v==="r"?b.r=!1:v==="rPh"&&(b.rPh=!1)}function p(v,b){b.rPh||b.t&&(b.r?b.string+=v:b.string=v)}}function Ct(t,e){var r=1,n=17,a=1,i=1440*60*1e3,s=365,u=r+a+4*s;e&&(t+=u);var c=t-r-(t>=60?a:0)-(70*s+n);return Math.round(c*i)}var Js=/;@$/,Qs=/[^a-z0#\?%]+/;function On(t,e,r){var n=r[t];return n===void 0?r[t]=el(e):n}function el(t){t=t.toLowerCase(),t=t.replace(Js,""),t=t.replace(/\\./g," ");var e=t.split(";");return e.some(r);function r(n){n=n.replace(/"[^"]*"/g," "),n=n.replace(/(\[([smh])\2*\]|[smh]{1,2})[\.\,]00?0?/g,"$1"),n=n.replace(/\[([smh])\1*\]/g,"$1"),n=n.replace(/\[[^\]]*\]/g,""),n=n.replace(/g(?=e)/g,"g ");var a=n.split(Qs).filter(function(i){return i});return a.length===0?!1:a.every(function(i){return zi.indexOf(i)>=0||/^[a-z]+$/.test(i)&&i.match(/([a-z])\1*/g).every(function(s){return zi.indexOf(s)>=0})})}}var zi=["s","ss","m","mm","h","hh","am","pm","a","p","d","dd","ddd","dddd","aaa","aaaa","aaaaa","m","mm","mmm","mmmm","mmmmm","y","yy","yyyy","e","ee","eeee","g","gg","ggg","b","bb","bbbb"];function Dn(t,e,r,n){return t.numberFormat?!!(nl.indexOf(t.numberFormat.id)>=0||e&&t.numberFormat.template===e||r&&t.numberFormat.template&&On(t.numberFormat.id,t.numberFormat.template,n)):!1}var tl=[14,15,16,17,18,19,20,21,22,45,46,47],En=[27,28,29,30,31,32,33,34,35,36,50,51,52,53,54,55,56,57,58],Mi=[27,28,29,30,31,32,33,34,35,36,50,51,52,53,54,55,56,57,58],rl=[71,72,73,74,75,76,77,78,79,80,81],nl=tl.concat(En).concat(Mi.filter(function(t){return En.indexOf(t)<0})).concat(rl.filter(function(t){return En.indexOf(t)<0}).filter(function(t){return Mi.indexOf(t)<0}));var al=/^(\d{2}):(\d{2})(?::(\d{2})(\.\d+)?)?$/,il=/^\d{4}-\d{2}-\d{2}T[\d:.]+$/;function Cn(t,e){var r=t.match(al);if(r){var n=Number(r[1]),a=Number(r[2]),i=r[3]?Number(r[3]):0,s=r[4]?Number(r[4]):0;return n>23||a>59||i>59?new Date(1/0):new Date(Ct((n*60*60+a*60+i+s)/(1440*60),e))}return il.test(t)&&(t+="Z"),new Date(t)}function ol(t,e){return cl(t)||ul(t,e)||ll(t,e)||sl()}function sl(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ll(t,e){if(t){if(typeof t=="string")return Oi(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);if(r==="Object"&&t.constructor&&(r=t.constructor.name),r==="Map"||r==="Set")return Array.from(t);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return Oi(t,e)}}function Oi(t,e){(e==null||e>t.length)&&(e=t.length);for(var r=0,n=new Array(e);r<e;r++)n[r]=t[r];return n}function ul(t,e){var r=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(r!=null){var n,a,i,s,u=[],c=!0,h=!1;try{if(i=(r=r.call(t)).next,e===0){if(Object(r)!==r)return;c=!1}else for(;!(c=(n=i.call(r)).done)&&(u.push(n.value),u.length!==e);c=!0);}catch(d){h=!0,a=d}finally{try{if(!c&&r.return!=null&&(s=r.return(),Object(s)!==s))return}finally{if(h)throw a}}return u}}function cl(t){if(Array.isArray(t))return t}var fl=null,K0=[null,fl];function In(t,e,r,n,a){var i=ol(a,7),s=i[0],u=i[1],c=i[2],h=i[3],d=i[4],p=i[5],v=i[6];switch(t||"n"){case"str":return r===void 0?"VALUE_MISSING":r?["s",r]:K0;case"inlineStr":return n===void 0?"VALUE_MISSING":["s",n];case"s":if(!r)return"VALUE_MISSING";var b=Number(r);return isNaN(b)||s[b]===void 0?"VALUE_INVALID":["s",s[b]];case"b":if(!r)return"VALUE_MISSING";try{return["b",Et(r)]}catch{return"VALUE_INVALID"}case"e":return r?["e",r]:"VALUE_MISSING";case"d":if(!r)return K0;var S=Cn(r,c);return isNaN(S.valueOf())?"VALUE_INVALID":["d",S.getTime()];case"n":if(!r)return K0;if(e){var A=Number(e);if(isNaN(A)||u[A]===void 0)return"FORMAT_INVALID";if(Dn(u[A],d,p,h)){var z=Number(r);return isNaN(z)?"VALUE_INVALID":["d",Ct(z,c)]}}if(v)return["n",r];var E=Number(r);return isNaN(E)?"VALUE_INVALID":["n",E];default:return"TYPE_INVALID"}}function mr(t){for(var e=0,r=0;r<t.length;){var n=t.charCodeAt(r);if(n>=48&&n<=57){var a=Number(t.slice(r));return isNaN(a)&&Ei(t),[a,e]}e*=26,e+=t.charCodeAt(r)-64,r++}Ei(t)}function Ei(t){throw new Error('<c r="'.concat(t,'">'))}function hl(t,e){return pl(t)||dl(t,e)||Ii(t,e)||ml()}function ml(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function dl(t,e){var r=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(r!=null){var n,a,i,s,u=[],c=!0,h=!1;try{if(i=(r=r.call(t)).next,e===0){if(Object(r)!==r)return;c=!1}else for(;!(c=(n=i.call(r)).done)&&(u.push(n.value),u.length!==e);c=!0);}catch(d){h=!0,a=d}finally{try{if(!c&&r.return!=null&&(s=r.return(),Object(s)!==s))return}finally{if(h)throw a}}return u}}function pl(t){if(Array.isArray(t))return t}function Di(t,e){var r=typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(r)return(r=r.call(t)).next.bind(r);if(Array.isArray(t)||(r=Ii(t))||e&&t&&typeof t.length=="number"){r&&(t=r);var n=0;return function(){return n>=t.length?{done:!0}:{done:!1,value:t[n++]}}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ii(t,e){if(t){if(typeof t=="string")return Ci(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);if(r==="Object"&&t.constructor&&(r=t.constructor.name),r==="Map"||r==="Set")return Array.from(t);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return Ci(t,e)}}function Ci(t,e){(e==null||e>t.length)&&(e=t.length);for(var r=0,n=new Array(e);r<e;r++)n[r]=t[r];return n}var Nn=null;function Bn(t,e,r){var n=r.sharedStrings,a=r.styles,i=r.epoch1904,s=r.dateFormatDetectionCache,u=r.options,c=[n,a,i,s,u.dateFormat,u.smartDateParser!==!1,u.parseNumber],h=[],d=[],p=v();return e(t,p,U,G,k,F).then(function(){var T=p.sheetData,x=T.rowCount,H=T.columnCount,ne=T.dataRowCount,ie=T.dataColumnCount;if(ne<x&&(h=h.slice(0,ne)),ie<H)for(var ye=0;ye<h.length;)h[ye].length>ie&&(h[ye]=h[ye].slice(0,ie)),ye++;for(var J=Date.now(),he=Di(h),Ge;!(Ge=he()).done;)for(var qe=Ge.value;qe.length<ie;)qe.push(Nn);return h});function v(){return{dimension:void 0,sheetData:void 0}}function b(T){return T.sheetData.rows}function S(T,x){T.sheetData.rowIndexShift+=T.sheetData.rows.length-x.length,T.sheetData.rows=x}function A(T){return T.sheetData.errors}function z(T,x){T.sheetData.errors=x}var E;function O(T){var x=T.row,H=T.column,ne=T.error;throw new g0("<c/> at row ".concat(x,", col ").concat(H,": ").concat(ne))}function F(T){if(p.sheetData){var x=b(p),H=A(p);if(T)h=h.concat(x),d=d.concat(H),d.length>0&&O(d[0]);else if(x.length>1){var ne=x.slice(0,-1);h=h.concat(ne),d=d.concat(H),S(p,x.slice(-1)),z(p,[])}}}function U(T,x,H){T==="dimension"?H.dimension=P(x.ref):T==="sheetData"?H.sheetData=K():H.sheetData&&W(T,x,H.sheetData)}function G(T,x){x.sheetData&&$(T,x.sheetData)}function k(T,x){x.sheetData&&Oe(T,x.sheetData)}function R(T){return T.rowIndexShift+T.rows.length}function B(T,x){return T.r?mr(T.r):(x.rowNumber||(x.rowNumber=R(x)+1),[x.rowNumber,x.prevCell[0]===x.rowNumber?x.prevCell[1]+1:1])}function P(T){var x=T.split(":").map(mr);return x.length===1&&(x=[x[0],x[0]]),x}function K(){return{c:void 0,row:void 0,rowNumber:void 0,rows:[],rowIndexShift:0,prevCell:[0,0],rowCount:0,columnCount:0,dataRowCount:0,dataColumnCount:0,errors:[]}}function W(T,x,H){T==="row"?(x.r&&(H.rowNumber=Number(x.r)),H.row=[]):T==="c"?(H.c=Ee(),H.c.attributes=x):H.c&&Me(T,x,H.c)}function $(T,x){if(T==="row"){if(x.rowNumber){if(x.rowNumber<=R(x))throw new g0("Out-of-place <row/> number ".concat(x.rowNumber," follows <row/> number ").concat(R(x)));for(;x.rowNumber>R(x)+1;)x.rows.push([])}else x.rowNumber=R(x)+1;x.rows.push(x.row),x.row.length>0&&(x.dataRowCount=x.rowNumber),x.rowNumber>x.rowCount&&(x.rowCount=x.rowNumber),x.row=void 0,x.rowNumber=void 0}else if(T==="c"){var H=pe(x.c,x);if(H.row<x.prevCell[0]||H.row===x.prevCell[0]&&H.column<=x.prevCell[1])throw new g0("Out-of-place <c/> at row ".concat(H.row," col ").concat(H.column," follows <c/> at row ").concat(x.prevCell[0]," col ").concat(x.prevCell[1]));if(x.prevCell[0]=H.row,x.prevCell[1]=H.column,x.rowNumber||(x.rowNumber=H.row),H.error)E&&O(H),x.errors.push(H);else if(H.value!==Nn){for(;H.column>x.row.length+1;)x.row.push(Nn);x.row.push(H.value),H.column>x.dataColumnCount&&(x.dataColumnCount=H.column)}H.column>x.columnCount&&(x.columnCount=H.column),x.c=void 0}else x.c&&xe(T,x.c)}function Oe(T,x){x.c&&De(T,x.c)}function pe(T,x){var H=T.attributes,ne=T.inlineString,ie=T.vText,ye=B(H,x),J=hl(ye,2),he=J[0],Ge=J[1],qe=V(H.t,H.s,ie,ne,c,u.trim!==!1);return typeof qe=="string"?{row:he,column:Ge,error:qe}:{row:he,column:Ge,value:ae(qe[1],qe[0])}}function V(T,x,H,ne,ie,ye){var J=se(T,x,H,ne,ie);return Array.isArray(J)&&J[0]==="s"&&(ye&&(J[1]=J[1].trim()),J[1]==="")?K0:J}function se(T,x,H,ne,ie){var ye=In(T,x,H,ne,ie);if(ye==="VALUE_MISSING")switch(T||"n"){case"str":case"inlineStr":case"s":case"b":return K0}return T==="e"?K0:ye}function ae(T,x){return x==="n"?u.parseNumber?u.parseNumber(T):T:x==="d"?new Date(T):T}function Ee(){return{v:!1,is:!1,t:!1,r:!1,rPh:!1,vText:void 0,inlineString:void 0,attributes:void 0}}function Me(T,x,H){T==="v"?H.v=!0:T==="is"?(H.is=!0,H.inlineString=""):T==="t"?H.t=!0:T==="r"?H.r=!0:T==="rPh"&&(H.rPh=!0)}function xe(T,x){T==="v"?(x.v=!1,x.vText||(x.vText=""),x.attributes.t==="str"&&(x.vText=b0(x.vText))):T==="is"?(x.is=!1,x.inlineString=b0(x.inlineString)):T==="t"?x.t=!1:T==="r"?x.r=!1:T==="rPh"&&(x.rPh=!1)}function De(T,x){x.v?x.vText=T:x.is&&(x.rPh||x.t&&(x.r?x.inlineString+=T:x.inlineString=T))}function Be(T){for(var x=T.length===0?0:1,H=T.length===0?0:1,ne=0,ie=0,ye=Di(T),J;!(J=ye()).done;){var he=J.value;ne<he.row&&(ne=he.row),ie<he.column&&(ie=he.column)}return[[x,H],[ne,ie]]}}function Fn(t){r0("convert files to strings");for(var e={},r=0,n=Object.keys(t);r<n.length;r++){var a=n[r];e[a]=vl(t[a])}return e}function vl(t){return typeof TextDecoder<"u"?new TextDecoder().decode(t):or(t)}function Rn(t){"@babel/helpers - typeof";return Rn=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Rn(t)}function Pn(t){return Rn(t)==="object"&&typeof t.then=="function"}function st(t){"@babel/helpers - typeof";return st=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},st(t)}function Ni(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,gl(n.key),n)}}function yl(t,e,r){return e&&Ni(t.prototype,e),r&&Ni(t,r),Object.defineProperty(t,"prototype",{writable:!1}),t}function gl(t){var e=bl(t,"string");return st(e)==="symbol"?e:String(e)}function bl(t,e){if(st(t)!=="object"||t===null)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var n=r.call(t,e||"default");if(st(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function wl(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function xl(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&It(t,e)}function Sl(t){var e=Bi();return function(){var n=Nt(t),a;if(e){var i=Nt(this).constructor;a=Reflect.construct(n,arguments,i)}else a=n.apply(this,arguments);return kl(this,a)}}function kl(t,e){if(e&&(st(e)==="object"||typeof e=="function"))return e;if(e!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Al(t)}function Al(t){if(t===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function qn(t){var e=typeof Map=="function"?new Map:void 0;return qn=function(n){if(n===null||!Tl(n))return n;if(typeof n!="function")throw new TypeError("Super expression must either be null or a function");if(typeof e<"u"){if(e.has(n))return e.get(n);e.set(n,a)}function a(){return dr(n,arguments,Nt(this).constructor)}return a.prototype=Object.create(n.prototype,{constructor:{value:a,enumerable:!1,writable:!0,configurable:!0}}),It(a,n)},qn(t)}function dr(t,e,r){return Bi()?dr=Reflect.construct.bind():dr=function(a,i,s){var u=[null];u.push.apply(u,i);var c=Function.bind.apply(a,u),h=new c;return s&&It(h,s.prototype),h},dr.apply(null,arguments)}function Bi(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}}function Tl(t){return Function.toString.call(t).indexOf("[native code]")!==-1}function It(t,e){return It=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},It(t,e)}function Nt(t){return Nt=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},Nt(t)}var Fi=(function(t){xl(r,t);var e=Sl(r);function r(n,a){var i;return wl(this,r),i=e.call(this,"Sheet not found: ".concat(typeof n=="number"?n+". Sheet count: "+a.length:n+". Available sheets: "+a.join(", "))),i.name="SheetNotFoundError",i.sheet=n,i.sheets=a,i}return yl(r)})(qn(Error));function Bt(t){"@babel/helpers - typeof";return Bt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Bt(t)}function qi(t,e){var r=typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(r)return(r=r.call(t)).next.bind(r);if(Array.isArray(t)||(r=zl(t))||e&&t&&typeof t.length=="number"){r&&(t=r);var n=0;return function(){return n>=t.length?{done:!0}:{done:!1,value:t[n++]}}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function zl(t,e){if(t){if(typeof t=="string")return Ri(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);if(r==="Object"&&t.constructor&&(r=t.constructor.name),r==="Map"||r==="Set")return Array.from(t);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return Ri(t,e)}}function Ri(t,e){(e==null||e>t.length)&&(e=t.length);for(var r=0,n=new Array(e);r<e;r++)n[r]=t[r];return n}function Pi(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(t,a).enumerable})),r.push.apply(r,n)}return r}function pr(t){for(var e=1;e<arguments.length;e++){var r=arguments[e]!=null?arguments[e]:{};e%2?Pi(Object(r),!0).forEach(function(n){vr(t,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):Pi(Object(r)).forEach(function(n){Object.defineProperty(t,n,Object.getOwnPropertyDescriptor(r,n))})}return t}function vr(t,e,r){return e=Ml(e),e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function Ml(t){var e=Ol(t,"string");return Bt(e)==="symbol"?e:String(e)}function Ol(t,e){if(Bt(t)!=="object"||t===null)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var n=r.call(t,e||"default");if(Bt(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function El(t,e){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},n=Fn(e);return r0("parse spreadsheet info and file paths"),Ln(Il(),n,t).then(function(a){var i=a.spreadsheetInfo,s=a.filePaths;return r0('parse "shared strings" and "styles"'),Ln(Nl(s),n,t).then(function(u){var c=u.sharedStrings,h=u.styles,d=r.sheets?r.sheets.map(function(v){return Dl(v,i.sheets)}):i.sheets.map(function(v){return v.relationId});r0("parse sheet".concat(d.length===1?"":"s"," data"));var p=[];return Ln(Bl(s,d,{sharedStrings:c,styles:h,epoch1904:i.epoch1904,dateFormatDetectionCache:p,options:r}),n,t).then(function(v){return r0("end"),d.map(function(b){return{sheet:Cl(b,i.sheets),data:v[b]}})})})})}function jn(t,e,r,n){return n&&n.parseNumber||(n=pr(pr({},n),{},{parseNumber:null})),El(e,r,n)}function Dl(t,e){if(typeof t=="string")for(var r=qi(e),n;!(n=r()).done;){var a=n.value;if(a.name===t)return a.relationId}else if(t<=e.length)return e[t-1].relationId;throw new Fi(t,e.map(function(i){return i.name}))}function Cl(t,e){for(var r=qi(e),n;!(n=r()).done;){var a=n.value;if(a.relationId===t)return a.name}throw new Error("Sheet relation ID not found: ".concat(t))}function Il(){return{"xl/_rels/workbook.xml.rels":{name:"filePaths",parse:Tn},"xl/workbook.xml":{name:"spreadsheetInfo",parse:An}}}function Nl(t){var e;return e={},vr(e,t.sharedStrings||"xl/sharedStrings.xml",{name:"sharedStrings",parse:Mn,fallback:Promise.resolve([])}),vr(e,t.styles||"xl/styles.xml",{name:"styles",parse:zn,fallback:{}}),e}function Bl(t,e,r){return Object.keys(t.sheets).filter(function(n){return e.includes(n)}).reduce(function(n,a){return pr(pr({},n),{},vr({},t.sheets[a],{name:a,parse:function(s,u){return Bn(s,u,r)}}))},{})}function Ln(t,e,r){for(var n=Object.create(null),a=function(){var v=s[i],b=t[v];n[b.name]=e[v]===void 0?b.fallback===void 0?(function(){throw new g0('"'.concat(v,'" file not found inside the `.xlsx` file'))})():b.fallback:b.parse(e[v],r)},i=0,s=Object.keys(t);i<s.length;i++)a();for(var u=[],c=function(){var v=d[h];Pn(n[v])&&u.push(n[v].then(function(b){n[v]=b}))},h=0,d=Object.keys(n);h<d.length;h++)c();return u.length>0?Promise.all(u).then(function(){return n}):n}var Fl={}.constructor;function lt(t){return t!=null&&t.constructor===Fl}function yr(t){return typeof t=="string"?{column:t}:typeof t.column=="string"||lt(t.schema)?t:{schema:t}}function ut(t){"@babel/helpers - typeof";return ut=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},ut(t)}function Li(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,Pl(n.key),n)}}function Rl(t,e,r){return e&&Li(t.prototype,e),r&&Li(t,r),Object.defineProperty(t,"prototype",{writable:!1}),t}function Pl(t){var e=ql(t,"string");return ut(e)==="symbol"?e:String(e)}function ql(t,e){if(ut(t)!=="object"||t===null)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var n=r.call(t,e||"default");if(ut(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function Ll(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function jl(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&Ft(t,e)}function Hl(t){var e=ji();return function(){var n=Rt(t),a;if(e){var i=Rt(this).constructor;a=Reflect.construct(n,arguments,i)}else a=n.apply(this,arguments);return Ul(this,a)}}function Ul(t,e){if(e&&(ut(e)==="object"||typeof e=="function"))return e;if(e!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Vl(t)}function Vl(t){if(t===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function Hn(t){var e=typeof Map=="function"?new Map:void 0;return Hn=function(n){if(n===null||!Gl(n))return n;if(typeof n!="function")throw new TypeError("Super expression must either be null or a function");if(typeof e<"u"){if(e.has(n))return e.get(n);e.set(n,a)}function a(){return gr(n,arguments,Rt(this).constructor)}return a.prototype=Object.create(n.prototype,{constructor:{value:a,enumerable:!1,writable:!0,configurable:!0}}),Ft(a,n)},Hn(t)}function gr(t,e,r){return ji()?gr=Reflect.construct.bind():gr=function(a,i,s){var u=[null];u.push.apply(u,i);var c=Function.bind.apply(a,u),h=new c;return s&&Ft(h,s.prototype),h},gr.apply(null,arguments)}function ji(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}}function Gl(t){return Function.toString.call(t).indexOf("[native code]")!==-1}function Ft(t,e){return Ft=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Ft(t,e)}function Rt(t){return Rt=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},Rt(t)}var Ze=(function(t){jl(r,t);var e=Hl(r);function r(n){var a;return Ll(this,r),a=e.call(this,"invalid"),a.reason=n,a}return Rl(r)})(Hn(Error));function Un(t){if(typeof t=="string"){var e=t;if(t=Number(t),String(t)!==e)throw new Ze("not_a_number")}if(typeof t!="number")throw new Ze("not_a_number");if(isNaN(t))throw new Ze("invalid_number");if(!isFinite(t))throw new Ze("out_of_bounds");return t}function Vn(t){if(typeof t=="string")return t;if(typeof t=="number"){if(isNaN(t))throw new Ze("invalid_number");if(!isFinite(t))throw new Ze("out_of_bounds");return String(t)}throw new Ze("not_a_string")}function Gn(t){if(typeof t=="boolean")return t;throw new Ze("not_a_boolean")}function _n(t){if(t instanceof Date){if(isNaN(t.valueOf()))throw new Ze("out_of_bounds");return t}throw new Ze("not_a_date")}function ct(t){"@babel/helpers - typeof";return ct=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},ct(t)}function _l(t,e){return Wi(t)||Wl(t,e)||Wn(t,e)||_i()}function Wl(t,e){var r=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(r!=null){var n,a,i,s,u=[],c=!0,h=!1;try{if(i=(r=r.call(t)).next,e===0){if(Object(r)!==r)return;c=!1}else for(;!(c=(n=i.call(r)).done)&&(u.push(n.value),u.length!==e);c=!0);}catch(d){h=!0,a=d}finally{try{if(!c&&r.return!=null&&(s=r.return(),Object(s)!==s))return}finally{if(h)throw a}}return u}}function Xl(t){return Wi(t)||$l(t)||Wn(t)||_i()}function _i(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function $l(t){if(typeof Symbol<"u"&&t[Symbol.iterator]!=null||t["@@iterator"]!=null)return Array.from(t)}function Wi(t){if(Array.isArray(t))return t}function Hi(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(t,a).enumerable})),r.push.apply(r,n)}return r}function ft(t){for(var e=1;e<arguments.length;e++){var r=arguments[e]!=null?arguments[e]:{};e%2?Hi(Object(r),!0).forEach(function(n){Yl(t,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):Hi(Object(r)).forEach(function(n){Object.defineProperty(t,n,Object.getOwnPropertyDescriptor(r,n))})}return t}function Yl(t,e,r){return e=Zl(e),e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function Zl(t){var e=Kl(t,"string");return ct(e)==="symbol"?e:String(e)}function Kl(t,e){if(ct(t)!=="object"||t===null)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var n=r.call(t,e||"default");if(ct(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function Xi(t,e){var r=typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(r)return(r=r.call(t)).next.bind(r);if(Array.isArray(t)||(r=Wn(t))||e&&t&&typeof t.length=="number"){r&&(t=r);var n=0;return function(){return n>=t.length?{done:!0}:{done:!1,value:t[n++]}}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Wn(t,e){if(t){if(typeof t=="string")return Ui(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);if(r==="Object"&&t.constructor&&(r=t.constructor.name),r==="Map"||r==="Set")return Array.from(t);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return Ui(t,e)}}function Ui(t,e){(e==null||e>t.length)&&(e=t.length);for(var r=0,n=new Array(e);r<e;r++)n[r]=t[r];return n}var br=null;function Xn(t,e,r){r0("parse sheet data using schema");for(var n=[],a=[],i=Jl(t,e,r),s=0,u=Xi(i),c;!(c=u()).done;){var h=c.value,d=h.object,p=h.errors;p?a=a.concat(p.map(function(v){return ft(ft({},v),{},{row:s+1})})):n.push(d),s++}return r0("end"),a.length>0?{errors:a,columns:t[0]}:{objects:n,columns:t[0]||[]}}function Jl(t,e,r){uu(e);var n=fu(r),a=Xl(t),i=a[0],s=a.slice(1);return s.map(function(u){return Ql(u,e,i,n)})}function Ql(t,e,r,n){var a={schema:e},i=$i(t,a,void 0,r,n),s=i.value,u=i.isEmptyValue,c=i.errors,h=i.children,d={value:hu,isEmptyValue:u,errors:c,isRequired:void 0},p=Ki(a,s,u,c,h,d.isRequired,d.value,d.isEmptyValue,d.errors,r);return c||p?{errors:(c||[]).concat(p||[])}:{object:Zi(s,u,!1,void 0,n)}}function eu(t,e,r,n,a){for(var i={},s=!0,u=[],c=[],h=0,d=Object.keys(e);h<d.length;h++){var p=d[h],v=yr(e[p]),b=$i(t,v,Vi(p,r),n,a);b.errors?u=u.concat(b.errors):(i[p]=Zi(b.value,b.isEmptyValue,Array.isArray(v.type),Vi(p,r),a),s&&!b.isEmptyValue&&(s=!1)),c.push(ft(ft({},b),{},{schemaEntry:v}))}return u.length>0?{errors:u,children:c}:{value:i,isEmptyValue:s,children:c}}function $i(t,e,r,n,a){var i=e.column?n.indexOf(e.column):void 0,s=e.column?i<0:void 0,u=e.column?s?{value:a.propertyValueWhenColumnIsMissing,isEmptyValue:!0}:tu(t[i],e,i,a):eu(t,e.schema,r,n,a),c=u.value,h=u.isEmptyValue,d=u.errors,p=u.children;return d?{errors:d,children:p}:{value:c,isEmptyValue:h,children:p}}function tu(t,e,r,n){var a=ru(t,e,n),i=a.value,s=a.isEmptyValue,u=a.error,c=a.reason;if(u){var h=Ji({error:u,reason:c,column:e.column,columnIndex:r,valueType:e.type,value:t});return{errors:[h]}}return{value:i,isEmptyValue:s}}function ru(t,e,r){return t===void 0?{value:r.propertyValueWhenColumnIsMissing,isEmptyValue:!0}:t===br?{value:r.propertyValueWhenCellIsEmpty,isEmptyValue:!0}:Array.isArray(e.type)?nu(t,e,r):Yi(t,e,r)}function nu(t,e,r){if(typeof t!="string")return{error:"not_a_string"};var n=!0,a=[],i=[],s=su(t,r.separatorCharacter).map(function(u){if(!(a.length>0)){if(!u){a.push("invalid"),i.push("syntax");return}var c=Yi(u,e,r),h=c.value,d=c.isEmptyValue,p=c.error,v=c.reason;if(p){a.push(p),i.push(v);return}return n&&!d&&(n=!1),h}});return a.length>0?{error:a[0],reason:i[0]}:{value:s,isEmptyValue:n}}function Yi(t,e,r){if(t===br)return{value:t,isEmptyValue:!0};var n;if(e.type?n=iu(t,Array.isArray(e.type)?e.type[0]:e.type,r):n={value:t},n.error)return n;if(t===br)return{value:t,isEmptyValue:!0};if(e.oneOf){var a=au(n.value,e.oneOf);if(a)return a}if(e.validate)try{e.validate(n.value)}catch(i){return{error:i.message}}return{value:n.value,isEmptyValue:cu(n.value)}}function au(t,e){if(e.indexOf(t)<0)return{error:"invalid",reason:"unknown"}}function iu(t,e){switch(e){case String:return Pt(t,Vn);case Number:return Pt(t,Un);case Date:return Pt(t,_n);case Boolean:return Pt(t,Gn);default:if(typeof e!="function")throw new Error("Unsupported schema `type`: ".concat(e&&e.name||e));return Pt(t,e)}}function Pt(t,e){try{var r=e(t);return r===void 0?{value:br}:{value:r}}catch(a){var n={error:a.message};return a.reason&&(n.reason=a.reason),n}}function ou(t,e,r){for(var n=0,a="";r+n<t.length;){var i=t[r+n];if(i===e)return[a,n];a+=i,n++}return[a,n]}function su(t,e){for(var r=[],n=0;n<t.length;){var a=ou(t,e,n),i=_l(a,2),s=i[0],u=i[1];n+=u+e.length,r.push(s.trim())}return r}function Zi(t,e,r,n,a){if(e){if(lt(t))return a.transformEmptyObject(t,{path:n});if(r)return a.transformEmptyArray(t,{path:n})}return t}function Vi(t,e){return"".concat(e?e+".":"").concat(t)}function Ki(t,e,r,n,a,i,s,u,c,h){var d=[],p=lu(t,i,s,u,c);if(p&&r&&d.push(Ji({error:"required",column:t.column,columnIndex:h.indexOf(t.column),valueType:t.type,value:e})),a)for(var v=Xi(a),b;!(b=v()).done;){var S=b.value,A=Ki(S.schemaEntry,S.value,S.isEmptyValue,S.errors,S.children,p,e,r,n,h);A&&(d=d.concat(A))}if(d.length>0)return d}function lu(t,e,r,n,a){return e===!1&&(n||a)?!1:t.required&&(typeof t.required=="boolean"?t.required:a?!1:t.required(r))}function Ji(t){var e=t.column,r=t.columnIndex,n=t.valueType,a=t.value,i=t.error,s=t.reason,u={error:i,column:e,columnIndex:r,value:a};return s&&(u.reason=s),n&&(u.type=n),u}function uu(t){for(var e=0,r=Object.keys(t);e<r.length;e++){var n=r[e],a=yr(t[n]);if(ct(a.type)==="object"&&!Array.isArray(a.type))throw new Error("When defining a nested schema, use a `schema` property instead of a `type` property");if(!a.schema&&!a.column)throw new Error('"column" not defined for schema entry "'.concat(n,'".'))}Qi(t,void 0)}function Qi(t,e){if(e!==void 0&&e!==!1)throw new Error("In a schema, a nested object can have a `required` property but the only allowed value is `undefined` or `false`. Otherwise, a \"required\" error for a nested object would have to include a specific `column` title and a nested object doesn't have one. You've specified the following `required`: ".concat(e));for(var r=0,n=Object.keys(t);r<n.length;r++){var a=n[r];if(lt(t[a].schema)){if(t[a].column)throw new Error("In a schema, `column` property is only allowed when describing a property value rather than a nested object. Key: ".concat(a,`. Schema:
`).concat(JSON.stringify(t[a],null,2)));Qi(t[a].schema,t[a].required)}}}function cu(t){return t==null}var Gi={propertyValueWhenColumnIsMissing:void 0,propertyValueWhenCellIsEmpty:null,transformEmptyObject:function(){return null},transformEmptyArray:function(){return null},separatorCharacter:","};function fu(t){return t?ft(ft({},Gi),t):Gi}var hu={};function qt(t){"@babel/helpers - typeof";return qt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},qt(t)}var mu=["schema"];function eo(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(t,a).enumerable})),r.push.apply(r,n)}return r}function to(t){for(var e=1;e<arguments.length;e++){var r=arguments[e]!=null?arguments[e]:{};e%2?eo(Object(r),!0).forEach(function(n){du(t,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):eo(Object(r)).forEach(function(n){Object.defineProperty(t,n,Object.getOwnPropertyDescriptor(r,n))})}return t}function du(t,e,r){return e=pu(e),e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function pu(t){var e=vu(t,"string");return qt(e)==="symbol"?e:String(e)}function vu(t,e){if(qt(t)!=="object"||t===null)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var n=r.call(t,e||"default");if(qt(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function yu(t,e){if(t==null)return{};var r=gu(t,e),n,a;if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);for(a=0;a<i.length;a++)n=i[a],!(e.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(t,n)&&(r[n]=t[n])}return r}function gu(t,e){if(t==null)return{};var r={},n=Object.keys(t),a,i;for(i=0;i<n.length;i++)a=n[i],!(e.indexOf(a)>=0)&&(r[a]=t[a]);return r}function $n(t,e,r,n,a){var i=a||{},s=i.schema,u=yu(i,mu);return jn(t,e,r,to(to({},u),{},{sheets:[n===void 0?1:n]})).then(function(c){var h=c[0].data;return s?Xn(h,s,u):h})}function wr(t,e,r){return!r&&e&&typeof e!="number"&&typeof e!="string"&&(r=e,e=void 0),kn(t).then(function(n){return $n(Qt,un,n,e,r)})}var C=class t extends Error{constructor(e,r){var n="KaTeX parse error: "+e,a,i,s=r&&r.loc;if(s&&s.start<=s.end){var u=s.lexer.input;a=s.start,i=s.end,a===u.length?n+=" at end of input: ":n+=" at position "+(a+1)+": ";var c=u.slice(a,i).replace(/[^]/g,"$&\u0332"),h;a>15?h="\u2026"+u.slice(a-15,a):h=u.slice(0,a);var d;i+15<u.length?d=u.slice(i,i+15)+"\u2026":d=u.slice(i),n+=h+c+d}super(n),this.name="ParseError",this.position=void 0,this.length=void 0,this.rawMessage=void 0,Object.setPrototypeOf(this,t.prototype),this.position=a,a!=null&&i!=null&&(this.length=i-a),this.rawMessage=e}},bu=/([A-Z])/g,wu=t=>t.replace(bu,"-$1").toLowerCase(),xu={"&":"&amp;",">":"&gt;","<":"&lt;",'"':"&quot;","'":"&#x27;"},Su=/[&><"']/g,Ve=t=>String(t).replace(Su,e=>xu[e]),Dr=t=>t.type==="ordgroup"||t.type==="color"?t.body.length===1?Dr(t.body[0]):t:t.type==="font"?Dr(t.body):t,ku=new Set(["mathord","textord","atom"]),N0=t=>ku.has(Dr(t).type),Au=t=>{var e=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(t);return e?e[2]!==":"||!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(e[1])?null:e[1].toLowerCase():"_relative"},la={displayMode:{type:"boolean",description:"Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",cli:"-d, --display-mode"},output:{type:{enum:["htmlAndMathml","html","mathml"]},description:"Determines the markup language of the output.",cli:"-F, --format <type>"},leqno:{type:"boolean",description:"Render display math in leqno style (left-justified tags)."},fleqn:{type:"boolean",description:"Render display math flush left."},throwOnError:{type:"boolean",default:!0,cli:"-t, --no-throw-on-error",cliDescription:"Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."},errorColor:{type:"string",default:"#cc0000",cli:"-c, --error-color <color>",cliDescription:"A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",cliProcessor:t=>"#"+t},macros:{type:"object",cli:"-m, --macro <def>",cliDescription:"Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",cliDefault:[],cliProcessor:(t,e)=>(e.push(t),e)},minRuleThickness:{type:"number",description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:t=>Math.max(0,t),cli:"--min-rule-thickness <size>",cliProcessor:parseFloat},colorIsTextColor:{type:"boolean",description:"Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",cli:"-b, --color-is-text-color"},strict:{type:[{enum:["warn","ignore","error"]},"boolean","function"],description:"Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",cli:"-S, --strict",cliDefault:!1},trust:{type:["boolean","function"],description:"Trust the input, enabling all HTML features such as \\url.",cli:"-T, --trust"},maxSize:{type:"number",default:1/0,description:"If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",processor:t=>Math.max(0,t),cli:"-s, --max-size <n>",cliProcessor:parseInt},maxExpand:{type:"number",default:1e3,description:"Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",processor:t=>Math.max(0,t),cli:"-e, --max-expand <n>",cliProcessor:t=>t==="Infinity"?1/0:parseInt(t)},globalGroup:{type:"boolean",cli:!1}};function Tu(t){if(typeof t!="string")return t.enum[0];switch(t){case"boolean":return!1;case"string":return"";case"number":return 0;case"object":return{};default:throw new Error("Unexpected schema type; settings must declare an explicit default.")}}function zu(t){if(Object.prototype.hasOwnProperty.call(t,"default")&&t.default!==void 0)return t.default;var e=Array.isArray(t.type)?t.type[0]:t.type;return Tu(e)}function Mu(t,e,r,n){var a=Object.prototype.hasOwnProperty.call(r,e)?r[e]:void 0,i=Object.prototype.hasOwnProperty.call(n,"processor")?n.processor:void 0;t[e]=a!==void 0?i?i(a):a:zu(n)}var Vt=class{constructor(e){e===void 0&&(e={}),this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,e=e||{};for(var r of Object.keys(la)){var n=la[r];n&&Mu(this,r,e,n)}}isTrusted(e){if("url"in e&&e.url&&!e.protocol){var r=Au(e.url);if(r==null)return!1;e.protocol=r}var n=typeof this.trust=="function"?this.trust(e):this.trust;return!!n}},w0=class{constructor(e,r,n){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=e,this.size=r,this.cramped=n}sup(){return x0[Ou[this.id]]}sub(){return x0[Eu[this.id]]}fracNum(){return x0[Du[this.id]]}fracDen(){return x0[Cu[this.id]]}cramp(){return x0[Iu[this.id]]}text(){return x0[Nu[this.id]]}isTight(){return this.size>=2}},Ea=0,Ir=1,mt=2,I0=3,Gt=4,c0=5,dt=6,Xe=7,x0=[new w0(Ea,0,!1),new w0(Ir,0,!0),new w0(mt,1,!1),new w0(I0,1,!0),new w0(Gt,2,!1),new w0(c0,2,!0),new w0(dt,3,!1),new w0(Xe,3,!0)],Ou=[Gt,c0,Gt,c0,dt,Xe,dt,Xe],Eu=[c0,c0,c0,c0,Xe,Xe,Xe,Xe],Du=[mt,I0,Gt,c0,dt,Xe,dt,Xe],Cu=[I0,I0,c0,c0,Xe,Xe,Xe,Xe],Iu=[Ir,Ir,I0,I0,c0,c0,Xe,Xe],Nu=[Ea,Ir,mt,I0,mt,I0,mt,I0],Y={DISPLAY:x0[Ea],TEXT:x0[mt],SCRIPT:x0[Gt],SCRIPTSCRIPT:x0[dt]},ua=[{name:"latin",blocks:[[256,591],[768,879]]},{name:"cyrillic",blocks:[[1024,1279]]},{name:"armenian",blocks:[[1328,1423]]},{name:"brahmic",blocks:[[2304,4255]]},{name:"georgian",blocks:[[4256,4351]]},{name:"cjk",blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:"hangul",blocks:[[44032,55215]]}];function Bu(t){for(var e=0;e<ua.length;e++)for(var r=ua[e],n=0;n<r.blocks.length;n++){var a=r.blocks[n];if(t>=a[0]&&t<=a[1])return r.name}return null}var Cr=[];ua.forEach(t=>t.blocks.forEach(e=>Cr.push(...e)));function jo(t){for(var e=0;e<Cr.length;e+=2)if(t>=Cr[e]&&t<=Cr[e+1])return!0;return!1}var Re=t=>t+" "+t,ht=80,Fu=function(e,r){return"M95,"+(622+e+r)+`
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l`+e/2.075+" -"+e+`
c5.3,-9.3,12,-14,20,-14
H400000v`+(40+e)+`H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M`+(834+e)+" "+r+"h400000v"+(40+e)+"h-400000z"},Ru=function(e,r){return"M263,"+(601+e+r)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+e/2.084+" -"+e+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+e)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+e)+" "+r+"h400000v"+(40+e)+"h-400000z"},Pu=function(e,r){return"M983 "+(10+e+r)+`
l`+e/3.13+" -"+e+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+e)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+e)+" "+r+"h400000v"+(40+e)+"h-400000z"},qu=function(e,r){return"M424,"+(2398+e+r)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+e/4.223+" -"+e+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+e)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+e)+" "+r+`
h400000v`+(40+e)+"h-400000z"},Lu=function(e,r){return"M473,"+(2713+e+r)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+e/5.298+" -"+e+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+e)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+e)+" "+r+"h400000v"+(40+e)+"H1017.7z"},ju=function(e){var r=e/2;return"M400000 "+e+" H0 L"+r+" 0 l65 45 L145 "+(e-80)+" H400000z"},Hu=function(e,r,n){var a=n-54-r-e;return"M702 "+(e+r)+"H400000"+(40+e)+`
H742v`+a+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+r+"H400000v"+(40+e)+"H742z"},Uu=function(e,r,n){r=1e3*r;var a="";switch(e){case"sqrtMain":a=Fu(r,ht);break;case"sqrtSize1":a=Ru(r,ht);break;case"sqrtSize2":a=Pu(r,ht);break;case"sqrtSize3":a=qu(r,ht);break;case"sqrtSize4":a=Lu(r,ht);break;case"sqrtTall":a=Hu(r,ht,n)}return a},Vu=function(e,r){switch(e){case"\u239C":return Re("M291 0 H417 V"+r+" H291z");case"\u2223":return Re("M145 0 H188 V"+r+" H145z");case"\u2225":return Re("M145 0 H188 V"+r+" H145z")+Re("M367 0 H410 V"+r+" H367z");case"\u239F":return Re("M457 0 H583 V"+r+" H457z");case"\u23A2":return Re("M319 0 H403 V"+r+" H319z");case"\u23A5":return Re("M263 0 H347 V"+r+" H263z");case"\u23AA":return Re("M384 0 H504 V"+r+" H384z");case"\u23D0":return Re("M312 0 H355 V"+r+" H312z");case"\u2016":return Re("M257 0 H300 V"+r+" H257z")+Re("M478 0 H521 V"+r+" H478z");default:return""}},ro={doubleleftarrow:`M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`,doublerightarrow:`M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`,leftarrow:`M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`,leftbrace:`M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`,leftbraceunder:`M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`,leftgroup:`M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`,leftgroupunder:`M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`,leftharpoon:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`,leftharpoonplus:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`,leftharpoondown:`M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`,leftharpoondownplus:`M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`,lefthook:`M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`,leftlinesegment:Re("M40 281 V428 H0 V94 H40 V241 H400000 v40z"),leftbracketunder:Re("M0 0 h120 V290 H399995 v120 H0z"),leftbracketover:Re("M0 440 h120 V150 H399995 v-120 H0z"),leftmapsto:Re("M40 281 V448H0V74H40V241H400000v40z"),leftToFrom:`M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,longequal:Re("M0 50 h400000 v40H0z m0 194h40000v40H0z"),midbrace:`M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`,midbraceunder:`M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`,oiintSize1:`M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`,oiintSize2:`M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`,oiiintSize1:`M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`,oiiintSize2:`M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`,rightarrow:`M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`,rightbrace:`M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`,rightbraceunder:`M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`,rightgroup:`M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`,rightgroupunder:`M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`,rightharpoon:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`,rightharpoonplus:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`,rightharpoondown:`M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`,rightharpoondownplus:`M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`,righthook:`M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,rightlinesegment:Re("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"),rightbracketunder:Re("M399995 0 h-120 V290 H0 v120 H400000z"),rightbracketover:Re("M399995 440 h-120 V150 H0 v-120 H399995z"),rightToFrom:`M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`,twoheadleftarrow:`M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`,twoheadrightarrow:`M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`,tilde1:`M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`,tilde2:`M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`,tilde3:`M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`,tilde4:`M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`,vec:`M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`,widehat1:`M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`,widehat2:`M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat3:`M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat4:`M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widecheck1:`M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`,widecheck2:`M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck3:`M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck4:`M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,baraboveleftarrow:`M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`,rightarrowabovebar:`M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`,baraboveshortleftharpoon:`M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`,rightharpoonaboveshortbar:`M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`,shortbaraboveleftharpoon:`M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`,shortrightharpoonabovebar:`M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},Gu=function(e,r){switch(e){case"lbrack":return"M403 1759 V84 H666 V0 H319 V1759 v"+r+` v1759 v84 h347 v-84
H403z M403 1759 V0 H319 V1759 v`+r+" v1759 v84 h84z";case"rbrack":return"M347 1759 V0 H0 V84 H263 V1759 v"+r+` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v`+r+" v1759 h84z";case"vert":return"M145 15 v585 v"+r+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-r+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+r+" v585 h43z";case"doublevert":return"M145 15 v585 v"+r+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-r+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+r+` v585 h43z
M367 15 v585 v`+r+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-r+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v`+r+" v585 h43z";case"lfloor":return"M319 602 V0 H403 V602 v"+r+` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v`+r+" v1715 H319z";case"rfloor":return"M319 602 V0 H403 V602 v"+r+` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v`+r+" v1715 H319z";case"lceil":return"M403 1759 V84 H666 V0 H319 V1759 v"+r+` v602 h84z
M403 1759 V0 H319 V1759 v`+r+" v602 h84z";case"rceil":return"M347 1759 V0 H0 V84 H263 V1759 v"+r+` v602 h84z
M347 1759 V0 h-84 V1759 v`+r+" v602 h84z";case"lparen":return`M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,`+(r+84)+`c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-`+(r+92)+`c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;case"rparen":return`M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,`+(r+9)+`
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-`+(r+144)+`c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw new Error("Unknown stretchy delimiter.")}};function _u(t){return"toText"in t}var j0=class{constructor(e){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=e,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(e){return this.classes.includes(e)}toNode(){for(var e=document.createDocumentFragment(),r=0;r<this.children.length;r++)e.appendChild(this.children[r].toNode());return e}toMarkup(){for(var e="",r=0;r<this.children.length;r++)e+=this.children[r].toMarkup();return e}toText(){return this.children.map(e=>{if(_u(e))return e.toText();throw new Error("Expected MathDomNode with toText, got "+e.constructor.name)}).join("")}},ca={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:803/800,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:803/800},Wu={ex:!0,em:!0,mu:!0},Ho=function(e){return typeof e!="string"&&(e=e.unit),e in ca||e in Wu||e==="ex"},Te=function(e,r){var n;if(e.unit in ca)n=ca[e.unit]/r.fontMetrics().ptPerEm/r.sizeMultiplier;else if(e.unit==="mu")n=r.fontMetrics().cssEmPerMu;else{var a;if(r.style.isTight()?a=r.havingStyle(r.style.text()):a=r,e.unit==="ex")n=a.fontMetrics().xHeight;else if(e.unit==="em")n=a.fontMetrics().quad;else throw new C("Invalid unit: '"+e.unit+"'");a!==r&&(n*=a.sizeMultiplier/r.sizeMultiplier)}return Math.min(e.number*n,r.maxSize)},N=function(e){return+e.toFixed(4)+"em"},H0=function(e){return e.filter(r=>r).join(" ")},Da=function(e){var r="";for(var n of Object.keys(e)){var a=e[n];a!==void 0&&(r+=wu(n)+":"+a+";")}return r},Uo=function(e,r,n){if(this.classes=e||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=n||{},r){r.style.isTight()&&this.classes.push("mtight");var a=r.getColor();a&&(this.style.color=a)}},Vo=function(e){var r=document.createElement(e);r.className=H0(this.classes),Object.assign(r.style,this.style);for(var n of Object.keys(this.attributes))r.setAttribute(n,this.attributes[n]);for(var a=0;a<this.children.length;a++)r.appendChild(this.children[a].toNode());return r},Xu=/[\s"'>/=\x00-\x1f]/,Go=function(e){var r="<"+e;this.classes.length&&(r+=' class="'+Ve(H0(this.classes))+'"');var n=Da(this.style);n&&(r+=' style="'+Ve(n)+'"');for(var a of Object.keys(this.attributes)){if(Xu.test(a))throw new C("Invalid attribute name '"+a+"'");r+=" "+a+'="'+Ve(this.attributes[a])+'"'}r+=">";for(var i=0;i<this.children.length;i++)r+=this.children[i].toMarkup();return r+="</"+e+">",r},U0=class{constructor(e,r,n,a){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,this.italic=void 0,Uo.call(this,e,n,a),this.children=r||[]}setAttribute(e,r){this.attributes[e]=r}hasClass(e){return this.classes.includes(e)}toNode(){return Vo.call(this,"span")}toMarkup(){return Go.call(this,"span")}},pt=class{constructor(e,r,n,a){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,Uo.call(this,r,a),this.children=n||[],this.setAttribute("href",e)}setAttribute(e,r){this.attributes[e]=r}hasClass(e){return this.classes.includes(e)}toNode(){return Vo.call(this,"a")}toMarkup(){return Go.call(this,"a")}},fa=class{constructor(e,r,n){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=r,this.src=e,this.classes=["mord"],this.height=0,this.depth=0,this.maxFontSize=0,this.style=n}hasClass(e){return this.classes.includes(e)}toNode(){var e=document.createElement("img");return e.src=this.src,e.alt=this.alt,e.className="mord",Object.assign(e.style,this.style),e}toMarkup(){var e='<img src="'+Ve(this.src)+'"'+(' alt="'+Ve(this.alt)+'"'),r=Da(this.style);return r&&(e+=' style="'+Ve(r)+'"'),e+="'/>",e}},$u={\u00EE:"\u0131\u0302",\u00EF:"\u0131\u0308",\u00ED:"\u0131\u0301",\u00EC:"\u0131\u0300"},$e=class{constructor(e,r,n,a,i,s,u,c){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=e,this.height=r||0,this.depth=n||0,this.italic=a||0,this.skew=i||0,this.width=s||0,this.classes=u||[],this.style=c||{},this.maxFontSize=0;var h=Bu(this.text.charCodeAt(0));h&&this.classes.push(h+"_fallback"),/[îïíì]/.test(this.text)&&(this.text=$u[this.text])}hasClass(e){return this.classes.includes(e)}toNode(){var e=document.createTextNode(this.text),r=null;return this.italic>0&&(r=document.createElement("span"),r.style.marginRight=N(this.italic)),this.classes.length>0&&(r=r||document.createElement("span"),r.className=H0(this.classes)),Object.keys(this.style).length>0&&(r=r||document.createElement("span"),Object.assign(r.style,this.style)),r?(r.appendChild(e),r):e}toMarkup(){var e=!1,r="<span";this.classes.length&&(e=!0,r+=' class="',r+=Ve(H0(this.classes)),r+='"');var n="";this.italic>0&&(n+="margin-right:"+N(this.italic)+";"),n+=Da(this.style),n&&(e=!0,r+=' style="'+Ve(n)+'"');var a=Ve(this.text);return e?(r+=">",r+=a,r+="</span>",r):a}},d0=class{constructor(e,r){this.children=void 0,this.attributes=void 0,this.children=e||[],this.attributes=r||{}}toNode(){var e="http://www.w3.org/2000/svg",r=document.createElementNS(e,"svg");for(var n of Object.keys(this.attributes))r.setAttribute(n,this.attributes[n]);for(var a=0;a<this.children.length;a++)r.appendChild(this.children[a].toNode());return r}toMarkup(){var e='<svg xmlns="http://www.w3.org/2000/svg"';for(var r of Object.keys(this.attributes))e+=" "+r+'="'+Ve(this.attributes[r])+'"';e+=">";for(var n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e+="</svg>",e}},k0=class{constructor(e,r){this.pathName=void 0,this.alternate=void 0,this.pathName=e,this.alternate=r}toNode(){var e="http://www.w3.org/2000/svg",r=document.createElementNS(e,"path");return this.alternate?r.setAttribute("d",this.alternate):r.setAttribute("d",ro[this.pathName]),r}toMarkup(){return this.alternate?'<path d="'+Ve(this.alternate)+'"/>':'<path d="'+Ve(ro[this.pathName])+'"/>'}},_t=class{constructor(e){this.attributes=void 0,this.attributes=e||{}}toNode(){var e="http://www.w3.org/2000/svg",r=document.createElementNS(e,"line");for(var n of Object.keys(this.attributes))r.setAttribute(n,this.attributes[n]);return r}toMarkup(){var e="<line";for(var r of Object.keys(this.attributes))e+=" "+r+'="'+Ve(this.attributes[r])+'"';return e+="/>",e}};function Yu(t){if(t instanceof $e)return t;throw new Error("Expected symbolNode but got "+String(t)+".")}function Zu(t){if(t instanceof U0)return t;throw new Error("Expected span<HtmlDomNode> but got "+String(t)+".")}var Ku=t=>t instanceof U0||t instanceof pt||t instanceof j0,S0={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}},Yn={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},no={\u00C5:"A",\u00D0:"D",\u00DE:"o",\u00E5:"a",\u00F0:"d",\u00FE:"o",\u0410:"A",\u0411:"B",\u0412:"B",\u0413:"F",\u0414:"A",\u0415:"E",\u0416:"K",\u0417:"3",\u0418:"N",\u0419:"N",\u041A:"K",\u041B:"N",\u041C:"M",\u041D:"H",\u041E:"O",\u041F:"N",\u0420:"P",\u0421:"C",\u0422:"T",\u0423:"y",\u0424:"O",\u0425:"X",\u0426:"U",\u0427:"h",\u0428:"W",\u0429:"W",\u042A:"B",\u042B:"X",\u042C:"B",\u042D:"3",\u042E:"X",\u042F:"R",\u0430:"a",\u0431:"b",\u0432:"a",\u0433:"r",\u0434:"y",\u0435:"e",\u0436:"m",\u0437:"e",\u0438:"n",\u0439:"n",\u043A:"n",\u043B:"n",\u043C:"m",\u043D:"n",\u043E:"o",\u043F:"n",\u0440:"p",\u0441:"c",\u0442:"o",\u0443:"y",\u0444:"b",\u0445:"x",\u0446:"n",\u0447:"n",\u0448:"w",\u0449:"w",\u044A:"a",\u044B:"m",\u044C:"a",\u044D:"e",\u044E:"m",\u044F:"r"};function Ju(t,e){S0[t]=e}function Ca(t,e,r){if(!S0[e])throw new Error("Font metrics not found for font: "+e+".");var n=t.charCodeAt(0),a=S0[e][n];if(!a&&t[0]in no&&(n=no[t[0]].charCodeAt(0),a=S0[e][n]),!a&&r==="text"&&jo(n)&&(a=S0[e][77]),a)return{depth:a[0],height:a[1],italic:a[2],skew:a[3],width:a[4]}}var Zn={};function Qu(t){var e;if(t>=5?e=0:t>=3?e=1:e=2,!Zn[e]){var r=Zn[e]={cssEmPerMu:Yn.quad[e]/18};for(var n of Object.keys(Yn))r[n]=Yn[n][e]}return Zn[e]}var be={math:{},text:{}};function o(t,e,r,n,a,i){be[t][a]={font:e,group:r,replace:n},i&&n&&(be[t][n]=be[t][a])}var l="math",M="text",f="main",y="ams",we="accent-token",j="bin",Ye="close",gt="inner",_="mathord",Ne="op-token",a0="open",Zt="punct",g="rel",B0="spacing",w="textord";o(l,f,g,"\u2261","\\equiv",!0);o(l,f,g,"\u227A","\\prec",!0);o(l,f,g,"\u227B","\\succ",!0);o(l,f,g,"\u223C","\\sim",!0);o(l,f,g,"\u22A5","\\perp");o(l,f,g,"\u2AAF","\\preceq",!0);o(l,f,g,"\u2AB0","\\succeq",!0);o(l,f,g,"\u2243","\\simeq",!0);o(l,f,g,"\u2223","\\mid",!0);o(l,f,g,"\u226A","\\ll",!0);o(l,f,g,"\u226B","\\gg",!0);o(l,f,g,"\u224D","\\asymp",!0);o(l,f,g,"\u2225","\\parallel");o(l,f,g,"\u22C8","\\bowtie",!0);o(l,f,g,"\u2323","\\smile",!0);o(l,f,g,"\u2291","\\sqsubseteq",!0);o(l,f,g,"\u2292","\\sqsupseteq",!0);o(l,f,g,"\u2250","\\doteq",!0);o(l,f,g,"\u2322","\\frown",!0);o(l,f,g,"\u220B","\\ni",!0);o(l,f,g,"\u221D","\\propto",!0);o(l,f,g,"\u22A2","\\vdash",!0);o(l,f,g,"\u22A3","\\dashv",!0);o(l,f,g,"\u220B","\\owns");o(l,f,Zt,".","\\ldotp");o(l,f,Zt,"\u22C5","\\cdotp");o(l,f,Zt,"\u22C5","\xB7");o(M,f,w,"\u22C5","\xB7");o(l,f,w,"#","\\#");o(M,f,w,"#","\\#");o(l,f,w,"&","\\&");o(M,f,w,"&","\\&");o(l,f,w,"\u2135","\\aleph",!0);o(l,f,w,"\u2200","\\forall",!0);o(l,f,w,"\u210F","\\hbar",!0);o(l,f,w,"\u2203","\\exists",!0);o(l,f,w,"\u2207","\\nabla",!0);o(l,f,w,"\u266D","\\flat",!0);o(l,f,w,"\u2113","\\ell",!0);o(l,f,w,"\u266E","\\natural",!0);o(l,f,w,"\u2663","\\clubsuit",!0);o(l,f,w,"\u2118","\\wp",!0);o(l,f,w,"\u266F","\\sharp",!0);o(l,f,w,"\u2662","\\diamondsuit",!0);o(l,f,w,"\u211C","\\Re",!0);o(l,f,w,"\u2661","\\heartsuit",!0);o(l,f,w,"\u2111","\\Im",!0);o(l,f,w,"\u2660","\\spadesuit",!0);o(l,f,w,"\xA7","\\S",!0);o(M,f,w,"\xA7","\\S");o(l,f,w,"\xB6","\\P",!0);o(M,f,w,"\xB6","\\P");o(l,f,w,"\u2020","\\dag");o(M,f,w,"\u2020","\\dag");o(M,f,w,"\u2020","\\textdagger");o(l,f,w,"\u2021","\\ddag");o(M,f,w,"\u2021","\\ddag");o(M,f,w,"\u2021","\\textdaggerdbl");o(l,f,Ye,"\u23B1","\\rmoustache",!0);o(l,f,a0,"\u23B0","\\lmoustache",!0);o(l,f,Ye,"\u27EF","\\rgroup",!0);o(l,f,a0,"\u27EE","\\lgroup",!0);o(l,f,j,"\u2213","\\mp",!0);o(l,f,j,"\u2296","\\ominus",!0);o(l,f,j,"\u228E","\\uplus",!0);o(l,f,j,"\u2293","\\sqcap",!0);o(l,f,j,"\u2217","\\ast");o(l,f,j,"\u2294","\\sqcup",!0);o(l,f,j,"\u25EF","\\bigcirc",!0);o(l,f,j,"\u2219","\\bullet",!0);o(l,f,j,"\u2021","\\ddagger");o(l,f,j,"\u2240","\\wr",!0);o(l,f,j,"\u2A3F","\\amalg");o(l,f,j,"&","\\And");o(l,f,g,"\u27F5","\\longleftarrow",!0);o(l,f,g,"\u21D0","\\Leftarrow",!0);o(l,f,g,"\u27F8","\\Longleftarrow",!0);o(l,f,g,"\u27F6","\\longrightarrow",!0);o(l,f,g,"\u21D2","\\Rightarrow",!0);o(l,f,g,"\u27F9","\\Longrightarrow",!0);o(l,f,g,"\u2194","\\leftrightarrow",!0);o(l,f,g,"\u27F7","\\longleftrightarrow",!0);o(l,f,g,"\u21D4","\\Leftrightarrow",!0);o(l,f,g,"\u27FA","\\Longleftrightarrow",!0);o(l,f,g,"\u21A6","\\mapsto",!0);o(l,f,g,"\u27FC","\\longmapsto",!0);o(l,f,g,"\u2197","\\nearrow",!0);o(l,f,g,"\u21A9","\\hookleftarrow",!0);o(l,f,g,"\u21AA","\\hookrightarrow",!0);o(l,f,g,"\u2198","\\searrow",!0);o(l,f,g,"\u21BC","\\leftharpoonup",!0);o(l,f,g,"\u21C0","\\rightharpoonup",!0);o(l,f,g,"\u2199","\\swarrow",!0);o(l,f,g,"\u21BD","\\leftharpoondown",!0);o(l,f,g,"\u21C1","\\rightharpoondown",!0);o(l,f,g,"\u2196","\\nwarrow",!0);o(l,f,g,"\u21CC","\\rightleftharpoons",!0);o(l,y,g,"\u226E","\\nless",!0);o(l,y,g,"\uE010","\\@nleqslant");o(l,y,g,"\uE011","\\@nleqq");o(l,y,g,"\u2A87","\\lneq",!0);o(l,y,g,"\u2268","\\lneqq",!0);o(l,y,g,"\uE00C","\\@lvertneqq");o(l,y,g,"\u22E6","\\lnsim",!0);o(l,y,g,"\u2A89","\\lnapprox",!0);o(l,y,g,"\u2280","\\nprec",!0);o(l,y,g,"\u22E0","\\npreceq",!0);o(l,y,g,"\u22E8","\\precnsim",!0);o(l,y,g,"\u2AB9","\\precnapprox",!0);o(l,y,g,"\u2241","\\nsim",!0);o(l,y,g,"\uE006","\\@nshortmid");o(l,y,g,"\u2224","\\nmid",!0);o(l,y,g,"\u22AC","\\nvdash",!0);o(l,y,g,"\u22AD","\\nvDash",!0);o(l,y,g,"\u22EA","\\ntriangleleft");o(l,y,g,"\u22EC","\\ntrianglelefteq",!0);o(l,y,g,"\u228A","\\subsetneq",!0);o(l,y,g,"\uE01A","\\@varsubsetneq");o(l,y,g,"\u2ACB","\\subsetneqq",!0);o(l,y,g,"\uE017","\\@varsubsetneqq");o(l,y,g,"\u226F","\\ngtr",!0);o(l,y,g,"\uE00F","\\@ngeqslant");o(l,y,g,"\uE00E","\\@ngeqq");o(l,y,g,"\u2A88","\\gneq",!0);o(l,y,g,"\u2269","\\gneqq",!0);o(l,y,g,"\uE00D","\\@gvertneqq");o(l,y,g,"\u22E7","\\gnsim",!0);o(l,y,g,"\u2A8A","\\gnapprox",!0);o(l,y,g,"\u2281","\\nsucc",!0);o(l,y,g,"\u22E1","\\nsucceq",!0);o(l,y,g,"\u22E9","\\succnsim",!0);o(l,y,g,"\u2ABA","\\succnapprox",!0);o(l,y,g,"\u2246","\\ncong",!0);o(l,y,g,"\uE007","\\@nshortparallel");o(l,y,g,"\u2226","\\nparallel",!0);o(l,y,g,"\u22AF","\\nVDash",!0);o(l,y,g,"\u22EB","\\ntriangleright");o(l,y,g,"\u22ED","\\ntrianglerighteq",!0);o(l,y,g,"\uE018","\\@nsupseteqq");o(l,y,g,"\u228B","\\supsetneq",!0);o(l,y,g,"\uE01B","\\@varsupsetneq");o(l,y,g,"\u2ACC","\\supsetneqq",!0);o(l,y,g,"\uE019","\\@varsupsetneqq");o(l,y,g,"\u22AE","\\nVdash",!0);o(l,y,g,"\u2AB5","\\precneqq",!0);o(l,y,g,"\u2AB6","\\succneqq",!0);o(l,y,g,"\uE016","\\@nsubseteqq");o(l,y,j,"\u22B4","\\unlhd");o(l,y,j,"\u22B5","\\unrhd");o(l,y,g,"\u219A","\\nleftarrow",!0);o(l,y,g,"\u219B","\\nrightarrow",!0);o(l,y,g,"\u21CD","\\nLeftarrow",!0);o(l,y,g,"\u21CF","\\nRightarrow",!0);o(l,y,g,"\u21AE","\\nleftrightarrow",!0);o(l,y,g,"\u21CE","\\nLeftrightarrow",!0);o(l,y,g,"\u25B3","\\vartriangle");o(l,y,w,"\u210F","\\hslash");o(l,y,w,"\u25BD","\\triangledown");o(l,y,w,"\u25CA","\\lozenge");o(l,y,w,"\u24C8","\\circledS");o(l,y,w,"\xAE","\\circledR");o(M,y,w,"\xAE","\\circledR");o(l,y,w,"\u2221","\\measuredangle",!0);o(l,y,w,"\u2204","\\nexists");o(l,y,w,"\u2127","\\mho");o(l,y,w,"\u2132","\\Finv",!0);o(l,y,w,"\u2141","\\Game",!0);o(l,y,w,"\u2035","\\backprime");o(l,y,w,"\u25B2","\\blacktriangle");o(l,y,w,"\u25BC","\\blacktriangledown");o(l,y,w,"\u25A0","\\blacksquare");o(l,y,w,"\u29EB","\\blacklozenge");o(l,y,w,"\u2605","\\bigstar");o(l,y,w,"\u2222","\\sphericalangle",!0);o(l,y,w,"\u2201","\\complement",!0);o(l,y,w,"\xF0","\\eth",!0);o(M,f,w,"\xF0","\xF0");o(l,y,w,"\u2571","\\diagup");o(l,y,w,"\u2572","\\diagdown");o(l,y,w,"\u25A1","\\square");o(l,y,w,"\u25A1","\\Box");o(l,y,w,"\u25CA","\\Diamond");o(l,y,w,"\xA5","\\yen",!0);o(M,y,w,"\xA5","\\yen",!0);o(l,y,w,"\u2713","\\checkmark",!0);o(M,y,w,"\u2713","\\checkmark");o(l,y,w,"\u2136","\\beth",!0);o(l,y,w,"\u2138","\\daleth",!0);o(l,y,w,"\u2137","\\gimel",!0);o(l,y,w,"\u03DD","\\digamma",!0);o(l,y,w,"\u03F0","\\varkappa");o(l,y,a0,"\u250C","\\@ulcorner",!0);o(l,y,Ye,"\u2510","\\@urcorner",!0);o(l,y,a0,"\u2514","\\@llcorner",!0);o(l,y,Ye,"\u2518","\\@lrcorner",!0);o(l,y,g,"\u2266","\\leqq",!0);o(l,y,g,"\u2A7D","\\leqslant",!0);o(l,y,g,"\u2A95","\\eqslantless",!0);o(l,y,g,"\u2272","\\lesssim",!0);o(l,y,g,"\u2A85","\\lessapprox",!0);o(l,y,g,"\u224A","\\approxeq",!0);o(l,y,j,"\u22D6","\\lessdot");o(l,y,g,"\u22D8","\\lll",!0);o(l,y,g,"\u2276","\\lessgtr",!0);o(l,y,g,"\u22DA","\\lesseqgtr",!0);o(l,y,g,"\u2A8B","\\lesseqqgtr",!0);o(l,y,g,"\u2251","\\doteqdot");o(l,y,g,"\u2253","\\risingdotseq",!0);o(l,y,g,"\u2252","\\fallingdotseq",!0);o(l,y,g,"\u223D","\\backsim",!0);o(l,y,g,"\u22CD","\\backsimeq",!0);o(l,y,g,"\u2AC5","\\subseteqq",!0);o(l,y,g,"\u22D0","\\Subset",!0);o(l,y,g,"\u228F","\\sqsubset",!0);o(l,y,g,"\u227C","\\preccurlyeq",!0);o(l,y,g,"\u22DE","\\curlyeqprec",!0);o(l,y,g,"\u227E","\\precsim",!0);o(l,y,g,"\u2AB7","\\precapprox",!0);o(l,y,g,"\u22B2","\\vartriangleleft");o(l,y,g,"\u22B4","\\trianglelefteq");o(l,y,g,"\u22A8","\\vDash",!0);o(l,y,g,"\u22AA","\\Vvdash",!0);o(l,y,g,"\u2323","\\smallsmile");o(l,y,g,"\u2322","\\smallfrown");o(l,y,g,"\u224F","\\bumpeq",!0);o(l,y,g,"\u224E","\\Bumpeq",!0);o(l,y,g,"\u2267","\\geqq",!0);o(l,y,g,"\u2A7E","\\geqslant",!0);o(l,y,g,"\u2A96","\\eqslantgtr",!0);o(l,y,g,"\u2273","\\gtrsim",!0);o(l,y,g,"\u2A86","\\gtrapprox",!0);o(l,y,j,"\u22D7","\\gtrdot");o(l,y,g,"\u22D9","\\ggg",!0);o(l,y,g,"\u2277","\\gtrless",!0);o(l,y,g,"\u22DB","\\gtreqless",!0);o(l,y,g,"\u2A8C","\\gtreqqless",!0);o(l,y,g,"\u2256","\\eqcirc",!0);o(l,y,g,"\u2257","\\circeq",!0);o(l,y,g,"\u225C","\\triangleq",!0);o(l,y,g,"\u223C","\\thicksim");o(l,y,g,"\u2248","\\thickapprox");o(l,y,g,"\u2AC6","\\supseteqq",!0);o(l,y,g,"\u22D1","\\Supset",!0);o(l,y,g,"\u2290","\\sqsupset",!0);o(l,y,g,"\u227D","\\succcurlyeq",!0);o(l,y,g,"\u22DF","\\curlyeqsucc",!0);o(l,y,g,"\u227F","\\succsim",!0);o(l,y,g,"\u2AB8","\\succapprox",!0);o(l,y,g,"\u22B3","\\vartriangleright");o(l,y,g,"\u22B5","\\trianglerighteq");o(l,y,g,"\u22A9","\\Vdash",!0);o(l,y,g,"\u2223","\\shortmid");o(l,y,g,"\u2225","\\shortparallel");o(l,y,g,"\u226C","\\between",!0);o(l,y,g,"\u22D4","\\pitchfork",!0);o(l,y,g,"\u221D","\\varpropto");o(l,y,g,"\u25C0","\\blacktriangleleft");o(l,y,g,"\u2234","\\therefore",!0);o(l,y,g,"\u220D","\\backepsilon");o(l,y,g,"\u25B6","\\blacktriangleright");o(l,y,g,"\u2235","\\because",!0);o(l,y,g,"\u22D8","\\llless");o(l,y,g,"\u22D9","\\gggtr");o(l,y,j,"\u22B2","\\lhd");o(l,y,j,"\u22B3","\\rhd");o(l,y,g,"\u2242","\\eqsim",!0);o(l,f,g,"\u22C8","\\Join");o(l,y,g,"\u2251","\\Doteq",!0);o(l,y,j,"\u2214","\\dotplus",!0);o(l,y,j,"\u2216","\\smallsetminus");o(l,y,j,"\u22D2","\\Cap",!0);o(l,y,j,"\u22D3","\\Cup",!0);o(l,y,j,"\u2A5E","\\doublebarwedge",!0);o(l,y,j,"\u229F","\\boxminus",!0);o(l,y,j,"\u229E","\\boxplus",!0);o(l,y,j,"\u22C7","\\divideontimes",!0);o(l,y,j,"\u22C9","\\ltimes",!0);o(l,y,j,"\u22CA","\\rtimes",!0);o(l,y,j,"\u22CB","\\leftthreetimes",!0);o(l,y,j,"\u22CC","\\rightthreetimes",!0);o(l,y,j,"\u22CF","\\curlywedge",!0);o(l,y,j,"\u22CE","\\curlyvee",!0);o(l,y,j,"\u229D","\\circleddash",!0);o(l,y,j,"\u229B","\\circledast",!0);o(l,y,j,"\u22C5","\\centerdot");o(l,y,j,"\u22BA","\\intercal",!0);o(l,y,j,"\u22D2","\\doublecap");o(l,y,j,"\u22D3","\\doublecup");o(l,y,j,"\u22A0","\\boxtimes",!0);o(l,y,g,"\u21E2","\\dashrightarrow",!0);o(l,y,g,"\u21E0","\\dashleftarrow",!0);o(l,y,g,"\u21C7","\\leftleftarrows",!0);o(l,y,g,"\u21C6","\\leftrightarrows",!0);o(l,y,g,"\u21DA","\\Lleftarrow",!0);o(l,y,g,"\u219E","\\twoheadleftarrow",!0);o(l,y,g,"\u21A2","\\leftarrowtail",!0);o(l,y,g,"\u21AB","\\looparrowleft",!0);o(l,y,g,"\u21CB","\\leftrightharpoons",!0);o(l,y,g,"\u21B6","\\curvearrowleft",!0);o(l,y,g,"\u21BA","\\circlearrowleft",!0);o(l,y,g,"\u21B0","\\Lsh",!0);o(l,y,g,"\u21C8","\\upuparrows",!0);o(l,y,g,"\u21BF","\\upharpoonleft",!0);o(l,y,g,"\u21C3","\\downharpoonleft",!0);o(l,f,g,"\u22B6","\\origof",!0);o(l,f,g,"\u22B7","\\imageof",!0);o(l,y,g,"\u22B8","\\multimap",!0);o(l,y,g,"\u21AD","\\leftrightsquigarrow",!0);o(l,y,g,"\u21C9","\\rightrightarrows",!0);o(l,y,g,"\u21C4","\\rightleftarrows",!0);o(l,y,g,"\u21A0","\\twoheadrightarrow",!0);o(l,y,g,"\u21A3","\\rightarrowtail",!0);o(l,y,g,"\u21AC","\\looparrowright",!0);o(l,y,g,"\u21B7","\\curvearrowright",!0);o(l,y,g,"\u21BB","\\circlearrowright",!0);o(l,y,g,"\u21B1","\\Rsh",!0);o(l,y,g,"\u21CA","\\downdownarrows",!0);o(l,y,g,"\u21BE","\\upharpoonright",!0);o(l,y,g,"\u21C2","\\downharpoonright",!0);o(l,y,g,"\u21DD","\\rightsquigarrow",!0);o(l,y,g,"\u21DD","\\leadsto");o(l,y,g,"\u21DB","\\Rrightarrow",!0);o(l,y,g,"\u21BE","\\restriction");o(l,f,w,"\u2018","`");o(l,f,w,"$","\\$");o(M,f,w,"$","\\$");o(M,f,w,"$","\\textdollar");o(l,f,w,"%","\\%");o(M,f,w,"%","\\%");o(l,f,w,"_","\\_");o(M,f,w,"_","\\_");o(M,f,w,"_","\\textunderscore");o(l,f,w,"\u2220","\\angle",!0);o(l,f,w,"\u221E","\\infty",!0);o(l,f,w,"\u2032","\\prime");o(l,f,w,"\u25B3","\\triangle");o(l,f,w,"\u0393","\\Gamma",!0);o(l,f,w,"\u0394","\\Delta",!0);o(l,f,w,"\u0398","\\Theta",!0);o(l,f,w,"\u039B","\\Lambda",!0);o(l,f,w,"\u039E","\\Xi",!0);o(l,f,w,"\u03A0","\\Pi",!0);o(l,f,w,"\u03A3","\\Sigma",!0);o(l,f,w,"\u03A5","\\Upsilon",!0);o(l,f,w,"\u03A6","\\Phi",!0);o(l,f,w,"\u03A8","\\Psi",!0);o(l,f,w,"\u03A9","\\Omega",!0);o(l,f,w,"A","\u0391");o(l,f,w,"B","\u0392");o(l,f,w,"E","\u0395");o(l,f,w,"Z","\u0396");o(l,f,w,"H","\u0397");o(l,f,w,"I","\u0399");o(l,f,w,"K","\u039A");o(l,f,w,"M","\u039C");o(l,f,w,"N","\u039D");o(l,f,w,"O","\u039F");o(l,f,w,"P","\u03A1");o(l,f,w,"T","\u03A4");o(l,f,w,"X","\u03A7");o(l,f,w,"\xAC","\\neg",!0);o(l,f,w,"\xAC","\\lnot");o(l,f,w,"\u22A4","\\top");o(l,f,w,"\u22A5","\\bot");o(l,f,w,"\u2205","\\emptyset");o(l,y,w,"\u2205","\\varnothing");o(l,f,_,"\u03B1","\\alpha",!0);o(l,f,_,"\u03B2","\\beta",!0);o(l,f,_,"\u03B3","\\gamma",!0);o(l,f,_,"\u03B4","\\delta",!0);o(l,f,_,"\u03F5","\\epsilon",!0);o(l,f,_,"\u03B6","\\zeta",!0);o(l,f,_,"\u03B7","\\eta",!0);o(l,f,_,"\u03B8","\\theta",!0);o(l,f,_,"\u03B9","\\iota",!0);o(l,f,_,"\u03BA","\\kappa",!0);o(l,f,_,"\u03BB","\\lambda",!0);o(l,f,_,"\u03BC","\\mu",!0);o(l,f,_,"\u03BD","\\nu",!0);o(l,f,_,"\u03BE","\\xi",!0);o(l,f,_,"\u03BF","\\omicron",!0);o(l,f,_,"\u03C0","\\pi",!0);o(l,f,_,"\u03C1","\\rho",!0);o(l,f,_,"\u03C3","\\sigma",!0);o(l,f,_,"\u03C4","\\tau",!0);o(l,f,_,"\u03C5","\\upsilon",!0);o(l,f,_,"\u03D5","\\phi",!0);o(l,f,_,"\u03C7","\\chi",!0);o(l,f,_,"\u03C8","\\psi",!0);o(l,f,_,"\u03C9","\\omega",!0);o(l,f,_,"\u03B5","\\varepsilon",!0);o(l,f,_,"\u03D1","\\vartheta",!0);o(l,f,_,"\u03D6","\\varpi",!0);o(l,f,_,"\u03F1","\\varrho",!0);o(l,f,_,"\u03C2","\\varsigma",!0);o(l,f,_,"\u03C6","\\varphi",!0);o(l,f,j,"\u2217","*",!0);o(l,f,j,"+","+");o(l,f,j,"\u2212","-",!0);o(l,f,j,"\u22C5","\\cdot",!0);o(l,f,j,"\u2218","\\circ",!0);o(l,f,j,"\xF7","\\div",!0);o(l,f,j,"\xB1","\\pm",!0);o(l,f,j,"\xD7","\\times",!0);o(l,f,j,"\u2229","\\cap",!0);o(l,f,j,"\u222A","\\cup",!0);o(l,f,j,"\u2216","\\setminus",!0);o(l,f,j,"\u2227","\\land");o(l,f,j,"\u2228","\\lor");o(l,f,j,"\u2227","\\wedge",!0);o(l,f,j,"\u2228","\\vee",!0);o(l,f,w,"\u221A","\\surd");o(l,f,a0,"\u27E8","\\langle",!0);o(l,f,a0,"\u2223","\\lvert");o(l,f,a0,"\u2225","\\lVert");o(l,f,Ye,"?","?");o(l,f,Ye,"!","!");o(l,f,Ye,"\u27E9","\\rangle",!0);o(l,f,Ye,"\u2223","\\rvert");o(l,f,Ye,"\u2225","\\rVert");o(l,f,g,"=","=");o(l,f,g,":",":");o(l,f,g,"\u2248","\\approx",!0);o(l,f,g,"\u2245","\\cong",!0);o(l,f,g,"\u2265","\\ge");o(l,f,g,"\u2265","\\geq",!0);o(l,f,g,"\u2190","\\gets");o(l,f,g,">","\\gt",!0);o(l,f,g,"\u2208","\\in",!0);o(l,f,g,"\uE020","\\@not");o(l,f,g,"\u2282","\\subset",!0);o(l,f,g,"\u2283","\\supset",!0);o(l,f,g,"\u2286","\\subseteq",!0);o(l,f,g,"\u2287","\\supseteq",!0);o(l,y,g,"\u2288","\\nsubseteq",!0);o(l,y,g,"\u2289","\\nsupseteq",!0);o(l,f,g,"\u22A8","\\models");o(l,f,g,"\u2190","\\leftarrow",!0);o(l,f,g,"\u2264","\\le");o(l,f,g,"\u2264","\\leq",!0);o(l,f,g,"<","\\lt",!0);o(l,f,g,"\u2192","\\rightarrow",!0);o(l,f,g,"\u2192","\\to");o(l,y,g,"\u2271","\\ngeq",!0);o(l,y,g,"\u2270","\\nleq",!0);o(l,f,B0,"\xA0","\\ ");o(l,f,B0,"\xA0","\\space");o(l,f,B0,"\xA0","\\nobreakspace");o(M,f,B0,"\xA0","\\ ");o(M,f,B0,"\xA0"," ");o(M,f,B0,"\xA0","\\space");o(M,f,B0,"\xA0","\\nobreakspace");o(l,f,B0,"","\\nobreak");o(l,f,B0,"","\\allowbreak");o(l,f,Zt,",",",");o(l,f,Zt,";",";");o(l,y,j,"\u22BC","\\barwedge",!0);o(l,y,j,"\u22BB","\\veebar",!0);o(l,f,j,"\u2299","\\odot",!0);o(l,f,j,"\u2295","\\oplus",!0);o(l,f,j,"\u2297","\\otimes",!0);o(l,f,w,"\u2202","\\partial",!0);o(l,f,j,"\u2298","\\oslash",!0);o(l,y,j,"\u229A","\\circledcirc",!0);o(l,y,j,"\u22A1","\\boxdot",!0);o(l,f,j,"\u25B3","\\bigtriangleup");o(l,f,j,"\u25BD","\\bigtriangledown");o(l,f,j,"\u2020","\\dagger");o(l,f,j,"\u22C4","\\diamond");o(l,f,j,"\u22C6","\\star");o(l,f,j,"\u25C3","\\triangleleft");o(l,f,j,"\u25B9","\\triangleright");o(l,f,a0,"{","\\{");o(M,f,w,"{","\\{");o(M,f,w,"{","\\textbraceleft");o(l,f,Ye,"}","\\}");o(M,f,w,"}","\\}");o(M,f,w,"}","\\textbraceright");o(l,f,a0,"{","\\lbrace");o(l,f,Ye,"}","\\rbrace");o(l,f,a0,"[","\\lbrack",!0);o(M,f,w,"[","\\lbrack",!0);o(l,f,Ye,"]","\\rbrack",!0);o(M,f,w,"]","\\rbrack",!0);o(l,f,a0,"(","\\lparen",!0);o(l,f,Ye,")","\\rparen",!0);o(M,f,w,"<","\\textless",!0);o(M,f,w,">","\\textgreater",!0);o(l,f,a0,"\u230A","\\lfloor",!0);o(l,f,Ye,"\u230B","\\rfloor",!0);o(l,f,a0,"\u2308","\\lceil",!0);o(l,f,Ye,"\u2309","\\rceil",!0);o(l,f,w,"\\","\\backslash");o(l,f,w,"\u2223","|");o(l,f,w,"\u2223","\\vert");o(M,f,w,"|","\\textbar",!0);o(l,f,w,"\u2225","\\|");o(l,f,w,"\u2225","\\Vert");o(M,f,w,"\u2225","\\textbardbl");o(M,f,w,"~","\\textasciitilde");o(M,f,w,"\\","\\textbackslash");o(M,f,w,"^","\\textasciicircum");o(l,f,g,"\u2191","\\uparrow",!0);o(l,f,g,"\u21D1","\\Uparrow",!0);o(l,f,g,"\u2193","\\downarrow",!0);o(l,f,g,"\u21D3","\\Downarrow",!0);o(l,f,g,"\u2195","\\updownarrow",!0);o(l,f,g,"\u21D5","\\Updownarrow",!0);o(l,f,Ne,"\u2210","\\coprod");o(l,f,Ne,"\u22C1","\\bigvee");o(l,f,Ne,"\u22C0","\\bigwedge");o(l,f,Ne,"\u2A04","\\biguplus");o(l,f,Ne,"\u22C2","\\bigcap");o(l,f,Ne,"\u22C3","\\bigcup");o(l,f,Ne,"\u222B","\\int");o(l,f,Ne,"\u222B","\\intop");o(l,f,Ne,"\u222C","\\iint");o(l,f,Ne,"\u222D","\\iiint");o(l,f,Ne,"\u220F","\\prod");o(l,f,Ne,"\u2211","\\sum");o(l,f,Ne,"\u2A02","\\bigotimes");o(l,f,Ne,"\u2A01","\\bigoplus");o(l,f,Ne,"\u2A00","\\bigodot");o(l,f,Ne,"\u222E","\\oint");o(l,f,Ne,"\u222F","\\oiint");o(l,f,Ne,"\u2230","\\oiiint");o(l,f,Ne,"\u2A06","\\bigsqcup");o(l,f,Ne,"\u222B","\\smallint");o(M,f,gt,"\u2026","\\textellipsis");o(l,f,gt,"\u2026","\\mathellipsis");o(M,f,gt,"\u2026","\\ldots",!0);o(l,f,gt,"\u2026","\\ldots",!0);o(l,f,gt,"\u22EF","\\@cdots",!0);o(l,f,gt,"\u22F1","\\ddots",!0);o(l,f,w,"\u22EE","\\varvdots");o(M,f,w,"\u22EE","\\varvdots");o(l,f,we,"\u02CA","\\acute");o(l,f,we,"\u02CB","\\grave");o(l,f,we,"\xA8","\\ddot");o(l,f,we,"~","\\tilde");o(l,f,we,"\u02C9","\\bar");o(l,f,we,"\u02D8","\\breve");o(l,f,we,"\u02C7","\\check");o(l,f,we,"^","\\hat");o(l,f,we,"\u20D7","\\vec");o(l,f,we,"\u02D9","\\dot");o(l,f,we,"\u02DA","\\mathring");o(l,f,_,"\uE131","\\@imath");o(l,f,_,"\uE237","\\@jmath");o(l,f,w,"\u0131","\u0131");o(l,f,w,"\u0237","\u0237");o(M,f,w,"\u0131","\\i",!0);o(M,f,w,"\u0237","\\j",!0);o(M,f,w,"\xDF","\\ss",!0);o(M,f,w,"\xE6","\\ae",!0);o(M,f,w,"\u0153","\\oe",!0);o(M,f,w,"\xF8","\\o",!0);o(M,f,w,"\xC6","\\AE",!0);o(M,f,w,"\u0152","\\OE",!0);o(M,f,w,"\xD8","\\O",!0);o(M,f,we,"\u02CA","\\'");o(M,f,we,"\u02CB","\\`");o(M,f,we,"\u02C6","\\^");o(M,f,we,"\u02DC","\\~");o(M,f,we,"\u02C9","\\=");o(M,f,we,"\u02D8","\\u");o(M,f,we,"\u02D9","\\.");o(M,f,we,"\xB8","\\c");o(M,f,we,"\u02DA","\\r");o(M,f,we,"\u02C7","\\v");o(M,f,we,"\xA8",'\\"');o(M,f,we,"\u02DD","\\H");o(M,f,we,"\u25EF","\\textcircled");var _o={"--":!0,"---":!0,"``":!0,"''":!0};o(M,f,w,"\u2013","--",!0);o(M,f,w,"\u2013","\\textendash");o(M,f,w,"\u2014","---",!0);o(M,f,w,"\u2014","\\textemdash");o(M,f,w,"\u2018","`",!0);o(M,f,w,"\u2018","\\textquoteleft");o(M,f,w,"\u2019","'",!0);o(M,f,w,"\u2019","\\textquoteright");o(M,f,w,"\u201C","``",!0);o(M,f,w,"\u201C","\\textquotedblleft");o(M,f,w,"\u201D","''",!0);o(M,f,w,"\u201D","\\textquotedblright");o(l,f,w,"\xB0","\\degree",!0);o(M,f,w,"\xB0","\\degree");o(M,f,w,"\xB0","\\textdegree",!0);o(l,f,w,"\xA3","\\pounds");o(l,f,w,"\xA3","\\mathsterling",!0);o(M,f,w,"\xA3","\\pounds");o(M,f,w,"\xA3","\\textsterling",!0);o(l,y,w,"\u2720","\\maltese");o(M,y,w,"\u2720","\\maltese");var ao='0123456789/@."';for(xr=0;xr<ao.length;xr++)Kn=ao.charAt(xr),o(l,f,w,Kn,Kn);var Kn,xr,io='0123456789!@*()-=+";:?/.,';for(Sr=0;Sr<io.length;Sr++)Jn=io.charAt(Sr),o(M,f,w,Jn,Jn);var Jn,Sr,Nr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";for(kr=0;kr<Nr.length;kr++)Lt=Nr.charAt(kr),o(l,f,_,Lt,Lt),o(M,f,w,Lt,Lt);var Lt,kr;o(l,y,w,"C","\u2102");o(M,y,w,"C","\u2102");o(l,y,w,"H","\u210D");o(M,y,w,"H","\u210D");o(l,y,w,"N","\u2115");o(M,y,w,"N","\u2115");o(l,y,w,"P","\u2119");o(M,y,w,"P","\u2119");o(l,y,w,"Q","\u211A");o(M,y,w,"Q","\u211A");o(l,y,w,"R","\u211D");o(M,y,w,"R","\u211D");o(l,y,w,"Z","\u2124");o(M,y,w,"Z","\u2124");o(l,f,_,"h","\u210E");o(M,f,_,"h","\u210E");var X;for(Ue=0;Ue<Nr.length;Ue++)ke=Nr.charAt(Ue),X=String.fromCharCode(55349,56320+Ue),o(l,f,_,ke,X),o(M,f,w,ke,X),X=String.fromCharCode(55349,56372+Ue),o(l,f,_,ke,X),o(M,f,w,ke,X),X=String.fromCharCode(55349,56424+Ue),o(l,f,_,ke,X),o(M,f,w,ke,X),X=String.fromCharCode(55349,56580+Ue),o(l,f,_,ke,X),o(M,f,w,ke,X),X=String.fromCharCode(55349,56684+Ue),o(l,f,_,ke,X),o(M,f,w,ke,X),X=String.fromCharCode(55349,56736+Ue),o(l,f,_,ke,X),o(M,f,w,ke,X),X=String.fromCharCode(55349,56788+Ue),o(l,f,_,ke,X),o(M,f,w,ke,X),X=String.fromCharCode(55349,56840+Ue),o(l,f,_,ke,X),o(M,f,w,ke,X),X=String.fromCharCode(55349,56944+Ue),o(l,f,_,ke,X),o(M,f,w,ke,X),Ue<26&&(X=String.fromCharCode(55349,56632+Ue),o(l,f,_,ke,X),o(M,f,w,ke,X),X=String.fromCharCode(55349,56476+Ue),o(l,f,_,ke,X),o(M,f,w,ke,X));var ke,Ue;X="\u{1D55C}";o(l,f,_,"k",X);o(M,f,w,"k",X);for(q0=0;q0<10;q0++)D0=q0.toString(),X=String.fromCharCode(55349,57294+q0),o(l,f,_,D0,X),o(M,f,w,D0,X),X=String.fromCharCode(55349,57314+q0),o(l,f,_,D0,X),o(M,f,w,D0,X),X=String.fromCharCode(55349,57324+q0),o(l,f,_,D0,X),o(M,f,w,D0,X),X=String.fromCharCode(55349,57334+q0),o(l,f,_,D0,X),o(M,f,w,D0,X);var D0,q0,ha="\xD0\xDE\xFE";for(Ar=0;Ar<ha.length;Ar++)jt=ha.charAt(Ar),o(l,f,_,jt,jt),o(M,f,w,jt,jt);var jt,Ar,ma={mathClass:"mathbf",textClass:"textbf",font:"Main-Bold"},oo={mathClass:"mathnormal",textClass:"textit",font:"Math-Italic"},so={mathClass:"boldsymbol",textClass:"boldsymbol",font:"Main-BoldItalic"},e4={mathClass:"mathscr",textClass:"textscr",font:"Script-Regular"},Q0={mathClass:"",textClass:"",font:""},lo={mathClass:"mathfrak",textClass:"textfrak",font:"Fraktur-Regular"},uo={mathClass:"mathbb",textClass:"textbb",font:"AMS-Regular"},co={mathClass:"mathboldfrak",textClass:"textboldfrak",font:"Fraktur-Regular"},da={mathClass:"mathsf",textClass:"textsf",font:"SansSerif-Regular"},pa={mathClass:"mathboldsf",textClass:"textboldsf",font:"SansSerif-Bold"},fo={mathClass:"mathitsf",textClass:"textitsf",font:"SansSerif-Italic"},va={mathClass:"mathtt",textClass:"texttt",font:"Typewriter-Regular"},ho=[ma,ma,oo,oo,so,so,e4,Q0,Q0,Q0,lo,lo,uo,uo,co,co,da,da,pa,pa,fo,fo,Q0,Q0,va,va],t4=[ma,Q0,da,pa,va],r4=t=>{var e=t.charCodeAt(0),r=t.charCodeAt(1),n=(e-55296)*1024+(r-56320)+65536;if(119808<=n&&n<120484){var a=Math.floor((n-119808)/26);return ho[a]}else if(120782<=n&&n<=120831){var i=Math.floor((n-120782)/10);return t4[i]}else{if(n===120485||n===120486)return ho[0];if(120486<n&&n<120782)return Q0;throw new C("Unsupported character: "+t)}};function Je(t){var e=t.strict,r=t.errorCode,n=t.errorMsg,a=t.token,i=t.report,s=e;if(typeof e=="function")if(i)s=e(r,n,a);else try{s=e(r,n,a)}catch{s="error"}switch(s){case!0:case"error":if(i)throw new C("LaTeX-incompatible input and strict mode is set to 'error': "+(n+" ["+r+"]"),a);return!0;case!1:case"ignore":if(!i)return!1;break;default:if(typeof console<"u"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(n+" ["+r+"]")),!i)return!1;break}}var qr=function(e,r,n){if(be[n][e]){var a=be[n][e].replace;a&&(e=a)}return{value:e,metrics:Ca(e,r,n)}},We=function(e,r,n,a,i){var s=qr(e,r,n),u=s.metrics;e=s.value;var c;if(u){var h=u.italic;(n==="text"||a&&a.font==="mathit")&&(h=0),c=new $e(e,u.height,u.depth,h,u.skew,u.width,i)}else Je({strict:a.strict,errorCode:"symbolNotInFont",errorMsg:"No character metrics for '"+e+"' in style '"+r+"' and mode '"+n+"'",report:!0}),c=new $e(e,0,0,0,0,0,i);c.maxFontSize=a.sizeMultiplier,a.style.isTight()&&c.classes.push("mtight");var d=a.getColor();return d&&(c.style.color=d),c},Ia=function(e,r,n,a){return a===void 0&&(a=[]),n.font==="boldsymbol"&&qr(e,"Main-Bold",r).metrics?We(e,"Main-Bold",r,n,a.concat(["mathbf"])):e==="\\"||be[r][e].font==="main"?We(e,"Main-Regular",r,n,a):We(e,"AMS-Regular",r,n,a.concat(["amsrm"]))},n4=function(e,r,n){return n!=="textord"&&qr(e,"Math-BoldItalic",r).metrics?{fontName:"Math-BoldItalic",fontClass:"boldsymbol"}:{fontName:"Main-Bold",fontClass:"mathbf"}},Lr=function(e,r){var n=e.type==="mathord"?"mathord":"textord",a=e.mode,i=e.text,s=["mord"],u=r.font,c=r.fontFamily,h=r.fontWeight,d=r.fontShape,p=a==="math"||a==="text"&&!!u,v=p?u:c,b="",S="";if(i.charCodeAt(0)===55349){var A=r4(i);b=A.font,S=A[a+"Class"]}if(b)return We(i,b,a,r,s.concat(S));if(v){var z,E;if(v==="boldsymbol"){var O=n4(i,a,n);z=O.fontName,E=[O.fontClass]}else p?(z=ya[u].fontName,E=[u]):(z=Tr(c,h,d),E=[c,h,d]);if(qr(i,z,a).metrics)return We(i,z,a,r,s.concat(E));if(Object.prototype.hasOwnProperty.call(_o,i)&&z.slice(0,10)==="Typewriter"){for(var F=[],U=0;U<i.length;U++)F.push(We(i[U],z,a,r,s.concat(E)));return F0(F)}}if(n==="mathord")return We(i,"Math-Italic",a,r,s.concat(["mathnormal"]));if(n==="textord"){var G=be[a][i]&&be[a][i].font;if(G==="ams"){var k=Tr("amsrm",h,d);return We(i,k,a,r,s.concat("amsrm",h,d))}else if(G==="main"||!G){var R=Tr("textrm",h,d);return We(i,R,a,r,s.concat(h,d))}else{var B=Tr(G,h,d);return We(i,B,a,r,s.concat(B,h,d))}}else throw new Error("unexpected type: "+n+" in makeOrd")},a4=(t,e)=>{if(H0(t.classes)!==H0(e.classes)||t.skew!==e.skew||t.maxFontSize!==e.maxFontSize||t.italic!==0&&t.hasClass("mathnormal"))return!1;if(t.classes.length===1){var r=t.classes[0];if(r==="mbin"||r==="mord")return!1}for(var n of Object.keys(t.style))if(t.style[n]!==e.style[n])return!1;for(var a of Object.keys(e.style))if(t.style[a]!==e.style[a])return!1;return!0},Wo=t=>{for(var e=0;e<t.length-1;e++){var r=t[e],n=t[e+1];r instanceof $e&&n instanceof $e&&a4(r,n)&&(r.text+=n.text,r.height=Math.max(r.height,n.height),r.depth=Math.max(r.depth,n.depth),r.italic=n.italic,t.splice(e+1,1),e--)}return t},Na=function(e){for(var r=0,n=0,a=0,i=0;i<e.children.length;i++){var s=e.children[i];s.height>r&&(r=s.height),s.depth>n&&(n=s.depth),s.maxFontSize>a&&(a=s.maxFontSize)}e.height=r,e.depth=n,e.maxFontSize=a},D=function(e,r,n,a){var i=new U0(e,r,n,a);return Na(i),i},V0=(t,e,r,n)=>new U0(t,e,r,n),vt=function(e,r,n){var a=D([e],[],r);return a.height=Math.max(n||r.fontMetrics().defaultRuleThickness,r.minRuleThickness),a.style.borderBottomWidth=N(a.height),a.maxFontSize=1,a},i4=function(e,r,n,a){var i=new pt(e,r,n,a);return Na(i),i},F0=function(e){var r=new j0(e);return Na(r),r},yt=function(e,r){return e instanceof j0?D([],[e],r):e},o4=function(e){if(e.positionType==="individualShift"){for(var r=e.children,n=[r[0]],a=-r[0].shift-r[0].elem.depth,i=a,s=1;s<r.length;s++){var u=-r[s].shift-i-r[s].elem.depth,c=u-(r[s-1].elem.height+r[s-1].elem.depth);i=i+u,n.push({type:"kern",size:c}),n.push(r[s])}return{children:n,depth:a}}var h;if(e.positionType==="top"){for(var d=e.positionData,p=0;p<e.children.length;p++){var v=e.children[p];d-=v.type==="kern"?v.size:v.elem.height+v.elem.depth}h=d}else if(e.positionType==="bottom")h=-e.positionData;else{var b=e.children[0];if(b.type!=="elem")throw new Error('First child must have type "elem".');if(e.positionType==="shift")h=-b.elem.depth-e.positionData;else if(e.positionType==="firstBaseline")h=-b.elem.depth;else throw new Error("Invalid positionType "+e.positionType+".")}return{children:e.children,depth:h}},ce=function(e,r){for(var n=o4(e),a=n.children,i=n.depth,s=0,u=0;u<a.length;u++){var c=a[u];if(c.type==="elem"){var h=c.elem;s=Math.max(s,h.maxFontSize,h.height)}}s+=2;var d=D(["pstrut"],[]);d.style.height=N(s);for(var p=[],v=i,b=i,S=i,A=0;A<a.length;A++){var z=a[A];if(z.type==="kern")S+=z.size;else{var E=z.elem,O=z.wrapperClasses||[],F=z.wrapperStyle||{},U=D(O,[d,E],void 0,F);U.style.top=N(-s-S-E.depth),z.marginLeft&&(U.style.marginLeft=z.marginLeft),z.marginRight&&(U.style.marginRight=z.marginRight),p.push(U),S+=E.height+E.depth}v=Math.min(v,S),b=Math.max(b,S)}var G=D(["vlist"],p);G.style.height=N(b);var k;if(v<0){var R=D([],[]),B=D(["vlist"],[R]);B.style.height=N(-v);var P=D(["vlist-s"],[new $e("\u200B")]);k=[D(["vlist-r"],[G,P]),D(["vlist-r"],[B])]}else k=[D(["vlist-r"],[G])];var K=D(["vlist-t"],k);return k.length===2&&K.classes.push("vlist-t2"),K.height=b,K.depth=-v,K},Xo=(t,e)=>{var r=D(["mspace"],[],e),n=Te(t,e);return r.style.marginRight=N(n),r},Tr=(t,e,r)=>{var n,a;switch(t){case"amsrm":n="AMS";break;case"textrm":n="Main";break;case"textsf":n="SansSerif";break;case"texttt":n="Typewriter";break;default:n=t}return e==="textbf"&&r==="textit"?a="BoldItalic":e==="textbf"?a="Bold":r==="textit"?a="Italic":a="Regular",n+"-"+a},ya={mathbf:{variant:"bold",fontName:"Main-Bold"},mathrm:{variant:"normal",fontName:"Main-Regular"},textit:{variant:"italic",fontName:"Main-Italic"},mathit:{variant:"italic",fontName:"Main-Italic"},mathnormal:{variant:"italic",fontName:"Math-Italic"},mathsfit:{variant:"sans-serif-italic",fontName:"SansSerif-Italic"},mathbb:{variant:"double-struck",fontName:"AMS-Regular"},mathcal:{variant:"script",fontName:"Caligraphic-Regular"},mathfrak:{variant:"fraktur",fontName:"Fraktur-Regular"},mathscr:{variant:"script",fontName:"Script-Regular"},mathsf:{variant:"sans-serif",fontName:"SansSerif-Regular"},mathtt:{variant:"monospace",fontName:"Typewriter-Regular"}},$o={vec:["vec",.471,.714],oiintSize1:["oiintSize1",.957,.499],oiintSize2:["oiintSize2",1.472,.659],oiiintSize1:["oiiintSize1",1.304,.499],oiiintSize2:["oiiintSize2",1.98,.659]},Yo=function(e,r){var n=$o[e],a=n[0],i=n[1],s=n[2],u=new k0(a),c=new d0([u],{width:N(i),height:N(s),style:"width:"+N(i),viewBox:"0 0 "+1e3*i+" "+1e3*s,preserveAspectRatio:"xMinYMin"}),h=V0(["katex-overlay"],[c],r);return h.height=s,h.style.height=N(s),h.style.width=N(i),h},Ae={number:3,unit:"mu"},J0={number:4,unit:"mu"},C0={number:5,unit:"mu"},s4={mord:{mop:Ae,mbin:J0,mrel:C0,minner:Ae},mop:{mord:Ae,mop:Ae,mrel:C0,minner:Ae},mbin:{mord:J0,mop:J0,mopen:J0,minner:J0},mrel:{mord:C0,mop:C0,mopen:C0,minner:C0},mopen:{},mclose:{mop:Ae,mbin:J0,mrel:C0,minner:Ae},mpunct:{mord:Ae,mop:Ae,mrel:C0,mopen:Ae,mclose:Ae,mpunct:Ae,minner:Ae},minner:{mord:Ae,mop:Ae,mbin:J0,mrel:C0,mopen:Ae,mpunct:Ae,minner:Ae}},l4={mord:{mop:Ae},mop:{mord:Ae,mop:Ae},mbin:{},mrel:{},mopen:{},mclose:{mop:Ae},mpunct:{},minner:{mop:Ae}},Zo={},Wt={},Xt={};function q(t){for(var e=t.type,r=t.names,n=t.htmlBuilder,a=t.mathmlBuilder,i=0;i<r.length;++i)Zo[r[i]]=t;e&&(n&&(Wt[e]=n),a&&(Xt[e]=a))}function et(t){var e=t.type,r=t.htmlBuilder,n=t.mathmlBuilder;r&&(Wt[e]=r),n&&(Xt[e]=n)}var $t=function(e){return e.type==="ordgroup"&&e.body.length===1?e.body[0]:e},Ie=function(e){return e.type==="ordgroup"?e.body:[e]},u4=new Set(["leftmost","mbin","mopen","mrel","mop","mpunct"]),c4=new Set(["rightmost","mrel","mclose","mpunct"]),f4={display:Y.DISPLAY,text:Y.TEXT,script:Y.SCRIPT,scriptscript:Y.SCRIPTSCRIPT},h4={mord:"mord",mop:"mop",mbin:"mbin",mrel:"mrel",mopen:"mopen",mclose:"mclose",mpunct:"mpunct",minner:"minner"},Pe=function(e,r,n,a){a===void 0&&(a=[null,null]);for(var i=[],s=0;s<e.length;s++){var u=oe(e[s],r);if(u instanceof j0){var c=u.children;i.push(...c)}else i.push(u)}if(Wo(i),!n)return i;var h=r;if(e.length===1){var d=e[0];d.type==="sizing"?h=r.havingSize(d.size):d.type==="styling"&&(h=r.havingStyle(f4[d.style]))}var p=D([a[0]||"leftmost"],[],r),v=D([a[1]||"rightmost"],[],r),b=n==="root";return ga(i,(S,A)=>{var z=A.classes[0],E=S.classes[0];z==="mbin"&&c4.has(E)?A.classes[0]="mord":E==="mbin"&&u4.has(z)&&(S.classes[0]="mord")},{node:p},v,b),ga(i,(S,A)=>{var z,E,O=wa(A),F=wa(S),U=O&&F?S.hasClass("mtight")?(z=l4[O])==null?void 0:z[F]:(E=s4[O])==null?void 0:E[F]:null;if(U)return Xo(U,h)},{node:p},v,b),i},ga=function(e,r,n,a,i){a&&e.push(a);for(var s=0;s<e.length;s++){var u=e[s],c=Ko(u);if(c){ga(c.children,r,n,null,i);continue}var h=!u.hasClass("mspace");if(h){var d=r(u,n.node);d&&(n.insertAfter?n.insertAfter(d):(e.unshift(d),s++))}h?n.node=u:i&&u.hasClass("katex-newline")&&(n.node=D(["leftmost"])),n.insertAfter=(p=>v=>{e.splice(p+1,0,v),s++})(s)}a&&e.pop()},Ko=function(e){return e instanceof j0||e instanceof pt||e instanceof U0&&e.hasClass("enclosing")?e:null},ba=function(e,r){var n=Ko(e);if(n){var a=n.children;if(a.length){if(r==="right")return ba(a[a.length-1],"right");if(r==="left")return ba(a[0],"left")}}return e},wa=function(e,r){if(!e)return null;r&&(e=ba(e,r));var n=e.classes[0];return h4[n]||null},Yt=function(e,r){var n=["nulldelimiter"].concat(e.baseSizingClasses());return D(r.concat(n))},oe=function(e,r,n){if(!e)return D();if(Wt[e.type]){var a=Wt[e.type](e,r);if(n&&r.size!==n.size){a=D(r.sizingClasses(n),[a],r);var i=r.sizeMultiplier/n.sizeMultiplier;a.height*=i,a.depth*=i}return a}else throw new C("Got group of unknown type: '"+e.type+"'")};function zr(t,e){var r=D(["katex-base"],t,e),n=D(["katex-strut"]);return n.style.height=N(r.height+r.depth),r.depth&&(n.style.verticalAlign=N(-r.depth)),r.children.unshift(n),r}function xa(t,e){var r=null;t.length===1&&t[0].type==="tag"&&(r=t[0].tag,t=t[0].body);var n=Pe(t,e,"root"),a;n.length===2&&n[1].hasClass("katex-tag")&&(a=n.pop());for(var i=[],s=[],u=0;u<n.length;u++)if(s.push(n[u]),n[u].hasClass("mbin")||n[u].hasClass("mrel")||n[u].hasClass("allowbreak")){for(var c=!1;u<n.length-1&&n[u+1].hasClass("mspace")&&!n[u+1].hasClass("katex-newline");)u++,s.push(n[u]),n[u].hasClass("nobreak")&&(c=!0);c||(i.push(zr(s,e)),s=[])}else n[u].hasClass("katex-newline")&&(s.pop(),s.length>0&&(i.push(zr(s,e)),s=[]),i.push(n[u]));s.length>0&&i.push(zr(s,e));var h;r?(h=zr(Pe(r,e,!0),e),h.classes=["katex-tag"],i.push(h)):a&&i.push(a);var d=D(["katex-html"],i);if(d.setAttribute("aria-hidden","true"),h){var p=h.children[0];p.style.height=N(d.height+d.depth),d.depth&&(p.style.verticalAlign=N(-d.depth))}return d}function Jo(t){return new j0(t)}var I=class{constructor(e,r,n){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=e,this.attributes={},this.children=r||[],this.classes=n||[]}setAttribute(e,r){this.attributes[e]=r}getAttribute(e){return this.attributes[e]}toNode(){var e=document.createElementNS("http://www.w3.org/1998/Math/MathML",this.type);for(var r of Object.entries(this.attributes)){var n=r[0],a=r[1];e.setAttribute(n,a)}this.classes.length>0&&(e.className=H0(this.classes));for(var i=0;i<this.children.length;i++)if(this.children[i]instanceof ze&&this.children[i+1]instanceof ze){for(var s=this.children[i].toText()+this.children[++i].toText();this.children[i+1]instanceof ze;)s+=this.children[++i].toText();e.appendChild(new ze(s).toNode())}else e.appendChild(this.children[i].toNode());return e}toMarkup(){var e="<"+this.type;for(var r of Object.entries(this.attributes)){var n=r[0],a=r[1];e+=" "+n+'="',e+=Ve(a),e+='"'}this.classes.length>0&&(e+=' class ="'+Ve(H0(this.classes))+'"'),e+=">";for(var i=0;i<this.children.length;i++)e+=this.children[i].toMarkup();return e+="</"+this.type+">",e}toText(){return this.children.map(e=>e.toText()).join("")}},ze=class{constructor(e){this.text=void 0,this.text=e}toNode(){return document.createTextNode(this.text)}toMarkup(){return Ve(this.toText())}toText(){return this.text}},Br=class{constructor(e){this.width=void 0,this.character=void 0,this.width=e,e>=.05555&&e<=.05556?this.character="\u200A":e>=.1666&&e<=.1667?this.character="\u2009":e>=.2222&&e<=.2223?this.character="\u2005":e>=.2777&&e<=.2778?this.character="\u2005\u200A":e>=-.05556&&e<=-.05555?this.character="\u200A\u2063":e>=-.1667&&e<=-.1666?this.character="\u2009\u2063":e>=-.2223&&e<=-.2222?this.character="\u205F\u2063":e>=-.2778&&e<=-.2777?this.character="\u2005\u2063":this.character=null}toNode(){if(this.character)return document.createTextNode(this.character);var e=document.createElementNS("http://www.w3.org/1998/Math/MathML","mspace");return e.setAttribute("width",N(this.width)),e}toMarkup(){return this.character?"<mtext>"+this.character+"</mtext>":'<mspace width="'+N(this.width)+'"/>'}toText(){return this.character?this.character:" "}},m4=new Set(["\\imath","\\jmath"]),d4=new Set(["mrow","mtable"]),f0=function(e,r,n){var a,i;return be[r][e]&&be[r][e].replace&&e.charCodeAt(0)!==55349&&!(Object.prototype.hasOwnProperty.call(_o,e)&&((n==null||(a=n.fontFamily)==null?void 0:a.slice(4,6))==="tt"||(n==null||(i=n.font)==null?void 0:i.slice(4,6))==="tt"))&&(e=be[r][e].replace),new ze(e)},Ba=function(e){return e.length===1?e[0]:new I("mrow",e)},p4={mathit:"italic",boldsymbol:t=>t.type==="textord"?"bold":"bold-italic",mathbf:"bold",mathbb:"double-struck",mathsfit:"sans-serif-italic",mathfrak:"fraktur",mathscr:"script",mathcal:"script",mathsf:"sans-serif",mathtt:"monospace"},Fa=(t,e)=>{if(t.mode==="text"){if(e.fontFamily==="texttt")return"monospace";if(e.fontFamily==="textsf")return e.fontShape==="textit"&&e.fontWeight==="textbf"?"sans-serif-bold-italic":e.fontShape==="textit"?"sans-serif-italic":e.fontWeight==="textbf"?"bold-sans-serif":"sans-serif";if(e.fontShape==="textit"&&e.fontWeight==="textbf")return"bold-italic";if(e.fontShape==="textit")return"italic";if(e.fontWeight==="textbf")return"bold"}var r=e.font;if(!r||r==="mathnormal")return null;var n=t.mode,a=p4[r];if(a)return typeof a=="function"?a(t):a;var i=t.text;if(m4.has(i))return null;if(be[n][i]){var s=be[n][i].replace;s&&(i=s)}var u=ya[r].fontName;return Ca(i,u,n)?ya[r].variant:null};function Qn(t){if(!t)return!1;if(t.type==="mi"&&t.children.length===1){var e=t.children[0];return e instanceof ze&&e.text==="."}else if(t.type==="mo"&&t.children.length===1&&t.getAttribute("separator")==="true"&&t.getAttribute("lspace")==="0em"&&t.getAttribute("rspace")==="0em"){var r=t.children[0];return r instanceof ze&&r.text===","}else return!1}var i0=function(e,r,n){if(e.length===1){var a=de(e[0],r);return n&&a instanceof I&&a.type==="mo"&&(a.setAttribute("lspace","0em"),a.setAttribute("rspace","0em")),[a]}for(var i=[],s,u=0;u<e.length;u++){var c=de(e[u],r);if(c instanceof I&&s instanceof I){if(c.type==="mtext"&&s.type==="mtext"&&c.getAttribute("mathvariant")===s.getAttribute("mathvariant")){s.children.push(...c.children);continue}else if(c.type==="mn"&&s.type==="mn"){s.children.push(...c.children);continue}else if(Qn(c)&&s.type==="mn"){s.children.push(...c.children);continue}else if(c.type==="mn"&&Qn(s))c.children=[...s.children,...c.children],i.pop();else if((c.type==="msup"||c.type==="msub")&&c.children.length>=1&&(s.type==="mn"||Qn(s))){var h=c.children[0];h instanceof I&&h.type==="mn"&&(h.children=[...s.children,...h.children],i.pop())}else if(s.type==="mi"&&s.children.length===1){var d=s.children[0];if(d instanceof ze&&d.text==="\u0338"&&(c.type==="mo"||c.type==="mi"||c.type==="mn")){var p=c.children[0];p instanceof ze&&p.text.length>0&&(p.text=p.text.slice(0,1)+"\u0338"+p.text.slice(1),i.pop())}}}i.push(c),s=c}return i},G0=function(e,r,n){return Ba(i0(e,r,n))},de=function(e,r){if(!e)return new I("mrow");if(Xt[e.type])return Xt[e.type](e,r);throw new C("Got group of unknown type: '"+e.type+"'")};function mo(t,e,r,n,a){var i=i0(t,r),s;i.length===1&&i[0]instanceof I&&d4.has(i[0].type)?s=i[0]:s=new I("mrow",i);var u=new I("annotation",[new ze(e)]);u.setAttribute("encoding","application/x-tex");var c=new I("semantics",[s,u]),h=new I("math",[c]);h.setAttribute("xmlns","http://www.w3.org/1998/Math/MathML"),n&&h.setAttribute("display","block");var d=a?"katex":"katex-mathml";return D([d],[h])}var v4=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],po=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],vo=function(e,r){return r.size<2?e:v4[e-1][r.size-1]},Fr=class t{constructor(e){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.strict=void 0,this.style=e.style,this.color=e.color,this.size=e.size||t.BASESIZE,this.textSize=e.textSize||this.size,this.phantom=!!e.phantom,this.font=e.font||"",this.fontFamily=e.fontFamily||"",this.fontWeight=e.fontWeight||"",this.fontShape=e.fontShape||"",this.sizeMultiplier=po[this.size-1],this.maxSize=e.maxSize,this.minRuleThickness=e.minRuleThickness,this.strict=e.strict,this._fontMetrics=void 0}extend(e){var r={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness,strict:this.strict};return Object.assign(r,e),new t(r)}havingStyle(e){return this.style===e?this:this.extend({style:e,size:vo(this.textSize,e)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(e){return this.size===e&&this.textSize===e?this:this.extend({style:this.style.text(),size:e,textSize:e,sizeMultiplier:po[e-1]})}havingBaseStyle(e){e=e||this.style.text();var r=vo(t.BASESIZE,e);return this.size===r&&this.textSize===t.BASESIZE&&this.style===e?this:this.extend({style:e,size:r})}havingBaseSizing(){var e;switch(this.style.id){case 4:case 5:e=3;break;case 6:case 7:e=1;break;default:e=6}return this.extend({style:this.style.text(),size:e})}withColor(e){return this.extend({color:e})}withPhantom(){return this.extend({phantom:!0})}withFont(e){return this.extend({font:e})}withTextFontFamily(e){return this.extend({fontFamily:e,font:""})}withTextFontWeight(e){return this.extend({fontWeight:e,font:""})}withTextFontShape(e){return this.extend({fontShape:e,font:""})}sizingClasses(e){return e.size!==this.size?["katex-sizing","reset-size"+e.size,"size"+this.size]:[]}baseSizingClasses(){return this.size!==t.BASESIZE?["katex-sizing","reset-size"+this.size,"size"+t.BASESIZE]:[]}fontMetrics(){return this._fontMetrics||(this._fontMetrics=Qu(this.size)),this._fontMetrics}getColor(){return this.phantom?"transparent":this.color}};Fr.BASESIZE=6;var Qo=t=>new Fr({style:t.displayMode?Y.DISPLAY:Y.TEXT,maxSize:t.maxSize,minRuleThickness:t.minRuleThickness,strict:t.strict}),e1=function(e,r){if(r.displayMode){var n=["katex-display"];r.leqno&&n.push("leqno"),r.fleqn&&n.push("fleqn"),e=D(n,[e])}return e},y4=function(e,r,n){var a=Qo(n),i;if(n.output==="mathml")return mo(e,r,a,n.displayMode,!0);if(n.output==="html"){var s=xa(e,a);i=D(["katex"],[s])}else{var u=mo(e,r,a,n.displayMode,!1),c=xa(e,a);i=D(["katex"],[u,c])}return e1(i,n)},g4=function(e,r){var n=Qo(r),a=xa(e,n),i=D(["katex"],[a]);return e1(i,r)},b4={widehat:"^",widecheck:"\u02C7",widetilde:"~",utilde:"~",overleftarrow:"\u2190",underleftarrow:"\u2190",xleftarrow:"\u2190",overrightarrow:"\u2192",underrightarrow:"\u2192",xrightarrow:"\u2192",underbrace:"\u23DF",overbrace:"\u23DE",underbracket:"\u23B5",overbracket:"\u23B4",overgroup:"\u23E0",undergroup:"\u23E1",overleftrightarrow:"\u2194",underleftrightarrow:"\u2194",xleftrightarrow:"\u2194",Overrightarrow:"\u21D2",xRightarrow:"\u21D2",overleftharpoon:"\u21BC",xleftharpoonup:"\u21BC",overrightharpoon:"\u21C0",xrightharpoonup:"\u21C0",xLeftarrow:"\u21D0",xLeftrightarrow:"\u21D4",xhookleftarrow:"\u21A9",xhookrightarrow:"\u21AA",xmapsto:"\u21A6",xrightharpoondown:"\u21C1",xleftharpoondown:"\u21BD",xrightleftharpoons:"\u21CC",xleftrightharpoons:"\u21CB",xtwoheadleftarrow:"\u219E",xtwoheadrightarrow:"\u21A0",xlongequal:"=",xtofrom:"\u21C4",xrightleftarrows:"\u21C4",xrightequilibrium:"\u21CC",xleftequilibrium:"\u21CB","\\cdrightarrow":"\u2192","\\cdleftarrow":"\u2190","\\cdlongequal":"="},jr=function(e){var r=new I("mo",[new ze(b4[e.replace(/^\\/,"")])]);return r.setAttribute("stretchy","true"),r},w4={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],"\\cdrightarrow":[["rightarrow"],3,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],"\\cdleftarrow":[["leftarrow"],3,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],"\\cdlongequal":[["longequal"],3,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overbracket:[["leftbracketover","rightbracketover"],1.6,440],underbracket:[["leftbracketunder","rightbracketunder"],1.6,410],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xrightleftarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xrightequilibrium:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xleftequilibrium:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},x4=new Set(["widehat","widecheck","widetilde","utilde"]),Hr=function(e,r){function n(){var c=4e5,h=e.label.slice(1);if(x4.has(h)&&"base"in e){var d=e.base.type==="ordgroup"?e.base.body.length:1,p,v,b;if(d>5)h==="widehat"||h==="widecheck"?(p=420,c=2364,b=.42,v=h+"4"):(p=312,c=2340,b=.34,v="tilde4");else{var S=[1,1,2,2,3,3][d];h==="widehat"||h==="widecheck"?(c=[0,1062,2364,2364,2364][S],p=[0,239,300,360,420][S],b=[0,.24,.3,.3,.36,.42][S],v=h+S):(c=[0,600,1033,2339,2340][S],p=[0,260,286,306,312][S],b=[0,.26,.286,.3,.306,.34][S],v="tilde"+S)}var A=new k0(v),z=new d0([A],{width:"100%",height:N(b),viewBox:"0 0 "+c+" "+p,preserveAspectRatio:"none"});return{span:V0([],[z],r),minWidth:0,height:b}}else{var E=[],O=w4[h];if(!O)throw new Error('No SVG data for "'+h+'".');var F=O[0],U=O[1],G=O[2],k=G/1e3,R=F.length,B,P;if(R===1){if(O.length!==4)throw new Error('Expected 4-tuple for single-path SVG data "'+h+'".');B=["hide-tail"],P=[O[3]]}else if(R===2)B=["halfarrow-left","halfarrow-right"],P=["xMinYMin","xMaxYMin"];else if(R===3)B=["brace-left","brace-center","brace-right"],P=["xMinYMin","xMidYMin","xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    `+R+" children.");for(var K=0;K<R;K++){var W=new k0(F[K]),$=new d0([W],{width:"400em",height:N(k),viewBox:"0 0 "+c+" "+G,preserveAspectRatio:P[K]+" slice"}),Oe=V0([B[K]],[$],r);if(R===1)return{span:Oe,minWidth:U,height:k};Oe.style.height=N(k),E.push(Oe)}return{span:D(["katex-stretchy"],E,r),minWidth:U,height:k}}}var a=n(),i=a.span,s=a.minWidth,u=a.height;return i.height=u,i.style.height=N(u),s>0&&(i.style.minWidth=N(s)),i},S4=function(e,r,n,a,i){var s,u=e.height+e.depth+n+a;if(/fbox|color|angl/.test(r)){if(s=D(["katex-stretchy",r],[],i),r==="fbox"){var c=i.color&&i.getColor();c&&(s.style.borderColor=c)}}else{var h=[];/^[bx]cancel$/.test(r)&&h.push(new _t({x1:"0",y1:"0",x2:"100%",y2:"100%","stroke-width":"0.046em"})),/^x?cancel$/.test(r)&&h.push(new _t({x1:"0",y1:"100%",x2:"100%",y2:"0","stroke-width":"0.046em"}));var d=new d0(h,{width:"100%",height:N(u)});s=V0([],[d],i)}return s.height=u,s.style.height=N(u),s},k4=["bin","close","inner","open","punct","rel"],A4=["accent-token","mathord","op-token","spacing","textord"],T4=new Set(k4),z4=new Set(A4);function M4(t){return T4.has(t)}function re(t,e){if(!t||t.type!==e)throw new Error("Expected node of type "+e+", but got "+(t?"node of type "+t.type:String(t)));return t}function Ur(t){var e=Vr(t);if(!e)throw new Error("Expected node of symbol group type, but got "+(t?"node of type "+t.type:String(t)));return e}function Vr(t){return t.type==="atom"||z4.has(t.type)?t:null}function Ra(t,e,r){var n="";for(var a of t.body)if(a.type==="textord")n+=a.text;else if(r&&a.type==="spacing"&&a.text===" ")n+=" ";else throw new C(e,t);return n}var t1=t=>{if(t instanceof $e)return t;if(Ku(t)&&t.children.length===1)return t1(t.children[0])},r1=(t,e)=>{var r,n,a;t&&t.type==="supsub"?(n=re(t.base,"accent"),r=n.base,t.base=r,a=Zu(oe(t,e)),t.base=n):(n=re(t,"accent"),r=n.base);var i=oe(r,e.havingCrampedStyle()),s=n.isShifty&&N0(r),u=0;if(s){var c,h;u=(c=(h=t1(i))==null?void 0:h.skew)!=null?c:0}var d=n.label==="\\c",p=d?i.height+i.depth:Math.min(i.height,e.fontMetrics().xHeight),v;if(n.isStretchy)v=Hr(n,e),v=ce({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"elem",elem:v,wrapperClasses:["svg-align"],wrapperStyle:u>0?{width:"calc(100% - "+N(2*u)+")",marginLeft:N(2*u)}:void 0}]});else{var b,S;n.label==="\\vec"?(b=Yo("vec",e),S=$o.vec[1]):(b=Lr({type:"textord",mode:n.mode,text:n.label},e),b=Yu(b),b.italic=0,S=b.width,d&&(p+=b.depth)),v=D(["accent-body"],[b]);var A=n.label==="\\textcircled";A&&(v.classes.push("accent-full"),p=i.height);var z=u;A||(z-=S/2),v.style.left=N(z),n.label==="\\textcircled"&&(v.style.top=".2em"),v=ce({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:-p},{type:"elem",elem:v}]})}var E=D(["mord","katex-accent"],[v],e);return a?(a.children[0]=E,a.height=Math.max(E.height,a.height),a.classes[0]="mord",a):E},O4=(t,e)=>{var r=t.isStretchy?jr(t.label):new I("mo",[f0(t.label,t.mode)]),n=new I("mover",[de(t.base,e),r]);return n.setAttribute("accent","true"),n},E4=new RegExp(["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring"].map(t=>"\\"+t).join("|"));q({type:"accent",names:["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring","\\widecheck","\\widehat","\\widetilde","\\overrightarrow","\\overleftarrow","\\Overrightarrow","\\overleftrightarrow","\\overgroup","\\overlinesegment","\\overleftharpoon","\\overrightharpoon"],numArgs:1,handler:(t,e)=>{var r=$t(e[0]),n=!E4.test(t.funcName),a=!n||t.funcName==="\\widehat"||t.funcName==="\\widetilde"||t.funcName==="\\widecheck";return{type:"accent",mode:t.parser.mode,label:t.funcName,isStretchy:n,isShifty:a,base:r}},htmlBuilder:r1,mathmlBuilder:O4});q({type:"accent",names:["\\'","\\`","\\^","\\~","\\=","\\u","\\.",'\\"',"\\c","\\r","\\H","\\v","\\textcircled"],numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["primitive"],handler:(t,e)=>{var r=e[0],n=t.parser.mode;return n==="math"&&(Je({strict:t.parser.settings.strict,errorCode:"mathVsTextAccents",errorMsg:"LaTeX's accent "+t.funcName+" works only in text mode",report:!0}),n="text"),{type:"accent",mode:n,label:t.funcName,isStretchy:!1,isShifty:!0,base:r}}});q({type:"accentUnder",names:["\\underleftarrow","\\underrightarrow","\\underleftrightarrow","\\undergroup","\\underlinesegment","\\utilde"],numArgs:1,handler:(t,e)=>{var r=t.parser,n=t.funcName,a=e[0];return{type:"accentUnder",mode:r.mode,label:n,base:a}},htmlBuilder:(t,e)=>{var r=oe(t.base,e),n=Hr(t,e),a=t.label==="\\utilde"?.12:0,i=ce({positionType:"top",positionData:r.height,children:[{type:"elem",elem:n,wrapperClasses:["svg-align"]},{type:"kern",size:a},{type:"elem",elem:r}]});return D(["mord","accentunder"],[i],e)},mathmlBuilder:(t,e)=>{var r=jr(t.label),n=new I("munder",[de(t.base,e),r]);return n.setAttribute("accentunder","true"),n}});var Mr=t=>{var e=new I("mpadded",t?[t]:[]);return e.setAttribute("width","+0.6em"),e.setAttribute("lspace","0.3em"),e};q({type:"xArrow",names:["\\xleftarrow","\\xrightarrow","\\xLeftarrow","\\xRightarrow","\\xleftrightarrow","\\xLeftrightarrow","\\xhookleftarrow","\\xhookrightarrow","\\xmapsto","\\xrightharpoondown","\\xrightharpoonup","\\xleftharpoondown","\\xleftharpoonup","\\xrightleftharpoons","\\xleftrightharpoons","\\xlongequal","\\xtwoheadrightarrow","\\xtwoheadleftarrow","\\xtofrom","\\xrightleftarrows","\\xrightequilibrium","\\xleftequilibrium","\\\\cdrightarrow","\\\\cdleftarrow","\\\\cdlongequal"],numArgs:1,numOptionalArgs:1,handler(t,e,r){var n=t.parser,a=t.funcName;return{type:"xArrow",mode:n.mode,label:a,body:e[0],below:r[0]}},htmlBuilder(t,e){var r=e.style,n=e.havingStyle(r.sup()),a=yt(oe(t.body,n,e),e),i=t.label.slice(0,2)==="\\x"?"x":"cd";a.classes.push(i+"-arrow-pad");var s;t.below&&(n=e.havingStyle(r.sub()),s=yt(oe(t.below,n,e),e),s.classes.push(i+"-arrow-pad"));var u=Hr(t,e),c=-e.fontMetrics().axisHeight+.5*u.height,h=-e.fontMetrics().axisHeight-.5*u.height-.111;(a.depth>.25||t.label==="\\xleftequilibrium")&&(h-=a.depth);var d;if(s){var p=-e.fontMetrics().axisHeight+s.height+.5*u.height+.111;d=ce({positionType:"individualShift",children:[{type:"elem",elem:a,shift:h},{type:"elem",elem:u,shift:c,wrapperClasses:["svg-align"]},{type:"elem",elem:s,shift:p}]})}else d=ce({positionType:"individualShift",children:[{type:"elem",elem:a,shift:h},{type:"elem",elem:u,shift:c,wrapperClasses:["svg-align"]}]});return D(["mrel","x-arrow"],[d],e)},mathmlBuilder(t,e){var r=jr(t.label);r.setAttribute("minsize",t.label.charAt(0)==="x"?"1.75em":"3.0em");var n;if(t.body){var a=Mr(de(t.body,e));if(t.below){var i=Mr(de(t.below,e));n=new I("munderover",[r,i,a])}else n=new I("mover",[r,a])}else if(t.below){var s=Mr(de(t.below,e));n=new I("munder",[r,s])}else n=Mr(),n=new I("mover",[r,n]);return n}});function D4(t,e){var r=Pe(t.body,e,!0);return D([t.mclass],r,e)}function C4(t,e){var r,n=i0(t.body,e);return t.mclass==="minner"?r=new I("mpadded",n):t.mclass==="mord"?t.isCharacterBox?(r=n[0],r.type="mi"):r=new I("mi",n):(t.isCharacterBox?(r=n[0],r.type="mo"):r=new I("mo",n),t.mclass==="mbin"?(r.attributes.lspace="0.22em",r.attributes.rspace="0.22em"):t.mclass==="mpunct"?(r.attributes.lspace="0em",r.attributes.rspace="0.17em"):(t.mclass==="mopen"||t.mclass==="mclose")&&(r.attributes.lspace="0em",r.attributes.rspace="0em")),r}q({type:"mclass",names:["\\mathord","\\mathbin","\\mathrel","\\mathopen","\\mathclose","\\mathpunct","\\mathinner"],numArgs:1,primitive:!0,handler(t,e){var r=t.parser,n=t.funcName,a=e[0];return{type:"mclass",mode:r.mode,mclass:"m"+n.slice(5),body:Ie(a),isCharacterBox:N0(a)}},htmlBuilder:D4,mathmlBuilder:C4});var Gr=t=>{var e=t.type==="ordgroup"&&t.body.length?t.body[0]:t;return e.type==="atom"&&(e.family==="bin"||e.family==="rel")?"m"+e.family:"mord"};q({type:"mclass",names:["\\@binrel"],numArgs:2,handler(t,e){var r=t.parser;return{type:"mclass",mode:r.mode,mclass:Gr(e[0]),body:Ie(e[1]),isCharacterBox:N0(e[1])}}});q({type:"mclass",names:["\\stackrel","\\overset","\\underset"],numArgs:2,handler(t,e){var r=t.parser,n=t.funcName,a=e[1],i=e[0],s;n!=="\\stackrel"?s=Gr(a):s="mrel";var u={type:"op",mode:a.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:n!=="\\stackrel",body:Ie(a)},c=n==="\\underset"?{type:"supsub",mode:i.mode,base:u,sub:i}:{type:"supsub",mode:i.mode,base:u,sup:i};return{type:"mclass",mode:r.mode,mclass:s,body:[c],isCharacterBox:N0(c)}}});q({type:"pmb",names:["\\pmb"],numArgs:1,allowedInText:!0,handler(t,e){var r=t.parser;return{type:"pmb",mode:r.mode,mclass:Gr(e[0]),body:Ie(e[0])}},htmlBuilder(t,e){var r=Pe(t.body,e,!0),n=D([t.mclass],r,e);return n.style.textShadow="0.02em 0.01em 0.04px",n},mathmlBuilder(t,e){var r=i0(t.body,e),n=new I("mstyle",r);return n.setAttribute("style","text-shadow: 0.02em 0.01em 0.04px"),n}});var I4={">":"\\\\cdrightarrow","<":"\\\\cdleftarrow","=":"\\\\cdlongequal",A:"\\uparrow",V:"\\downarrow","|":"\\Vert",".":"no arrow"},yo=()=>({type:"styling",body:[],mode:"math",style:"display",resetFont:!0}),go=t=>t.type==="textord"&&t.text==="@",N4=(t,e)=>(t.type==="mathord"||t.type==="atom")&&t.text===e;function B4(t,e,r){var n=I4[t];switch(n){case"\\\\cdrightarrow":case"\\\\cdleftarrow":return r.callFunction(n,[e[0]],[e[1]]);case"\\uparrow":case"\\downarrow":{var a=r.callFunction("\\\\cdleft",[e[0]],[]),i={type:"atom",text:n,mode:"math",family:"rel"},s=r.callFunction("\\Big",[i],[]),u=r.callFunction("\\\\cdright",[e[1]],[]),c={type:"ordgroup",mode:"math",body:[a,s,u]};return r.callFunction("\\\\cdparent",[c],[])}case"\\\\cdlongequal":return r.callFunction("\\\\cdlongequal",[],[]);case"\\Vert":{var h={type:"textord",text:"\\Vert",mode:"math"};return r.callFunction("\\Big",[h],[])}default:return{type:"textord",text:" ",mode:"math"}}}function F4(t){var e=[];for(t.gullet.beginGroup(),t.gullet.macros.set("\\cr","\\\\\\relax"),t.gullet.beginGroup();;){e.push(t.parseExpression(!1,"\\\\")),t.gullet.endGroup(),t.gullet.beginGroup();var r=t.fetch().text;if(r==="&"||r==="\\\\")t.consume();else if(r==="\\end"){e[e.length-1].length===0&&e.pop();break}else throw new C("Expected \\\\ or \\cr or \\end",t.nextToken)}for(var n=[],a=[n],i=0;i<e.length;i++){for(var s=e[i],u=yo(),c=0;c<s.length;c++)if(!go(s[c]))u.body.push(s[c]);else{n.push(u),c+=1;var h=Ur(s[c]).text,d=new Array(2);if(d[0]={type:"ordgroup",mode:"math",body:[]},d[1]={type:"ordgroup",mode:"math",body:[]},!"=|.".includes(h))if("<>AV".includes(h))for(var p=0;p<2;p++){for(var v=!0,b=c+1;b<s.length;b++){if(N4(s[b],h)){v=!1,c=b;break}if(go(s[b]))throw new C("Missing a "+h+" character to complete a CD arrow.",s[b]);d[p].body.push(s[b])}if(v)throw new C("Missing a "+h+" character to complete a CD arrow.",s[c])}else throw new C('Expected one of "<>AV=|." after @',s[c]);var S=B4(h,d,t),A={type:"styling",body:[S],mode:"math",style:"display",resetFont:!0};n.push(A),u=yo()}i%2===0?n.push(u):n.shift(),n=[],a.push(n)}t.gullet.endGroup(),t.gullet.endGroup();var z=new Array(a[0].length).fill({type:"align",align:"c",pregap:.25,postgap:.25});return{type:"array",mode:"math",body:a,arraystretch:1,addJot:!0,rowGaps:[null],cols:z,colSeparationType:"CD",hLinesBeforeRow:new Array(a.length+1).fill([])}}q({type:"cdlabel",names:["\\\\cdleft","\\\\cdright"],numArgs:1,handler(t,e){var r=t.parser,n=t.funcName;return{type:"cdlabel",mode:r.mode,side:n.slice(4),label:e[0]}},htmlBuilder(t,e){var r=e.havingStyle(e.style.sup()),n=yt(oe(t.label,r,e),e);return n.classes.push("cd-label-"+t.side),n.style.bottom=N(.8-n.depth),n.height=0,n.depth=0,n},mathmlBuilder(t,e){var r=new I("mrow",[de(t.label,e)]);return r=new I("mpadded",[r]),r.setAttribute("width","0"),t.side==="left"&&r.setAttribute("lspace","-1width"),r.setAttribute("voffset","0.7em"),r=new I("mstyle",[r]),r.setAttribute("displaystyle","false"),r.setAttribute("scriptlevel","1"),r}});q({type:"cdlabelparent",names:["\\\\cdparent"],numArgs:1,handler(t,e){var r=t.parser;return{type:"cdlabelparent",mode:r.mode,fragment:e[0]}},htmlBuilder(t,e){var r=yt(oe(t.fragment,e),e);return r.classes.push("cd-vert-arrow"),r},mathmlBuilder(t,e){return new I("mrow",[de(t.fragment,e)])}});q({type:"textord",names:["\\@char"],numArgs:1,allowedInText:!0,handler(t,e){var r=t.parser,n=re(e[0],"ordgroup"),a=Ra(n,"\\@char has non-numeric argument"),i=parseInt(a),s;if(isNaN(i))throw new C("\\@char has non-numeric argument "+a);if(i<0||i>1114111)throw new C("\\@char with invalid code point "+a);return i<=65535?s=String.fromCharCode(i):(i-=65536,s=String.fromCharCode((i>>10)+55296,(i&1023)+56320)),{type:"textord",mode:r.mode,text:s}}});var R4=(t,e)=>{var r=Pe(t.body,e.withColor(t.color),!1);return F0(r)},P4=(t,e)=>{var r=i0(t.body,e.withColor(t.color)),n=new I("mstyle",r);return n.setAttribute("mathcolor",t.color),n};q({type:"color",names:["\\textcolor"],numArgs:2,allowedInText:!0,argTypes:["color","original"],handler(t,e){var r=t.parser,n=re(e[0],"color-token").color,a=e[1];return{type:"color",mode:r.mode,color:n,body:Ie(a)}},htmlBuilder:R4,mathmlBuilder:P4});q({type:"color",names:["\\color"],numArgs:1,allowedInText:!0,argTypes:["color"],handler(t,e){var r=t.parser,n=t.breakOnTokenText,a=re(e[0],"color-token").color;r.gullet.macros.set("\\current@color",a);var i=r.parseExpression(!0,n);return{type:"color",mode:r.mode,color:a,body:i}}});q({type:"cr",names:["\\\\"],numArgs:0,numOptionalArgs:0,allowedInText:!0,handler(t){var e=t.parser,r=e.gullet.future().text==="["?e.parseSizeGroup(!0):null,n=!e.settings.displayMode||!Je({strict:e.settings.strict,errorCode:"newLineInDisplayMode",errorMsg:"In LaTeX, \\\\ or \\newline does nothing in display mode",report:!1});return{type:"cr",mode:e.mode,newLine:n,size:r&&re(r,"size").value}},htmlBuilder(t,e){var r=D(["mspace"],[],e);return t.newLine&&(r.classes.push("katex-newline"),t.size&&(r.style.marginTop=N(Te(t.size,e)))),r},mathmlBuilder(t,e){var r=new I("mspace");return t.newLine&&(r.setAttribute("linebreak","newline"),t.size&&r.setAttribute("height",N(Te(t.size,e)))),r}});var Sa={"\\global":"\\global","\\long":"\\\\globallong","\\\\globallong":"\\\\globallong","\\def":"\\gdef","\\gdef":"\\gdef","\\edef":"\\xdef","\\xdef":"\\xdef","\\let":"\\\\globallet","\\futurelet":"\\\\globalfuture"},n1=t=>{var e=t.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(e))throw new C("Expected a control sequence",t);return e},q4=t=>{var e=t.gullet.popToken();return e.text==="="&&(e=t.gullet.popToken(),e.text===" "&&(e=t.gullet.popToken())),e},a1=(t,e,r,n)=>{var a=t.gullet.macros.get(r.text);a==null&&(r.noexpand=!0,a={tokens:[r],numArgs:0,unexpandable:!t.gullet.isExpandable(r.text)}),t.gullet.macros.set(e,a,n)};q({type:"internal",names:["\\global","\\long","\\\\globallong"],numArgs:0,allowedInText:!0,handler(t){var e=t.parser,r=t.funcName;e.consumeSpaces();var n=e.fetch();if(Sa[n.text])return(r==="\\global"||r==="\\\\globallong")&&(n.text=Sa[n.text]),re(e.parseFunction(),"internal");throw new C("Invalid token after macro prefix",n)}});q({type:"internal",names:["\\def","\\gdef","\\edef","\\xdef"],numArgs:0,allowedInText:!0,primitive:!0,handler(t){var e=t.parser,r=t.funcName,n=e.gullet.popToken(),a=n.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(a))throw new C("Expected a control sequence",n);for(var i=0,s,u=[[]];e.gullet.future().text!=="{";)if(n=e.gullet.popToken(),n.text==="#"){if(e.gullet.future().text==="{"){s=e.gullet.future(),u[i].push("{");break}if(n=e.gullet.popToken(),!/^[1-9]$/.test(n.text))throw new C('Invalid argument number "'+n.text+'"');if(parseInt(n.text)!==i+1)throw new C('Argument number "'+n.text+'" out of order');i++,u.push([])}else{if(n.text==="EOF")throw new C("Expected a macro definition");u[i].push(n.text)}var c=e.gullet.consumeArg(),h=c.tokens;return s&&h.unshift(s),(r==="\\edef"||r==="\\xdef")&&(h=e.gullet.expandTokens(h),h.reverse()),e.gullet.macros.set(a,{tokens:h,numArgs:i,delimiters:u},r===Sa[r]),{type:"internal",mode:e.mode}}});q({type:"internal",names:["\\let","\\\\globallet"],numArgs:0,allowedInText:!0,primitive:!0,handler(t){var e=t.parser,r=t.funcName,n=n1(e.gullet.popToken());e.gullet.consumeSpaces();var a=q4(e);return a1(e,n,a,r==="\\\\globallet"),{type:"internal",mode:e.mode}}});q({type:"internal",names:["\\futurelet","\\\\globalfuture"],numArgs:0,allowedInText:!0,primitive:!0,handler(t){var e=t.parser,r=t.funcName,n=n1(e.gullet.popToken()),a=e.gullet.popToken(),i=e.gullet.popToken();return a1(e,n,i,r==="\\\\globalfuture"),e.gullet.pushToken(i),e.gullet.pushToken(a),{type:"internal",mode:e.mode}}});var Ht=function(e,r,n){var a=be.math[e]&&be.math[e].replace,i=Ca(a||e,r,n);if(!i)throw new Error("Unsupported symbol "+e+" and font size "+r+".");return i},Pa=function(e,r,n,a){var i=n.havingBaseStyle(r),s=D(a.concat(i.sizingClasses(n)),[e],n),u=i.sizeMultiplier/n.sizeMultiplier;return s.height*=u,s.depth*=u,s.maxFontSize=i.sizeMultiplier,s},i1=function(e,r,n){var a=r.havingBaseStyle(n),i=(1-r.sizeMultiplier/a.sizeMultiplier)*r.fontMetrics().axisHeight;e.classes.push("delimcenter"),e.style.top=N(i),e.height-=i,e.depth+=i},L4=function(e,r,n,a,i,s){var u=We(e,"Main-Regular",i,a),c=Pa(u,r,a,s);return n&&i1(c,a,r),c},j4=function(e,r,n,a){return We(e,"Size"+r+"-Regular",n,a)},o1=function(e,r,n,a,i,s){var u=j4(e,r,i,a),c=Pa(D(["delimsizing","size"+r],[u],a),Y.TEXT,a,s);return n&&i1(c,a,Y.TEXT),c},ea=function(e,r,n,a){var i;r==="Size1-Regular"?i="delim-size1":i="delim-size4";var s=D(["delimsizinginner",i],[D([],[We(e,r,n,a)])]);return{type:"elem",elem:s}},ta=function(e,r,n){var a=S0["Size4-Regular"][e.charCodeAt(0)]?S0["Size4-Regular"][e.charCodeAt(0)][4]:S0["Size1-Regular"][e.charCodeAt(0)][4],i=new k0("inner",Vu(e,Math.round(1e3*r))),s=new d0([i],{width:N(a),height:N(r),style:"width:"+N(a),viewBox:"0 0 "+1e3*a+" "+Math.round(1e3*r),preserveAspectRatio:"xMinYMin"}),u=V0([],[s],n);return u.height=r,u.style.height=N(r),u.style.width=N(a),{type:"elem",elem:u}},ka=.008,Or={type:"kern",size:-1*ka},H4=new Set(["|","\\lvert","\\rvert","\\vert"]),U4=new Set(["\\|","\\lVert","\\rVert","\\Vert"]),s1=function(e,r,n,a,i,s){var u,c,h,d,p="",v=0;u=h=d=e,c=null;var b="Size1-Regular";e==="\\uparrow"?h=d="\u23D0":e==="\\Uparrow"?h=d="\u2016":e==="\\downarrow"?u=h="\u23D0":e==="\\Downarrow"?u=h="\u2016":e==="\\updownarrow"?(u="\\uparrow",h="\u23D0",d="\\downarrow"):e==="\\Updownarrow"?(u="\\Uparrow",h="\u2016",d="\\Downarrow"):H4.has(e)?(h="\u2223",p="vert",v=333):U4.has(e)?(h="\u2225",p="doublevert",v=556):e==="["||e==="\\lbrack"?(u="\u23A1",h="\u23A2",d="\u23A3",b="Size4-Regular",p="lbrack",v=667):e==="]"||e==="\\rbrack"?(u="\u23A4",h="\u23A5",d="\u23A6",b="Size4-Regular",p="rbrack",v=667):e==="\\lfloor"||e==="\u230A"?(h=u="\u23A2",d="\u23A3",b="Size4-Regular",p="lfloor",v=667):e==="\\lceil"||e==="\u2308"?(u="\u23A1",h=d="\u23A2",b="Size4-Regular",p="lceil",v=667):e==="\\rfloor"||e==="\u230B"?(h=u="\u23A5",d="\u23A6",b="Size4-Regular",p="rfloor",v=667):e==="\\rceil"||e==="\u2309"?(u="\u23A4",h=d="\u23A5",b="Size4-Regular",p="rceil",v=667):e==="("||e==="\\lparen"?(u="\u239B",h="\u239C",d="\u239D",b="Size4-Regular",p="lparen",v=875):e===")"||e==="\\rparen"?(u="\u239E",h="\u239F",d="\u23A0",b="Size4-Regular",p="rparen",v=875):e==="\\{"||e==="\\lbrace"?(u="\u23A7",c="\u23A8",d="\u23A9",h="\u23AA",b="Size4-Regular"):e==="\\}"||e==="\\rbrace"?(u="\u23AB",c="\u23AC",d="\u23AD",h="\u23AA",b="Size4-Regular"):e==="\\lgroup"||e==="\u27EE"?(u="\u23A7",d="\u23A9",h="\u23AA",b="Size4-Regular"):e==="\\rgroup"||e==="\u27EF"?(u="\u23AB",d="\u23AD",h="\u23AA",b="Size4-Regular"):e==="\\lmoustache"||e==="\u23B0"?(u="\u23A7",d="\u23AD",h="\u23AA",b="Size4-Regular"):(e==="\\rmoustache"||e==="\u23B1")&&(u="\u23AB",d="\u23A9",h="\u23AA",b="Size4-Regular");var S=Ht(u,b,i),A=S.height+S.depth,z=Ht(h,b,i),E=z.height+z.depth,O=Ht(d,b,i),F=O.height+O.depth,U=0,G=1;if(c!==null){var k=Ht(c,b,i);U=k.height+k.depth,G=2}var R=A+F+U,B=Math.max(0,Math.ceil((r-R)/(G*E))),P=R+B*G*E,K=a.fontMetrics().axisHeight;n&&(K*=a.sizeMultiplier);var W=P/2-K,$=[];if(p.length>0){var Oe=P-A-F,pe=Math.round(P*1e3),V=Gu(p,Math.round(Oe*1e3)),se=new k0(p,V),ae=N(v/1e3),Ee=N(pe/1e3),Me=new d0([se],{width:ae,height:Ee,viewBox:"0 0 "+v+" "+pe}),xe=V0([],[Me],a);xe.height=pe/1e3,xe.style.width=ae,xe.style.height=Ee,$.push({type:"elem",elem:xe})}else{if($.push(ea(d,b,i,a)),$.push(Or),c===null){var De=P-A-F+2*ka;$.push(ta(h,De,a))}else{var Be=(P-A-F-U)/2+2*ka;$.push(ta(h,Be,a)),$.push(Or),$.push(ea(c,b,i,a)),$.push(Or),$.push(ta(h,Be,a))}$.push(Or),$.push(ea(u,b,i,a))}var T=a.havingBaseStyle(Y.TEXT),x=ce({positionType:"bottom",positionData:W,children:$});return Pa(D(["delimsizing","mult"],[x],T),Y.TEXT,a,s)},ra=80,na=.08,aa=function(e,r,n,a,i){var s=Uu(e,a,n),u=new k0(e,s),c=new d0([u],{width:"400em",height:N(r),viewBox:"0 0 400000 "+n,preserveAspectRatio:"xMinYMin slice"});return V0(["hide-tail"],[c],i)},V4=function(e,r){var n=r.havingBaseSizing(),a=h1("\\surd",e*n.sizeMultiplier,f1,n),i=n.sizeMultiplier,s=Math.max(0,r.minRuleThickness-r.fontMetrics().sqrtRuleThickness),u,c,h,d,p;return a.type==="small"?(d=1e3+1e3*s+ra,e<1?i=1:e<1.4&&(i=.7),c=(1+s+na)/i,h=(1+s)/i,u=aa("sqrtMain",c,d,s,r),u.style.minWidth="0.853em",p=.833/i):a.type==="large"?(d=(1e3+ra)*Ut[a.size],h=(Ut[a.size]+s)/i,c=(Ut[a.size]+s+na)/i,u=aa("sqrtSize"+a.size,c,d,s,r),u.style.minWidth="1.02em",p=1/i):(c=e+s+na,h=e+s,d=Math.floor(1e3*e+s)+ra,u=aa("sqrtTall",c,d,s,r),u.style.minWidth="0.742em",p=1.056),u.height=h,u.style.height=N(c),{span:u,advanceWidth:p,ruleWidth:(r.fontMetrics().sqrtRuleThickness+s)*i}},l1=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230A","\u230B","\\lceil","\\rceil","\u2308","\u2309","\\surd"]),G4=new Set(["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27EE","\u27EF","\\lmoustache","\\rmoustache","\u23B0","\u23B1"]),u1=new Set(["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"]),Ut=[0,1.2,1.8,2.4,3],c1=function(e,r,n,a,i){if(e==="<"||e==="\\lt"||e==="\u27E8"?e="\\langle":(e===">"||e==="\\gt"||e==="\u27E9")&&(e="\\rangle"),l1.has(e)||u1.has(e))return o1(e,r,!1,n,a,i);if(G4.has(e))return s1(e,Ut[r],!1,n,a,i);throw new C("Illegal delimiter: '"+e+"'")},_4=[{type:"small",style:Y.SCRIPTSCRIPT},{type:"small",style:Y.SCRIPT},{type:"small",style:Y.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],W4=[{type:"small",style:Y.SCRIPTSCRIPT},{type:"small",style:Y.SCRIPT},{type:"small",style:Y.TEXT},{type:"stack"}],f1=[{type:"small",style:Y.SCRIPTSCRIPT},{type:"small",style:Y.SCRIPT},{type:"small",style:Y.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}],X4=function(e){if(e.type==="small")return"Main-Regular";if(e.type==="large")return"Size"+e.size+"-Regular";if(e.type==="stack")return"Size4-Regular";var r=e.type;throw new Error("Add support for delim type '"+r+"' here.")},h1=function(e,r,n,a){for(var i=Math.min(2,3-a.style.size),s=i;s<n.length;s++){var u=n[s];if(u.type==="stack")break;var c=Ht(e,X4(u),"math"),h=c.height+c.depth;if(u.type==="small"){var d=a.havingBaseStyle(u.style);h*=d.sizeMultiplier}if(h>r)return u}return n[n.length-1]},Aa=function(e,r,n,a,i,s){e==="<"||e==="\\lt"||e==="\u27E8"?e="\\langle":(e===">"||e==="\\gt"||e==="\u27E9")&&(e="\\rangle");var u;u1.has(e)?u=_4:l1.has(e)?u=f1:u=W4;var c=h1(e,r,u,a);return c.type==="small"?L4(e,c.style,n,a,i,s):c.type==="large"?o1(e,c.size,n,a,i,s):s1(e,r,n,a,i,s)},ia=function(e,r,n,a,i,s){var u=a.fontMetrics().axisHeight*a.sizeMultiplier,c=901,h=5/a.fontMetrics().ptPerEm,d=Math.max(r-u,n+u),p=Math.max(d/500*c,2*d-h);return Aa(e,p,!0,a,i,s)},bo={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}},$4=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230A","\u230B","\\lceil","\\rceil","\u2308","\u2309","<",">","\\langle","\u27E8","\\rangle","\u27E9","\\lt","\\gt","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27EE","\u27EF","\\lmoustache","\\rmoustache","\u23B0","\u23B1","/","\\backslash","|","\\vert","\\|","\\Vert","\\uparrow","\\Uparrow","\\downarrow","\\Downarrow","\\updownarrow","\\Updownarrow","."]);function wo(t){return"isMiddle"in t}function _r(t,e){var r=Vr(t);if(r&&$4.has(r.text))return r;throw r?new C("Invalid delimiter '"+r.text+"' after '"+e.funcName+"'",t):new C("Invalid delimiter type '"+t.type+"'",t)}q({type:"delimsizing",names:["\\bigl","\\Bigl","\\biggl","\\Biggl","\\bigr","\\Bigr","\\biggr","\\Biggr","\\bigm","\\Bigm","\\biggm","\\Biggm","\\big","\\Big","\\bigg","\\Bigg"],numArgs:1,argTypes:["primitive"],handler:(t,e)=>{var r=_r($t(e[0]),t);return{type:"delimsizing",mode:t.parser.mode,size:bo[t.funcName].size,mclass:bo[t.funcName].mclass,delim:r.text}},htmlBuilder:(t,e)=>t.delim==="."?D([t.mclass]):c1(t.delim,t.size,e,t.mode,[t.mclass]),mathmlBuilder:t=>{var e=[];t.delim!=="."&&e.push(f0(t.delim,t.mode));var r=new I("mo",e);t.mclass==="mopen"||t.mclass==="mclose"?r.setAttribute("fence","true"):r.setAttribute("fence","false"),r.setAttribute("stretchy","true");var n=N(Ut[t.size]);return r.setAttribute("minsize",n),r.setAttribute("maxsize",n),r}});function xo(t){if(!t.body)throw new Error("Bug: The leftright ParseNode wasn't fully parsed.")}q({type:"leftright-right",names:["\\right"],numArgs:1,primitive:!0,handler:(t,e)=>{var r=t.parser.gullet.macros.get("\\current@color");if(r&&typeof r!="string")throw new C("\\current@color set to non-string in \\right");return{type:"leftright-right",mode:t.parser.mode,delim:_r(e[0],t).text,color:r}}});q({type:"leftright",names:["\\left"],numArgs:1,primitive:!0,handler:(t,e)=>{var r=_r(e[0],t),n=t.parser;++n.leftrightDepth;var a=n.parseExpression(!1);--n.leftrightDepth,n.expect("\\right",!1);var i=re(n.parseFunction(),"leftright-right");return{type:"leftright",mode:n.mode,body:a,left:r.text,right:i.delim,rightColor:i.color}},htmlBuilder:(t,e)=>{xo(t);for(var r=Pe(t.body,e,!0,["mopen","mclose"]),n=0,a=0,i=!1,s=0;s<r.length;s++){var u=r[s];wo(u)?i=!0:(n=Math.max(r[s].height,n),a=Math.max(r[s].depth,a))}n*=e.sizeMultiplier,a*=e.sizeMultiplier;var c;if(t.left==="."?c=Yt(e,["mopen"]):c=ia(t.left,n,a,e,t.mode,["mopen"]),r.unshift(c),i)for(var h=1;h<r.length;h++){var d=r[h];if(wo(d)){var p=d.isMiddle;r[h]=ia(p.delim,n,a,p.options,t.mode,[])}}var v;if(t.right===".")v=Yt(e,["mclose"]);else{var b=t.rightColor?e.withColor(t.rightColor):e;v=ia(t.right,n,a,b,t.mode,["mclose"])}return r.push(v),D(["minner"],r,e)},mathmlBuilder:(t,e)=>{xo(t);var r=i0(t.body,e);if(t.left!=="."){var n=new I("mo",[f0(t.left,t.mode)]);n.setAttribute("fence","true"),r.unshift(n)}if(t.right!=="."){var a=new I("mo",[f0(t.right,t.mode)]);a.setAttribute("fence","true"),t.rightColor&&a.setAttribute("mathcolor",t.rightColor),r.push(a)}return Ba(r)}});q({type:"middle",names:["\\middle"],numArgs:1,primitive:!0,handler:(t,e)=>{var r=_r(e[0],t);if(!t.parser.leftrightDepth)throw new C("\\middle without preceding \\left",r);return{type:"middle",mode:t.parser.mode,delim:r.text}},htmlBuilder:(t,e)=>{var r;return t.delim==="."?r=Yt(e,[]):(r=c1(t.delim,1,e,t.mode,[]),r.isMiddle={delim:t.delim,options:e}),r},mathmlBuilder:(t,e)=>{var r=t.delim==="\\vert"||t.delim==="|"?f0("|","text"):f0(t.delim,t.mode),n=new I("mo",[r]);return n.setAttribute("fence","true"),n.setAttribute("lspace","0.05em"),n.setAttribute("rspace","0.05em"),n}});var Y4=(t,e)=>{var r=yt(oe(t.body,e),e),n=t.label.slice(1),a=e.sizeMultiplier,i,s,u=N0(t.body);if(n==="sout")i=D(["katex-stretchy","katex-sout"]),i.height=e.fontMetrics().defaultRuleThickness/a,s=-.5*e.fontMetrics().xHeight;else if(n==="phase"){var c=Te({number:.6,unit:"pt"},e),h=Te({number:.35,unit:"ex"},e),d=e.havingBaseSizing();a=a/d.sizeMultiplier;var p=r.height+r.depth+c+h;r.style.paddingLeft=N(p/2+c);var v=Math.floor(1e3*p*a),b=ju(v),S=new d0([new k0("phase",b)],{width:"400em",height:N(v/1e3),viewBox:"0 0 400000 "+v,preserveAspectRatio:"xMinYMin slice"});i=V0(["hide-tail"],[S],e),i.style.height=N(p),s=r.depth+c+h}else{/cancel/.test(n)?u||r.classes.push("cancel-pad"):n==="angl"?r.classes.push("anglpad"):r.classes.push("boxpad");var A,z,E=0;/box/.test(n)?(E=Math.max(e.fontMetrics().fboxrule,e.minRuleThickness),A=e.fontMetrics().fboxsep+(n==="colorbox"?0:E),z=A):n==="angl"?(E=Math.max(e.fontMetrics().defaultRuleThickness,e.minRuleThickness),A=4*E,z=Math.max(0,.25-r.depth)):(A=u?.2:0,z=A),i=S4(r,n,A,z,e),/fbox|boxed|fcolorbox/.test(n)?(i.style.borderStyle="solid",i.style.borderWidth=N(E)):n==="angl"&&E!==.049&&(i.style.borderTopWidth=N(E),i.style.borderRightWidth=N(E)),s=r.depth+z,t.backgroundColor&&(i.style.backgroundColor=t.backgroundColor,t.borderColor&&(i.style.borderColor=t.borderColor))}var O;if(t.backgroundColor)O=ce({positionType:"individualShift",children:[{type:"elem",elem:i,shift:s},{type:"elem",elem:r,shift:0}]});else{var F=/cancel|phase/.test(n)?["svg-align"]:[];O=ce({positionType:"individualShift",children:[{type:"elem",elem:r,shift:0},{type:"elem",elem:i,shift:s,wrapperClasses:F}]})}return/cancel/.test(n)&&(O.height=r.height,O.depth=r.depth),/cancel/.test(n)&&!u?D(["mord","cancel-lap"],[O],e):D(["mord"],[O],e)},Z4=(t,e)=>{var r,n=new I(t.label.includes("colorbox")?"mpadded":"menclose",[de(t.body,e)]);switch(t.label){case"\\cancel":n.setAttribute("notation","updiagonalstrike");break;case"\\bcancel":n.setAttribute("notation","downdiagonalstrike");break;case"\\phase":n.setAttribute("notation","phasorangle");break;case"\\sout":n.setAttribute("notation","horizontalstrike");break;case"\\fbox":n.setAttribute("notation","box");break;case"\\angl":n.setAttribute("notation","actuarial");break;case"\\fcolorbox":case"\\colorbox":if(r=e.fontMetrics().fboxsep*e.fontMetrics().ptPerEm,n.setAttribute("width","+"+2*r+"pt"),n.setAttribute("height","+"+2*r+"pt"),n.setAttribute("lspace",r+"pt"),n.setAttribute("voffset",r+"pt"),t.label==="\\fcolorbox"){var a=Math.max(e.fontMetrics().fboxrule,e.minRuleThickness);n.setAttribute("style","border: "+N(a)+" solid "+t.borderColor)}break;case"\\xcancel":n.setAttribute("notation","updiagonalstrike downdiagonalstrike");break}return t.backgroundColor&&n.setAttribute("mathbackground",t.backgroundColor),n};q({type:"enclose",names:["\\colorbox"],numArgs:2,allowedInText:!0,argTypes:["color","hbox"],handler(t,e,r){var n=t.parser,a=t.funcName,i=re(e[0],"color-token").color,s=e[1];return{type:"enclose",mode:n.mode,label:a,backgroundColor:i,body:s}},htmlBuilder:Y4,mathmlBuilder:Z4});q({type:"enclose",names:["\\fcolorbox"],numArgs:3,allowedInText:!0,argTypes:["color","color","hbox"],handler(t,e,r){var n=t.parser,a=t.funcName,i=re(e[0],"color-token").color,s=re(e[1],"color-token").color,u=e[2];return{type:"enclose",mode:n.mode,label:a,backgroundColor:s,borderColor:i,body:u}}});q({type:"enclose",names:["\\fbox"],numArgs:1,argTypes:["hbox"],allowedInText:!0,handler(t,e){var r=t.parser;return{type:"enclose",mode:r.mode,label:"\\fbox",body:e[0]}}});q({type:"enclose",names:["\\cancel","\\bcancel","\\xcancel","\\phase"],numArgs:1,handler(t,e){var r=t.parser,n=t.funcName,a=e[0];return{type:"enclose",mode:r.mode,label:n,body:a}}});q({type:"enclose",names:["\\sout"],numArgs:1,allowedInText:!0,handler(t,e){var r=t.parser,n=t.funcName;r.mode==="math"&&Je({strict:r.settings.strict,errorCode:"mathVsSout",errorMsg:"LaTeX's \\sout works only in text mode",report:!0});var a=e[0];return{type:"enclose",mode:r.mode,label:n,body:a}}});q({type:"enclose",names:["\\angl"],numArgs:1,argTypes:["hbox"],allowedInText:!1,handler(t,e){var r=t.parser;return{type:"enclose",mode:r.mode,label:"\\angl",body:e[0]}}});var m1={};function A0(t){for(var e=t.type,r=t.names,n=t.props,a=t.handler,i=t.htmlBuilder,s=t.mathmlBuilder,u={type:e,numArgs:n.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:a},c=0;c<r.length;++c)m1[r[c]]=u;i&&(Wt[e]=i),s&&(Xt[e]=s)}var d1={};function m(t,e){d1[t]=e}var Ke=class t{constructor(e,r,n){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=e,this.start=r,this.end=n}static range(e,r){return r?!e||!e.loc||!r.loc||e.loc.lexer!==r.loc.lexer?null:new t(e.loc.lexer,e.loc.start,r.loc.end):e&&e.loc}},n0=class t{constructor(e,r){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=e,this.loc=r}range(e,r){return new t(r,Ke.range(this,e))}};function So(t){var e=[];t.consumeSpaces();var r=t.fetch().text;for(r==="\\relax"&&(t.consume(),t.consumeSpaces(),r=t.fetch().text);r==="\\hline"||r==="\\hdashline";)t.consume(),e.push(r==="\\hdashline"),t.consumeSpaces(),r=t.fetch().text;return e}var Wr=t=>{var e=t.parser.settings;if(!e.displayMode)throw new C("{"+t.envName+"} can be used only in display mode.")},K4=new Set(["gather","gather*"]);function qa(t){if(!t.includes("ed"))return!t.includes("*")}function _0(t,e,r){var n=e.hskipBeforeAndAfter,a=e.addJot,i=e.cols,s=e.arraystretch,u=e.colSeparationType,c=e.autoTag,h=e.singleRow,d=e.emptySingleRow,p=e.maxNumCols,v=e.leqno;if(t.gullet.beginGroup(),h||t.gullet.macros.set("\\cr","\\\\\\relax"),!s){var b=t.gullet.expandMacroAsText("\\arraystretch");if(b==null)s=1;else if(s=parseFloat(b),!s||s<0)throw new C("Invalid \\arraystretch: "+b)}t.gullet.beginGroup();var S=[],A=[S],z=[],E=[],O=c!=null?[]:void 0;function F(){c&&t.gullet.macros.set("\\@eqnsw","1",!0)}function U(){O&&(t.gullet.macros.get("\\df@tag")?(O.push(t.subparse([new n0("\\df@tag")])),t.gullet.macros.set("\\df@tag",void 0,!0)):O.push(!!c&&t.gullet.macros.get("\\@eqnsw")==="1"))}for(F(),E.push(So(t));;){var G=t.parseExpression(!1,h?"\\end":"\\\\");t.gullet.endGroup(),t.gullet.beginGroup();var k={type:"ordgroup",mode:t.mode,body:G};r&&(k={type:"styling",mode:t.mode,style:r,resetFont:!0,body:[k]}),S.push(k);var R=t.fetch().text;if(R==="&"){if(p&&S.length===p){if(h||u)throw new C("Too many tab characters: &",t.nextToken);Je({strict:t.settings.strict,errorCode:"textEnv",errorMsg:"Too few columns specified in the {array} column argument.",report:!0})}t.consume()}else if(R==="\\end"){U(),S.length===1&&k.type==="styling"&&k.body.length===1&&k.body[0].type==="ordgroup"&&k.body[0].body.length===0&&(A.length>1||!d)&&!Array.isArray(O?.[O.length-1])&&!(c&&O?.[O.length-1]===!0)&&A.pop(),E.length<A.length+1&&E.push([]);break}else if(R==="\\\\"){t.consume();var B=void 0;t.gullet.future().text!==" "&&(B=t.parseSizeGroup(!0)),z.push(B?B.value:null),U(),E.push(So(t)),S=[],A.push(S),F()}else throw new C("Expected & or \\\\ or \\cr or \\end",t.nextToken)}return t.gullet.endGroup(),t.gullet.endGroup(),{type:"array",mode:t.mode,addJot:a,arraystretch:s,body:A,cols:i,rowGaps:z,hskipBeforeAndAfter:n,hLinesBeforeRow:E,colSeparationType:u,tags:O,leqno:v}}function La(t){return t.slice(0,1)==="d"?"display":"text"}var T0=function(e,r){var n,a,i=e.body.length,s=e.hLinesBeforeRow,u=0,c=new Array(i),h=[],d=Math.max(r.fontMetrics().arrayRuleWidth,r.minRuleThickness),p=1/r.fontMetrics().ptPerEm,v=5*p;if(e.colSeparationType&&e.colSeparationType==="small"){var b=r.havingStyle(Y.SCRIPT).sizeMultiplier;v=.2778*(b/r.sizeMultiplier)}var S=e.colSeparationType==="CD"?Te({number:3,unit:"ex"},r):12*p,A=3*p,z=e.arraystretch*S,E=.7*z,O=.3*z,F=0;function U(v0){for(var Se=0;Se<v0.length;++Se)Se>0&&(F+=.25),h.push({pos:F,isDashed:v0[Se]})}for(U(s[0]),n=0;n<e.body.length;++n){var G=e.body[n],k=E,R=O;u<G.length&&(u=G.length);var B={cells:new Array(G.length),height:0,depth:0,pos:0};for(a=0;a<G.length;++a){var P=oe(G[a],r);R<P.depth&&(R=P.depth),k<P.height&&(k=P.height),B.cells[a]=P}var K=e.rowGaps[n],W=0;K&&(W=Te(K,r),W>0&&(W+=O,R<W&&(R=W),W=0)),e.addJot&&n<e.body.length-1&&(R+=A),B.height=k,B.depth=R,F+=k,B.pos=F,F+=R+W,c[n]=B,U(s[n+1])}var $=F/2+r.fontMetrics().axisHeight,Oe=e.cols||[],pe=[],V,se,ae=[];if(e.tags&&e.tags.some(v0=>v0))for(n=0;n<i;++n){var Ee=c[n],Me=Ee.pos-$,xe=e.tags[n],De=void 0;xe===!0?De=D(["eqn-num"],[],r):xe===!1?De=D([],[],r):De=D([],Pe(xe,r,!0),r),De.depth=Ee.depth,De.height=Ee.height,ae.push({type:"elem",elem:De,shift:Me})}for(a=0,se=0;a<u||se<Oe.length;++a,++se){for(var Be,T=Oe[se],x=!0;((H=T)==null?void 0:H.type)==="separator";){var H;if(x||(V=D(["arraycolsep"],[]),V.style.width=N(r.fontMetrics().doubleRuleSep),pe.push(V)),T.separator==="|"||T.separator===":"){var ne=T.separator==="|"?"solid":"dashed",ie=D(["vertical-separator"],[],r);ie.style.height=N(F),ie.style.borderRightWidth=N(d),ie.style.borderRightStyle=ne,ie.style.margin="0 "+N(-d/2);var ye=F-$;ye&&(ie.style.verticalAlign=N(-ye)),pe.push(ie)}else throw new C("Invalid separator type: "+T.separator);se++,T=Oe[se],x=!1}if(!(a>=u)){var J=void 0;if(a>0||e.hskipBeforeAndAfter){var he,Ge;J=(he=(Ge=T)==null?void 0:Ge.pregap)!=null?he:v,J!==0&&(V=D(["arraycolsep"],[]),V.style.width=N(J),pe.push(V))}var qe=[];for(n=0;n<i;++n){var L=c[n],ve=L.cells[a];if(ve){var o0=L.pos-$;ve.depth=L.depth,ve.height=L.height,qe.push({type:"elem",elem:ve,shift:o0})}}var Qe=ce({positionType:"individualShift",children:qe}),W0=D(["col-align-"+(((Be=T)==null?void 0:Be.align)||"c")],[Qe]);if(pe.push(W0),a<u-1||e.hskipBeforeAndAfter){var Kt,p0;J=(Kt=(p0=T)==null?void 0:p0.postgap)!=null?Kt:v,J!==0&&(V=D(["arraycolsep"],[]),V.style.width=N(J),pe.push(V))}}}var e0=D(["mtable"],pe);if(h.length>0){for(var Q=vt("katex-hline",r,d),Z=vt("katex-hdashline",r,d),fe=[{type:"elem",elem:e0,shift:0}];h.length>0;){var R0=h.pop(),me=R0.pos-$;R0.isDashed?fe.push({type:"elem",elem:Z,shift:me}):fe.push({type:"elem",elem:Q,shift:me})}e0=ce({positionType:"individualShift",children:fe})}if(ae.length===0)return D(["mord"],[e0],r);var te=ce({positionType:"individualShift",children:ae}),X0=D(["katex-tag"],[te],r);return F0([e0,X0])},J4={c:"center ",l:"left ",r:"right "},z0=function(e,r){for(var n=[],a=new I("mtd",[],["mtr-glue"]),i=new I("mtd",[],["mml-eqn-num"]),s=0;s<e.body.length;s++){for(var u=e.body[s],c=[],h=0;h<u.length;h++)c.push(new I("mtd",[de(u[h],r)]));e.tags&&e.tags[s]&&(c.unshift(a),c.push(a),e.leqno?c.unshift(i):c.push(i)),n.push(new I("mtr",c))}var d=new I("mtable",n),p=e.arraystretch===.5?.1:.16+e.arraystretch-1+(e.addJot?.09:0);d.setAttribute("rowspacing",N(p));var v="",b="";if(e.cols&&e.cols.length>0){var S=e.cols,A="",z=!1,E=0,O=S.length;S[0].type==="separator"&&(v+="top ",E=1),S[S.length-1].type==="separator"&&(v+="bottom ",O-=1);for(var F=E;F<O;F++){var U=S[F];U.type==="align"?(b+=J4[U.align],z&&(A+="none "),z=!0):U.type==="separator"&&z&&(A+=U.separator==="|"?"solid ":"dashed ",z=!1)}d.setAttribute("columnalign",b.trim()),/[sd]/.test(A)&&d.setAttribute("columnlines",A.trim())}if(e.colSeparationType==="align"){for(var G=e.cols||[],k="",R=1;R<G.length;R++)k+=R%2?"0em ":"1em ";d.setAttribute("columnspacing",k.trim())}else e.colSeparationType==="alignat"||e.colSeparationType==="gather"?d.setAttribute("columnspacing","0em"):e.colSeparationType==="small"?d.setAttribute("columnspacing","0.2778em"):e.colSeparationType==="CD"?d.setAttribute("columnspacing","0.5em"):d.setAttribute("columnspacing","1em");var B="",P=e.hLinesBeforeRow;v+=P[0].length>0?"left ":"",v+=P[P.length-1].length>0?"right ":"";for(var K=1;K<P.length-1;K++)B+=P[K].length===0?"none ":P[K][0]?"dashed ":"solid ";return/[sd]/.test(B)&&d.setAttribute("rowlines",B.trim()),v!==""&&(d=new I("menclose",[d]),d.setAttribute("notation",v.trim())),e.arraystretch&&e.arraystretch<1&&(d=new I("mstyle",[d]),d.setAttribute("scriptlevel","1")),d},p1=function(e,r){e.envName.includes("ed")||Wr(e);var n=[],a=e.envName==="split",i=_0(e.parser,{cols:n,addJot:!0,autoTag:a?void 0:qa(e.envName),emptySingleRow:!0,colSeparationType:e.envName.includes("at")?"alignat":"align",maxNumCols:a?2:void 0,leqno:e.parser.settings.leqno},"display"),s=0,u=0,c={type:"ordgroup",mode:e.mode,body:[]};if(r[0]&&r[0].type==="ordgroup"){var h="Number of columns should be a positive integer",d=Ra(r[0],h);if(!/^[0-9]+$/.test(d)||Number(d)<1)throw new C(h,r[0]);s=Number(d),u=s*2}var p=!u;i.body.forEach(function(A){for(var z=1;z<A.length;z+=2){var E=re(A[z],"styling"),O=re(E.body[0],"ordgroup");O.body.unshift(c)}if(p)u<A.length&&(u=A.length);else{var F=A.length/2;if(s<F)throw new C("Too many math in a row: "+("expected "+s+", but got "+F),A[0])}});for(var v=0;v<u;++v){var b="r",S=0;v%2===1?b="l":v>0&&p&&(S=1),n[v]={type:"align",align:b,pregap:S,postgap:0}}return i.colSeparationType=p?"align":"alignat",i};A0({type:"array",names:["array","darray"],props:{numArgs:1},handler(t,e){var r=Vr(e[0]),n=r?[e[0]]:re(e[0],"ordgroup").body,a=n.map(function(s){var u=Ur(s),c=u.text;if("lcr".includes(c))return{type:"align",align:c};if(c==="|")return{type:"separator",separator:"|"};if(c===":")return{type:"separator",separator:":"};throw new C("Unknown column alignment: "+c,s)}),i={cols:a,hskipBeforeAndAfter:!0,maxNumCols:a.length};return _0(t.parser,i,La(t.envName))},htmlBuilder:T0,mathmlBuilder:z0});A0({type:"array",names:["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],props:{numArgs:0},handler(t){var e={matrix:null,pmatrix:["(",")"],bmatrix:["[","]"],Bmatrix:["\\{","\\}"],vmatrix:["|","|"],Vmatrix:["\\Vert","\\Vert"]}[t.envName.replace("*","")],r="c",n={hskipBeforeAndAfter:!1,cols:[{type:"align",align:r}]};if(t.envName.charAt(t.envName.length-1)==="*"){var a=t.parser;if(a.consumeSpaces(),a.fetch().text==="["){if(a.consume(),a.consumeSpaces(),r=a.fetch().text,!"lcr".includes(r))throw new C("Expected l or c or r",a.nextToken);a.consume(),a.consumeSpaces(),a.expect("]"),a.consume(),n.cols=[{type:"align",align:r}]}}var i=_0(t.parser,n,La(t.envName)),s=Math.max(0,...i.body.map(u=>u.length));return i.cols=new Array(s).fill({type:"align",align:r}),e?{type:"leftright",mode:t.mode,body:[i],left:e[0],right:e[1],rightColor:void 0}:i},htmlBuilder:T0,mathmlBuilder:z0});A0({type:"array",names:["smallmatrix"],props:{numArgs:0},handler(t){var e={arraystretch:.5},r=_0(t.parser,e,"script");return r.colSeparationType="small",r},htmlBuilder:T0,mathmlBuilder:z0});A0({type:"array",names:["subarray"],props:{numArgs:1},handler(t,e){var r=Vr(e[0]),n=r?[e[0]]:re(e[0],"ordgroup").body,a=n.map(function(u){var c=Ur(u),h=c.text;if("lc".includes(h))return{type:"align",align:h};throw new C("Unknown column alignment: "+h,u)});if(a.length>1)throw new C("{subarray} can contain only one column");var i={cols:a,hskipBeforeAndAfter:!1,arraystretch:.5},s=_0(t.parser,i,"script");if(s.body.length>0&&s.body[0].length>1)throw new C("{subarray} can contain only one column");return s},htmlBuilder:T0,mathmlBuilder:z0});A0({type:"array",names:["cases","dcases","rcases","drcases"],props:{numArgs:0},handler(t){var e={arraystretch:1.2,cols:[{type:"align",align:"l",pregap:0,postgap:1},{type:"align",align:"l",pregap:0,postgap:0}]},r=_0(t.parser,e,La(t.envName));return{type:"leftright",mode:t.mode,body:[r],left:t.envName.includes("r")?".":"\\{",right:t.envName.includes("r")?"\\}":".",rightColor:void 0}},htmlBuilder:T0,mathmlBuilder:z0});A0({type:"array",names:["align","align*","aligned","split"],props:{numArgs:0},handler:p1,htmlBuilder:T0,mathmlBuilder:z0});A0({type:"array",names:["gathered","gather","gather*"],props:{numArgs:0},handler(t){K4.has(t.envName)&&Wr(t);var e={cols:[{type:"align",align:"c"}],addJot:!0,colSeparationType:"gather",autoTag:qa(t.envName),emptySingleRow:!0,leqno:t.parser.settings.leqno};return _0(t.parser,e,"display")},htmlBuilder:T0,mathmlBuilder:z0});A0({type:"array",names:["alignat","alignat*","alignedat"],props:{numArgs:1},handler:p1,htmlBuilder:T0,mathmlBuilder:z0});A0({type:"array",names:["equation","equation*"],props:{numArgs:0},handler(t){Wr(t);var e={autoTag:qa(t.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:t.parser.settings.leqno};return _0(t.parser,e,"display")},htmlBuilder:T0,mathmlBuilder:z0});A0({type:"array",names:["CD"],props:{numArgs:0},handler(t){return Wr(t),F4(t.parser)},htmlBuilder:T0,mathmlBuilder:z0});m("\\nonumber","\\gdef\\@eqnsw{0}");m("\\notag","\\nonumber");q({type:"text",names:["\\hline","\\hdashline"],numArgs:0,allowedInText:!0,allowedInMath:!0,handler(t,e){throw new C(t.funcName+" valid only within array environment")}});var ko=m1;q({type:"environment",names:["\\begin","\\end"],numArgs:1,argTypes:["text"],handler(t,e){var r=t.parser,n=t.funcName,a=e[0];if(a.type!=="ordgroup")throw new C("Invalid environment name",a);var i=Ra(a,"Environment name should contain only text characters and spaces",!0);if(n==="\\begin"){if(!Object.prototype.hasOwnProperty.call(ko,i))throw new C("No such environment: "+i,a);var s=ko[i],u=r.parseArguments("\\begin{"+i+"}",s),c=u.args,h=u.optArgs,d={mode:r.mode,envName:i,parser:r},p=s.handler(d,c,h);r.expect("\\end",!1);var v=r.nextToken,b=re(r.parseFunction(),"environment");if(b.name!==i)throw new C("Mismatch: \\begin{"+i+"} matched by \\end{"+b.name+"}",v);return p}return{type:"environment",mode:r.mode,name:i,nameGroup:a}}});var Q4=(t,e)=>{var r=t.font,n=e.withFont(r);return oe(t.body,n)},ec=(t,e)=>{var r=t.font,n=e.withFont(r);return de(t.body,n)},Ao={"\\Bbb":"\\mathbb","\\bold":"\\mathbf","\\frak":"\\mathfrak"};q({type:"font",names:["\\mathrm","\\mathit","\\mathbf","\\mathnormal","\\mathsfit","\\mathbb","\\mathcal","\\mathfrak","\\mathscr","\\mathsf","\\mathtt","\\Bbb","\\bold","\\frak"],numArgs:1,allowedInArgument:!0,handler:(t,e)=>{var r=t.parser,n=t.funcName,a=$t(e[0]),i=n in Ao?Ao[n]:n;return{type:"font",mode:r.mode,font:i.slice(1),body:a}},htmlBuilder:Q4,mathmlBuilder:ec});q({type:"mclass",names:["\\boldsymbol","\\bm"],numArgs:1,handler:(t,e)=>{var r=t.parser,n=e[0];return{type:"mclass",mode:r.mode,mclass:Gr(n),body:[{type:"font",mode:r.mode,font:"boldsymbol",body:n}],isCharacterBox:N0(n)}}});q({type:"font",names:["\\rm","\\sf","\\tt","\\bf","\\it","\\cal"],numArgs:0,allowedInText:!0,handler:(t,e)=>{var r=t.parser,n=t.funcName,a=t.breakOnTokenText,i=r.mode,s=r.parseExpression(!0,a);return{type:"font",mode:i,font:"math"+n.slice(1),body:{type:"ordgroup",mode:r.mode,body:s}}}});var tc=(t,e)=>{var r=e.style,n=r.fracNum(),a=r.fracDen(),i;i=e.havingStyle(n);var s=oe(t.numer,i,e);if(t.continued){var u=8.5/e.fontMetrics().ptPerEm,c=3.5/e.fontMetrics().ptPerEm;s.height=s.height<u?u:s.height,s.depth=s.depth<c?c:s.depth}i=e.havingStyle(a);var h=oe(t.denom,i,e),d,p,v;t.hasBarLine?(t.barSize?(p=Te(t.barSize,e),d=vt("frac-line",e,p)):d=vt("frac-line",e),p=d.height,v=d.height):(d=null,p=0,v=e.fontMetrics().defaultRuleThickness);var b,S,A;r.size===Y.DISPLAY.size?(b=e.fontMetrics().num1,p>0?S=3*v:S=7*v,A=e.fontMetrics().denom1):(p>0?(b=e.fontMetrics().num2,S=v):(b=e.fontMetrics().num3,S=3*v),A=e.fontMetrics().denom2);var z;if(d){var O=e.fontMetrics().axisHeight;b-s.depth-(O+.5*p)<S&&(b+=S-(b-s.depth-(O+.5*p))),O-.5*p-(h.height-A)<S&&(A+=S-(O-.5*p-(h.height-A)));var F=-(O-.5*p);z=ce({positionType:"individualShift",children:[{type:"elem",elem:h,shift:A},{type:"elem",elem:d,shift:F},{type:"elem",elem:s,shift:-b}]})}else{var E=b-s.depth-(h.height-A);E<S&&(b+=.5*(S-E),A+=.5*(S-E)),z=ce({positionType:"individualShift",children:[{type:"elem",elem:h,shift:A},{type:"elem",elem:s,shift:-b}]})}i=e.havingStyle(r),z.height*=i.sizeMultiplier/e.sizeMultiplier,z.depth*=i.sizeMultiplier/e.sizeMultiplier;var U;r.size===Y.DISPLAY.size?U=e.fontMetrics().delim1:r.size===Y.SCRIPTSCRIPT.size?U=e.havingStyle(Y.SCRIPT).fontMetrics().delim2:U=e.fontMetrics().delim2;var G,k;return t.leftDelim==null?G=Yt(e,["mopen"]):G=Aa(t.leftDelim,U,!0,e.havingStyle(r),t.mode,["mopen"]),t.continued?k=D([]):t.rightDelim==null?k=Yt(e,["mclose"]):k=Aa(t.rightDelim,U,!0,e.havingStyle(r),t.mode,["mclose"]),D(["mord"].concat(i.sizingClasses(e)),[G,D(["mfrac"],[z]),k],e)},rc=(t,e)=>{var r=new I("mfrac",[de(t.numer,e),de(t.denom,e)]);if(!t.hasBarLine)r.setAttribute("linethickness","0px");else if(t.barSize){var n=Te(t.barSize,e);r.setAttribute("linethickness",N(n))}if(t.leftDelim!=null||t.rightDelim!=null){var a=[];if(t.leftDelim!=null){var i=new I("mo",[new ze(t.leftDelim.replace("\\",""))]);i.setAttribute("fence","true"),a.push(i)}if(a.push(r),t.rightDelim!=null){var s=new I("mo",[new ze(t.rightDelim.replace("\\",""))]);s.setAttribute("fence","true"),a.push(s)}return Ba(a)}return r},v1=(t,e)=>{if(!e)return t;var r={type:"styling",mode:t.mode,style:e,body:[t]};return r};q({type:"genfrac",names:["\\cfrac","\\dfrac","\\frac","\\tfrac","\\dbinom","\\binom","\\tbinom","\\\\atopfrac","\\\\bracefrac","\\\\brackfrac"],numArgs:2,allowedInArgument:!0,handler:(t,e)=>{var r=t.parser,n=t.funcName,a=e[0],i=e[1],s,u=null,c=null;switch(n){case"\\cfrac":case"\\dfrac":case"\\frac":case"\\tfrac":s=!0;break;case"\\\\atopfrac":s=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":s=!1,u="(",c=")";break;case"\\\\bracefrac":s=!1,u="\\{",c="\\}";break;case"\\\\brackfrac":s=!1,u="[",c="]";break;default:throw new Error("Unrecognized genfrac command")}var h=n==="\\cfrac",d=null;return h||n.startsWith("\\d")?d="display":n.startsWith("\\t")&&(d="text"),v1({type:"genfrac",mode:r.mode,numer:a,denom:i,continued:h,hasBarLine:s,leftDelim:u,rightDelim:c,barSize:null},d)},htmlBuilder:tc,mathmlBuilder:rc});q({type:"infix",names:["\\over","\\choose","\\atop","\\brace","\\brack"],numArgs:0,infix:!0,handler(t){var e=t.parser,r=t.funcName,n=t.token,a;switch(r){case"\\over":a="\\frac";break;case"\\choose":a="\\binom";break;case"\\atop":a="\\\\atopfrac";break;case"\\brace":a="\\\\bracefrac";break;case"\\brack":a="\\\\brackfrac";break;default:throw new Error("Unrecognized infix genfrac command")}return{type:"infix",mode:e.mode,replaceWith:a,token:n}}});var To=["display","text","script","scriptscript"],zo=function(e){var r=null;return e.length>0&&(r=e,r=r==="."?null:r),r};q({type:"genfrac",names:["\\genfrac"],numArgs:6,allowedInArgument:!0,argTypes:["math","math","size","text","math","math"],handler(t,e){var r=t.parser,n=e[4],a=e[5],i=$t(e[0]),s=i.type==="atom"&&i.family==="open"?zo(i.text):null,u=$t(e[1]),c=u.type==="atom"&&u.family==="close"?zo(u.text):null,h=re(e[2],"size"),d,p=null;h.isBlank?d=!0:(p=h.value,d=p.number>0);var v=null,b=e[3];if(b.type==="ordgroup"){if(b.body.length>0){var S=re(b.body[0],"textord");v=To[Number(S.text)]}}else b=re(b,"textord"),v=To[Number(b.text)];return v1({type:"genfrac",mode:r.mode,numer:n,denom:a,continued:!1,hasBarLine:d,barSize:p,leftDelim:s,rightDelim:c},v)}});q({type:"infix",names:["\\above"],numArgs:1,argTypes:["size"],infix:!0,handler(t,e){var r=t.parser;t.funcName;var n=t.token;return{type:"infix",mode:r.mode,replaceWith:"\\\\abovefrac",size:re(e[0],"size").value,token:n}}});q({type:"genfrac",names:["\\\\abovefrac"],numArgs:3,argTypes:["math","size","math"],handler:(t,e)=>{var r=t.parser;t.funcName;var n=e[0],a=re(e[1],"infix").size;if(!a)throw new Error("\\\\abovefrac expected size, but got "+String(a));var i=e[2],s=a.number>0;return{type:"genfrac",mode:r.mode,numer:n,denom:i,continued:!1,hasBarLine:s,barSize:a,leftDelim:null,rightDelim:null}}});var y1=(t,e)=>{var r=e.style,n,a;t.type==="supsub"?(n=t.sup?oe(t.sup,e.havingStyle(r.sup()),e):oe(t.sub,e.havingStyle(r.sub()),e),a=re(t.base,"horizBrace")):a=re(t,"horizBrace");var i=oe(a.base,e.havingBaseStyle(Y.DISPLAY)),s=Hr(a,e),u;if(a.isOver?u=ce({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:.1},{type:"elem",elem:s,wrapperClasses:["svg-align"]}]}):u=ce({positionType:"bottom",positionData:i.depth+.1+s.height,children:[{type:"elem",elem:s,wrapperClasses:["svg-align"]},{type:"kern",size:.1},{type:"elem",elem:i}]}),n){var c=D(["minner",a.isOver?"mover":"munder"],[u],e);a.isOver?u=ce({positionType:"firstBaseline",children:[{type:"elem",elem:c},{type:"kern",size:.2},{type:"elem",elem:n}]}):u=ce({positionType:"bottom",positionData:c.depth+.2+n.height+n.depth,children:[{type:"elem",elem:n},{type:"kern",size:.2},{type:"elem",elem:c}]})}return D(["minner",a.isOver?"mover":"munder"],[u],e)},nc=(t,e)=>{var r=jr(t.label);return new I(t.isOver?"mover":"munder",[de(t.base,e),r])};q({type:"horizBrace",names:["\\overbrace","\\underbrace","\\overbracket","\\underbracket"],numArgs:1,handler(t,e){var r=t.parser,n=t.funcName;return{type:"horizBrace",mode:r.mode,label:n,isOver:n.includes("\\over"),base:e[0]}},htmlBuilder:y1,mathmlBuilder:nc});q({type:"href",names:["\\href"],numArgs:2,argTypes:["url","original"],allowedInText:!0,handler:(t,e)=>{var r=t.parser,n=e[1],a=re(e[0],"url").url;return r.settings.isTrusted({command:"\\href",url:a})?{type:"href",mode:r.mode,href:a,body:Ie(n)}:r.formatUnsupportedCmd("\\href")},htmlBuilder:(t,e)=>{var r=Pe(t.body,e,!1);return i4(t.href,[],r,e)},mathmlBuilder:(t,e)=>{var r=G0(t.body,e);return r instanceof I||(r=new I("mrow",[r])),r.setAttribute("href",t.href),r}});q({type:"href",names:["\\url"],numArgs:1,argTypes:["url"],allowedInText:!0,handler:(t,e)=>{var r=t.parser,n=re(e[0],"url").url;if(!r.settings.isTrusted({command:"\\url",url:n}))return r.formatUnsupportedCmd("\\url");for(var a=[],i=0;i<n.length;i++){var s=n[i];s==="~"&&(s="\\textasciitilde"),a.push({type:"textord",mode:"text",text:s})}var u={type:"text",mode:r.mode,font:"\\texttt",body:a};return{type:"href",mode:r.mode,href:n,body:Ie(u)}}});q({type:"hbox",names:["\\hbox"],numArgs:1,argTypes:["text"],allowedInText:!0,primitive:!0,handler(t,e){var r=t.parser;return{type:"hbox",mode:r.mode,body:Ie(e[0])}},htmlBuilder(t,e){var r=Pe(t.body,e.withFont(""),!1);return F0(r)},mathmlBuilder(t,e){return new I("mrow",i0(t.body,e.withFont("")))}});q({type:"html",names:["\\htmlClass","\\htmlId","\\htmlStyle","\\htmlData"],numArgs:2,argTypes:["raw","original"],allowedInText:!0,handler:(t,e)=>{var r=t.parser,n=t.funcName;t.token;var a=re(e[0],"raw").string,i=e[1];r.settings.strict&&Je({strict:r.settings.strict,errorCode:"htmlExtension",errorMsg:"HTML extension is disabled on strict mode",report:!0});var s,u={};switch(n){case"\\htmlClass":u.class=a,s={command:"\\htmlClass",class:a};break;case"\\htmlId":u.id=a,s={command:"\\htmlId",id:a};break;case"\\htmlStyle":u.style=a,s={command:"\\htmlStyle",style:a};break;case"\\htmlData":{for(var c="{,}",h=[],d="",p=0;p<a.length;p++)a.startsWith(c,p)?(d+=",",p+=c.length-1):a[p]===","?(h.push(d),d=""):d+=a[p];h.push(d);for(var v=0;v<h.length;v++){var b=h[v],S=b.indexOf("=");if(S<0)throw new C("\\htmlData key/value '"+b+"' missing equals sign");var A=b.slice(0,S),z=b.slice(S+1);u["data-"+A.trim()]=z}s={command:"\\htmlData",attributes:u};break}default:throw new Error("Unrecognized html command")}return r.settings.isTrusted(s)?{type:"html",mode:r.mode,attributes:u,body:Ie(i)}:r.formatUnsupportedCmd(n)},htmlBuilder:(t,e)=>{var r=Pe(t.body,e,!1),n=["enclosing"];t.attributes.class&&n.push(...t.attributes.class.trim().split(/\s+/));var a=D(n,r,e);for(var i of Object.entries(t.attributes)){var s=i[0],u=i[1];s!=="class"&&a.setAttribute(s,u)}return a},mathmlBuilder:(t,e)=>G0(t.body,e)});q({type:"htmlmathml",names:["\\html@mathml"],numArgs:2,allowedInArgument:!0,allowedInText:!0,handler:(t,e)=>{var r=t.parser;return{type:"htmlmathml",mode:r.mode,html:Ie(e[0]),mathml:Ie(e[1])}},htmlBuilder:(t,e)=>{var r=Pe(t.html,e,!1);return F0(r)},mathmlBuilder:(t,e)=>G0(t.mathml,e)});var oa=function(e){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))return{number:+e,unit:"bp"};var r=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);if(!r)throw new C("Invalid size: '"+e+"' in \\includegraphics");var n={number:+(r[1]+r[2]),unit:r[3]};if(!Ho(n))throw new C("Invalid unit: '"+n.unit+"' in \\includegraphics.");return n};q({type:"includegraphics",names:["\\includegraphics"],numArgs:1,numOptionalArgs:1,argTypes:["raw","url"],allowedInText:!1,handler:(t,e,r)=>{var n=t.parser,a={number:0,unit:"em"},i={number:.9,unit:"em"},s={number:0,unit:"em"},u="";if(r[0])for(var c=re(r[0],"raw").string,h=c.split(","),d=0;d<h.length;d++){var p=h[d].split("=");if(p.length===2){var v=p[1].trim();switch(p[0].trim()){case"alt":u=v;break;case"width":a=oa(v);break;case"height":i=oa(v);break;case"totalheight":s=oa(v);break;default:throw new C("Invalid key: '"+p[0]+"' in \\includegraphics.")}}}var b=re(e[0],"url").url;return u===""&&(u=b,u=u.replace(/^.*[\\/]/,""),u=u.substring(0,u.lastIndexOf("."))),n.settings.isTrusted({command:"\\includegraphics",url:b})?{type:"includegraphics",mode:n.mode,alt:u,width:a,height:i,totalheight:s,src:b}:n.formatUnsupportedCmd("\\includegraphics")},htmlBuilder:(t,e)=>{var r=Te(t.height,e),n=0;t.totalheight.number>0&&(n=Te(t.totalheight,e)-r);var a=0;t.width.number>0&&(a=Te(t.width,e));var i={height:N(r+n)};a>0&&(i.width=N(a)),n>0&&(i.verticalAlign=N(-n));var s=new fa(t.src,t.alt,i);return s.height=r,s.depth=n,s},mathmlBuilder:(t,e)=>{var r=new I("mglyph",[]);r.setAttribute("alt",t.alt);var n=Te(t.height,e),a=0;if(t.totalheight.number>0&&(a=Te(t.totalheight,e)-n,r.setAttribute("valign",N(-a))),r.setAttribute("height",N(n+a)),t.width.number>0){var i=Te(t.width,e);r.setAttribute("width",N(i))}return r.setAttribute("src",t.src),r}});q({type:"kern",names:["\\kern","\\mkern","\\hskip","\\mskip"],numArgs:1,argTypes:["size"],primitive:!0,allowedInText:!0,handler(t,e){var r=t.parser,n=t.funcName,a=re(e[0],"size");if(r.settings.strict){var i=n[1]==="m",s=a.value.unit==="mu";i?(s||Je({strict:r.settings.strict,errorCode:"mathVsTextUnits",errorMsg:"LaTeX's "+n+" supports only mu units, "+("not "+a.value.unit+" units"),report:!0}),r.mode!=="math"&&Je({strict:r.settings.strict,errorCode:"mathVsTextUnits",errorMsg:"LaTeX's "+n+" works only in math mode",report:!0})):s&&Je({strict:r.settings.strict,errorCode:"mathVsTextUnits",errorMsg:"LaTeX's "+n+" doesn't support mu units",report:!0})}return{type:"kern",mode:r.mode,dimension:a.value}},htmlBuilder(t,e){return Xo(t.dimension,e)},mathmlBuilder(t,e){var r=Te(t.dimension,e);return new Br(r)}});q({type:"lap",names:["\\mathllap","\\mathrlap","\\mathclap"],numArgs:1,allowedInText:!0,handler:(t,e)=>{var r=t.parser,n=t.funcName,a=e[0];return{type:"lap",mode:r.mode,alignment:n.slice(5),body:a}},htmlBuilder:(t,e)=>{var r;t.alignment==="clap"?(r=D([],[oe(t.body,e)]),r=D(["katex-inner"],[r],e)):r=D(["katex-inner"],[oe(t.body,e)]);var n=D(["katex-fix"],[]),a=D([t.alignment],[r,n],e),i=D(["katex-strut"]);return i.style.height=N(a.height+a.depth),a.depth&&(i.style.verticalAlign=N(-a.depth)),a.children.unshift(i),a=D(["katex-thinbox"],[a],e),D(["mord","katex-vbox"],[a],e)},mathmlBuilder:(t,e)=>{var r=new I("mpadded",[de(t.body,e)]);if(t.alignment!=="rlap"){var n=t.alignment==="llap"?"-1":"-0.5";r.setAttribute("lspace",n+"width")}return r.setAttribute("width","0px"),r}});q({type:"styling",names:["\\(","$"],numArgs:0,allowedInText:!0,allowedInMath:!1,handler(t,e){var r=t.funcName,n=t.parser,a=n.mode;n.switchMode("math");var i=r==="\\("?"\\)":"$",s=n.parseExpression(!1,i);return n.expect(i),n.switchMode(a),{type:"styling",mode:n.mode,style:"text",resetFont:!0,body:s}}});q({type:"text",names:["\\)","\\]"],numArgs:0,allowedInText:!0,allowedInMath:!1,handler(t,e){throw new C("Mismatched "+t.funcName)}});var Mo=(t,e)=>{switch(e.style.size){case Y.DISPLAY.size:return t.display;case Y.TEXT.size:return t.text;case Y.SCRIPT.size:return t.script;case Y.SCRIPTSCRIPT.size:return t.scriptscript;default:return t.text}};q({type:"mathchoice",names:["\\mathchoice"],numArgs:4,primitive:!0,handler:(t,e)=>{var r=t.parser;return{type:"mathchoice",mode:r.mode,display:Ie(e[0]),text:Ie(e[1]),script:Ie(e[2]),scriptscript:Ie(e[3])}},htmlBuilder:(t,e)=>{var r=Mo(t,e),n=Pe(r,e,!1);return F0(n)},mathmlBuilder:(t,e)=>{var r=Mo(t,e);return G0(r,e)}});var g1=(t,e,r,n,a,i,s)=>{t=D([],[t]);var u=r&&N0(r),c,h;if(e){var d=oe(e,n.havingStyle(a.sup()),n);h={elem:d,kern:Math.max(n.fontMetrics().bigOpSpacing1,n.fontMetrics().bigOpSpacing3-d.depth)}}if(r){var p=oe(r,n.havingStyle(a.sub()),n);c={elem:p,kern:Math.max(n.fontMetrics().bigOpSpacing2,n.fontMetrics().bigOpSpacing4-p.height)}}var v;if(h&&c){var b=n.fontMetrics().bigOpSpacing5+c.elem.height+c.elem.depth+c.kern+t.depth+s;v=ce({positionType:"bottom",positionData:b,children:[{type:"kern",size:n.fontMetrics().bigOpSpacing5},{type:"elem",elem:c.elem,marginLeft:N(-i)},{type:"kern",size:c.kern},{type:"elem",elem:t},{type:"kern",size:h.kern},{type:"elem",elem:h.elem,marginLeft:N(i)},{type:"kern",size:n.fontMetrics().bigOpSpacing5}]})}else if(c){var S=t.height-s;v=ce({positionType:"top",positionData:S,children:[{type:"kern",size:n.fontMetrics().bigOpSpacing5},{type:"elem",elem:c.elem,marginLeft:N(-i)},{type:"kern",size:c.kern},{type:"elem",elem:t}]})}else if(h){var A=t.depth+s;v=ce({positionType:"bottom",positionData:A,children:[{type:"elem",elem:t},{type:"kern",size:h.kern},{type:"elem",elem:h.elem,marginLeft:N(i)},{type:"kern",size:n.fontMetrics().bigOpSpacing5}]})}else return t;var z=[v];if(c&&i!==0&&!u){var E=D(["mspace"],[],n);E.style.marginRight=N(i),z.unshift(E)}return D(["mop","op-limits"],z,n)},b1=new Set(["\\smallint"]),w1=(t,e)=>{var r,n,a=!1,i;t.type==="supsub"?(r=t.sup,n=t.sub,i=re(t.base,"op"),a=!0):i=re(t,"op");var s=e.style,u=!1;s.size===Y.DISPLAY.size&&i.symbol&&!b1.has(i.name)&&(u=!0);var c,h;if(i.symbol){var d=u?"Size2-Regular":"Size1-Regular",p="";if((i.name==="\\oiint"||i.name==="\\oiiint")&&(p=i.name.slice(1),i.name=p==="oiint"?"\\iint":"\\iiint"),c=We(i.name,d,"math",e,["mop","op-symbol",u?"large-op":"small-op"]),h=c.italic,p.length>0){var v=Yo(p+"Size"+(u?"2":"1"),e);c=ce({positionType:"individualShift",children:[{type:"elem",elem:c,shift:0},{type:"elem",elem:v,shift:u?.08:0}]}),i.name="\\"+p,c.classes.unshift("mop"),c.italic=h}}else if(i.body){var b=Pe(i.body,e,!0);b.length===1&&b[0]instanceof $e?(c=b[0],c.classes[0]="mop"):c=D(["mop"],b,e)}else{for(var S=[],A=1;A<i.name.length;A++)S.push(Ia(i.name[A],i.mode,e));c=D(["mop"],S,e)}var z=0,E=0;if((c instanceof $e||i.name==="\\oiint"||i.name==="\\oiiint")&&!i.suppressBaseShift){var O;z=(c.height-c.depth)/2-e.fontMetrics().axisHeight,E=(O=c.italic)!=null?O:0}return a?g1(c,r,n,e,s,E,z):(z&&(c.style.position="relative",c.style.top=N(z)),c)},ac=(t,e)=>{var r;if(t.symbol)r=new I("mo",[f0(t.name,t.mode)]),b1.has(t.name)&&r.setAttribute("largeop","false");else if(t.body)r=new I("mo",i0(t.body,e));else{r=new I("mi",[new ze(t.name.slice(1))]);var n=new I("mo",[f0("\u2061","text")]);t.parentIsSupSub?r=new I("mrow",[r,n]):r=Jo([r,n])}return r},ic={"\u220F":"\\prod","\u2210":"\\coprod","\u2211":"\\sum","\u22C0":"\\bigwedge","\u22C1":"\\bigvee","\u22C2":"\\bigcap","\u22C3":"\\bigcup","\u2A00":"\\bigodot","\u2A01":"\\bigoplus","\u2A02":"\\bigotimes","\u2A04":"\\biguplus","\u2A06":"\\bigsqcup"};q({type:"op",names:["\\coprod","\\bigvee","\\bigwedge","\\biguplus","\\bigcap","\\bigcup","\\intop","\\prod","\\sum","\\bigotimes","\\bigoplus","\\bigodot","\\bigsqcup","\\smallint","\u220F","\u2210","\u2211","\u22C0","\u22C1","\u22C2","\u22C3","\u2A00","\u2A01","\u2A02","\u2A04","\u2A06"],numArgs:0,handler:(t,e)=>{var r=t.parser,n=t.funcName,a=n;return a.length===1&&(a=ic[a]),{type:"op",mode:r.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:a}},htmlBuilder:w1,mathmlBuilder:ac});q({type:"op",names:["\\mathop"],numArgs:1,primitive:!0,handler:(t,e)=>{var r=t.parser,n=e[0];return{type:"op",mode:r.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:Ie(n)}}});var oc={"\u222B":"\\int","\u222C":"\\iint","\u222D":"\\iiint","\u222E":"\\oint","\u222F":"\\oiint","\u2230":"\\oiiint"};q({type:"op",names:["\\arcsin","\\arccos","\\arctan","\\arctg","\\arcctg","\\arg","\\ch","\\cos","\\cosec","\\cosh","\\cot","\\cotg","\\coth","\\csc","\\ctg","\\cth","\\deg","\\dim","\\exp","\\hom","\\ker","\\lg","\\ln","\\log","\\sec","\\sin","\\sinh","\\sh","\\tan","\\tanh","\\tg","\\th"],numArgs:0,handler(t){var e=t.parser,r=t.funcName;return{type:"op",mode:e.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:r}}});q({type:"op",names:["\\det","\\gcd","\\inf","\\lim","\\max","\\min","\\Pr","\\sup"],numArgs:0,handler(t){var e=t.parser,r=t.funcName;return{type:"op",mode:e.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:r}}});q({type:"op",names:["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint","\u222B","\u222C","\u222D","\u222E","\u222F","\u2230"],numArgs:0,allowedInArgument:!0,handler(t){var e=t.parser,r=t.funcName,n=r;return n.length===1&&(n=oc[n]),{type:"op",mode:e.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:n}}});var x1=(t,e)=>{var r,n,a=!1,i;t.type==="supsub"?(r=t.sup,n=t.sub,i=re(t.base,"operatorname"),a=!0):i=re(t,"operatorname");var s;if(i.body.length>0){for(var u=i.body.map(p=>{var v="text"in p?p.text:void 0;return typeof v=="string"?{type:"textord",mode:p.mode,text:v}:p}),c=Pe(u,e.withFont("mathrm"),!0),h=0;h<c.length;h++){var d=c[h];d instanceof $e&&(d.text=d.text.replace(/\u2212/,"-").replace(/\u2217/,"*"))}s=D(["mop"],c,e)}else s=D(["mop"],[],e);return a?g1(s,r,n,e,e.style,0,0):s},sc=(t,e)=>{for(var r=i0(t.body,e.withFont("mathrm")),n=!0,a=0;a<r.length;a++){var i=r[a];if(!(i instanceof Br))if(i instanceof I)switch(i.type){case"mi":case"mn":case"mspace":case"mtext":break;case"mo":{var s=i.children[0];i.children.length===1&&s instanceof ze?s.text=s.text.replace(/\u2212/,"-").replace(/\u2217/,"*"):n=!1;break}default:n=!1}else n=!1}if(n){var u=r.map(d=>d.toText()).join("");r=[new ze(u)]}var c=new I("mi",r);c.setAttribute("mathvariant","normal");var h=new I("mo",[f0("\u2061","text")]);return t.parentIsSupSub?new I("mrow",[c,h]):Jo([c,h])};q({type:"operatorname",names:["\\operatorname@","\\operatornamewithlimits"],numArgs:1,handler:(t,e)=>{var r=t.parser,n=t.funcName,a=e[0];return{type:"operatorname",mode:r.mode,body:Ie(a),alwaysHandleSupSub:n==="\\operatornamewithlimits",limits:!1,parentIsSupSub:!1}},htmlBuilder:x1,mathmlBuilder:sc});m("\\operatorname","\\@ifstar\\operatornamewithlimits\\operatorname@");et({type:"ordgroup",htmlBuilder(t,e){return t.semisimple?F0(Pe(t.body,e,!1)):D(["mord"],Pe(t.body,e,!0),e)},mathmlBuilder(t,e){return G0(t.body,e,!0)}});q({type:"overline",names:["\\overline"],numArgs:1,handler(t,e){var r=t.parser,n=e[0];return{type:"overline",mode:r.mode,body:n}},htmlBuilder(t,e){var r=oe(t.body,e.havingCrampedStyle()),n=vt("overline-line",e),a=e.fontMetrics().defaultRuleThickness,i=ce({positionType:"firstBaseline",children:[{type:"elem",elem:r},{type:"kern",size:3*a},{type:"elem",elem:n},{type:"kern",size:a}]});return D(["mord","katex-overline"],[i],e)},mathmlBuilder(t,e){var r=new I("mo",[new ze("\u203E")]);r.setAttribute("stretchy","true");var n=new I("mover",[de(t.body,e),r]);return n.setAttribute("accent","true"),n}});q({type:"phantom",names:["\\phantom"],numArgs:1,allowedInText:!0,handler:(t,e)=>{var r=t.parser,n=e[0];return{type:"phantom",mode:r.mode,body:Ie(n)}},htmlBuilder:(t,e)=>{var r=Pe(t.body,e.withPhantom(),!1);return F0(r)},mathmlBuilder:(t,e)=>{var r=i0(t.body,e);return new I("mphantom",r)}});m("\\hphantom","\\smash{\\phantom{#1}}");q({type:"vphantom",names:["\\vphantom"],numArgs:1,allowedInText:!0,handler:(t,e)=>{var r=t.parser,n=e[0];return{type:"vphantom",mode:r.mode,body:n}},htmlBuilder:(t,e)=>{var r=D(["katex-inner"],[oe(t.body,e.withPhantom())]),n=D(["katex-fix"],[]);return D(["mord","rlap"],[r,n],e)},mathmlBuilder:(t,e)=>{var r=i0(Ie(t.body),e),n=new I("mphantom",r),a=new I("mpadded",[n]);return a.setAttribute("width","0px"),a}});q({type:"raisebox",names:["\\raisebox"],numArgs:2,argTypes:["size","hbox"],allowedInText:!0,handler(t,e){var r=t.parser,n=re(e[0],"size").value,a=e[1];return{type:"raisebox",mode:r.mode,dy:n,body:a}},htmlBuilder(t,e){var r=oe(t.body,e),n=Te(t.dy,e);return ce({positionType:"shift",positionData:-n,children:[{type:"elem",elem:r}]})},mathmlBuilder(t,e){var r=new I("mpadded",[de(t.body,e)]),n=t.dy.number+t.dy.unit;return r.setAttribute("voffset",n),r}});var S1=(t,e)=>{var r=t.parser;return{type:"reflectbox",mode:r.mode,body:e[0]}};q({type:"reflectbox",names:["\\reflectbox"],numArgs:1,argTypes:["hbox"],allowedInText:!0,handler:S1,htmlBuilder(t,e){return D(["mord","reflectbox"],[oe(t.body,e)],e)},mathmlBuilder(t,e){return de(t.body,e)}});q({type:"reflectbox",names:["\\mathreflectbox"],numArgs:1,argTypes:["math"],handler:S1});q({type:"internal",names:["\\relax"],numArgs:0,allowedInText:!0,allowedInArgument:!0,handler(t){var e=t.parser;return{type:"internal",mode:e.mode}}});q({type:"rule",names:["\\rule"],numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["size","size","size"],handler(t,e,r){var n=t.parser,a=r[0],i=re(e[0],"size"),s=re(e[1],"size");return{type:"rule",mode:n.mode,shift:a&&re(a,"size").value,width:i.value,height:s.value}},htmlBuilder(t,e){var r=D(["mord","katex-rule"],[],e),n=Te(t.width,e),a=Te(t.height,e),i=t.shift?Te(t.shift,e):0;return r.style.borderRightWidth=N(n),r.style.borderTopWidth=N(a),r.style.bottom=N(i),r.width=n,r.height=a+i,r.depth=-i,r.maxFontSize=a*1.125*e.sizeMultiplier,r},mathmlBuilder(t,e){var r=Te(t.width,e),n=Te(t.height,e),a=t.shift?Te(t.shift,e):0,i=e.color&&e.getColor()||"black",s=new I("mspace");s.setAttribute("mathbackground",i),s.setAttribute("width",N(r)),s.setAttribute("height",N(n));var u=new I("mpadded",[s]);return a>=0?u.setAttribute("height",N(a)):(u.setAttribute("height",N(a)),u.setAttribute("depth",N(-a))),u.setAttribute("voffset",N(a)),u}});function k1(t,e,r){for(var n=Pe(t,e,!1),a=e.sizeMultiplier/r.sizeMultiplier,i=0;i<n.length;i++){var s=n[i].classes.indexOf("katex-sizing");s<0?Array.prototype.push.apply(n[i].classes,e.sizingClasses(r)):n[i].classes[s+1]==="reset-size"+e.size&&(n[i].classes[s+1]="reset-size"+r.size),n[i].height*=a,n[i].depth*=a}return F0(n)}var Oo=["\\tiny","\\sixptsize","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"],lc=(t,e)=>{var r=e.havingSize(t.size);return k1(t.body,r,e)};q({type:"sizing",names:Oo,numArgs:0,allowedInText:!0,handler:(t,e)=>{var r=t.breakOnTokenText,n=t.funcName,a=t.parser,i=a.parseExpression(!1,r);return{type:"sizing",mode:a.mode,size:Oo.indexOf(n)+1,body:i}},htmlBuilder:lc,mathmlBuilder:(t,e)=>{var r=e.havingSize(t.size),n=i0(t.body,r),a=new I("mstyle",n);return a.setAttribute("mathsize",N(r.sizeMultiplier)),a}});q({type:"smash",names:["\\smash"],numArgs:1,numOptionalArgs:1,allowedInText:!0,handler:(t,e,r)=>{var n=t.parser,a=!1,i=!1,s=r[0]&&re(r[0],"ordgroup");if(s)for(var u,c=0;c<s.body.length;++c){var h=s.body[c];if(u=Ur(h).text,u==="t")a=!0;else if(u==="b")i=!0;else{a=!1,i=!1;break}}else a=!0,i=!0;var d=e[0];return{type:"smash",mode:n.mode,body:d,smashHeight:a,smashDepth:i}},htmlBuilder:(t,e)=>{var r=D([],[oe(t.body,e)]);if(!t.smashHeight&&!t.smashDepth)return r;if(t.smashHeight&&(r.height=0),t.smashDepth&&(r.depth=0),t.smashHeight&&t.smashDepth)return D(["mord","katex-smash"],[r],e);if(r.children)for(var n=0;n<r.children.length;n++)t.smashHeight&&(r.children[n].height=0),t.smashDepth&&(r.children[n].depth=0);var a=ce({positionType:"firstBaseline",children:[{type:"elem",elem:r}]});return D(["mord"],[a],e)},mathmlBuilder:(t,e)=>{var r=new I("mpadded",[de(t.body,e)]);return t.smashHeight&&r.setAttribute("height","0px"),t.smashDepth&&r.setAttribute("depth","0px"),r}});q({type:"sqrt",names:["\\sqrt"],numArgs:1,numOptionalArgs:1,handler(t,e,r){var n=t.parser,a=r[0],i=e[0];return{type:"sqrt",mode:n.mode,body:i,index:a}},htmlBuilder(t,e){var r=oe(t.body,e.havingCrampedStyle());r.height===0&&(r.height=e.fontMetrics().xHeight),r=yt(r,e);var n=e.fontMetrics(),a=n.defaultRuleThickness,i=a;e.style.id<Y.TEXT.id&&(i=e.fontMetrics().xHeight);var s=a+i/4,u=r.height+r.depth+s+a,c=V4(u,e),h=c.span,d=c.ruleWidth,p=c.advanceWidth,v=h.height-d;v>r.height+r.depth+s&&(s=(s+v-r.height-r.depth)/2);var b=h.height-r.height-s-d;r.style.paddingLeft=N(p);var S=ce({positionType:"firstBaseline",children:[{type:"elem",elem:r,wrapperClasses:["svg-align"]},{type:"kern",size:-(r.height+b)},{type:"elem",elem:h},{type:"kern",size:d}]});if(t.index){var A=e.havingStyle(Y.SCRIPTSCRIPT),z=oe(t.index,A,e),E=.6*(S.height-S.depth),O=ce({positionType:"shift",positionData:-E,children:[{type:"elem",elem:z}]}),F=D(["katex-root"],[O]);return D(["mord","sqrt"],[F,S],e)}else return D(["mord","sqrt"],[S],e)},mathmlBuilder(t,e){var r=t.body,n=t.index;return n?new I("mroot",[de(r,e),de(n,e)]):new I("msqrt",[de(r,e)])}});var Ta={display:Y.DISPLAY,text:Y.TEXT,script:Y.SCRIPT,scriptscript:Y.SCRIPTSCRIPT};function uc(t){return t in Ta}q({type:"styling",names:["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle"],numArgs:0,allowedInText:!0,primitive:!0,handler(t,e){var r=t.breakOnTokenText,n=t.funcName,a=t.parser,i=a.parseExpression(!0,r),s=n.slice(1,n.length-5);if(!uc(s))throw new Error("Unknown style: "+s);return{type:"styling",mode:a.mode,style:s,body:i}},htmlBuilder(t,e){var r=Ta[t.style],n=e.havingStyle(r);return t.resetFont&&(n=n.withFont("")),k1(t.body,n,e)},mathmlBuilder(t,e){var r=Ta[t.style],n=e.havingStyle(r);t.resetFont&&(n=n.withFont(""));var a=i0(t.body,n),i=new I("mstyle",a),s={display:["0","true"],text:["0","false"],script:["1","false"],scriptscript:["2","false"]},u=s[t.style];return i.setAttribute("scriptlevel",u[0]),i.setAttribute("displaystyle",u[1]),i}});var cc=function(e,r){var n=e.base;if(n)if(n.type==="op"){var a=n.limits&&(r.style.size===Y.DISPLAY.size||n.alwaysHandleSupSub);return a?w1:null}else if(n.type==="operatorname"){var i=n.alwaysHandleSupSub&&(r.style.size===Y.DISPLAY.size||n.limits);return i?x1:null}else{if(n.type==="accent")return N0(n.base)?r1:null;if(n.type==="horizBrace"){var s=!e.sub;return s===n.isOver?y1:null}else return null}else return null};et({type:"supsub",htmlBuilder(t,e){var r=cc(t,e);if(r)return r(t,e);var n=t.base,a=t.sup,i=t.sub,s=oe(n,e),u,c,h=e.fontMetrics(),d=0,p=0,v=n&&N0(n);if(a){var b=e.havingStyle(e.style.sup());u=oe(a,b,e),v||(d=s.height-b.fontMetrics().supDrop*b.sizeMultiplier/e.sizeMultiplier)}if(i){var S=e.havingStyle(e.style.sub());c=oe(i,S,e),v||(p=s.depth+S.fontMetrics().subDrop*S.sizeMultiplier/e.sizeMultiplier)}var A;e.style===Y.DISPLAY?A=h.sup1:e.style.cramped?A=h.sup3:A=h.sup2;var z=e.sizeMultiplier,E=N(.5/h.ptPerEm/z),O=null;if(c){var F=t.base&&t.base.type==="op"&&t.base.name&&(t.base.name==="\\oiint"||t.base.name==="\\oiiint");if(s instanceof $e||F){var U;O=N(-((U=s.italic)!=null?U:0))}}var G;if(u&&c){d=Math.max(d,A,u.depth+.25*h.xHeight),p=Math.max(p,h.sub2);var k=h.defaultRuleThickness,R=4*k;if(d-u.depth-(c.height-p)<R){p=R-(d-u.depth)+c.height;var B=.8*h.xHeight-(d-u.depth);B>0&&(d+=B,p-=B)}var P=[{type:"elem",elem:c,shift:p,marginRight:E,marginLeft:O},{type:"elem",elem:u,shift:-d,marginRight:E}];G=ce({positionType:"individualShift",children:P})}else if(c){p=Math.max(p,h.sub1,c.height-.8*h.xHeight);var K=[{type:"elem",elem:c,marginLeft:O,marginRight:E}];G=ce({positionType:"shift",positionData:p,children:K})}else if(u)d=Math.max(d,A,u.depth+.25*h.xHeight),G=ce({positionType:"shift",positionData:-d,children:[{type:"elem",elem:u,marginRight:E}]});else throw new Error("supsub must have either sup or sub.");var W=wa(s,"right")||"mord";return D([W],[s,D(["msupsub"],[G])],e)},mathmlBuilder(t,e){var r=!1,n,a;t.base&&t.base.type==="horizBrace"&&(a=!!t.sup,a===t.base.isOver&&(r=!0,n=t.base.isOver)),t.base&&(t.base.type==="op"||t.base.type==="operatorname")&&(t.base.parentIsSupSub=!0);var i=[de(t.base,e)];t.sub&&i.push(de(t.sub,e)),t.sup&&i.push(de(t.sup,e));var s;if(r)s=n?"mover":"munder";else if(t.sub)if(t.sup){var h=t.base;h&&h.type==="op"&&h.limits&&e.style===Y.DISPLAY||h&&h.type==="operatorname"&&h.alwaysHandleSupSub&&(e.style===Y.DISPLAY||h.limits)?s="munderover":s="msubsup"}else{var c=t.base;c&&c.type==="op"&&c.limits&&(e.style===Y.DISPLAY||c.alwaysHandleSupSub)||c&&c.type==="operatorname"&&c.alwaysHandleSupSub&&(c.limits||e.style===Y.DISPLAY)?s="munder":s="msub"}else{var u=t.base;u&&u.type==="op"&&u.limits&&(e.style===Y.DISPLAY||u.alwaysHandleSupSub)||u&&u.type==="operatorname"&&u.alwaysHandleSupSub&&(u.limits||e.style===Y.DISPLAY)?s="mover":s="msup"}return new I(s,i)}});et({type:"atom",htmlBuilder(t,e){return Ia(t.text,t.mode,e,["m"+t.family])},mathmlBuilder(t,e){var r=new I("mo",[f0(t.text,t.mode)]);if(t.family==="bin"){var n=Fa(t,e);n==="bold-italic"&&r.setAttribute("mathvariant",n)}else t.family==="punct"?r.setAttribute("separator","true"):(t.family==="open"||t.family==="close")&&r.setAttribute("stretchy","false");return r}});var A1={mi:"italic",mn:"normal",mtext:"normal"};et({type:"mathord",htmlBuilder(t,e){return Lr(t,e)},mathmlBuilder(t,e){var r=new I("mi",[f0(t.text,t.mode,e)]),n=Fa(t,e)||"italic";return n!==A1[r.type]&&r.setAttribute("mathvariant",n),r}});et({type:"textord",htmlBuilder(t,e){return Lr(t,e)},mathmlBuilder(t,e){var r=f0(t.text,t.mode,e),n=Fa(t,e)||"normal",a;return t.mode==="text"?a=new I("mtext",[r]):/[0-9]/.test(t.text)?a=new I("mn",[r]):t.text==="\\prime"?a=new I("mo",[r]):a=new I("mi",[r]),n!==A1[a.type]&&a.setAttribute("mathvariant",n),a}});var Eo=new Map([["\\nobreak","nobreak"],["\\allowbreak","allowbreak"]]),Do=new Map([[" ",{}],["\\ ",{}],["~",{className:"nobreak"}],["\\space",{}],["\\nobreakspace",{className:"nobreak"}]]);et({type:"spacing",htmlBuilder(t,e){var r=Do.get(t.text),n=Eo.get(t.text);if(r){var a=r.className||"";if(t.mode==="text"){var i=Lr(t,e);return i.classes.push(a),i}else return D(["mspace",a],[Ia(t.text,t.mode,e)],e)}else{if(n)return D(["mspace",n],[],e);throw new C('Unknown type of space "'+t.text+'"')}},mathmlBuilder(t,e){var r;if(Do.has(t.text))r=new I("mtext",[new ze("\xA0")]);else{if(Eo.has(t.text))return new I("mspace");throw new C('Unknown type of space "'+t.text+'"')}return r}});var Co=()=>{var t=new I("mtd",[]);return t.setAttribute("width","50%"),t};et({type:"tag",mathmlBuilder(t,e){var r=new I("mtable",[new I("mtr",[Co(),new I("mtd",[G0(t.body,e)]),Co(),new I("mtd",[G0(t.tag,e)])])]);return r.setAttribute("width","100%"),r}});var Io={"\\text":void 0,"\\textrm":"textrm","\\textsf":"textsf","\\texttt":"texttt","\\textnormal":"textrm"},No={"\\textbf":"textbf","\\textmd":"textmd"},fc={"\\textit":"textit","\\textup":"textup"},Bo=(t,e)=>{var r=t.font;if(r){if(Io[r])return e.withTextFontFamily(Io[r]);if(No[r])return e.withTextFontWeight(No[r]);if(r==="\\emph")return e.fontShape==="textit"?e.withTextFontShape("textup"):e.withTextFontShape("textit")}else return e;return e.withTextFontShape(fc[r])};q({type:"text",names:["\\text","\\textrm","\\textsf","\\texttt","\\textnormal","\\textbf","\\textmd","\\textit","\\textup","\\emph"],numArgs:1,argTypes:["text"],allowedInArgument:!0,allowedInText:!0,handler(t,e){var r=t.parser,n=t.funcName,a=e[0];return{type:"text",mode:r.mode,body:Ie(a),font:n}},htmlBuilder(t,e){var r=Bo(t,e),n=Pe(t.body,r,!0);return D(["mord","text"],n,r)},mathmlBuilder(t,e){var r=Bo(t,e);return G0(t.body,r)}});q({type:"underline",names:["\\underline"],numArgs:1,allowedInText:!0,handler(t,e){var r=t.parser;return{type:"underline",mode:r.mode,body:e[0]}},htmlBuilder(t,e){var r=oe(t.body,e),n=vt("underline-line",e),a=e.fontMetrics().defaultRuleThickness,i=ce({positionType:"top",positionData:r.height,children:[{type:"kern",size:a},{type:"elem",elem:n},{type:"kern",size:3*a},{type:"elem",elem:r}]});return D(["mord","katex-underline"],[i],e)},mathmlBuilder(t,e){var r=new I("mo",[new ze("\u203E")]);r.setAttribute("stretchy","true");var n=new I("munder",[de(t.body,e),r]);return n.setAttribute("accentunder","true"),n}});q({type:"vcenter",names:["\\vcenter"],numArgs:1,argTypes:["original"],allowedInText:!1,handler(t,e){var r=t.parser;return{type:"vcenter",mode:r.mode,body:e[0]}},htmlBuilder(t,e){var r=oe(t.body,e),n=e.fontMetrics().axisHeight,a=.5*(r.height-n-(r.depth+n));return ce({positionType:"shift",positionData:a,children:[{type:"elem",elem:r}]})},mathmlBuilder(t,e){var r=new I("mpadded",[de(t.body,e)],["vcenter"]);return new I("mrow",[r])}});q({type:"verb",names:["\\verb"],numArgs:0,allowedInText:!0,handler(t,e,r){throw new C("\\verb ended by end of line instead of matching delimiter")},htmlBuilder(t,e){for(var r=Fo(t),n=[],a=e.havingStyle(e.style.text()),i=0;i<r.length;i++){var s=r[i];s==="~"&&(s="\\textasciitilde"),n.push(We(s,"Typewriter-Regular",t.mode,a,["mord","texttt"]))}return D(["mord","text"].concat(a.sizingClasses(e)),Wo(n),a)},mathmlBuilder(t,e){var r=new ze(Fo(t)),n=new I("mtext",[r]);return n.setAttribute("mathvariant","monospace"),n}});var Fo=t=>t.body.replace(/ /g,t.star?"\u2423":"\xA0"),L0=Zo,T1=`[ \r
	]`,hc="\\\\[a-zA-Z@]+",mc="\\\\[^\uD800-\uDFFF]",dc="("+hc+")"+T1+"*",pc=`\\\\(
|[ \r	]+
?)[ \r	]*`,za="[\u0300-\u036F]",vc=new RegExp(za+"+$"),yc="("+T1+"+)|"+(pc+"|")+"([!-\\[\\]-\u2027\u202A-\uD7FF\uF900-\uFFFF]"+(za+"*")+"|[\uD800-\uDBFF][\uDC00-\uDFFF]"+(za+"*")+"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5"+("|"+dc)+("|"+mc+")"),Rr=class{constructor(e,r){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=e,this.settings=r,this.tokenRegex=new RegExp(yc,"g"),this.catcodes={"%":14,"~":13}}setCatcode(e,r){this.catcodes[e]=r}lex(){var e=this.input,r=this.tokenRegex.lastIndex;if(r===e.length)return new n0("EOF",new Ke(this,r,r));var n=this.tokenRegex.exec(e);if(n===null||n.index!==r)throw new C("Unexpected character: '"+e[r]+"'",new n0(e[r],new Ke(this,r,r+1)));var a=n[6]||n[3]||(n[2]?"\\ ":" ");if(this.catcodes[a]===14){var i=e.indexOf(`
`,this.tokenRegex.lastIndex);return i===-1?(this.tokenRegex.lastIndex=e.length,Je({strict:this.settings.strict,errorCode:"commentAtEnd",errorMsg:"% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)",report:!0})):this.tokenRegex.lastIndex=i+1,this.lex()}return new n0(a,new Ke(this,r,this.tokenRegex.lastIndex))}},Ma=class{constructor(e,r){e===void 0&&(e={}),r===void 0&&(r={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=r,this.builtins=e,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new C("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");var e=this.undefStack.pop();for(var r of Object.keys(e))e[r]===void 0?delete this.current[r]:this.current[r]=e[r]}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(e){return Object.prototype.hasOwnProperty.call(this.current,e)||Object.prototype.hasOwnProperty.call(this.builtins,e)}get(e){return Object.prototype.hasOwnProperty.call(this.current,e)?this.current[e]:Object.prototype.hasOwnProperty.call(this.builtins,e)?this.builtins[e]:void 0}set(e,r,n){if(n===void 0&&(n=!1),n){for(var a=0;a<this.undefStack.length;a++)delete this.undefStack[a][e];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][e]=r)}else{var i=this.undefStack[this.undefStack.length-1];i&&!Object.prototype.hasOwnProperty.call(i,e)&&(i[e]=Object.prototype.hasOwnProperty.call(this.current,e)?this.current[e]:void 0)}r==null?delete this.current[e]:this.current[e]=r}},gc=d1;m("\\noexpand",function(t){var e=t.popToken();return t.isExpandable(e.text)&&(e.noexpand=!0,e.treatAsRelax=!0),{tokens:[e],numArgs:0}});m("\\expandafter",function(t){var e=t.popToken();return t.expandOnce(!0),{tokens:[e],numArgs:0}});m("\\@firstoftwo",function(t){var e=t.consumeArgs(2);return{tokens:e[0],numArgs:0}});m("\\@secondoftwo",function(t){var e=t.consumeArgs(2);return{tokens:e[1],numArgs:0}});m("\\@ifnextchar",function(t){var e=t.consumeArgs(3);t.consumeSpaces();var r=t.future();return e[0].length===1&&e[0][0].text===r.text?{tokens:e[1],numArgs:0}:{tokens:e[2],numArgs:0}});m("\\@ifstar","\\@ifnextchar *{\\@firstoftwo{#1}}");m("\\TextOrMath",function(t){var e=t.consumeArgs(2);return t.mode==="text"?{tokens:e[0],numArgs:0}:{tokens:e[1],numArgs:0}});var Ro={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};m("\\char",function(t){var e=t.popToken(),r,n=0;if(e.text==="'")r=8,e=t.popToken();else if(e.text==='"')r=16,e=t.popToken();else if(e.text==="`")if(e=t.popToken(),e.text[0]==="\\")n=e.text.charCodeAt(1);else{if(e.text==="EOF")throw new C("\\char` missing argument");n=e.text.charCodeAt(0)}else r=10;if(r){if(n=Ro[e.text],n==null||n>=r)throw new C("Invalid base-"+r+" digit "+e.text);for(var a;(a=Ro[t.future().text])!=null&&a<r;)n*=r,n+=a,t.popToken()}return"\\@char{"+n+"}"});var ja=(t,e,r,n)=>{var a=t.consumeArg().tokens;if(a.length!==1)throw new C("\\newcommand's first argument must be a macro name");var i=a[0].text,s=t.isDefined(i);if(s&&!e)throw new C("\\newcommand{"+i+"} attempting to redefine "+(i+"; use \\renewcommand"));if(!s&&!r)throw new C("\\renewcommand{"+i+"} when command "+i+" does not yet exist; use \\newcommand");var u=0;if(a=t.consumeArg().tokens,a.length===1&&a[0].text==="["){for(var c="",h=t.expandNextToken();h.text!=="]"&&h.text!=="EOF";)c+=h.text,h=t.expandNextToken();if(!c.match(/^\s*[0-9]+\s*$/))throw new C("Invalid number of arguments: "+c);u=parseInt(c),a=t.consumeArg().tokens}return s&&n||t.macros.set(i,{tokens:a,numArgs:u}),""};m("\\newcommand",t=>ja(t,!1,!0,!1));m("\\renewcommand",t=>ja(t,!0,!1,!1));m("\\providecommand",t=>ja(t,!0,!0,!0));m("\\message",t=>{var e=t.consumeArgs(1)[0];return console.log(e.reverse().map(r=>r.text).join("")),""});m("\\errmessage",t=>{var e=t.consumeArgs(1)[0];return console.error(e.reverse().map(r=>r.text).join("")),""});m("\\show",t=>{var e=t.popToken(),r=e.text;return console.log(e,t.macros.get(r),L0[r],be.math[r],be.text[r]),""});m("\\bgroup","{");m("\\egroup","}");m("~","\\nobreakspace");m("\\lq","`");m("\\rq","'");m("\\aa","\\r a");m("\\AA","\\r A");m("\\textcopyright","\\html@mathml{\\textcircled{c}}{\\char`\xA9}");m("\\copyright","\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");m("\\textregistered","\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xAE}");m("\u212C","\\mathscr{B}");m("\u2130","\\mathscr{E}");m("\u2131","\\mathscr{F}");m("\u210B","\\mathscr{H}");m("\u2110","\\mathscr{I}");m("\u2112","\\mathscr{L}");m("\u2133","\\mathscr{M}");m("\u211B","\\mathscr{R}");m("\u212D","\\mathfrak{C}");m("\u210C","\\mathfrak{H}");m("\u2128","\\mathfrak{Z}");m("\\Bbbk","\\Bbb{k}");m("\\llap","\\mathllap{\\textrm{#1}}");m("\\rlap","\\mathrlap{\\textrm{#1}}");m("\\clap","\\mathclap{\\textrm{#1}}");m("\\mathstrut","\\vphantom{(}");m("\\underbar","\\underline{\\text{#1}}");m("\\not",'\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}');m("\\neq","\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}");m("\\ne","\\neq");m("\u2260","\\neq");m("\\notin","\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}");m("\u2209","\\notin");m("\u2258","\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}");m("\u2259","\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}");m("\u225A","\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225A}}");m("\u225B","\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225B}}");m("\u225D","\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225D}}");m("\u225E","\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225E}}");m("\u225F","\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225F}}");m("\u27C2","\\perp");m("\u203C","\\mathclose{!\\mkern-0.8mu!}");m("\u220C","\\notni");m("\u231C","\\ulcorner");m("\u231D","\\urcorner");m("\u231E","\\llcorner");m("\u231F","\\lrcorner");m("\xA9","\\copyright");m("\xAE","\\textregistered");m("\\ulcorner",'\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');m("\\urcorner",'\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');m("\\llcorner",'\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');m("\\lrcorner",'\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');m("\\vdots","{\\varvdots\\rule{0pt}{15pt}}");m("\u22EE","\\vdots");m("\\varGamma","\\mathit{\\Gamma}");m("\\varDelta","\\mathit{\\Delta}");m("\\varTheta","\\mathit{\\Theta}");m("\\varLambda","\\mathit{\\Lambda}");m("\\varXi","\\mathit{\\Xi}");m("\\varPi","\\mathit{\\Pi}");m("\\varSigma","\\mathit{\\Sigma}");m("\\varUpsilon","\\mathit{\\Upsilon}");m("\\varPhi","\\mathit{\\Phi}");m("\\varPsi","\\mathit{\\Psi}");m("\\varOmega","\\mathit{\\Omega}");m("\\substack","\\begin{subarray}{c}#1\\end{subarray}");m("\\colon","\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");m("\\boxed","\\fbox{$\\displaystyle{#1}$}");m("\\iff","\\DOTSB\\;\\Longleftrightarrow\\;");m("\\implies","\\DOTSB\\;\\Longrightarrow\\;");m("\\impliedby","\\DOTSB\\;\\Longleftarrow\\;");m("\\dddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");m("\\ddddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");var Po={",":"\\dotsc","\\not":"\\dotsb","+":"\\dotsb","=":"\\dotsb","<":"\\dotsb",">":"\\dotsb","-":"\\dotsb","*":"\\dotsb",":":"\\dotsb","\\DOTSB":"\\dotsb","\\coprod":"\\dotsb","\\bigvee":"\\dotsb","\\bigwedge":"\\dotsb","\\biguplus":"\\dotsb","\\bigcap":"\\dotsb","\\bigcup":"\\dotsb","\\prod":"\\dotsb","\\sum":"\\dotsb","\\bigotimes":"\\dotsb","\\bigoplus":"\\dotsb","\\bigodot":"\\dotsb","\\bigsqcup":"\\dotsb","\\And":"\\dotsb","\\longrightarrow":"\\dotsb","\\Longrightarrow":"\\dotsb","\\longleftarrow":"\\dotsb","\\Longleftarrow":"\\dotsb","\\longleftrightarrow":"\\dotsb","\\Longleftrightarrow":"\\dotsb","\\mapsto":"\\dotsb","\\longmapsto":"\\dotsb","\\hookrightarrow":"\\dotsb","\\doteq":"\\dotsb","\\mathbin":"\\dotsb","\\mathrel":"\\dotsb","\\relbar":"\\dotsb","\\Relbar":"\\dotsb","\\xrightarrow":"\\dotsb","\\xleftarrow":"\\dotsb","\\DOTSI":"\\dotsi","\\int":"\\dotsi","\\oint":"\\dotsi","\\iint":"\\dotsi","\\iiint":"\\dotsi","\\iiiint":"\\dotsi","\\idotsint":"\\dotsi","\\DOTSX":"\\dotsx"},bc=new Set(["bin","rel"]);m("\\dots",function(t){var e="\\dotso",r=t.expandAfterFuture().text;return r in Po?e=Po[r]:(r.slice(0,4)==="\\not"||r in be.math&&bc.has(be.math[r].group))&&(e="\\dotsb"),e});var Ha={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};m("\\dotso",function(t){var e=t.future().text;return e in Ha?"\\ldots\\,":"\\ldots"});m("\\dotsc",function(t){var e=t.future().text;return e in Ha&&e!==","?"\\ldots\\,":"\\ldots"});m("\\cdots",function(t){var e=t.future().text;return e in Ha?"\\@cdots\\,":"\\@cdots"});m("\\dotsb","\\cdots");m("\\dotsm","\\cdots");m("\\dotsi","\\!\\cdots");m("\\dotsx","\\ldots\\,");m("\\DOTSI","\\relax");m("\\DOTSB","\\relax");m("\\DOTSX","\\relax");m("\\tmspace","\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");m("\\,","\\tmspace+{3mu}{.1667em}");m("\\thinspace","\\,");m("\\>","\\mskip{4mu}");m("\\:","\\tmspace+{4mu}{.2222em}");m("\\medspace","\\:");m("\\;","\\tmspace+{5mu}{.2777em}");m("\\thickspace","\\;");m("\\!","\\tmspace-{3mu}{.1667em}");m("\\negthinspace","\\!");m("\\negmedspace","\\tmspace-{4mu}{.2222em}");m("\\negthickspace","\\tmspace-{5mu}{.277em}");m("\\enspace","\\kern.5em ");m("\\enskip","\\hskip.5em\\relax");m("\\quad","\\hskip1em\\relax");m("\\qquad","\\hskip2em\\relax");m("\\tag","\\@ifstar\\tag@literal\\tag@paren");m("\\tag@paren","\\tag@literal{({#1})}");m("\\tag@literal",t=>{if(t.macros.get("\\df@tag"))throw new C("Multiple \\tag");return"\\gdef\\df@tag{\\text{#1}}"});m("\\bmod","\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");m("\\pod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");m("\\pmod","\\pod{{\\rm mod}\\mkern6mu#1}");m("\\mod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");m("\\newline","\\\\\\relax");m("\\TeX","\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");var z1=N(S0["Main-Regular"][84][1]-.7*S0["Main-Regular"][65][1]);m("\\LaTeX","\\textrm{\\html@mathml{"+("L\\kern-.36em\\raisebox{"+z1+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{LaTeX}}");m("\\KaTeX","\\textrm{\\html@mathml{"+("K\\kern-.17em\\raisebox{"+z1+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{KaTeX}}");m("\\hspace","\\@ifstar\\@hspacer\\@hspace");m("\\@hspace","\\hskip #1\\relax");m("\\@hspacer","\\rule{0pt}{0pt}\\hskip #1\\relax");m("\\ordinarycolon",":");m("\\vcentcolon","\\mathrel{\\mathop\\ordinarycolon}");m("\\dblcolon",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');m("\\coloneqq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');m("\\Coloneqq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');m("\\coloneq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');m("\\Coloneq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');m("\\eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');m("\\Eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');m("\\eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');m("\\Eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');m("\\colonapprox",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');m("\\Colonapprox",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');m("\\colonsim",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');m("\\Colonsim",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');m("\u2237","\\dblcolon");m("\u2239","\\eqcolon");m("\u2254","\\coloneqq");m("\u2255","\\eqqcolon");m("\u2A74","\\Coloneqq");m("\\ratio","\\vcentcolon");m("\\coloncolon","\\dblcolon");m("\\colonequals","\\coloneqq");m("\\coloncolonequals","\\Coloneqq");m("\\equalscolon","\\eqqcolon");m("\\equalscoloncolon","\\Eqqcolon");m("\\colonminus","\\coloneq");m("\\coloncolonminus","\\Coloneq");m("\\minuscolon","\\eqcolon");m("\\minuscoloncolon","\\Eqcolon");m("\\coloncolonapprox","\\Colonapprox");m("\\coloncolonsim","\\Colonsim");m("\\simcolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");m("\\simcoloncolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");m("\\approxcolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");m("\\approxcoloncolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");m("\\notni","\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220C}}");m("\\limsup","\\DOTSB\\operatorname*{lim\\,sup}");m("\\liminf","\\DOTSB\\operatorname*{lim\\,inf}");m("\\injlim","\\DOTSB\\operatorname*{inj\\,lim}");m("\\projlim","\\DOTSB\\operatorname*{proj\\,lim}");m("\\varlimsup","\\DOTSB\\operatorname*{\\overline{lim}}");m("\\varliminf","\\DOTSB\\operatorname*{\\underline{lim}}");m("\\varinjlim","\\DOTSB\\operatorname*{\\underrightarrow{lim}}");m("\\varprojlim","\\DOTSB\\operatorname*{\\underleftarrow{lim}}");m("\\gvertneqq","\\html@mathml{\\@gvertneqq}{\u2269}");m("\\lvertneqq","\\html@mathml{\\@lvertneqq}{\u2268}");m("\\ngeqq","\\html@mathml{\\@ngeqq}{\u2271}");m("\\ngeqslant","\\html@mathml{\\@ngeqslant}{\u2271}");m("\\nleqq","\\html@mathml{\\@nleqq}{\u2270}");m("\\nleqslant","\\html@mathml{\\@nleqslant}{\u2270}");m("\\nshortmid","\\html@mathml{\\@nshortmid}{\u2224}");m("\\nshortparallel","\\html@mathml{\\@nshortparallel}{\u2226}");m("\\nsubseteqq","\\html@mathml{\\@nsubseteqq}{\u2288}");m("\\nsupseteqq","\\html@mathml{\\@nsupseteqq}{\u2289}");m("\\varsubsetneq","\\html@mathml{\\@varsubsetneq}{\u228A}");m("\\varsubsetneqq","\\html@mathml{\\@varsubsetneqq}{\u2ACB}");m("\\varsupsetneq","\\html@mathml{\\@varsupsetneq}{\u228B}");m("\\varsupsetneqq","\\html@mathml{\\@varsupsetneqq}{\u2ACC}");m("\\imath","\\html@mathml{\\@imath}{\u0131}");m("\\jmath","\\html@mathml{\\@jmath}{\u0237}");m("\\llbracket","\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`\u27E6}}");m("\\rrbracket","\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`\u27E7}}");m("\u27E6","\\llbracket");m("\u27E7","\\rrbracket");m("\\lBrace","\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`\u2983}}");m("\\rBrace","\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`\u2984}}");m("\u21A4","\\mapsfrom");m("\\mapsfrom","\\html@mathml{\\mathrel{\\mathreflectbox{\\mapsto}}}{\\mathrel{\\char`\u21A4}}");m("\u2983","\\lBrace");m("\u2984","\\rBrace");m("\\minuso","\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`\u29B5}}");m("\u29B5","\\minuso");m("\\darr","\\downarrow");m("\\dArr","\\Downarrow");m("\\Darr","\\Downarrow");m("\\lang","\\langle");m("\\rang","\\rangle");m("\\uarr","\\uparrow");m("\\uArr","\\Uparrow");m("\\Uarr","\\Uparrow");m("\\N","\\mathbb{N}");m("\\R","\\mathbb{R}");m("\\Z","\\mathbb{Z}");m("\\alef","\\aleph");m("\\alefsym","\\aleph");m("\\Alpha","\\mathrm{A}");m("\\Beta","\\mathrm{B}");m("\\bull","\\bullet");m("\\Chi","\\mathrm{X}");m("\\clubs","\\clubsuit");m("\\cnums","\\mathbb{C}");m("\\Complex","\\mathbb{C}");m("\\Dagger","\\ddagger");m("\\diamonds","\\diamondsuit");m("\\empty","\\emptyset");m("\\Epsilon","\\mathrm{E}");m("\\Eta","\\mathrm{H}");m("\\exist","\\exists");m("\\harr","\\leftrightarrow");m("\\hArr","\\Leftrightarrow");m("\\Harr","\\Leftrightarrow");m("\\hearts","\\heartsuit");m("\\image","\\Im");m("\\infin","\\infty");m("\\Iota","\\mathrm{I}");m("\\isin","\\in");m("\\Kappa","\\mathrm{K}");m("\\larr","\\leftarrow");m("\\lArr","\\Leftarrow");m("\\Larr","\\Leftarrow");m("\\lrarr","\\leftrightarrow");m("\\lrArr","\\Leftrightarrow");m("\\Lrarr","\\Leftrightarrow");m("\\Mu","\\mathrm{M}");m("\\natnums","\\mathbb{N}");m("\\Nu","\\mathrm{N}");m("\\Omicron","\\mathrm{O}");m("\\plusmn","\\pm");m("\\rarr","\\rightarrow");m("\\rArr","\\Rightarrow");m("\\Rarr","\\Rightarrow");m("\\real","\\Re");m("\\reals","\\mathbb{R}");m("\\Reals","\\mathbb{R}");m("\\Rho","\\mathrm{P}");m("\\sdot","\\cdot");m("\\sect","\\S");m("\\spades","\\spadesuit");m("\\sub","\\subset");m("\\sube","\\subseteq");m("\\supe","\\supseteq");m("\\Tau","\\mathrm{T}");m("\\thetasym","\\vartheta");m("\\weierp","\\wp");m("\\Zeta","\\mathrm{Z}");m("\\argmin","\\DOTSB\\operatorname*{arg\\,min}");m("\\argmax","\\DOTSB\\operatorname*{arg\\,max}");m("\\plim","\\DOTSB\\mathop{\\operatorname{plim}}\\limits");m("\\bra","\\mathinner{\\langle{#1}|}");m("\\ket","\\mathinner{|{#1}\\rangle}");m("\\braket","\\mathinner{\\langle{#1}\\rangle}");m("\\Bra","\\left\\langle#1\\right|");m("\\Ket","\\left|#1\\right\\rangle");var M1=t=>e=>{var r=e.consumeArg().tokens,n=e.consumeArg().tokens,a=e.consumeArg().tokens,i=e.consumeArg().tokens,s=e.macros.get("|"),u=e.macros.get("\\|");e.macros.beginGroup();var c=p=>v=>{t&&(v.macros.set("|",s),a.length&&v.macros.set("\\|",u));var b=p;if(!p&&a.length){var S=v.future();S.text==="|"&&(v.popToken(),b=!0)}return{tokens:b?a:n,numArgs:0}};e.macros.set("|",c(!1)),a.length&&e.macros.set("\\|",c(!0));var h=e.consumeArg().tokens,d=e.expandTokens([...i,...h,...r]);return e.macros.endGroup(),{tokens:d.reverse(),numArgs:0}};m("\\bra@ket",M1(!1));m("\\bra@set",M1(!0));m("\\Braket","\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");m("\\Set","\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");m("\\set","\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");m("\\angln","{\\angl n}");m("\\blue","\\textcolor{##6495ed}{#1}");m("\\orange","\\textcolor{##ffa500}{#1}");m("\\pink","\\textcolor{##ff00af}{#1}");m("\\red","\\textcolor{##df0030}{#1}");m("\\green","\\textcolor{##28ae7b}{#1}");m("\\gray","\\textcolor{gray}{#1}");m("\\purple","\\textcolor{##9d38bd}{#1}");m("\\blueA","\\textcolor{##ccfaff}{#1}");m("\\blueB","\\textcolor{##80f6ff}{#1}");m("\\blueC","\\textcolor{##63d9ea}{#1}");m("\\blueD","\\textcolor{##11accd}{#1}");m("\\blueE","\\textcolor{##0c7f99}{#1}");m("\\tealA","\\textcolor{##94fff5}{#1}");m("\\tealB","\\textcolor{##26edd5}{#1}");m("\\tealC","\\textcolor{##01d1c1}{#1}");m("\\tealD","\\textcolor{##01a995}{#1}");m("\\tealE","\\textcolor{##208170}{#1}");m("\\greenA","\\textcolor{##b6ffb0}{#1}");m("\\greenB","\\textcolor{##8af281}{#1}");m("\\greenC","\\textcolor{##74cf70}{#1}");m("\\greenD","\\textcolor{##1fab54}{#1}");m("\\greenE","\\textcolor{##0d923f}{#1}");m("\\goldA","\\textcolor{##ffd0a9}{#1}");m("\\goldB","\\textcolor{##ffbb71}{#1}");m("\\goldC","\\textcolor{##ff9c39}{#1}");m("\\goldD","\\textcolor{##e07d10}{#1}");m("\\goldE","\\textcolor{##a75a05}{#1}");m("\\redA","\\textcolor{##fca9a9}{#1}");m("\\redB","\\textcolor{##ff8482}{#1}");m("\\redC","\\textcolor{##f9685d}{#1}");m("\\redD","\\textcolor{##e84d39}{#1}");m("\\redE","\\textcolor{##bc2612}{#1}");m("\\maroonA","\\textcolor{##ffbde0}{#1}");m("\\maroonB","\\textcolor{##ff92c6}{#1}");m("\\maroonC","\\textcolor{##ed5fa6}{#1}");m("\\maroonD","\\textcolor{##ca337c}{#1}");m("\\maroonE","\\textcolor{##9e034e}{#1}");m("\\purpleA","\\textcolor{##ddd7ff}{#1}");m("\\purpleB","\\textcolor{##c6b9fc}{#1}");m("\\purpleC","\\textcolor{##aa87ff}{#1}");m("\\purpleD","\\textcolor{##7854ab}{#1}");m("\\purpleE","\\textcolor{##543b78}{#1}");m("\\mintA","\\textcolor{##f5f9e8}{#1}");m("\\mintB","\\textcolor{##edf2df}{#1}");m("\\mintC","\\textcolor{##e0e5cc}{#1}");m("\\grayA","\\textcolor{##f6f7f7}{#1}");m("\\grayB","\\textcolor{##f0f1f2}{#1}");m("\\grayC","\\textcolor{##e3e5e6}{#1}");m("\\grayD","\\textcolor{##d6d8da}{#1}");m("\\grayE","\\textcolor{##babec2}{#1}");m("\\grayF","\\textcolor{##888d93}{#1}");m("\\grayG","\\textcolor{##626569}{#1}");m("\\grayH","\\textcolor{##3b3e40}{#1}");m("\\grayI","\\textcolor{##21242c}{#1}");m("\\kaBlue","\\textcolor{##314453}{#1}");m("\\kaGreen","\\textcolor{##71B307}{#1}");var O1={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0},Oa=class{constructor(e,r,n){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=r,this.expansionCount=0,this.feed(e),this.macros=new Ma(gc,r.macros),this.mode=n,this.stack=[]}feed(e){this.lexer=new Rr(e,this.settings)}switchMode(e){this.mode=e}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(e){this.stack.push(e)}pushTokens(e){this.stack.push(...e)}scanArgument(e){var r,n,a;if(e){if(this.consumeSpaces(),this.future().text!=="[")return null;r=this.popToken();var i=this.consumeArg(["]"]);a=i.tokens,n=i.end}else{var s=this.consumeArg();a=s.tokens,r=s.start,n=s.end}return this.pushToken(new n0("EOF",n.loc)),this.pushTokens(a),new n0("",Ke.range(r,n))}consumeSpaces(){for(;;){var e=this.future();if(e.text===" ")this.stack.pop();else break}}consumeArg(e){var r=[],n=e&&e.length>0;n||this.consumeSpaces();var a=this.future(),i,s=0,u=0;do{if(i=this.popToken(),r.push(i),i.text==="{")++s;else if(i.text==="}"){if(--s,s===-1)throw new C("Extra }",i)}else if(i.text==="EOF")throw new C("Unexpected end of input in a macro argument, expected '"+(e&&n?e[u]:"}")+"'",i);if(e&&n)if((s===0||s===1&&e[u]==="{")&&i.text===e[u]){if(++u,u===e.length){r.splice(-u,u);break}}else u=0}while(s!==0||n);return a.text==="{"&&r[r.length-1].text==="}"&&(r.pop(),r.shift()),r.reverse(),{tokens:r,start:a,end:i}}consumeArgs(e,r){if(r){if(r.length!==e+1)throw new C("The length of delimiters doesn't match the number of args!");for(var n=r[0],a=0;a<n.length;a++){var i=this.popToken();if(n[a]!==i.text)throw new C("Use of the macro doesn't match its definition",i)}}for(var s=[],u=0;u<e;u++)s.push(this.consumeArg(r&&r[u+1]).tokens);return s}countExpansion(e){if(this.expansionCount+=e,this.expansionCount>this.settings.maxExpand)throw new C("Too many expansions: infinite loop or need to increase maxExpand setting")}expandOnce(e){var r=this.popToken(),n=r.text,a=r.noexpand?null:this._getExpansion(n);if(a==null||e&&a.unexpandable){if(e&&a==null&&n[0]==="\\"&&!this.isDefined(n))throw new C("Undefined control sequence: "+n);return this.pushToken(r),!1}this.countExpansion(1);var i=a.tokens,s=this.consumeArgs(a.numArgs,a.delimiters);if(a.numArgs){i=i.slice();for(var u=i.length-1;u>=0;--u){var c=i[u];if(c.text==="#"){if(u===0)throw new C("Incomplete placeholder at end of macro body",c);if(c=i[--u],c.text==="#")i.splice(u+1,1);else if(/^[1-9]$/.test(c.text))i.splice(u,2,...s[+c.text-1]);else throw new C("Not a valid argument number",c)}}}return this.pushTokens(i),i.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){var e=this.stack.pop();return e.treatAsRelax&&(e.text="\\relax"),e}}expandMacro(e){return this.macros.has(e)?this.expandTokens([new n0(e)]):void 0}expandTokens(e){var r=[],n=this.stack.length;for(this.pushTokens(e);this.stack.length>n;)if(this.expandOnce(!0)===!1){var a=this.stack.pop();a.treatAsRelax&&(a.noexpand=!1,a.treatAsRelax=!1),r.push(a)}return this.countExpansion(r.length),r}expandMacroAsText(e){var r=this.expandMacro(e);return r&&r.map(n=>n.text).join("")}_getExpansion(e){var r=this.macros.get(e);if(r==null)return r;if(e.length===1){var n=this.lexer.catcodes[e];if(n!=null&&n!==13)return}var a=typeof r=="function"?r(this):r;if(typeof a=="string"){var i=0;if(a.includes("#"))for(var s=a.replace(/##/g,"");s.includes("#"+(i+1));)++i;for(var u=new Rr(a,this.settings),c=[],h=u.lex();h.text!=="EOF";)c.push(h),h=u.lex();c.reverse();var d={tokens:c,numArgs:i};return d}return a}isDefined(e){return this.macros.has(e)||Object.prototype.hasOwnProperty.call(L0,e)||Object.prototype.hasOwnProperty.call(be.math,e)||Object.prototype.hasOwnProperty.call(be.text,e)||Object.prototype.hasOwnProperty.call(O1,e)}isExpandable(e){var r=this.macros.get(e);return r!=null?typeof r=="string"||typeof r=="function"||!r.unexpandable:Object.prototype.hasOwnProperty.call(L0,e)&&!L0[e].primitive}},qo=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,Er=Object.freeze({"\u208A":"+","\u208B":"-","\u208C":"=","\u208D":"(","\u208E":")","\u2080":"0","\u2081":"1","\u2082":"2","\u2083":"3","\u2084":"4","\u2085":"5","\u2086":"6","\u2087":"7","\u2088":"8","\u2089":"9","\u2090":"a","\u2091":"e","\u2095":"h","\u1D62":"i","\u2C7C":"j","\u2096":"k","\u2097":"l","\u2098":"m","\u2099":"n","\u2092":"o","\u209A":"p","\u1D63":"r","\u209B":"s","\u209C":"t","\u1D64":"u","\u1D65":"v","\u2093":"x","\u1D66":"\u03B2","\u1D67":"\u03B3","\u1D68":"\u03C1","\u1D69":"\u03D5","\u1D6A":"\u03C7","\u207A":"+","\u207B":"-","\u207C":"=","\u207D":"(","\u207E":")","\u2070":"0","\xB9":"1","\xB2":"2","\xB3":"3","\u2074":"4","\u2075":"5","\u2076":"6","\u2077":"7","\u2078":"8","\u2079":"9","\u1D2C":"A","\u1D2E":"B","\u1D30":"D","\u1D31":"E","\u1D33":"G","\u1D34":"H","\u1D35":"I","\u1D36":"J","\u1D37":"K","\u1D38":"L","\u1D39":"M","\u1D3A":"N","\u1D3C":"O","\u1D3E":"P","\u1D3F":"R","\u1D40":"T","\u1D41":"U","\u2C7D":"V","\u1D42":"W","\u1D43":"a","\u1D47":"b","\u1D9C":"c","\u1D48":"d","\u1D49":"e","\u1DA0":"f","\u1D4D":"g",\u02B0:"h","\u2071":"i",\u02B2:"j","\u1D4F":"k",\u02E1:"l","\u1D50":"m",\u207F:"n","\u1D52":"o","\u1D56":"p",\u02B3:"r",\u02E2:"s","\u1D57":"t","\u1D58":"u","\u1D5B":"v",\u02B7:"w",\u02E3:"x",\u02B8:"y","\u1DBB":"z","\u1D5D":"\u03B2","\u1D5E":"\u03B3","\u1D5F":"\u03B4","\u1D60":"\u03D5","\u1D61":"\u03C7","\u1DBF":"\u03B8"}),sa={"\u0301":{text:"\\'",math:"\\acute"},"\u0300":{text:"\\`",math:"\\grave"},"\u0308":{text:'\\"',math:"\\ddot"},"\u0303":{text:"\\~",math:"\\tilde"},"\u0304":{text:"\\=",math:"\\bar"},"\u0306":{text:"\\u",math:"\\breve"},"\u030C":{text:"\\v",math:"\\check"},"\u0302":{text:"\\^",math:"\\hat"},"\u0307":{text:"\\.",math:"\\dot"},"\u030A":{text:"\\r",math:"\\mathring"},"\u030B":{text:"\\H"},"\u0327":{text:"\\c"}},Lo={\u00E1:"a\u0301",\u00E0:"a\u0300",\u00E4:"a\u0308",\u01DF:"a\u0308\u0304",\u00E3:"a\u0303",\u0101:"a\u0304",\u0103:"a\u0306",\u1EAF:"a\u0306\u0301",\u1EB1:"a\u0306\u0300",\u1EB5:"a\u0306\u0303",\u01CE:"a\u030C",\u00E2:"a\u0302",\u1EA5:"a\u0302\u0301",\u1EA7:"a\u0302\u0300",\u1EAB:"a\u0302\u0303",\u0227:"a\u0307",\u01E1:"a\u0307\u0304",\u00E5:"a\u030A",\u01FB:"a\u030A\u0301",\u1E03:"b\u0307",\u0107:"c\u0301",\u1E09:"c\u0327\u0301",\u010D:"c\u030C",\u0109:"c\u0302",\u010B:"c\u0307",\u00E7:"c\u0327",\u010F:"d\u030C",\u1E0B:"d\u0307",\u1E11:"d\u0327",\u00E9:"e\u0301",\u00E8:"e\u0300",\u00EB:"e\u0308",\u1EBD:"e\u0303",\u0113:"e\u0304",\u1E17:"e\u0304\u0301",\u1E15:"e\u0304\u0300",\u0115:"e\u0306",\u1E1D:"e\u0327\u0306",\u011B:"e\u030C",\u00EA:"e\u0302",\u1EBF:"e\u0302\u0301",\u1EC1:"e\u0302\u0300",\u1EC5:"e\u0302\u0303",\u0117:"e\u0307",\u0229:"e\u0327",\u1E1F:"f\u0307",\u01F5:"g\u0301",\u1E21:"g\u0304",\u011F:"g\u0306",\u01E7:"g\u030C",\u011D:"g\u0302",\u0121:"g\u0307",\u0123:"g\u0327",\u1E27:"h\u0308",\u021F:"h\u030C",\u0125:"h\u0302",\u1E23:"h\u0307",\u1E29:"h\u0327",\u00ED:"i\u0301",\u00EC:"i\u0300",\u00EF:"i\u0308",\u1E2F:"i\u0308\u0301",\u0129:"i\u0303",\u012B:"i\u0304",\u012D:"i\u0306",\u01D0:"i\u030C",\u00EE:"i\u0302",\u01F0:"j\u030C",\u0135:"j\u0302",\u1E31:"k\u0301",\u01E9:"k\u030C",\u0137:"k\u0327",\u013A:"l\u0301",\u013E:"l\u030C",\u013C:"l\u0327",\u1E3F:"m\u0301",\u1E41:"m\u0307",\u0144:"n\u0301",\u01F9:"n\u0300",\u00F1:"n\u0303",\u0148:"n\u030C",\u1E45:"n\u0307",\u0146:"n\u0327",\u00F3:"o\u0301",\u00F2:"o\u0300",\u00F6:"o\u0308",\u022B:"o\u0308\u0304",\u00F5:"o\u0303",\u1E4D:"o\u0303\u0301",\u1E4F:"o\u0303\u0308",\u022D:"o\u0303\u0304",\u014D:"o\u0304",\u1E53:"o\u0304\u0301",\u1E51:"o\u0304\u0300",\u014F:"o\u0306",\u01D2:"o\u030C",\u00F4:"o\u0302",\u1ED1:"o\u0302\u0301",\u1ED3:"o\u0302\u0300",\u1ED7:"o\u0302\u0303",\u022F:"o\u0307",\u0231:"o\u0307\u0304",\u0151:"o\u030B",\u1E55:"p\u0301",\u1E57:"p\u0307",\u0155:"r\u0301",\u0159:"r\u030C",\u1E59:"r\u0307",\u0157:"r\u0327",\u015B:"s\u0301",\u1E65:"s\u0301\u0307",\u0161:"s\u030C",\u1E67:"s\u030C\u0307",\u015D:"s\u0302",\u1E61:"s\u0307",\u015F:"s\u0327",\u1E97:"t\u0308",\u0165:"t\u030C",\u1E6B:"t\u0307",\u0163:"t\u0327",\u00FA:"u\u0301",\u00F9:"u\u0300",\u00FC:"u\u0308",\u01D8:"u\u0308\u0301",\u01DC:"u\u0308\u0300",\u01D6:"u\u0308\u0304",\u01DA:"u\u0308\u030C",\u0169:"u\u0303",\u1E79:"u\u0303\u0301",\u016B:"u\u0304",\u1E7B:"u\u0304\u0308",\u016D:"u\u0306",\u01D4:"u\u030C",\u00FB:"u\u0302",\u016F:"u\u030A",\u0171:"u\u030B",\u1E7D:"v\u0303",\u1E83:"w\u0301",\u1E81:"w\u0300",\u1E85:"w\u0308",\u0175:"w\u0302",\u1E87:"w\u0307",\u1E98:"w\u030A",\u1E8D:"x\u0308",\u1E8B:"x\u0307",\u00FD:"y\u0301",\u1EF3:"y\u0300",\u00FF:"y\u0308",\u1EF9:"y\u0303",\u0233:"y\u0304",\u0177:"y\u0302",\u1E8F:"y\u0307",\u1E99:"y\u030A",\u017A:"z\u0301",\u017E:"z\u030C",\u1E91:"z\u0302",\u017C:"z\u0307",\u00C1:"A\u0301",\u00C0:"A\u0300",\u00C4:"A\u0308",\u01DE:"A\u0308\u0304",\u00C3:"A\u0303",\u0100:"A\u0304",\u0102:"A\u0306",\u1EAE:"A\u0306\u0301",\u1EB0:"A\u0306\u0300",\u1EB4:"A\u0306\u0303",\u01CD:"A\u030C",\u00C2:"A\u0302",\u1EA4:"A\u0302\u0301",\u1EA6:"A\u0302\u0300",\u1EAA:"A\u0302\u0303",\u0226:"A\u0307",\u01E0:"A\u0307\u0304",\u00C5:"A\u030A",\u01FA:"A\u030A\u0301",\u1E02:"B\u0307",\u0106:"C\u0301",\u1E08:"C\u0327\u0301",\u010C:"C\u030C",\u0108:"C\u0302",\u010A:"C\u0307",\u00C7:"C\u0327",\u010E:"D\u030C",\u1E0A:"D\u0307",\u1E10:"D\u0327",\u00C9:"E\u0301",\u00C8:"E\u0300",\u00CB:"E\u0308",\u1EBC:"E\u0303",\u0112:"E\u0304",\u1E16:"E\u0304\u0301",\u1E14:"E\u0304\u0300",\u0114:"E\u0306",\u1E1C:"E\u0327\u0306",\u011A:"E\u030C",\u00CA:"E\u0302",\u1EBE:"E\u0302\u0301",\u1EC0:"E\u0302\u0300",\u1EC4:"E\u0302\u0303",\u0116:"E\u0307",\u0228:"E\u0327",\u1E1E:"F\u0307",\u01F4:"G\u0301",\u1E20:"G\u0304",\u011E:"G\u0306",\u01E6:"G\u030C",\u011C:"G\u0302",\u0120:"G\u0307",\u0122:"G\u0327",\u1E26:"H\u0308",\u021E:"H\u030C",\u0124:"H\u0302",\u1E22:"H\u0307",\u1E28:"H\u0327",\u00CD:"I\u0301",\u00CC:"I\u0300",\u00CF:"I\u0308",\u1E2E:"I\u0308\u0301",\u0128:"I\u0303",\u012A:"I\u0304",\u012C:"I\u0306",\u01CF:"I\u030C",\u00CE:"I\u0302",\u0130:"I\u0307",\u0134:"J\u0302",\u1E30:"K\u0301",\u01E8:"K\u030C",\u0136:"K\u0327",\u0139:"L\u0301",\u013D:"L\u030C",\u013B:"L\u0327",\u1E3E:"M\u0301",\u1E40:"M\u0307",\u0143:"N\u0301",\u01F8:"N\u0300",\u00D1:"N\u0303",\u0147:"N\u030C",\u1E44:"N\u0307",\u0145:"N\u0327",\u00D3:"O\u0301",\u00D2:"O\u0300",\u00D6:"O\u0308",\u022A:"O\u0308\u0304",\u00D5:"O\u0303",\u1E4C:"O\u0303\u0301",\u1E4E:"O\u0303\u0308",\u022C:"O\u0303\u0304",\u014C:"O\u0304",\u1E52:"O\u0304\u0301",\u1E50:"O\u0304\u0300",\u014E:"O\u0306",\u01D1:"O\u030C",\u00D4:"O\u0302",\u1ED0:"O\u0302\u0301",\u1ED2:"O\u0302\u0300",\u1ED6:"O\u0302\u0303",\u022E:"O\u0307",\u0230:"O\u0307\u0304",\u0150:"O\u030B",\u1E54:"P\u0301",\u1E56:"P\u0307",\u0154:"R\u0301",\u0158:"R\u030C",\u1E58:"R\u0307",\u0156:"R\u0327",\u015A:"S\u0301",\u1E64:"S\u0301\u0307",\u0160:"S\u030C",\u1E66:"S\u030C\u0307",\u015C:"S\u0302",\u1E60:"S\u0307",\u015E:"S\u0327",\u0164:"T\u030C",\u1E6A:"T\u0307",\u0162:"T\u0327",\u00DA:"U\u0301",\u00D9:"U\u0300",\u00DC:"U\u0308",\u01D7:"U\u0308\u0301",\u01DB:"U\u0308\u0300",\u01D5:"U\u0308\u0304",\u01D9:"U\u0308\u030C",\u0168:"U\u0303",\u1E78:"U\u0303\u0301",\u016A:"U\u0304",\u1E7A:"U\u0304\u0308",\u016C:"U\u0306",\u01D3:"U\u030C",\u00DB:"U\u0302",\u016E:"U\u030A",\u0170:"U\u030B",\u1E7C:"V\u0303",\u1E82:"W\u0301",\u1E80:"W\u0300",\u1E84:"W\u0308",\u0174:"W\u0302",\u1E86:"W\u0307",\u1E8C:"X\u0308",\u1E8A:"X\u0307",\u00DD:"Y\u0301",\u1EF2:"Y\u0300",\u0178:"Y\u0308",\u1EF8:"Y\u0303",\u0232:"Y\u0304",\u0176:"Y\u0302",\u1E8E:"Y\u0307",\u0179:"Z\u0301",\u017D:"Z\u030C",\u1E90:"Z\u0302",\u017B:"Z\u0307",\u03AC:"\u03B1\u0301",\u1F70:"\u03B1\u0300",\u1FB1:"\u03B1\u0304",\u1FB0:"\u03B1\u0306",\u03AD:"\u03B5\u0301",\u1F72:"\u03B5\u0300",\u03AE:"\u03B7\u0301",\u1F74:"\u03B7\u0300",\u03AF:"\u03B9\u0301",\u1F76:"\u03B9\u0300",\u03CA:"\u03B9\u0308",\u0390:"\u03B9\u0308\u0301",\u1FD2:"\u03B9\u0308\u0300",\u1FD1:"\u03B9\u0304",\u1FD0:"\u03B9\u0306",\u03CC:"\u03BF\u0301",\u1F78:"\u03BF\u0300",\u03CD:"\u03C5\u0301",\u1F7A:"\u03C5\u0300",\u03CB:"\u03C5\u0308",\u03B0:"\u03C5\u0308\u0301",\u1FE2:"\u03C5\u0308\u0300",\u1FE1:"\u03C5\u0304",\u1FE0:"\u03C5\u0306",\u03CE:"\u03C9\u0301",\u1F7C:"\u03C9\u0300",\u038E:"\u03A5\u0301",\u1FEA:"\u03A5\u0300",\u03AB:"\u03A5\u0308",\u1FE9:"\u03A5\u0304",\u1FE8:"\u03A5\u0306",\u038F:"\u03A9\u0301",\u1FFA:"\u03A9\u0300"},Pr=class t{constructor(e,r){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode="math",this.gullet=new Oa(e,r,this.mode),this.settings=r,this.leftrightDepth=0,this.nextToken=null}expect(e,r){if(r===void 0&&(r=!0),this.fetch().text!==e)throw new C("Expected '"+e+"', got '"+this.fetch().text+"'",this.fetch());r&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken==null&&(this.nextToken=this.gullet.expandNextToken()),this.nextToken}switchMode(e){this.mode=e,this.gullet.switchMode(e)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set("\\color","\\textcolor");try{var e=this.parseExpression(!1);return this.expect("EOF"),this.settings.globalGroup||this.gullet.endGroup(),e}finally{this.gullet.endGroups()}}subparse(e){var r=this.nextToken;this.consume(),this.gullet.pushToken(new n0("}")),this.gullet.pushTokens(e);var n=this.parseExpression(!1);return this.expect("}"),this.nextToken=r,n}parseExpression(e,r){for(var n=[];;){this.mode==="math"&&this.consumeSpaces();var a=this.fetch();if(t.endOfExpression.has(a.text)||r&&a.text===r||e&&L0[a.text]&&L0[a.text].infix)break;var i=this.parseAtom(r);if(i){if(i.type==="internal")continue}else break;n.push(i)}return this.mode==="text"&&this.formLigatures(n),this.handleInfixNodes(n)}handleInfixNodes(e){for(var r=-1,n,a=0;a<e.length;a++){var i=e[a];if(i.type==="infix"){if(r!==-1)throw new C("only one infix operator per group",i.token);r=a,n=i.replaceWith}}if(r!==-1&&n){var s,u,c=e.slice(0,r),h=e.slice(r+1);c.length===1&&c[0].type==="ordgroup"?s=c[0]:s={type:"ordgroup",mode:this.mode,body:c},h.length===1&&h[0].type==="ordgroup"?u=h[0]:u={type:"ordgroup",mode:this.mode,body:h};var d;return n==="\\\\abovefrac"?d=this.callFunction(n,[s,e[r],u],[]):d=this.callFunction(n,[s,u],[]),[d]}else return e}handleSupSubscript(e){var r=this.fetch(),n=r.text;this.consume(),this.consumeSpaces();var a;do{var i;a=this.parseGroup(e)}while(((i=a)==null?void 0:i.type)==="internal");if(!a)throw new C("Expected group after '"+n+"'",r);return a}formatUnsupportedCmd(e){for(var r=[],n=0;n<e.length;n++)r.push({type:"textord",mode:"text",text:e[n]});var a={type:"text",mode:this.mode,body:r},i={type:"color",mode:this.mode,color:this.settings.errorColor,body:[a]};return i}parseAtom(e){var r=this.parseGroup("atom",e);if(r?.type==="internal"||this.mode==="text")return r;for(var n,a;;){this.consumeSpaces();var i=this.fetch();if(i.text==="\\limits"||i.text==="\\nolimits"){if(r&&r.type==="op")r.limits=i.text==="\\limits",r.alwaysHandleSupSub=!0;else if(r&&r.type==="operatorname")r.alwaysHandleSupSub&&(r.limits=i.text==="\\limits");else throw new C("Limit controls must follow a math operator",i);this.consume()}else if(i.text==="^"){if(n)throw new C("Double superscript",i);n=this.handleSupSubscript("superscript")}else if(i.text==="_"){if(a)throw new C("Double subscript",i);a=this.handleSupSubscript("subscript")}else if(i.text==="'"){if(n)throw new C("Double superscript",i);var s={type:"textord",mode:this.mode,text:"\\prime"},u=[s];for(this.consume();this.fetch().text==="'";)u.push(s),this.consume();this.fetch().text==="^"&&u.push(this.handleSupSubscript("superscript")),n={type:"ordgroup",mode:this.mode,body:u}}else if(Er[i.text]){var c=qo.test(i.text),h=[];for(h.push(new n0(Er[i.text])),this.consume();;){var d=this.fetch().text;if(!Er[d]||qo.test(d)!==c)break;h.unshift(new n0(Er[d])),this.consume()}var p=this.subparse(h);c?a={type:"ordgroup",mode:"math",body:p}:n={type:"ordgroup",mode:"math",body:p}}else break}return n&&a?{type:"supsub",mode:this.mode,base:r,sup:n,sub:a}:n?{type:"supsub",mode:this.mode,base:r,sup:n}:a?{type:"supsub",mode:this.mode,base:r,sub:a}:r}parseFunction(e,r){var n=this.fetch(),a=n.text,i=L0[a];if(!i)return null;if(this.consume(),r&&r!=="atom"&&!i.allowedInArgument)throw new C("Got function '"+a+"' with no arguments"+(r?" as "+r:""),n);if(this.mode==="text"&&!i.allowedInText)throw new C("Can't use function '"+a+"' in text mode",n);if(this.mode==="math"&&i.allowedInMath===!1)throw new C("Can't use function '"+a+"' in math mode",n);var s=this.parseArguments(a,i),u=s.args,c=s.optArgs;return this.callFunction(a,u,c,n,e)}callFunction(e,r,n,a,i){var s={funcName:e,parser:this,token:a,breakOnTokenText:i},u=L0[e];if(u&&u.handler)return u.handler(s,r,n);throw new C("No function handler for "+e)}parseArguments(e,r){var n,a=(n=r.numOptionalArgs)!=null?n:0,i=r.numArgs+a;if(i===0)return{args:[],optArgs:[]};for(var s=[],u=[],c=0;c<i;c++){var h,d=(h=r.argTypes)==null?void 0:h[c],p=c<a;("primitive"in r&&r.primitive&&d==null||r.type==="sqrt"&&c===1&&u[0]==null)&&(d="primitive");var v=this.parseGroupOfType("argument to '"+e+"'",d,p);if(p)u.push(v);else if(v!=null)s.push(v);else throw new C("Null argument, please report this as a bug")}return{args:s,optArgs:u}}parseGroupOfType(e,r,n){switch(r){case"color":return this.parseColorGroup(n);case"size":return this.parseSizeGroup(n);case"url":return this.parseUrlGroup(n);case"math":case"text":return this.parseArgumentGroup(n,r);case"hbox":{var a=this.parseArgumentGroup(n,"text");return a!=null?{type:"styling",mode:a.mode,body:[a],style:"text",resetFont:!0}:null}case"raw":{this.gullet.consumeSpaces();var i=this.gullet.lexer.catcodes["%"];this.gullet.lexer.setCatcode("%",12);var s=this.parseStringGroup(n);return this.gullet.lexer.setCatcode("%",i),s!=null?{type:"raw",mode:"text",string:s.text}:null}case"primitive":{if(n)throw new C("A primitive argument cannot be optional");var u=this.parseGroup(e);if(u==null)throw new C("Expected group as "+e,this.fetch());return u}case"original":case void 0:return this.parseArgumentGroup(n);default:throw new C("Unknown group type as "+e,this.fetch())}}consumeSpaces(){for(;this.fetch().text===" ";)this.consume()}parseStringGroup(e){var r=this.gullet.scanArgument(e);if(r==null)return null;for(var n="",a;(a=this.fetch()).text!=="EOF";)n+=a.text,this.consume();return this.consume(),r.text=n,r}parseRegexGroup(e,r){for(var n=this.fetch(),a=n,i="",s;(s=this.fetch()).text!=="EOF"&&e.test(i+s.text);)a=s,i+=a.text,this.consume();if(i==="")throw new C("Invalid "+r+": '"+n.text+"'",n);return n.range(a,i)}parseColorGroup(e){var r=this.parseStringGroup(e);if(r==null)return null;var n=/^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(r.text);if(!n)throw new C("Invalid color: '"+r.text+"'",r);var a=n[0];return/^[0-9a-f]{6}$/i.test(a)&&(a="#"+a),{type:"color-token",mode:this.mode,color:a}}parseSizeGroup(e){var r,n=!1;if(this.gullet.consumeSpaces(),!e&&this.gullet.future().text!=="{"?r=this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,"size"):r=this.parseStringGroup(e),!r)return null;!e&&r.text.length===0&&(r.text="0pt",n=!0);var a=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(r.text);if(!a)throw new C("Invalid size: '"+r.text+"'",r);var i={number:+(a[1]+a[2]),unit:a[3]};if(!Ho(i))throw new C("Invalid unit: '"+i.unit+"'",r);return{type:"size",mode:this.mode,value:i,isBlank:n}}parseUrlGroup(e){var r=this.gullet.lexer.catcodes["%"],n=this.gullet.lexer.catcodes["~"];this.gullet.lexer.setCatcode("%",13),this.gullet.lexer.setCatcode("~",12);var a=this.parseStringGroup(e);if(this.gullet.lexer.setCatcode("%",r),this.gullet.lexer.setCatcode("~",n),a==null)return null;var i=a.text.replace(/\\([#$%&~_^{}])/g,"$1");return{type:"url",mode:this.mode,url:i}}parseArgumentGroup(e,r){var n=this.gullet.scanArgument(e);if(n==null)return null;var a=this.mode;r&&this.switchMode(r),this.gullet.beginGroup();var i=this.parseExpression(!1,"EOF");this.expect("EOF"),this.gullet.endGroup();var s={type:"ordgroup",mode:this.mode,loc:n.loc,body:i};return r&&this.switchMode(a),s}parseGroup(e,r){var n=this.fetch(),a=n.text,i;if(a==="{"||a==="\\begingroup"){this.consume();var s=a==="{"?"}":"\\endgroup";this.gullet.beginGroup();var u=this.parseExpression(!1,s),c=this.fetch();this.expect(s),this.gullet.endGroup(),i={type:"ordgroup",mode:this.mode,loc:Ke.range(n,c),body:u,semisimple:a==="\\begingroup"||void 0}}else if(i=this.parseFunction(r,e)||this.parseSymbol(),i==null&&a[0]==="\\"&&!Object.prototype.hasOwnProperty.call(O1,a)){if(this.settings.throwOnError)throw new C("Undefined control sequence: "+a,n);i=this.formatUnsupportedCmd(a),this.consume()}return i}formLigatures(e){for(var r=e.length-1,n=0;n<r;++n){var a=e[n];if(a.type==="textord"){var i=a.text,s=e[n+1];if(!(!s||s.type!=="textord")){if(i==="-"&&s.text==="-"){var u=e[n+2];n+1<r&&u&&u.type==="textord"&&u.text==="-"?(e.splice(n,3,{type:"textord",mode:"text",loc:Ke.range(a,u),text:"---"}),r-=2):(e.splice(n,2,{type:"textord",mode:"text",loc:Ke.range(a,s),text:"--"}),r-=1)}(i==="'"||i==="`")&&s.text===i&&(e.splice(n,2,{type:"textord",mode:"text",loc:Ke.range(a,s),text:i+i}),r-=1)}}}}parseSymbol(){var e=this.fetch(),r=e.text;if(/^\\verb[^a-zA-Z]/.test(r)){this.consume();var n=r.slice(5),a=n.charAt(0)==="*";if(a&&(n=n.slice(1)),n.length<2||n.charAt(0)!==n.slice(-1))throw new C(`\\verb assertion failed --
                    please report what input caused this bug`);return n=n.slice(1,-1),{type:"verb",mode:"text",body:n,star:a}}Object.prototype.hasOwnProperty.call(Lo,r[0])&&!be[this.mode][r[0]]&&(this.settings.strict&&this.mode==="math"&&Je({strict:this.settings.strict,errorCode:"unicodeTextInMathMode",errorMsg:'Accented Unicode text character "'+r[0]+'" used in math mode',report:!0,token:e}),r=Lo[r[0]]+r.slice(1));var i=vc.exec(r);i&&(r=r.substring(0,i.index),r==="i"?r="\u0131":r==="j"&&(r="\u0237"));var s;if(be[this.mode][r]){this.settings.strict&&this.mode==="math"&&ha.includes(r)&&Je({strict:this.settings.strict,errorCode:"unicodeTextInMathMode",errorMsg:'Latin-1/Unicode text character "'+r[0]+'" used in math mode',report:!0,token:e});var u=be[this.mode][r].group,c=Ke.range(e),h;M4(u)?h={type:"atom",mode:this.mode,family:u,loc:c,text:r}:h={type:u,mode:this.mode,loc:c,text:r},s=h}else if(r.charCodeAt(0)>=128)this.settings.strict&&(jo(r.charCodeAt(0))?this.mode==="math"&&Je({strict:this.settings.strict,errorCode:"unicodeTextInMathMode",errorMsg:'Unicode text character "'+r[0]+'" used in math mode',report:!0,token:e}):Je({strict:this.settings.strict,errorCode:"unknownSymbol",errorMsg:'Unrecognized Unicode character "'+r[0]+'"'+(" ("+r.charCodeAt(0)+")"),report:!0,token:e})),s={type:"textord",mode:"text",loc:Ke.range(e),text:r};else return null;if(this.consume(),i)for(var d=0;d<i[0].length;d++){var p=i[0][d];if(!sa[p])throw new C("Unknown accent ' "+p+"'",e);var v=sa[p][this.mode]||sa[p].text;if(!v)throw new C("Accent "+p+" unsupported in "+this.mode+" mode",e);s={type:"accent",mode:this.mode,loc:Ke.range(e),label:v,isStretchy:!1,isShifty:!0,base:s}}return s}};Pr.endOfExpression=new Set(["}","\\endgroup","\\end","\\right","&"]);var Ua=function(e,r){if(!(typeof e=="string"||e instanceof String))throw new TypeError("KaTeX can only parse string typed expression");var n=new Pr(e,r);delete n.gullet.macros.current["\\df@tag"];var a=n.parse();if(delete n.gullet.macros.current["\\current@color"],delete n.gullet.macros.current["\\color"],n.gullet.macros.get("\\df@tag")){if(!r.displayMode)throw new C("\\tag works only in display equations");a=[{type:"tag",mode:"text",body:a,tag:n.subparse([new n0("\\df@tag")])}]}return a},E1=function(e,r,n){r.textContent="";var a=Va(e,n).toNode();r.appendChild(a)};typeof document<"u"&&document.compatMode!=="CSS1Compat"&&(typeof console<"u"&&console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."),E1=function(){throw new C("KaTeX doesn't work in quirks mode.")});var wc=function(e,r){var n=Va(e,r).toMarkup();return n},xc=function(e,r){var n=new Vt(r);return Ua(e,n)},D1=function(e,r,n){if(n.throwOnError||!(e instanceof C))throw e;var a=D(["katex-error"],[new $e(r)]);return a.setAttribute("title",e.toString()),a.setAttribute("style","color:"+n.errorColor),a},Va=function(e,r){var n=new Vt(r);try{var a=Ua(e,n);return y4(a,e,n)}catch(i){return D1(i,e,n)}},Sc=function(e,r){var n=new Vt(r);try{var a=Ua(e,n);return g4(a,n)}catch(i){return D1(i,e,n)}},kc="0.19.1",Ac={Span:U0,Anchor:pt,SymbolNode:$e,SvgNode:d0,PathNode:k0,LineNode:_t},C1={version:kc,render:E1,renderToString:wc,ParseError:C,SETTINGS_SCHEMA:la,__parse:xc,__renderToDomTree:Va,__renderToHTMLTree:Sc,__setFontMetrics:Ju,__defineSymbol:o,__defineFunction:q,__defineMacro:m,__domTree:Ac};return q1(Tc);})();
</script>
  <script>/* ==========================================================================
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
</script>
<script type="text/plain" id="licenses">拾题界面中的若干线性图标路径参考并改编自 Lucide 图标库：
https://lucide.dev/

ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.


katex
The MIT License (MIT)

Copyright (c) 2013-2020 Khan Academy and other contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


fflate
MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

read-excel-file
MIT License

Copyright (c) 2018 gitlab.com/catamphetamine

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


saxen
The MIT License (MIT)
Copyright (c) 2012 Vopilovskii Konstantin   <flash.vkv@gmail.com>
Copyright (c) 2017-present Nico Rehwaldt

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
of the Software, and to permit persons to whom the Software is furnished to do
so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


unzipper-esm
Copyright (c) 2012 - 2013 Near Infinity Corporation

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

---

Commits in this fork are (c) Nikolay Kuchumov (kuchumovn@gmail.com)
and fall under same licence structure as the original repo (MIT)

worker-f
MIT License

Copyright (c) 2018 gitlab.com/catamphetamine

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
</script></body>
</html>

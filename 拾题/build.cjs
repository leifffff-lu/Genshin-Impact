const fs = require("fs"),
  read = (f) => fs.readFileSync(f, "utf8");
process.chdir(__dirname);
fs.writeFileSync(
  "拾题.html",
  read("index.html").replace("</body>",()=>"<script type=\"text/plain\" id=\"licenses\">"+read("第三方许可.txt").replace(/<\/script/gi,"<\\/script")+"</script></body>")
    .replace(
      '<link rel="stylesheet" href="assets/styles.css">',
      () => "<style>" + read("assets/styles.css") + "</style>",
    )
    .replace(
      /<script src="assets\/(vendor|app).js" defer><\/script>/g,
      (_, name) =>
        "<script>" +
        read("assets/" + name + ".js").replace(/<\/script/gi, "<\\/script") +
        "</script>",
    ),
);

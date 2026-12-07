const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content");
const files = fs
  .readdirSync(dir)
  .filter((f) => /\.ts$/.test(f) && (f.startsWith("poncif") || f.startsWith("vision")));

const hits = [];
for (const f of files) {
  const lines = fs.readFileSync(path.join(dir, f), "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    // only inside quoted strings
    const parts = [];
    const re = /"((?:\\.|[^"\\])*)"/g;
    let m;
    while ((m = re.exec(line))) {
      const s = m[1];
      if (/  +/.test(s)) {
        hits.push({
          file: f,
          line: i + 1,
          snippet: s.replace(/  +/g, "⟦SP⟧").slice(0, 180),
        });
      }
    }
  });
}
console.log("double spaces inside strings:", hits.length);
hits.slice(0, 40).forEach((h) => console.log(`${h.file}:${h.line} ${h.snippet}`));
fs.writeFileSync(path.join(__dirname, "_double-spaces.json"), JSON.stringify(hits, null, 2));

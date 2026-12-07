const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content");
const files = fs
  .readdirSync(dir)
  .filter((f) => /\.ts$/.test(f) && (f.startsWith("poncif") || f.startsWith("vision")));

const issues = [];
for (const f of files) {
  const lines = fs.readFileSync(path.join(dir, f), "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    // only prose strings
    const strs = line.match(/"((?:\\.|[^"\\])*)"/g) || [];
    for (const raw of strs) {
      const s = raw.slice(1, -1);
      const open = (s.match(/«/g) || []).length;
      const close = (s.match(/»/g) || []).length;
      if (open !== close) {
        issues.push({ file: f, line: i + 1, open, close, snippet: s.slice(0, 180) });
      }
      // unmatched ASCII quotes inside? skip
      // truncated mid-sentence ending with weird patterns
      if (/\s+$/.test(s)) issues.push({ file: f, line: i + 1, kind: "trailing space", snippet: s.slice(-40) });
      if (/\.\s*\.\s*[A-ZÀÂÄÉÈÊËÏÎÔÙÛÜÇ]/.test(s) && !/\.\.\./.test(s))
        issues.push({ file: f, line: i + 1, kind: "double period?", snippet: s.match(/.\s*\.\s*[A-ZÀÂÄÉÈÊËÏÎÔÙÛÜÇ].{0,30}/)?.[0] });
    }
  });
}
console.log("unbalanced guillemets", issues.filter((x) => x.open != null).length);
issues.filter((x) => x.open != null).forEach((x) => console.log(JSON.stringify(x)));
console.log("other", issues.filter((x) => x.kind).length);
issues.filter((x) => x.kind).slice(0, 30).forEach((x) => console.log(JSON.stringify(x)));

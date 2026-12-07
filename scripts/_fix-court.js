const fs = require("fs");
const path = require("path");
const report = require("./_reclass-report.json").filter((r) => r.status === "updated");

const openers = {
  "partiellement-vrai": "Partiellement vrai (trop absolu).",
  "partiellement-faux": "Partiellement faux.",
  "tres-exagere": "Très exagéré.",
};

const dir = path.join(__dirname, "..", "content");
let n = 0;

for (const r of report) {
  const fpath = path.join(dir, r.file);
  let t = fs.readFileSync(fpath, "utf8");
  const re = new RegExp(`(slug:\\s*"${r.slug}"[\\s\\S]*?argumentaireCourt:\\s*(?:\\n\\s*)?")([^"]*)(")`);
  if (!re.test(t)) {
    console.log("no court", r.slug);
    continue;
  }
  t = t.replace(re, (full, a, court, c) => {
    let body = court
      .replace(/^«[^»]+»\s+est\s+trop catégorique\.\s*/i, "")
      .replace(/^Trop catégorique\.\s*/i, "")
      .replace(/^Partiellement vrai[^.]*\.\s*/i, "")
      .replace(/^Partiellement faux\.\s*/i, "")
      .replace(/^Très exagéré\.\s*/i, "");
    const opener = openers[r.neu];
    if (!opener) return full;
    if (court.startsWith(opener)) return full;
    n++;
    return `${a}${opener} ${body}${c}`;
  });
  fs.writeFileSync(fpath, t, "utf8");
  console.log("court", r.slug);
}
console.log("fixed", n);

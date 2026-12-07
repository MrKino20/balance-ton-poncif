const fs = require("fs");
const path = require("path");
const report = require("./_reclass-report.json").filter((r) => r.status === "updated");

const mapPhrase = {
  "partiellement-vrai": "est partiellement vrai (trop absolu)",
  "partiellement-faux": "est partiellement faux",
  "tres-exagere": "est très exagéré",
};

const dir = path.join(__dirname, "..", "content");
let n = 0;

for (const r of report) {
  const fpath = path.join(dir, r.file);
  let t = fs.readFileSync(fpath, "utf8");
  const re = new RegExp(`(slug:\\s*"${r.slug}"[\\s\\S]*?argumentaire:\\s*\\n\\s*")([^"]*)(")`);
  const m = t.match(re);
  if (!m) {
    console.log("no arg", r.slug);
    continue;
  }
  const phrase = mapPhrase[r.neu];
  if (!phrase) continue;
  let arg = m[2];
  if (!/est trop catégorique/i.test(arg)) {
    console.log("skip arg (no trop cat)", r.slug);
    continue;
  }
  arg = arg.replace(/est trop catégorique/i, phrase);
  t = t.replace(re, (_, a, _b, c) => `${a}${arg}${c}`);
  fs.writeFileSync(fpath, t, "utf8");
  n++;
  console.log("arg", r.slug);
}
console.log("fixed", n);

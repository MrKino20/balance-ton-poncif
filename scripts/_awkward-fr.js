const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".ts"));

const patterns = [
  ["trop absolu hors PV", /est trop absolu\b/gi],
  ["mais trompeur verdict-like", /partiellement vrai mais trompeur/gi],
  ["absoute", /\babsoute\b/gi],
  ["récrite", /\brécrite\b/gi],
  ["une formule absoute", /formule absoute/gi],
  ["il faut que + indicatif heuristic hard", null],
  ["malgré le fait", /malgré le fait que/gi],
  ["au niveau de", /\bau niveau (de|du|des)\b/gi],
  ["en termes de", /\ben termes de\b/gi],
  ["suite à", /\bsuite à\b/gi],
  ["vis-à-vis", /\bvis-à-vis\b/gi],
  ["afin de pouvoir", /afin de pouvoir/gi],
  ["dans le but de", /dans le but de/gi],
  ["il s'agit de", /il s'agit de/gi],
  ["de par ", /\bde par\b/gi],
  ["au final", /\bau final\b/gi],
  ["du coup", /\bdu coup\b/gi],
  ["par contre", /\bpar contre\b/gi],
  ["des fois", /\bdes fois\b/gi],
  ["genre ", /\bgenre\b/gi],
  ["en gros", /\ben gros\b/gi],
  ["clairement", /\bclairement\b/gi],
  ["littéralement", /\blittéralement\b/gi],
  ["vraiment", /\bvraiment\b/gi],
];

const hits = [];
for (const f of files) {
  const lines = fs.readFileSync(path.join(dir, f), "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    if (/^\s*(slug|url|verdict):/.test(line)) return;
    for (const [kind, re] of patterns) {
      if (!re) continue;
      re.lastIndex = 0;
      if (re.test(line)) {
        hits.push({ file: f, line: i + 1, kind, snippet: line.trim().slice(0, 200) });
      }
    }
  });
}

const focus = hits.filter((h) =>
  ["trop absolu hors PV", "mais trompeur verdict-like", "absoute", "récrite", "au final", "du coup", "des fois", "en gros"].includes(h.kind)
);
console.log("focus", focus.length);
focus.forEach((h) => console.log(`${h.file}:${h.line} [${h.kind}] ${h.snippet}`));
console.log("--- counts ---");
const by = {};
hits.forEach((h) => (by[h.kind] = (by[h.kind] || 0) + 1));
console.log(by);

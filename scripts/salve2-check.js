const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content");
const files = fs.readdirSync(dir).filter((f) => f.startsWith("poncifs") && f.endsWith(".ts"));
const rows = [];
for (const f of files) {
  const t = fs.readFileSync(path.join(dir, f), "utf8");
  const blocks = t.split(/slug:\s*"/);
  for (let i = 1; i < blocks.length; i++) {
    const slug = blocks[i].slice(0, blocks[i].indexOf('"'));
    const title = (blocks[i].match(/title:\s*"([^"]+)"/) || [])[1] || "";
    rows.push({ slug, title });
  }
}
const needles = [
  "qi",
  "génétique",
  "méritocratie",
  "école",
  "pisa",
  "climat",
  "décroissance",
  "voiture",
  "avion",
  "ia",
  "chatgpt",
  "histoire",
  "esclaves",
  "colon",
  "lumières",
  "sommeil",
  "sport",
  "alcool",
  "cigarette",
  "loyer",
  "propriétaire",
  "banque",
];
for (const n of needles) {
  const hits = rows.filter(
    (r) => r.slug.includes(n) || r.title.toLowerCase().includes(n),
  );
  if (hits.length) console.log(n + ":", hits.map((h) => h.slug).join(", "));
}
console.log("total", rows.length);

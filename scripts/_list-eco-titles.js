const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content");
const files = fs.readdirSync(dir).filter((f) => f.startsWith("poncif") && f.endsWith(".ts"));
const titles = [];
for (const f of files) {
  const t = fs.readFileSync(path.join(dir, f), "utf8");
  const re = /slug:\s*"([^"]+)"/g;
  let m;
  const idxs = [];
  while ((m = re.exec(t))) idxs.push({ slug: m[1], i: m.index });
  for (let k = 0; k < idxs.length; k++) {
    const chunk = t.slice(idxs[k].i, k + 1 < idxs.length ? idxs[k + 1].i : t.length);
    const title = chunk.match(/title:\s*"((?:\\.|[^"\\])*)"/)?.[1];
    const themes = chunk.match(/themes:\s*\[([^\]]*)\]/)?.[1] || "";
    if (/economie|fiscalite|travail/.test(themes)) {
      titles.push({ slug: idxs[k].slug, title, themes });
    }
  }
}
titles.sort((a, b) => a.title.localeCompare(b.title, "fr"));
titles.forEach((x) => console.log(`- ${x.title}`));
console.log("\nCOUNT", titles.length);

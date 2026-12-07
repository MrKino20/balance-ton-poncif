const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "content");
const files = fs.readdirSync(dir).filter((f) => f.startsWith("poncif") && f.endsWith(".ts"));
const all = [];

for (const f of files) {
  const t = fs.readFileSync(path.join(dir, f), "utf8");
  const slugRe = /slug:\s*"([^"]+)"/g;
  let m;
  const indices = [];
  while ((m = slugRe.exec(t))) indices.push({ slug: m[1], i: m.index });
  for (let k = 0; k < indices.length; k++) {
    const start = indices[k].i;
    const end = k + 1 < indices.length ? indices[k + 1].i : t.length;
    const chunk = t.slice(start, end);
    const title = chunk.match(/title:\s*"([^"]+)"/)?.[1];
    const verdict = chunk.match(/verdict:\s*"([^"]+)"/)?.[1];
    if (verdict !== "trop-categorique") continue;
    const sm = chunk.match(/summary:\s*\[([\s\S]*?)\],\s*\n\s*(?:figures|chart|facts|limits|sources|international|argumentaire)/);
    let s0 = "";
    if (sm) {
      const first = sm[1].match(/"((?:\\.|[^"\\])*)"/);
      s0 = first ? first[1].replace(/\\"/g, '"') : "";
    }
    all.push({
      file: f,
      slug: indices[k].slug,
      title,
      s0: s0.slice(0, 280),
    });
  }
}

fs.writeFileSync(path.join(__dirname, "_trop-cat-dump.json"), JSON.stringify(all, null, 2), "utf8");
console.log("wrote", all.length);

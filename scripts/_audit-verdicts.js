const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "content");
const files = fs.readdirSync(dir).filter((f) => f.startsWith("poncif") && f.endsWith(".ts"));
const re = /slug:\s*"([^"]+)"[\s\S]*?title:\s*"([^"]+)"[\s\S]*?verdict:\s*"([^"]+)"/g;
const all = [];

for (const f of files) {
  const t = fs.readFileSync(path.join(dir, f), "utf8");
  let m;
  const r = new RegExp(re);
  while ((m = r.exec(t))) {
    all.push({ file: f, slug: m[1], title: m[2], verdict: m[3] });
  }
}

const by = {};
for (const x of all) by[x.verdict] = (by[x.verdict] || 0) + 1;
console.log("TOTAL", all.length);
console.log(JSON.stringify(by, null, 2));
console.log("---TROP-CATEGORIQUE---");
all.filter((x) => x.verdict === "trop-categorique").forEach((x) => console.log(x.slug + " | " + x.title));
console.log("---PARTIELLEMENT-VRAI---");
all.filter((x) => x.verdict === "partiellement-vrai").forEach((x) => console.log(x.slug + " | " + x.title));
console.log("---FAUX---");
all.filter((x) => x.verdict === "faux").forEach((x) => console.log(x.slug + " | " + x.title));
console.log("---PARTIELLEMENT-FAUX---");
all.filter((x) => x.verdict === "partiellement-faux").forEach((x) => console.log(x.slug + " | " + x.title));
console.log("---TRES-EXAGERE---");
all.filter((x) => x.verdict === "tres-exagere").forEach((x) => console.log(x.slug + " | " + x.title));
console.log("---NON-ETABLI---");
all.filter((x) => x.verdict === "non-etabli").forEach((x) => console.log(x.slug + " | " + x.title));

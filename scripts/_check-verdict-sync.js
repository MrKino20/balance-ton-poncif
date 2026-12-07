const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content");
const files = fs.readdirSync(dir).filter((f) => f.startsWith("poncif") && f.endsWith(".ts"));

const expect = {
  faux: [/^(Faux\.|«.+» est faux)/i],
  "trop-categorique": [/trop catégorique/i, /^Trop catégorique/i],
  "partiellement-vrai": [/partiellement vrai/i, /trop absolu/i, /mais trompeur/i],
  "partiellement-faux": [/partiellement faux/i],
  "tres-exagere": [/très exagéré/i, /tres exagere/i],
  "non-etabli": [/non établi|non etabli|Non tranché|n'est pas (un fait|établi)/i],
};

const bad = [];
for (const f of files) {
  const t = fs.readFileSync(path.join(dir, f), "utf8");
  const slugRe = /slug:\s*"([^"]+)"/g;
  let m;
  const indices = [];
  while ((m = slugRe.exec(t))) indices.push({ slug: m[1], i: m.index });
  for (let k = 0; k < indices.length; k++) {
    const chunk = t.slice(indices[k].i, k + 1 < indices.length ? indices[k + 1].i : t.length);
    const verdict = chunk.match(/verdict:\s*"([^"]+)"/)?.[1];
    const court = chunk.match(/argumentaireCourt:\s*\n?\s*"((?:\\.|[^"\\])*)"/)?.[1];
    const arg = chunk.match(/argumentaire:\s*\n\s*"((?:\\.|[^"\\])*)"/)?.[1];
    if (!verdict || !court) continue;
    const pats = expect[verdict];
    if (!pats) continue;
    const ok = pats.some((p) => p.test(court) || (arg && p.test(arg)));
    if (!ok) {
      bad.push({
        file: f,
        slug: indices[k].slug,
        verdict,
        court: court.slice(0, 140),
        argStart: arg ? arg.slice(0, 100) : "",
      });
    }
  }
}
console.log("mismatches", bad.length);
bad.forEach((b) => console.log(`${b.slug} [${b.verdict}]\n  court: ${b.court}\n  arg: ${b.argStart}\n`));
fs.writeFileSync(path.join(__dirname, "_verdict-sync.json"), JSON.stringify(bad, null, 2));

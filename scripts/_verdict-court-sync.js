const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content");
const files = fs.readdirSync(dir).filter((f) => f.startsWith("poncif") && f.endsWith(".ts"));

const expectPrefix = {
  faux: /^Faux\b/i,
  "trop-categorique": /^Trop catégorique\b/i,
  "partiellement-faux": /^Partiellement faux\b/i,
  "partiellement-vrai": /^Partiellement vrai\b/i,
  "tres-exagere": /^(Très exagéré|Tres exagere)\b/i,
  "non-etabli": /^Non établi\b/i,
};

const mismatches = [];
let total = 0;

for (const f of files) {
  const t = fs.readFileSync(path.join(dir, f), "utf8");
  const slugRe = /slug:\s*"([^"]+)"/g;
  const indices = [];
  let m;
  while ((m = slugRe.exec(t))) indices.push({ slug: m[1], i: m.index });
  for (let k = 0; k < indices.length; k++) {
    const chunk = t.slice(indices[k].i, k + 1 < indices.length ? indices[k + 1].i : t.length);
    const verdict = chunk.match(/verdict:\s*"([^"]+)"/)?.[1];
    const court = chunk.match(/argumentaireCourt:\s*\n?\s*"((?:\\.|[^"\\])*)"/)?.[1];
    const arg = chunk.match(/argumentaire:\s*\n\s*"((?:\\.|[^"\\])*)"/)?.[1];
    if (!verdict || !court) continue;
    total++;
    const pref = expectPrefix[verdict];
    if (pref && !pref.test(court)) {
      mismatches.push({
        file: f,
        slug: indices[k].slug,
        verdict,
        courtStart: court.slice(0, 80),
      });
    }
    // also check argumentaire closing judgment phrase
    if (arg) {
      const judgment = arg.match(/» est ([^.]+)\./);
      if (judgment) {
        const j = judgment[1].toLowerCase();
        const map = {
          faux: "faux",
          "trop-categorique": "trop catégorique",
          "partiellement-faux": "partiellement faux",
          "partiellement-vrai": "partiellement vrai",
          "tres-exagere": "très exagéré",
          "non-etabli": "non établi",
        };
        const want = map[verdict];
        if (want && !j.includes(want.replace("é", "é"))) {
          // softer: only flag clear opposite leans
          const opposite =
            (verdict === "partiellement-vrai" && /trop catégorique|faux|très exagéré/.test(j) && !/trop absolu/.test(j)) ||
            (verdict === "trop-categorique" && /partiellement vrai/.test(j)) ||
            (verdict === "faux" && /partiellement vrai|trop catégorique/.test(j)) ||
            (verdict === "partiellement-faux" && /partiellement vrai \(trop absolu\)/.test(j));
          if (opposite) {
            mismatches.push({
              file: f,
              slug: indices[k].slug,
              verdict,
              kind: "arg-judgment",
              judgment: judgment[1],
            });
          }
        }
      }
    }
  }
}

console.log("fiches", total, "mismatches", mismatches.length);
mismatches.forEach((x) => console.log(JSON.stringify(x)));
fs.writeFileSync(path.join(__dirname, "_verdict-court-sync.json"), JSON.stringify(mismatches, null, 2));

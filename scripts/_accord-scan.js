const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content");
const files = fs
  .readdirSync(dir)
  .filter((f) => /\.ts$/.test(f) && (f.startsWith("poncif") || f.startsWith("vision")));

// subject-verb agreement red flags (heuristic)
const patterns = [
  ["les X montre/dit/reste", /\bles [\p{L}'\-]+ (montre|dit|reste|indique|confirme|prouve|donne|mesure|compte|porte|vient|fait)(?![snt])\b/giu],
  ["des X montre", /\bdes [\p{L}'\-]+ (montre|dit|reste|indique|confirme|prouve)(?![snt])\b/giu],
  ["données + singulier", /\bdonnées (montre|indique|confirme|prouve|dit|reste|est)\b/gi],
  ["chiffres + singulier", /\bchiffres (montre|indique|confirme|prouve|dit|reste|est)\b/gi],
  ["études + singulier", /\bétudes (montre|indique|confirme|prouve|dit|reste|est)\b/gi],
  ["sources + singulier", /\bsources (montre|indique|confirme|prouve|dit|reste|est)\b/gi],
  ["une des plus grand/petit", /\bune des plus (grand|petit|fort|faible|haut|bas)(?!e)/gi],
  ["un des plus grande", /\bun des plus (grande|petite|forte|faible|haute|basse)\b/gi],
  ["malgré le fait que style", /malgré le fait que/gi],
  ["au niveau de", /\bau niveau de\b/gi],
  ["suite à ce que", /suite à ce que/gi],
  ["par rapport à ce que", null],
  ["c'est eux", /c'est eux|c'est elles/gi],
  ["c'est nous/vous", /c'est nous|c'est vous/gi],
  ["il y a eu des", null],
  ["il y eu", /\bil y eu\b/gi],
  ["il n'y a eu", null],
  ["qu'il y est", /qu'il y est\b/gi],
  ["s'il aurait", /s'il aurait|si il aurait/gi],
  ["après que + subjonctif heuristic", /après qu[e'][\p{L}' ]{0,20}\b(soit|aient|fasse|puisse)\b/giu],
];

const hits = [];
for (const f of files) {
  const lines = fs.readFileSync(path.join(dir, f), "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    if (/^\s*(slug|url|verdict):/.test(line)) return;
    for (const [kind, re] of patterns) {
      if (!re) continue;
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(line))) {
        // filter: "les X" where X ends with collective that takes singular? keep for review
        // "le reste" false: "les pages reste" 
        // "fait" is often OK with collective - filter "les cas fait" etc.
        if (kind.startsWith("les X") && /\b(fait|porte|vient)\b/i.test(m[1] || m[0])) {
          // many false positives with "fait" as noun phrase continuation
        }
        hits.push({ file: f, line: i + 1, kind, match: m[0], snippet: line.trim().slice(0, 220) });
      }
    }
  });
}

const byKind = {};
hits.forEach((h) => (byKind[h.kind] = (byKind[h.kind] || 0) + 1));
console.log(byKind);
// filter au niveau de - style not typo, show count only
const real = hits.filter((h) => h.kind !== "au niveau de" && h.kind !== "malgré le fait que style");
console.log("review", real.length);
real.forEach((h) => console.log(`${h.file}:${h.line} [${h.kind}] «${h.match}» — ${h.snippet}`));

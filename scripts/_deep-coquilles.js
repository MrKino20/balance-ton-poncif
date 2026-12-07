const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content");
const files = fs
  .readdirSync(dir)
  .filter((f) => /\.ts$/.test(f) && (f.startsWith("poncif") || f.startsWith("vision")));

const patterns = [
  ["double espace", / {2,}/g],
  ["espace avant ,", / ,/g],
  ["espace avant .", / \.(?!\.)/g],
  ["espace avant ;", / ;/g],
  ["espace avant !", / !/g],
  ["espace avant ?", / \?/g],
  ["« sans espace", /«(?=[^\s»])/g],
  ["» sans espace", /(?<=[^\s«])»/g],
  ["mot doublé", /\b([\p{L}]{4,})\s+\1\b/giu],
  ["parmis", /\bparmis\b/gi],
  ["acceuil", /acceuil/gi],
  ["malgrès", /malgrès/gi],
  ["en faite", /\ben faite\b/gi],
  ["pallier à", /pallier à/gi],
  ["quelque soit", /quelque soit/gi],
  ["malgré que", /malgré que/gi],
  ["parceque", /parceque/gi],
  ["peut etre", /\bpeut etre\b/gi],
  ["vis a vis", /\bvis a vis\b/gi],
  ["aujourd hui", /aujourd hui/gi],
  ["professionel", /professionel(?!l)/gi],
  ["occurence", /occur+ences?/gi],
  ["existance", /existance/gi],
  ["dévelopement", /dévelopement|développemment/gi],
  ["indépendemment", /indépendemment|indépendement/gi],
  ["évenement", /évenement|évênement/gi],
  ["plutot", /\bplutot\b/gi],
  ["grace a", /\bgrace a\b/gi],
  ["grace à", /\bgrace à\b/gi],
  ["a partir", /\ba partir\b/gi],
  ["a cause", /\ba cause\b/gi],
  ["a travers", /\ba travers\b/gi],
  ["c'est a dire", /c'est a dire/gi],
  ["en terme de", /en terme de/gi],
  ["deja", /\bdeja\b/gi],
  ["déja", /\bdéja\b/gi],
  ["apres ", /\bapres\b/gi],
  ["etre ", /\betre\b/gi],
  ["meme ", /\bmeme\b/gi],
  ["ca ", /\bca\b/gi],
  ["dûe", /\bdûe\b/gi],
  ["du à", /\bdu à\b/gi],
  ["en faite", /\ben faite\b/gi],
  ["Partiellement vrai. Trop catégorique", /Partiellement vrai \(trop absolu\)\. Trop catégorique/gi],
  ["Trompeur résiduel", /\bTrompeur\b/gi],
  ["Exagéré résiduel verdict", /\bExagéré\./gi],
];

const hits = [];
for (const f of files) {
  const lines = fs.readFileSync(path.join(dir, f), "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    // skip import/export/url-only lines
    if (/^\s*(import|export|url:)/.test(line)) return;
    if (/https?:\/\//.test(line) && line.length < 120) return;
    for (const [kind, re] of patterns) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(line))) {
        if (kind === "ca " && /ça/i.test(m[0])) continue;
        // "a partir" false positive in URLs already skipped
        // skip template code
        if (/^\s*[\[\{]/.test(line) && line.length < 40) continue;
        hits.push({
          file: f,
          line: i + 1,
          kind,
          match: m[0],
          snippet: line.trim().slice(0, 220),
        });
        if (hits.length > 500) break;
      }
      if (hits.length > 500) break;
    }
  });
  if (hits.length > 500) break;
}

const byKind = {};
for (const h of hits) byKind[h.kind] = (byKind[h.kind] || 0) + 1;
console.log(JSON.stringify(byKind, null, 2));
console.log("---");
// print non-guillemet / non-double-space first (more likely real typos)
const priority = hits.filter(
  (h) => !["« sans espace", "» sans espace", "double espace"].includes(h.kind)
);
console.log("priority", priority.length);
priority.slice(0, 80).forEach((h) => console.log(`${h.file}:${h.line} [${h.kind}] ${h.snippet}`));
console.log("--- guillemets sample ---");
hits
  .filter((h) => h.kind.includes("«") || h.kind.includes("»"))
  .slice(0, 20)
  .forEach((h) => console.log(`${h.file}:${h.line} [${h.kind}] ${h.snippet}`));

fs.writeFileSync(path.join(__dirname, "_deep-coquilles.json"), JSON.stringify({ byKind, hits }, null, 2));

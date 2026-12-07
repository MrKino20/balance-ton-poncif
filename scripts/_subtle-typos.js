const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content");
const files = fs
  .readdirSync(dir)
  .filter((f) => /\.ts$/.test(f) && (f.startsWith("poncif") || f.startsWith("vision")));

const patterns = [
  ["ce sont des (should often be)", null],
  ["se sont", /\bse sont\b/gi],
  ["ces est", /\bces est\b/gi],
  ["c'est sont", /\bc'est sont\b/gi],
  ["sa a", /\bsa a\b/gi],
  ["ça à + infinitive weird", /\bça à\b/gi],
  ["on à + verb", /\bon à (été|eu|fait|dit|pris|vu)\b/gi],
  ["ou il/elle missing accent likely", /\bou (il|elle|ils|elles|on) (y a|existe|est|était|sont)\b/gi],
  ["là où written la ou", /\bla ou\b/gi],
  ["quelque uns", /quelque uns|quelques un\b/gi],
  ["en cour", /\ben cour\b/gi],
  ["au jourd", /au jourd/gi],
  ["mis a part", /mis a part/gi],
  ["par rapport a ", /par rapport a /gi],
  ["grâce a ", /grâce a /gi],
  ["face a ", /face a /gi],
  ["quant a ", /quant a /gi],
  ["a priori OK", null],
  ["a posteriori", /\ba posteriori\b/gi],
  ["à posteriori", /\bà posteriori\b/gi],
  ["à priori", /\bà priori\b/gi],
  ["des lors", /\bdes lors\b/gi],
  ["dès lors OK check des lors without accent", null],
  ["peut etre", /\bpeut etre\b/gi],
  ["doit etre", /\bdoit etre\b/gi],
  ["faut etre", /\bfaut etre\b/gi],
  ["sans doute que", /sans doute que/gi],
  ["au final", /\bau final\b/gi],
  ["du coup", /\bdu coup\b/gi],
  ["en terme ", /en terme /gi],
  ["par contre", /\bpar contre\b/gi], // style not typo
  ["suite a ", /suite a /gi],
  ["grace ", /\bgrace\b/gi],
  ["meme si", /\bmeme si\b/gi],
  ["meme pas", /\bmeme pas\b/gi],
  ["tres ", /\btres\b/gi],
  ["etre ", /\betre\b/gi],
  ["etre,", /\betre[,.]/gi],
  ["etre.", /\betre\./gi],
  ["etre;", /\betre;/gi],
  ["etre)", /\betre\)/gi],
  ["ca ", /\bca\b/gi],
  ["ca,", /\bca[,.]/gi],
  ["deja ", /\bdeja\b/gi],
  ["apres ", /\bapres\b/gi],
  ["voila ", /\bvoila\b/gi],
  ["voilà OK", null],
  ["été été", /\bété été\b/gi],
  ["été eté", /\bété eté\b/gi],
  ["étè", /\bétè\b/gi],
  ["évenement", /évenement/gi],
  ["évènement", /évènement/gi], // accepted variant in reform
  ["coûtèrent", /coutèrent|coûterent/gi],
  ["è ", null],
];

const hits = [];
for (const f of files) {
  const lines = fs.readFileSync(path.join(dir, f), "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    if (/^\s*(slug|url|href):/.test(line)) return;
    for (const [kind, re] of patterns) {
      if (!re) continue;
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(line))) {
        if (kind.startsWith("ca ") && /ça/i.test(m[0])) continue;
        if (kind === "grace " && /grâce/i.test(m[0])) continue;
        if (kind === "par contre") continue; // style
        hits.push({ file: f, line: i + 1, kind, match: m[0], snippet: line.trim().slice(0, 220) });
      }
    }
  });
}

const byKind = {};
hits.forEach((h) => (byKind[h.kind] = (byKind[h.kind] || 0) + 1));
console.log(JSON.stringify(byKind, null, 2));
hits.forEach((h) => console.log(`${h.file}:${h.line} [${h.kind}] «${h.match}» — ${h.snippet}`));
fs.writeFileSync(path.join(__dirname, "_subtle-typos.json"), JSON.stringify(hits, null, 2));

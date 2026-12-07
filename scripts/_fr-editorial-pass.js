const fs = require("fs");
const path = require("path");

const roots = [
  path.join(__dirname, "..", "content"),
  path.join(__dirname, "..", "app"),
  path.join(__dirname, "..", "components"),
  path.join(__dirname, "..", "lib"),
];

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, acc);
    else if (/\.(ts|tsx)$/.test(name)) acc.push(p);
  }
  return acc;
}

const files = roots.flatMap((r) => walk(r));

const patterns = [
  ["absoute", /\babsoute\b/gi],
  ["récrite", /\brécrite\b/gi],
  ["récrit", /\brécrit(?!e)\b/gi],
  ["parmis", /\bparmis\b/gi],
  ["acceuil", /acceuil/gi],
  ["malgrès", /malgrès/gi],
  ["en faite", /\ben faite\b/gi],
  ["pallier à", /pallier à/gi],
  ["quelque soit", /quelque soit/gi],
  ["malgré que", /malgré que/gi],
  ["parceque", /parceque/gi],
  ["peut etre", /\bpeut etre\b/gi],
  ["doit etre", /\bdoit etre\b/gi],
  ["vis a vis", /\bvis a vis\b/gi],
  ["aujourd hui", /aujourd hui/gi],
  ["c'est a dire", /c'est a dire/gi],
  ["en terme de", /en terme(?:s)? de/gi],
  ["grace a/à", /\bgrace (a|à)\b/gi],
  ["a partir", /\ba partir\b/gi],
  ["a cause", /\ba cause\b/gi],
  ["a travers", /\ba travers\b/gi],
  ["deja/déja", /\b(deja|déja)\b/gi],
  ["plutot", /\bplutot\b/gi],
  ["apres", /\bapres\b/gi],
  ["meme ", /\bmeme\b/gi],
  ["etre", /\betre\b/gi],
  ["ca ", /\bca\b/gi],
  ["voila", /\bvoila\b/gi],
  ["dûe", /\bdûe\b/gi],
  ["du à", /\bdu à\b/gi],
  ["se addition", /se addition/gi],
  ["de étrangers", /de étrangers/gi],
  ["le auto", /\ble auto/gi],
  ["une absolue", /une absolue/gi],
  ["un absolue", /un absolue/gi],
  ["language", /\blanguage\b/gi],
  ["occurence", /occur+ences?/gi],
  ["existance", /existance/gi],
  ["professionel", /professionel(?!l)/gi],
  ["indépendemment", /indépendemment|indépendement/gi],
  ["dévelopement", /dévelopement|développemment/gi],
  ["environement", /\benvironement\b/gi],
  ["évenement", /évenement|évênement/gi],
  ["notament", /notament|nottament/gi],
  ["souvant", /\bsouvant\b/gi],
  ["connaitre", /\bconnaitre\b|\bconnait\b/gi],
  ["apparaitre", /\bapparaitre\b|\bapparait\b/gi],
  ["disparaitre", /\bdisparaitre\b|\bdisparait\b/gi],
  ["necessaire", /\bnecessaire(ment)?\b/gi],
  ["égalemment", /égalemment|égalment|\begalement\b/gi],
  ["au final", /\bau final\b/gi],
  ["du coup", /\bdu coup\b/gi],
  ["suite a ", /suite a /gi],
  ["face a ", /face a /gi],
  ["grâce a ", /grâce a /gi],
  ["par rapport a ", /par rapport a /gi],
  ["quant a ", /quant a /gi],
  ["mis a part", /mis a part/gi],
  ["à priori", /\bà priori\b/gi],
  ["à posteriori", /\bà posteriori\b/gi],
  ["s'il aurait", /s'il aurait|si il aurait/gi],
  ["qu'il y est", /qu'il y est\b/gi],
  ["il y eu", /\bil y eu\b/gi],
  ["se sont pas", /se sont pas/gi],
  ["ne son pas", /ne son pas/gi],
  ["ils est", /\bils est\b/gi],
  ["elle sont", /\belle sont\b/gi],
  ["ceux ci/la", /\bceux (ci|la)\b/gi],
  ["quelque uns", /quelque uns|quelques un\b/gi],
  ["en cour ", /\ben cour\b/gi],
  ["mot doublé", /\b([\p{L}]{4,})\s+\1\b/giu],
];

const hits = [];
for (const file of files) {
  const rel = path.relative(path.join(__dirname, ".."), file).replace(/\\/g, "/");
  if (rel.includes("node_modules") || rel.includes(".next")) continue;
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    if (/^\s*(slug|url|href|verdict|import|export)\b/.test(line)) return;
    if (/https?:\/\//.test(line) && !/"[^"]{30,}/.test(line)) return;
    for (const [kind, re] of patterns) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(line))) {
        if (kind === "ca " && /ça/i.test(m[0])) continue;
        if (kind === "meme " && /même/i.test(m[0])) continue;
        if (kind === "etre" && /être/i.test(m[0])) continue;
        // false positives from ASCII \b inside French words are rare with full match
        if (kind === "apres" && /après/i.test(m[0])) continue;
        hits.push({
          file: rel,
          line: i + 1,
          kind,
          match: m[0],
          snippet: line.trim().slice(0, 220),
        });
      }
    }
  });
}

const byKind = {};
hits.forEach((h) => (byKind[h.kind] = (byKind[h.kind] || 0) + 1));
console.log(JSON.stringify(byKind, null, 2));
console.log("total", hits.length);
hits.forEach((h) => console.log(`${h.file}:${h.line} [${h.kind}] «${h.match}» — ${h.snippet}`));
fs.writeFileSync(path.join(__dirname, "_fr-editorial.json"), JSON.stringify({ byKind, hits }, null, 2));

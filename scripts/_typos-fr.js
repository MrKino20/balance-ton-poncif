const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content");
const files = fs
  .readdirSync(dir)
  .filter((f) => /\.ts$/.test(f) && (f.startsWith("poncif") || f.startsWith("vision")));

// Real orthographic mistakes (not style)
const typos = [
  /\badressse\b/gi,
  /\bappartennance\b/gi,
  /\bappartennances\b/gi,
  /\bapeller\b/gi,
  /\bappeller\b/gi,
  /\bbienfait\b/gi, // often bienfait OK; skip
  /\bconnaisance\b/gi,
  /\bconnaitre\b/gi,
  /\bconnait\b/gi,
  /\bapparaitre\b/gi,
  /\bapparait\b/gi,
  /\bdisparaitre\b/gi,
  /\bdisparait\b/gi,
  /\bentraîne\b/gi, // OK with accent
  /\bentraîner\b/gi,
  /\beventuel\b/gi,
  /\beventuellement\b/gi,
  /\bexistance\b/gi,
  /\bfinnalement\b/gi,
  /\bgouvernemental\b/gi,
  /\bhonnorer\b/gi,
  /\bintreprétation\b/gi,
  /\blanguage\b/gi,
  /\blittérature\b/gi, // OK
  /\bnecessaire\b/gi,
  /\bnecessairement\b/gi,
  /\bpersonelle\b/gi,
  /\bpersonel\b/gi,
  /\bprécisemment\b/gi,
  /\bprécisement\b/gi,
  /\bproblême\b/gi,
  /\bprobléme\b/gi,
  /\brappelle\b/gi, // OK
  /\brapportter\b/gi,
  /\bréfléxion\b/gi,
  /\bréfléchir\b/gi,
  /\brépéter\b/gi, // OK
  /\bsuffisemment\b/gi,
  /\bsuffisement\b/gi,
  /\bsymbolle\b/gi,
  /\bteletravail\b/gi,
  /\btélé-travail\b/gi,
  /\buniversitée\b/gi,
  /\bvoituree\b/gi,
  /\bvu\s+que\b/gi,
  /\bmalgré\s+que\b/gi,
  /\bpallier\s+à\b/gi,
  /\ben\s+temps\s+que\b/gi,
  /\bà\s+l'attention\s+de\b/gi, // often confused with intention — skip
  /\bse\s+sont\s+pas\b/gi,
  /\bne\s+son\s+pas\b/gi,
  /\bc'est\s+à\s+dire\s+que\b/gi, // OK
  /\bà\s+priori\b/gi, // should be a priori without accent in traditional FR, or à priori common
  /\bcomprends\s+pas\b/gi,
  /\bj'ai\s+mis\s+de\s+côté\b/gi,
  /\bils\s+ont\s+eu\b/gi,
  /\bils\s+sont\s+eu\b/gi,
  /\bon\s+à\b/gi,
  /\bon\s+a\s+eu\b/gi,
  /\bça\s+à\b/gi,
  /\bsa\s+a\b/gi,
  /\bces\s+est\b/gi,
  /\bc'est\s+sont\b/gi,
  /\bsont\s+c'est\b/gi,
  /\bpeut\s+être\s+que\b/gi, // often should be peut-être
  /\bpeutêtre\b/gi,
  /\bquandet\b/gi,
  /\blorsqu\b(?!['e])/gi,
  /\bparce\s+que\s+que\b/gi,
  /\bafin\s+que\s+de\b/gi,
  /\bde\s+manière\s+à\s+ce\s+que\b/gi,
  /\ben\s+fonction\s+si\b/gi,
  /\bau\s+niveau\s+de\s+la\s+France\b/gi,
  /\bconcernant\s+concernant\b/gi,
  /\bégalemment\b/gi,
  /\begalement\b/gi,
  /\bégalment\b/gi,
  /\bdifférend\b/gi, // vs différent — context needed
  /\bdifférends\b/gi,
  /\bglobalemment\b/gi,
  /\bglobalement\b/gi, // OK
  /\bnottament\b/gi,
  /\bnotament\b/gi,
  /\bnotamment\b/gi, // OK
  /\bsouvant\b/gi,
  /\bsouvant\b/gi,
  /\bsouvant\b/gi,
  /\bsouvant\b/gi,
  /\bsouvant\b/gi,
  /\bsouvant\b/gi,
  /\bsouvant\b/gi,
  /\bsouvant\b/gi,
];

// cleaner list
const list = [
  ["connaisance", /\bconnaisance\b/gi],
  ["connaitre/connait", /\bconna[iî]t(?!re)\b|\bconnaitre\b/gi],
  ["apparaitre", /\bapparaitre\b|\bapparait\b/gi],
  ["disparaitre", /\bdisparaitre\b|\bdisparait\b/gi],
  ["existance", /\bexistance\b/gi],
  ["necessaire", /\bnecessaire(ment)?\b/gi],
  ["personel", /\bpersonel(le)?\b/gi],
  ["précisement", /\bprécisement|précisemment\b/gi],
  ["problême", /\bprobl[êé]me\b/gi], // problême wrong, problème OK - check
  ["suffisement", /\bsuffisement|suffisemment\b/gi],
  ["égalemment", /\bégalemment|égalment|egalement\b/gi],
  ["notament", /\bnotament|nottament\b/gi],
  ["souvant", /\bsouvant\b/gi],
  ["language", /\blanguage\b/gi],
  ["independamment", /\bindépendamment\b/gi], // OK word
  ["indépendemment", /\bindépendemment|indépendement\b/gi],
  ["developement", /\bdévelopement|développemment\b/gi],
  ["environement", /\benvironement\b/gi],
  ["évenement", /\bévenement|évênement\b/gi],
  ["occurence", /\boccur+ences?\b/gi],
  ["réference", /\bréferences?\b/gi],
  ["professionel", /\bprofessionel(?!l)/gi],
  ["acceuil", /acceuil/gi],
  ["parmis", /\bparmis\b/gi],
  ["malgrès", /malgrès/gi],
  ["en faite", /\ben faite\b/gi],
  ["pallier à", /pallier à/gi],
  ["quelque soit", /quelque soit/gi],
  ["malgré que", /malgré que/gi],
  ["parceque", /parceque/gi],
  ["peut etre", /\bpeut etre\b/gi],
  ["plutot", /\bplutot\b/gi],
  ["deja/déja", /\bdeja\b|\bdéja\b/gi],
  ["apres", /\bapres\b/gi],
  ["grace a/à", /\bgrace a\b|\bgrace à\b/gi],
  ["a partir", /\ba partir\b/gi],
  ["a cause", /\ba cause\b/gi],
  ["a travers", /\ba travers\b/gi],
  ["c'est a dire", /c'est a dire/gi],
  ["en terme de", /en terme de/gi],
  ["dûe", /\bdûe\b/gi],
  ["du à", /\bdu à\b/gi],
  ["se sont pas", /se sont pas/gi],
  ["ne son pas", /ne son pas/gi],
  ["ils est", /\bils est\b/gi],
  ["elle sont", /\belle sont\b/gi],
  ["on à ", /\bon à\b/gi],
  ["ca ", /\bca\b/gi],
  ["cet a", /\bcet a\b/gi],
  ["céla", /\bcéla\b/gi],
  ["celà", /\bcelà\b/gi],
  ["lengtgy double words", /\b(\p{L}{3,})\s+\1\b/giu],
];

const hits = [];
for (const f of files) {
  const text = fs.readFileSync(path.join(dir, f), "utf8");
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/https?:\/\//.test(line) && !/"/.test(line)) continue;
    for (const [kind, re] of list) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(line))) {
        if (kind === "ca " && /ça/i.test(m[0])) continue;
        if (kind === "problême" && m[0].toLowerCase() === "problème") continue;
        if (kind === "independamment") continue;
        // filter code identifiers
        if (/^\s*(slug|url|href|id):/.test(line)) continue;
        hits.push({ file: f, line: i + 1, kind, match: m[0], snippet: line.trim().slice(0, 200) });
      }
    }
  }
}

const byKind = {};
hits.forEach((h) => (byKind[h.kind] = (byKind[h.kind] || 0) + 1));
console.log(byKind);
console.log("total", hits.length);
hits
  .filter((h) => h.kind !== "lengtgy double words")
  .forEach((h) => console.log(`${h.file}:${h.line} [${h.kind}] «${h.match}» ${h.snippet}`));
console.log("--- doubles ---");
hits
  .filter((h) => h.kind === "lengtgy double words")
  .slice(0, 40)
  .forEach((h) => console.log(`${h.file}:${h.line} «${h.match}» ${h.snippet}`));
fs.writeFileSync(path.join(__dirname, "_typos-fr.json"), JSON.stringify(hits, null, 2));

const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "content");
const files = fs
  .readdirSync(dir)
  .filter((f) => f.startsWith("poncif") || f === "visions-complements.ts");

const L = String.raw`(?<![\p{L}\p{N}_])`;
const R = String.raw`(?![\p{L}\p{N}_])`;
const u = (w) => new RegExp(`${L}${w}${R}`, "giu");

/** Vraies coquilles FR / typos fréquentes — pas les IDs de thèmes. */
const compiled = [
  ["Mitterand", u("Mitterand")],
  ["califronie", /califronie/giu],
  ["fairer", u("fairer")],
  ["acceuil", /acceuil/giu],
  ["acceuillir", /acceuillir/giu],
  ["developement", /developement/giu],
  ["environement", /environement/giu],
  ["independamment", /independamment/giu],
  ["professionel", new RegExp(`${L}professionel(?!le)${R}`, "giu")],
  ["language (FR)", new RegExp(`${L}language${R}`, "giu")],
  ["addresser", u("addresser")],
  ["connaitre", u("connaitre")],
  ["apparaitre", u("apparaitre")],
  ["disparaitre", u("disparaitre")],
  ["paraitre", u("paraitre")],
  ["entrainer", u("entrainer")],
  ["evenement", u("evenement")],
  ["evenements", u("evenements")],
  ["interet", u("interet")],
  ["interets", u("interets")],
  ["a ete", u("a ete")],
  ["ca", u("ca")],
  ["deja", u("deja")],
  ["apres", u("apres")],
  ["plutot", u("plutot")],
  ["etre", u("etre")],
  ["tres", u("tres")],
  ["meme", u("meme")],
  ["grace", u("grace")],
  ["des des", u("des des")],
  ["de de", u("de de")],
  ["le le", u("le le")],
  ["et et", u("et et")],
  ["du du", u("du du")],
  ["en en", u("en en")],
  ["un un", u("un un")],
  ["une une", u("une une")],
  ["pas pas", u("pas pas")],
  ["est est", u("est est")],
  ["sont sont", u("sont sont")],
  ["pour pour", u("pour pour")],
  ["dans dans", u("dans dans")],
  ["sur sur", u("sur sur")],
  ["par par", u("par par")],
  ["qui qui", u("qui qui")],
  ["que que", u("que que")],
  ["au au", u("au au")],
  ["aux aux", u("aux aux")],
  ["ce ce", u("ce ce")],
  ["se se", u("se se")],
  ["ne ne", u("ne ne")],
  ["ou ou", u("ou ou")],
  ["à à", u("à à")],
  ["d'un d'un", /d'un d'un/giu],
  ["l'on l'on", /l'on l'on/giu],
  ["c'est c'est", /c'est c'est/giu],
  ["n'est n'est", /n'est n'est/giu],
  ["Partiellement vrai \\(trop absolu\\)\\. Partiellement", /Partiellement vrai \(trop absolu\)\. Partiellement/g],
  ["Trop catégorique\\. Trop", /Trop catégorique\. Trop/g],
  ["double espace prose", /[^\s"]  {2,}[^\s"]/g],
  [",,", /,,/g],
  [";;", /;;/g],
];

const issues = [];
function add(file, line, kind, text, hit) {
  issues.push({ file, line, kind, hit, text: text.replace(/\s+/g, " ").trim().slice(0, 240) });
}

for (const f of files) {
  const lines = fs.readFileSync(path.join(dir, f), "utf8").split(/\r?\n/);
  lines.forEach((line, idx) => {
    const strings = [...line.matchAll(/(["'])((?:\\.|(?!\1).)*)\1/g)].map((m) => m[2]);
    for (let s of strings) {
      s = s.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\n/g, " ");
      if (/^https?:/.test(s)) continue;
      if (/^[a-z0-9._/-]+$/i.test(s) && s.length < 80) continue;
      if (/^(economie|energie|securite|education|fiscalite|societe|travail|environnement)$/.test(s)) continue;

      for (const [kind, re] of compiled) {
        re.lastIndex = 0;
        const m = s.match(re);
        if (!m) continue;
        if (kind.startsWith("language") && /English|natural language|programming language/i.test(s)) continue;
        if (kind === "ca" && /\b(California|CAF|cas-type|cas type|cas |CA\b)/i.test(s)) continue;
        if (kind === "grace" && /Grace/i.test(m[0]) && /[A-Z]/.test(m[0][0])) continue;
        if (kind === "meme" && /meme\s+si/i.test(s)) {
          /* still a missing accent on même */
        }
        add(f, idx + 1, kind, s, m[0]);
      }

      const o = (s.match(/«/g) || []).length;
      const cl = (s.match(/»/g) || []).length;
      if (o !== cl) add(f, idx + 1, "guillemets", s, `«${o} »${cl}`);
    }
  });
}

const seen = new Set();
const uniq = [];
for (const i of issues) {
  const k = `${i.file}:${i.line}:${i.kind}:${i.hit}`;
  if (seen.has(k)) continue;
  seen.add(k);
  uniq.push(i);
}

const byKind = {};
for (const i of uniq) byKind[i.kind] = (byKind[i.kind] || 0) + 1;
fs.writeFileSync(path.join(__dirname, "_coquilles-report.json"), JSON.stringify({ byKind, issues: uniq }, null, 2), "utf8");
console.log("issues", uniq.length);
console.log(JSON.stringify(byKind, null, 2));
for (const i of uniq) console.log(`${i.file}:${i.line} [${i.kind}] «${i.hit}» :: ${i.text}`);

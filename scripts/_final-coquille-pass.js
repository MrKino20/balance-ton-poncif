const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content");
const files = fs
  .readdirSync(dir)
  .filter((f) => f.startsWith("poncif") || f === "visions-complements.ts");

const L = String.raw`(?<![\p{L}\p{N}_])`;
const R = String.raw`(?![\p{L}\p{N}_])`;
const u = (w) => new RegExp(`${L}${w}${R}`, "giu");

const checks = [
  ["Trop catégorique résiduel après PV", /Partiellement vrai \(trop absolu\)\. Trop catégorique/giu],
  ["double Partiellement", /Partiellement vrai \(trop absolu\)\. Partiellement/giu],
  ["Mitterand", u("Mitterand")],
  ["acceuil", /acceuil/giu],
  ["parmis", u("parmis")],
  ["malgrès", /malgrès/giu],
  ["en faite", u("en faite")],
  ["pallier à", /pallier à/giu],
  ["quoi qu'il en soit typo", /quoi quil/giu],
  ["aujourd hui", /aujourd hui/giu],
  ["peut etre", /peut etre/giu],
  ["vis a vis", /vis a vis/giu],
  ["a priori sans trait", /(?<!-)a priori(?!-)/giu],
  ["etant donné", /etant donné/giu],
  ["étant donner", /étant donner/giu],
  ["quelque soit", /quelque soit/giu],
  ["malgré que", /malgré que/giu],
  ["au niveau de redundant style", null],
  ["s'avérer que", /s'avère que|s'avérer que/giu],
];

const hits = [];
for (const f of files) {
  const text = fs.readFileSync(path.join(dir, f), "utf8");
  const lines = text.split(/\r?\n/);
  lines.forEach((line, i) => {
    for (const [kind, re] of checks) {
      if (!re) continue;
      re.lastIndex = 0;
      if (re.test(line)) hits.push({ file: f, line: i + 1, kind, line: line.trim().slice(0, 200) });
    }
  });
}

// Also: find courts with leftover "trop catégorique" when verdict is partiellement-vrai
for (const f of files.filter((x) => x.startsWith("poncif"))) {
  const t = fs.readFileSync(path.join(dir, f), "utf8");
  const slugRe = /slug:\s*"([^"]+)"/g;
  let m;
  const indices = [];
  while ((m = slugRe.exec(t))) indices.push({ slug: m[1], i: m.index });
  for (let k = 0; k < indices.length; k++) {
    const chunk = t.slice(indices[k].i, k + 1 < indices.length ? indices[k + 1].i : t.length);
    const verdict = chunk.match(/verdict:\s*"([^"]+)"/)?.[1];
    const court = chunk.match(/argumentaireCourt:\s*\n?\s*"((?:\\.|[^"\\])*)"/)?.[1] || "";
    const arg = chunk.match(/argumentaire:\s*\n\s*"((?:\\.|[^"\\])*)"/)?.[1] || "";
    if (verdict === "partiellement-vrai") {
      if (/trop catégorique/i.test(court) && !/trop absolu/i.test(court)) {
        hits.push({ file: f, slug: indices[k].slug, kind: "PV court still says trop catégorique", line: court.slice(0, 160) });
      }
      if (/est trop catégorique/i.test(arg)) {
        hits.push({ file: f, slug: indices[k].slug, kind: "PV arg still says trop catégorique", line: arg.slice(0, 160) });
      }
    }
    if (verdict === "partiellement-faux" && /est trop catégorique/i.test(arg + court)) {
      hits.push({ file: f, slug: indices[k].slug, kind: "PF still says trop catégorique", line: (court || arg).slice(0, 160) });
    }
    if (verdict === "tres-exagere" && /est trop catégorique/i.test(arg + court)) {
      hits.push({ file: f, slug: indices[k].slug, kind: "TE still says trop catégorique", line: (court || arg).slice(0, 160) });
    }
    if (verdict === "trop-categorique" && /partiellement vrai \(trop absolu\)/i.test(court + arg)) {
      hits.push({ file: f, slug: indices[k].slug, kind: "TC still says PV trop absolu", line: (court || arg).slice(0, 160) });
    }
  }
}

console.log("hits", hits.length);
hits.forEach((h) => console.log(JSON.stringify(h)));
fs.writeFileSync(path.join(__dirname, "_final-coquille.json"), JSON.stringify(hits, null, 2));

const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "content");
const files = fs.readdirSync(dir).filter((f) => f.startsWith("poncif") && f.endsWith(".ts"));
const courts = [];
const args = [];
const issues = [];

const L = String.raw`(?<![\p{L}\p{N}_])`;
const R = String.raw`(?![\p{L}\p{N}_])`;

// Homophones / coquilles contextuelles (heuristiques)
const heuristics = [
  { kind: "a + infinitif?", re: new RegExp(`${L}a (être|avoir|faire|dire|voir|aller|venir|falloir|pouvoir|devoir)${R}`, "giu") },
  { kind: "ou → où?", re: /\bou (est|sont|était|étaient|se trouve|se situ)/giu },
  { kind: "la → là?", re: /\bde la\b(?= !)/giu },
  { kind: "sa → ça?", re: /\bsa (veut|fait|dit) dire\b/giu },
  { kind: "ces → ses?", re: /\bces (propres|parents|enfants) /giu },
  { kind: "son → sont?", re: /\bson (des|les|une|un)\b/giu },
  { kind: "on n'", re: /\bon (a|est|avait|était) (pas|plus|jamais|rien)\b/giu }, // often should be on n'a
  { kind: "peut etre", re: /peut etre/giu },
  { kind: "quelqu' un", re: /quelqu'\s+un/giu },
  { kind: "aujourd' hui", re: /aujourd'\s+hui/giu },
  { kind: "c est", re: /\bc est\b/giu },
  { kind: "d avantage", re: /\bd avantage\b/giu },
  { kind: "vis a vis", re: /vis a vis/giu },
  { kind: "quoi que", re: /\bquoi que\b/giu }, // sometimes quoique
  { kind: "en faite", re: /\ben faite\b/giu },
  { kind: "malgrès", re: /malgrès/giu },
  { kind: "parmiés", re: /parmis\b/giu },
  { kind: "pallier à", re: /pallier à/giu },
  { kind: "au jourd", re: /au jourd/giu },
  { kind: "s'est fait + adj", re: /s'est fait (\w+e)\b/giu },
];

for (const f of files) {
  const t = fs.readFileSync(path.join(dir, f), "utf8");
  const slugRe = /slug:\s*"([^"]+)"/g;
  let m;
  const indices = [];
  while ((m = slugRe.exec(t))) indices.push({ slug: m[1], i: m.index });
  for (let k = 0; k < indices.length; k++) {
    const start = indices[k].i;
    const end = k + 1 < indices.length ? indices[k + 1].i : t.length;
    const chunk = t.slice(start, end);
    const court = chunk.match(/argumentaireCourt:\s*\n?\s*"((?:\\.|[^"\\])*)"/)?.[1];
    const arg = chunk.match(/argumentaire:\s*\n\s*"((?:\\.|[^"\\])*)"/)?.[1];
    const title = chunk.match(/title:\s*"([^"]+)"/)?.[1];
    const verdict = chunk.match(/verdict:\s*"([^"]+)"/)?.[1];
    if (court) courts.push({ file: f, slug: indices[k].slug, court: court.replace(/\\"/g, '"') });
    if (arg) args.push({ file: f, slug: indices[k].slug, arg: arg.replace(/\\"/g, '"') });

    const proseBlocks = [];
    for (const field of ["argumentaireCourt", "argumentaire"]) {
      const mm = chunk.match(new RegExp(`${field}:\\s*\\n?\\s*"((?:\\\\.|[^"\\\\])*)"`));
      if (mm) proseBlocks.push(mm[1]);
    }
    const sum = chunk.match(/summary:\s*\[([\s\S]*?)\],\s*\n\s*(?:figures|chart|facts)/);
    if (sum) {
      for (const sm of sum[1].matchAll(/"((?:\\.|[^"\\])*)"/g)) proseBlocks.push(sm[1]);
    }
    const facts = chunk.match(/facts:\s*\[([\s\S]*?)\],\s*\n\s*(?:limits|chart|sources)/);
    if (facts) {
      for (const sm of facts[1].matchAll(/"((?:\\.|[^"\\])*)"/g)) proseBlocks.push(sm[1]);
    }

    for (const raw of proseBlocks) {
      const s = raw.replace(/\\"/g, '"').replace(/\\n/g, " ");
      for (const h of heuristics) {
        h.re.lastIndex = 0;
        const hit = s.match(h.re);
        if (!hit) continue;
        // filter known false positives
        if (h.kind === "on n'" && /on n'(a|est|avait|était)/.test(s)) continue;
        if (h.kind === "a + infinitif?" && /n'a (être|avoir)/.test(s)) continue;
        if (h.kind === "quoi que" && /quoi que (ce soit|l'on|vous|tu)/i.test(s)) continue;
        issues.push({
          file: f,
          slug: indices[k].slug,
          kind: h.kind,
          hit: hit[0],
          title,
          verdict,
          excerpt: s.slice(Math.max(0, hit.index - 40), hit.index + hit[0].length + 60),
        });
      }

      // Court starts with wrong verdict wording vs verdict field
      if (court && verdict) {
        const c = court.replace(/\\"/g, '"');
        if (verdict === "partiellement-vrai" && /trop catégorique/i.test(c) && !/trop absolu/i.test(c)) {
          issues.push({ file: f, slug: indices[k].slug, kind: "court/verdict mismatch", hit: "trop catégorique", title, verdict, excerpt: c.slice(0, 120) });
        }
        if (verdict === "trop-categorique" && /^Partiellement vrai/i.test(c)) {
          issues.push({ file: f, slug: indices[k].slug, kind: "court/verdict mismatch", hit: "PV court + TC verdict", title, verdict, excerpt: c.slice(0, 120) });
        }
        if (verdict === "partiellement-faux" && /^Trop catégorique/i.test(c)) {
          issues.push({ file: f, slug: indices[k].slug, kind: "court/verdict mismatch", hit: "TC court + PF verdict", title, verdict, excerpt: c.slice(0, 120) });
        }
        if (verdict === "tres-exagere" && /^Trop catégorique/i.test(c)) {
          issues.push({ file: f, slug: indices[k].slug, kind: "court/verdict mismatch", hit: "TC court + TE verdict", title, verdict, excerpt: c.slice(0, 120) });
        }
      }
    }
  }
}

fs.writeFileSync(path.join(__dirname, "_prose-heuristics.json"), JSON.stringify({ issues, courts: courts.length, args: args.length }, null, 2), "utf8");
console.log("heuristic hits", issues.length);
const by = {};
for (const i of issues) by[i.kind] = (by[i.kind] || 0) + 1;
console.log(by);
issues.slice(0, 100).forEach((i) => console.log(`${i.slug} [${i.kind}] «${i.hit}» ${i.excerpt.replace(/\s+/g, " ")}`));

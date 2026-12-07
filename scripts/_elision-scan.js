const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content");
const files = fs
  .readdirSync(dir)
  .filter((f) => /\.ts$/.test(f) && (f.startsWith("poncif") || f.startsWith("vision")));

// Missing elision: de/le/la/je/me/te/se/ne/que + vowel (excluding known OK cases)
const re = /\b(de|le|la|je|me|te|se|ne|que) ([aeiouyàâäéèêëïîôùûüæœAEIOUYÀÂÄÉÈÊËÏÎÔÙÛÜÆŒ])/gu;

const allow = [
  // Spanish/foreign
  /^de a(vance|ctividad|ños)/i,
  /^de e(spaña|l )/i,
  /^de l[ao]\b/i, // de la / de lo Spanish
  // French OK without elision
  /^la (Hague|Haute|Hongrie|Hollande|Havre|Hay-)/i, // H aspiré or proper
  /^le (Havre|Hong|Yuan|Yemen|Yoga|Yes|One|ONERA|OCDE|ONU|OTAN|OFCE|OFDT|OMS|ORSEC|IRSN|Insee|État|USB|UE\b|URL|IA\b|IFI|ISF|IR\b|IPP|INDEC|INAO)/i,
  /^de (Hague|Haute|Hongrie|Hollande|Yemen|Yoga|Yes|one|un |une |euro|eux|elle|elles|ici|où|autant|ailleurs|abord|après|avec|avant|avis|accord|âge|aide|aides|actifs|activité|activités|autres|autre |eau |eaux |emploi|emplois|écart|écarts|élève|élèves|état|états|étude|études|effet|effets|impôt|impôts|immigré|immigrés|immigration|offre|of |or )/i,
  // "de un/une" should actually be d'un/d'une - FLAG those
];

const hits = [];
for (const f of files) {
  const lines = fs.readFileSync(path.join(dir, f), "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    if (/^\s*(slug|url|href|title: \"[A-Z][a-z]+ de )/i.test(line) && /Informe|Incidencia|Banco/.test(line)) return;
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(line))) {
      const pair = m[0];
      // skip if clearly OK patterns
      if (/^de (un |une |euro|eux|elle|elles|ici|où|autant|ailleurs|abord|après|avec|avant|avis)/i.test(pair)) {
        // de un/une = often should be d' — keep
        if (!/^de (un |une )/i.test(pair)) continue;
      }
      if (/^le ([A-Z]{2,}|Insee|État|OFCE|OFDT|OMS|IRSN|INAO|OCDE|ONU|OTAN|IFI|ISF)\b/.test(pair)) continue;
      if (/^la (Hague|Haute|Hongrie|Hollande)\b/i.test(pair)) continue;
      if (/^de (Haute|Hongrie|Hollande|Hague)\b/i.test(pair)) continue;
      // "que on" should be qu'on — flag
      // "se a" should be s'a — flag
      // filter "de emploi" etc that need d'
      hits.push({ file: f, line: i + 1, match: pair, snippet: line.trim().slice(0, 200) });
    }
  });
}

// Deduplicate and show only suspicious missing elisions (not Spanish, not H aspiré)
const suspicious = hits.filter((h) => {
  const p = h.match.toLowerCase();
  // Always flag these classic mistakes
  if (/^(de|le|la|se|ne|me|te|que) [aeiouyàâäéèêëïîôùûü]/.test(p)) {
    // Many "de activité" etc in "de haute activité" - "de haute" is OK (h consonant sound? haute has h muet actually - "d'haute" is WRONG, "de haute" is correct because adjective)
    // "de emploi" → should be "d'emploi"
    // Rule of thumb: de + noun starting with vowel → d'
    // de + adjective can stay
    if (/^de (haute|faible|faible|autre|autres|autant|abord|après|avec|avant|avis|actifs|active|ancien|ancienne|environ|environ|environ)\b/.test(p)) return false;
    if (/^le (1|2|3|4|5|6|7|8|9|ier|ii|iii)/i.test(h.match)) return false;
    if (/informe|incidencia|banco|avance|nivel|actividad|pobreza/i.test(h.snippet)) return false;
    if (/^le [A-Z]/.test(h.match) && /yuan|OCDE|ONU|OFCE|Insee|État|IFI|ISF|IRSN|OMS|OTAN/.test(h.match + h.snippet)) return false;
  }
  return true;
});

console.log("raw", hits.length, "filtered", suspicious.length);
suspicious.slice(0, 60).forEach((h) => console.log(`${h.file}:${h.line} «${h.match}» — ${h.snippet}`));
fs.writeFileSync(path.join(__dirname, "_elision.json"), JSON.stringify(suspicious, null, 2));

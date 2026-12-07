const fs = require("fs");
const path = require("path");

/**
 * Règle : raccourci trop absolu ≠ forcément faux.
 * - partiellement-vrai = fond penche vrai, formule trop absolue
 * - trop-categorique = l'absolu fait basculer du mauvais côté
 * - tres-exagere = ordre de grandeur gonflé
 * - partiellement-faux = une partie vraie, la suite non
 */
const CONSERVATIVE = {
  // ——— partiellement-vrai : fond penche vrai ———
  "construire-fait-baisser-loyers": "partiellement-vrai",
  "ecrans-detruisent-cerveau": "partiellement-vrai",
  "pesticides-font-disparaitre-abeilles": "partiellement-vrai",
  "france-toujours-terre-immigration": "partiellement-vrai",
  "zfe-interdit-pauvres": "partiellement-vrai",
  "sans-immigration-plus-de-medecins": "partiellement-vrai",
  "meritocratie-meme-depart": "partiellement-vrai",
  "capitalisation-capital-culturel": "partiellement-vrai",
  "histoire-uniquement-vainqueurs": "partiellement-vrai",
  "genre-construction-sociale": "partiellement-vrai",
  "europe-nous-vole": "partiellement-vrai",
  "cannabis-supprime-trafic": "partiellement-vrai",
  "pib-reponse-a-tout": "partiellement-vrai",
  "deepfake-plus-aucune-verite": "partiellement-vrai",
  "recycler-plastique-regle-tout": "partiellement-vrai",
  "fonctionnaires-coutent-plus-que-pib": "partiellement-vrai",
  "impots-riches-rapportent": "partiellement-vrai",
  "plafonnement-loyers": "partiellement-vrai",
  "sans-nucleaire-noir": "partiellement-vrai",
  "enfants-immigres-reussissent": "partiellement-vrai",
  "trente-cinq-heures-emploi": "partiellement-vrai",
  "securite-mieux-ou-pire-30-ans": "partiellement-vrai",
  "immigration-enrichit-forcement": "partiellement-vrai",

  // ——— partiellement-faux : vrai + faux collés ———
  "retraites-ponzi-legale": "partiellement-faux",
  "medecins-numerus-uniquement": "partiellement-faux",
  "loyers-que-airbnb": "partiellement-faux",
  "depense-revient-forcement": "partiellement-faux",
  "baisser-impots-riches": "partiellement-faux",
  "nucleaire-dangereux-depasse": "partiellement-faux",

  // ——— très exagéré ———
  "ame-coute-fortune": "tres-exagere",
  "niveau-scolaire-seffondre": "tres-exagere",
  "france-en-faillite": "tres-exagere",
  "tchernobyl-nucleaire-tue-enormement": "tres-exagere",
};

const dir = path.join(__dirname, "..", "content");
const files = fs.readdirSync(dir).filter((f) => f.startsWith("poncif") && f.endsWith(".ts"));
const report = [];

for (const f of files) {
  let t = fs.readFileSync(path.join(dir, f), "utf8");
  let changed = false;
  for (const [slug, neu] of Object.entries(CONSERVATIVE)) {
    const re = new RegExp(`(slug:\\s*"${slug}"[\\s\\S]*?verdict:\\s*")([^"]+)(")`);
    const m = t.match(re);
    if (!m) continue;
    const old = m[2];
    if (old === neu) {
      report.push({ slug, old, neu, status: "already" });
      continue;
    }
    t = t.replace(re, `$1${neu}$3`);
    changed = true;
    report.push({ slug, old, neu, status: "updated", file: f });
  }
  if (changed) fs.writeFileSync(path.join(dir, f), t, "utf8");
}

fs.writeFileSync(path.join(__dirname, "_reclass-report.json"), JSON.stringify(report, null, 2), "utf8");
const up = report.filter((r) => r.status === "updated");
console.log(up.length, "updated");
up.forEach((r) => console.log(r.slug, r.old, "→", r.neu));

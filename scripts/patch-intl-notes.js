const fs = require("fs");
const path = require("path");

/** Notes internationales courtes à injecter quand international: [] */
const NOTES = {
  "eoliennes-facture-300":
    "Eurostat H2 2024 : France 29,26 €/100 kWh ménages TTC ; Allemagne 39,43 (1er UE) alors que l'éolien y pèse ~28 % (Destatis). La facture mélange taxes, réseaux, prix de gros — pas « +300 % à cause des éoliennes ».",
  "sans-nucleaire-noir":
    "Destatis 2024 : Allemagne à 0 % nucléaire, ~503 TWh produits (charbon encore ~21 %). Preuve qu'on peut vivre sans nucléaire électrique — pas qu'on est « dans le noir », ni que le mix FR (67 % nucléaire) se copie.",
  "teletravail-tue-productivite":
    "OCDE (enquête managers/salariés, 25 pays) : jugement globalement positif ; productivité perçue en hausse chez une majorité de managers, avec risque de baisse si télétravail excessif. Dosage 2–3 j/semaine souvent cité — pas « tué ».",
  "fonctionnaires-coutent-plus-que-pib":
    "Eurostat : rémunérations des administrations ~10,3 % du PIB UE ; France ~12,4 % — haut, loin de « plus que le PIB ». Danemark/Finlande plus hauts. Débat de modèle, pas d'hyperbole.",
  "fraude-sociale-plus-fiscale":
    "Commission UE : VAT compliance gap 2023 ≈ 128 Md€ (9,5 % du VTTL). Un stock fiscal estimé existe à l'échelle UE. Sans méthode comparable au HCFiPS social côté France, le slogan « social > fiscal » ne tient pas.",
  "zfe-interdit-pauvres":
    "Londres ULEZ (1 an) : NO₂ roadside −27 % vs scénario sans ULEZ. Critère = normes véhicule. LEZ européennes : ~−4 % PM2.5 en moyenne (panel). Débat social réel ; interdiction de caste absolue non.",
  "mourir-avant-retraite":
    "OCDE Pensions at a Glance 2025 : EV restante à 65 ans ~18,5 ans (H) / 21,6 (F) en moyenne ; France parmi les plus hautes. Sortie effective ~63–65 ans. « Tous morts avant » nie ces moyennes.",
  "ame-coute-fortune":
    "Des accès aux soins pour personnes sans couverture complète existent sous d'autres noms ailleurs (urgences / NHS entitlements). Le coût AME (~1,5 Md€) se discute en partage du budget — pas comme fortune + aimant magique.",
  "caf-42-etrangers":
    "Aucune série OCDE/Eurostat standard ne pose « 42 % des allocataires CAF ». Les parts d'étrangers dans la protection sociale varient selon le dispositif — le 42 % reste une confusion foyers/individus française.",
  "macron-1800-africains":
    "Aucune table OCDE ne décrit un chèque standard de 1 800 €/mois « à l'installation » pour les Africains en France. Aides d'asile/intégration existent ailleurs sous formes très différentes — le slogan reste non établi.",
  "boomers-tout-vole":
    "OCDE / comptes générationnels : les transferts publics nets varient selon l'âge et le pays. Aucune série ne valide « les boomers ont tout pris » comme solde unique — débat de répartition, pas de verdict magique.",
  "jeunes-tous-feignants":
    "OCDE Employment Outlook : taux d'emploi des jeunes et NEET varient fortement. Aucun tableau ne dit « les jeunes préfèrent les aides » comme loi. Débat sur insertion et qualité d'emploi.",
  "ecologie-religion-bobos":
    "IPCC / AIE : le constat climatique et énergétique est scientifique, pas une « religion ». Les préférences de mode de vie (urbain, aisé) existent — elles ne transforment pas le forçage CO₂ en opinion.",
  "etat-forcement-pourri":
    "OCDE Government at a Glance / Eurostat : efficacité et satisfaction varient selon les services. « Tout ce que fait l'État est inefficace » n'a pas de série. Débat sur quels services, quels indicateurs.",
  "migrants-tous-argent-gratuit":
    "OCDE International Migration Outlook : motifs de migration = travail, famille, asile, études. « Juste pour les aides » n'est pas le motif dominant dans les enquêtes standard.",
  "vaccins-covid-tues":
    "OMS GACVS : bénéfices > risques ; effets graves rares (myocardite…). Une mort après injection ≠ causalité sans investigation vs mortalité de fond.",
  "rechauffement-cycle-naturel":
    "IPCC AR6 : forçage naturel −0,1 à +0,1 °C vs +1,07 °C humain (2010–2019 vs 1850–1900). Les cycles existent ; ils ne portent pas la tendance actuelle.",
  "froid-tue-plus-que-canicule":
    "Lancet Public Health Europe 1991–2020 : ~364k décès/an liés au froid vs ~44k chaleur. Vrai aujourd'hui — le ratio devrait baisser sous réchauffement (même étude).",
  "5g-cancer":
    "OMS + ICNIRP : pas d'effet sanitaire causal lié aux RF sous guidelines ; seul effet substantié = chauffage. 5G couverte par ICNIRP 2020.",
};

const contentDir = path.join(__dirname, "..", "content");
const files = fs.readdirSync(contentDir).filter((f) => f.startsWith("poncifs") && f.endsWith(".ts"));

let patched = 0;
for (const file of files) {
  let text = fs.readFileSync(path.join(contentDir, file), "utf8");
  let changed = false;
  for (const [slug, note] of Object.entries(NOTES)) {
    const re = new RegExp(
      `(slug:\\s*"${slug}"[\\s\\S]*?international:\\s*)\\[\\s*\\]`,
      "m",
    );
    if (re.test(text)) {
      const esc = JSON.stringify(note);
      text = text.replace(re, `$1[\n      ${esc},\n    ]`);
      changed = true;
      patched++;
      console.log("patched", slug, "in", file);
    }
  }
  if (changed) fs.writeFileSync(path.join(contentDir, file), text);
}
console.log("done", patched);

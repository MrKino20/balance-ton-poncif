const fs = require("fs");
const path = require("path");

const CONTENT = path.join(__dirname, "..", "content");
const vids = JSON.parse(fs.readFileSync(path.join(__dirname, "_scilabus-videos.json"), "utf8"));

// Curated Scilabus titles with clear poncif potential
const CANDIDATES = [
  { title: "Mythe ? \"Il suffit de le vouloir pour perdre du poids\"", topic: "volonté seule / obésité" },
  { title: "Obésité, surpoids, normalité : quand l'IMC se trompe", topic: "IMC = vérité absolue" },
  { title: "Ce que personne ne comprend sur l'obésité", topic: "obèse en bonne santé / volonté" },
  { title: "La science dit-elle vraiment de marcher pieds nus ?", topic: "earthing / grounding guérit" },
  { title: "Ce qu'on dit sur le pH est FAUX", topic: "régime alcalin / pH du corps" },
  { title: "La vérité sur les produits \"chimiques\"", topic: "chimique = poison" },
  { title: "L'alcool s'évapore-t-il vraiment à la cuisson ?", topic: "alcool cuisine = 0" },
  { title: "Combien d'alcool y a-t-il dans le pain ?", topic: "pain alcool" },
  { title: "Des plats alcoolisés à la cantine : OK ou pas ?", topic: "alcool alimentaire" },
  { title: "Le VRAI problème des thérapies alternatives", topic: "médecines alternatives" },
  { title: "Les kinés : un réel pouvoir dans les mains ou du mentalisme ?", topic: "kiné / placebo" },
  { title: "Quand les médecins nous mentent, est-ce pour notre bien ? #placebo", topic: "placebo / mensonge médical" },
  { title: "Les métaux de nos bijoux nous affaiblissent ?!", topic: "bijoux / radiesthésie proche" },
  { title: "5 mythes sur le rasage et l'épilation des poils", topic: "rasage densifie les poils" },
  { title: "Les cernes ne sont pas un signe de fatigue", topic: "cernes = fatigue" },
  { title: "Mythe : est-on plus grand le matin que le soir ?", topic: "taille matin/soir" },
  { title: "Faut-il VRAIMENT porter du blanc en été ?", topic: "blanc = plus frais" },
  { title: "Météo : la température ressentie est-elle une supercherie ?", topic: "température ressentie" },
  { title: "La vérité derrière la surmortalité présentée dans les médias", topic: "surmortalité médias" },
  { title: "L'oignon dans la chaussette pour le rhume, ça marche ou pas ?", topic: "remède grand-mère" },
  { title: "J’ai lu 42 études sur la lumière rouge, voilà ce que j’ai appris", topic: "masque lumière rouge" },
  { title: "Masque lumière rouge : arnaque ou pas ?", topic: "lumière rouge wellness" },
  { title: "Le jetlag social, ce décalage que vous vivez chaque week-end", topic: "sommeil week-end" },
  { title: "Pourquoi \"demain, j'arrête\" ne marche pas ?", topic: "addiction volonté" },
  { title: "Ce qu’on a appris à l’école et qui n’est plus vrai aujourd’hui", topic: "mythes scolaires" },
  { title: "Comment j'ai debunk la marche du progrès", topic: "évolution linéaire" },
  { title: "Votre dentiste veut que vous gardiez le dentifrice dans la bouche", topic: "fluor / rinçage" },
  { title: "L’écriture inclusive a-t-elle un intérêt ? Quelles preuves ?", topic: "écriture inclusive" },
  { title: "les spatules en plastique sont toxiques???", topic: "plastique cuisine" },
  { title: "C'est la loi de la jungle dans la flore intestinale !", topic: "microbiote / détox" },
];

function loadSlugs() {
  const files = fs.readdirSync(CONTENT).filter((f) => f.startsWith("poncifs") && f.endsWith(".ts"));
  const rows = [];
  for (const f of files) {
    const t = fs.readFileSync(path.join(CONTENT, f), "utf8");
    const parts = t.split(/slug:\s*"/);
    for (let i = 1; i < parts.length; i++) {
      const slug = parts[i].slice(0, parts[i].indexOf('"'));
      const title = (parts[i].match(/title:\s*"([^"]+)"/) || [])[1] || "";
      rows.push({ slug, title });
    }
  }
  return rows;
}

function findVid(titlePrefix) {
  const key = titlePrefix.slice(0, 28).toLowerCase();
  return vids.find((v) => v.title.toLowerCase().includes(key.slice(0, 20)));
}

const rows = loadSlugs();
const blobAll = rows.map((r) => (r.slug + " " + r.title).toLowerCase()).join("\n");

const bridges = [
  ["poids", "volont", "obes", "imc", "mindset"],
  ["pieds", "earthing", "ground"],
  ["ph ", "alcalin"],
  ["chimique", "naturel"],
  ["alcool", "vin"],
  ["therapie", "homeopath", "alternat"],
  ["rasage", "poil"],
  ["sommeil", "dormir", "jetlag"],
  ["fluor", "dentifrice"],
  ["plastique", "toxique"],
  ["microbiote", "intestin"],
  ["cernes", "fatigue"],
];

function statusFor(topic, title) {
  const hay = (topic + " " + title).toLowerCase();
  let best = 0;
  let hit = "";
  for (const r of rows) {
    const b = (r.slug + " " + r.title).toLowerCase();
    let n = 0;
    for (const w of hay.split(/[^a-z0-9àâäéèêëïîôùûüç]+/).filter((x) => x.length > 3)) {
      if (b.includes(w)) n++;
    }
    if (hay.includes("obes") && b.includes("obes")) n += 3;
    if (hay.includes("alcool") && (b.includes("alcool") || b.includes("vin"))) n += 3;
    if (hay.includes("sommeil") || hay.includes("jetlag")) {
      if (b.includes("dormir") || b.includes("sommeil")) n += 3;
    }
    if (hay.includes("chimique") && b.includes("chim")) n += 2;
    if (hay.includes("ph") && b.includes("ph")) n += 2;
    if (n > best) {
      best = n;
      hit = r.slug;
    }
  }
  if (best >= 5) return { status: "COVERED", hit, best };
  if (best >= 3) return { status: "NEAR", hit, best };
  return { status: "NEW", hit, best };
}

console.log("=== SCILABUS → CATALOGUE ===\n");
for (const c of CANDIDATES) {
  const s = statusFor(c.topic, c.title);
  const v = findVid(c.title) || vids.find((x) => x.title === c.title);
  console.log(s.status, "|", c.topic);
  console.log("  ", c.title);
  if (s.hit) console.log("   ->", s.hit);
  if (v) console.log("   YT", v.url);
  console.log("");
}

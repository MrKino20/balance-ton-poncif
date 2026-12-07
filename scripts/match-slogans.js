const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "content");
const files = fs.readdirSync(dir).filter((f) => f.startsWith("poncifs") && f.endsWith(".ts"));
const rows = [];
for (const f of files) {
  const t = fs.readFileSync(path.join(dir, f), "utf8");
  const blocks = t.split(/slug:\s*"/);
  for (let i = 1; i < blocks.length; i++) {
    const slug = blocks[i].slice(0, blocks[i].indexOf('"'));
    const title = (blocks[i].match(/title:\s*"([^"]+)"/) || [])[1] || "";
    const tags = (blocks[i].match(/tags:\s*\[([^\]]*)\]/) || [])[1] || "";
    rows.push({ slug, title: title.toLowerCase(), tags: tags.toLowerCase(), raw: title });
  }
}

const slogans = [
  ["eco", "L'école est une arnaque conçue pour fabriquer des esclaves du salariat."],
  ["eco", "Le CDI est la drogue la plus dangereuse de notre génération."],
  ["eco", "Si tu es pauvre à 30 ans, c'est uniquement de ta faute et de ton mindset."],
  ["eco", "Travailler dur ne rend jamais riche, seul l'effet de levier compte."],
  ["eco", "L'inflation est un vol organisé par les banques centrales pour t'appauvrir."],
  ["eco", "Le livret A te fait perdre de l'argent chaque seconde."],
  ["eco", "Les impôts en France sont du racket légal."],
  ["eco", "L'argent liquide va bientôt disparaître pour que l'État contrôle chaque centime."],
  ["eco", "Acheter sa résidence principale est le pire investissement financier possible."],
  ["eco", "Le système des retraites est une pyramide de Ponzi légale qui va s'effondrer avant tes 50 ans."],
  ["eco", "Les milliardaires ne paient littéralement zéro euro d'impôt."],
  ["eco", "L'IA va remplacer 90 % des emplois de bureau d'ici 2 ans."],
  ["eco", "Les cryptomonnaies sont la seule porte de sortie face à la faillite des États."],
  ["eco", "Le SMIC est fait pour te maintenir juste assez en vie pour revenir bosser le lundi."],
  ["soc", "Les hommes et les femmes ne peuvent jamais être amis sans arrière-pensée."],
  ["soc", "80 % des femmes ne veulent que les 20 % d'hommes les plus riches et grands."],
  ["soc", "Tous les hommes sont des prédateurs potentiels."],
  ["soc", "Le patriarcat explique 100 % des écarts de salaire et des comportements humains."],
  ["soc", "La société moderne essaie de féminiser et d'affaiblir les hommes occidentaux."],
  ["soc", "Un homme qui pleure perd immédiatement tout respect aux yeux de sa partenaire."],
  ["soc", "Le mariage est un contrat juridique conçu pour ruiner l'homme en cas de divorce."],
  ["soc", "Les réseaux sociaux ont détruit la valeur de la fidélité."],
  ["soc", "La masculinité toxique n'existe pas, c'est juste de la virilité normale."],
  ["soc", "Les femmes d'aujourd'hui ne savent plus cuisiner ni tenir un foyer."],
  ["soc", "Être mère au foyer est la plus belle forme d'esclavage moderne."],
  ["soc", "La culture du viol est partout dans chaque film et chaque pub."],
  ["sante", "Les médecins ne veulent pas te guérir, ils veulent des clients à vie pour Big Pharma."],
  ["sante", "Le sucre est une drogue plus addictive que la cocaïne."],
  ["sante", "Les huiles végétales de graines sont du poison industriel pur."],
  ["sante", "Le petit-déjeuner est une invention marketing des vendeurs de céréales."],
  ["sante", "L'eau du robinet est pleine de perturbateurs endocriniens qui baissent la testostérone."],
  ["sante", "Le cancer est un business trop rentable pour qu'on sorte le remède qui existe déjà."],
  ["sante", "Le soleil ne donne pas le cancer, c'est la crème solaire chimique qui te rend malade."],
  ["sante", "Les légumes modernes n'ont plus aucun nutriment par rapport à il y a 50 ans."],
  ["sante", "La dépression n'existe pas, il suffit d'aller à la salle et douches froides."],
  ["sante", "Le gluten et le lait de vache détruisent ton cerveau et tes intestins."],
  ["sante", "Les écrans détruisent définitivement le cerveau des enfants dès 3 ans."],
  ["pol", "La France est devenue une dictature sanitaire et numérique."],
  ["pol", "Les journalistes sont tous des perroquets qui lisent les fiches de l'Élysée."],
  ["pol", "L'OTAN et les États-Unis sont les seuls responsables de toutes les guerres actuelles."],
  ["pol", "Les BRICS vont détruire le dollar et la domination occidentale dès l'année prochaine."],
  ["pol", "La télé est une arme de distraction massive pour lobotomiser les retraités."],
  ["pol", "Aucun politique n'a jamais mis les pieds dans un supermarché ou pris le métro."],
  ["pol", "La démocratie n'existe pas, on choisit la couleur de nos chaînes tous les 5 ans."],
  ["pol", "Les associations subventionnées sont des mafias qui vivent sur le dos du contribuable."],
];

const keywords = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9%\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3);

function score(slogan, row) {
  const sw = new Set(keywords(slogan));
  const tw = new Set(keywords(row.title + " " + row.tags + " " + row.slug));
  let hit = 0;
  for (const w of sw) if (tw.has(w)) hit++;
  return hit;
}

for (const [cat, slogan] of slogans) {
  const ranked = rows
    .map((r) => ({ ...r, sc: score(slogan, r) }))
    .filter((r) => r.sc >= 2)
    .sort((a, b) => b.sc - a.sc)
    .slice(0, 3);
  const status = ranked.length && ranked[0].sc >= 3 ? "OVERLAP" : ranked.length ? "NEAR" : "NEW";
  console.log(
    `${status}\t${cat}\t${slogan}\t=> ${ranked.map((r) => `${r.slug}(${r.sc})`).join(" | ") || "—"}`,
  );
}
console.log("CATALOG", rows.length);

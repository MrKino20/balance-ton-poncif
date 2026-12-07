import type { Poncif } from "@/lib/types";

/**
 * Lot Shorts « Santé / Biohacking » — novembre 2026.
 * Slogans anti-système viraux. Sources Anses, HAS, OMS, Inserm.
 */
export const PONCIFS_SHORTS_SANTE: Poncif[] = [
  {
    slug: "medecins-big-pharma-clients",
    title: "Les médecins ne veulent pas te guérir, ils veulent des clients à vie pour Big Pharma",
    themes: ["sante"],
    tags: ["médecine", "has", "industrie"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "OMS / EMA : guidelines de guérison ou rémission, et règles de transparence des liens d'intérêts. Le risque de biais est reconnu — ce n'est pas la preuve d'un complot « clients à vie ».",
    ],
    argumentaireCourt:
      "Non établi / jugement. Aucune série ne mesure « l'intention de ne pas guérir ». Des conflits d'intérêts et des surprescriptions se documentent cas par cas. « Clients à vie pour Big Pharma » est un mobile inventé, pas un fait.",
    reviewed: "2026-11-26",
    summary: [
      "Des médecins soignent, guérissent, vaccinent, opèrent — avec des taux de succès publiés selon les pathologies.",
      "L'industrie du médicament finance de la R&D et du marketing ; les règles de transparence (liens d'intérêts) existent précisément parce que le risque de biais est réel.",
      "Passer du risque de biais à « ils ne veulent pas te guérir » est un saut moral, pas une mesure.",
    ],
    figures: [
      { value: "Jugement", label: "Mobile attribué", detail: "Pas un indicateur sanitaire." },
      { value: "Cas par cas", label: "Conflits d'intérêts", detail: "Déclarables / contrôlables — ≠ complot universel." },
    ],
    facts: [
      {
        heading: "Ce qui se vérifie, ce qui ne se vérifie pas",
        paragraphs: [
          "On peut mesurer des prescriptions, des recommandations HAS, des essais cliniques, des rémissions. On ne peut pas mesurer « tous les médecins veulent des clients à vie » comme un fait matériel.",
          "Des scandales sanitaires et des surprescriptions ont existé : ils se documentent dossier par dossier. Le slogan les généralise en essence de la profession.",
        ],
      },
    ],
    limits: ["Cette fiche ne solde pas chaque affaire industrielle. Elle refuse le mobile universel."],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Ça autorise à ignorer tout avis médical comme « vendu ».",
          "Vrai débat : transparence, indépendance des expertises, bon usage du médicament.",
        ],
      },
      {
        label: "Debunk",
        paragraphs: [
          "Sans série sur l'« intention », le verdict est non établi.",
          "Pointer les biais publiés reste utile — sans le complot total.",
        ],
      },
    ],
    sources: [
      {
        title: "WHO guidelines / EMA transparency",
        publisher: "OMS / EMA",
        url: "https://www.ema.europa.eu/en/about-us/how-we-work/transparency",
        date: "Cadre",
      },
      {
        title: "Haute Autorité de santé — recommandations",
        publisher: "HAS",
        url: "https://www.has-sante.fr/",
        date: "Portail",
        note: "Protocoles et avis — cadre de pratique, pas un mobile commercial.",
      },
    ],
    argumentaire:
      "« Les médecins veulent des clients à vie pour Big Pharma » est non établi. Des biais et conflits d'intérêts existent ; le mobile universel « ne pas guérir » n'est pas une série. Source : cadre HAS / recommandations.",
  },
  {
    slug: "sucre-plus-addictif-cocaine",
    title: "Le sucre est une drogue plus addictive que la cocaïne",
    themes: ["sante"],
    tags: ["sucre", "oms", "addiction"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "OMS : limiter les sucres libres (<10 %, idéalement <5 % de l'énergie). Pas de classification « plus addictif que la cocaïne ». Études rongeurs ≠ diagnostic humain d'addiction au sucre.",
    ],
    argumentaireCourt:
      "Très exagéré. Le sucre active la récompense et pose des risques (caries, obésité…). « Plus addictif que la cocaïne » vient surtout d'expériences animales mal extrapolées. Preuves d'addiction au sucre chez l'humain : faibles / contestées.",
    reviewed: "2026-11-26",
    summary: [
      "Trop de sucres libres : mauvais pour la santé — OMS le dit.",
      "Addiction au sens clinique (tolérance, sevrage, usage malgré danger majeur) : pas établi pour le sucre comme pour la cocaïne chez l'humain.",
      "Des rats peuvent préférer une boisson sucrée à la cocaïne dans certains protocoles : ce n'est pas « le sucre > coke » pour les humains.",
    ],
    figures: [
      { value: "<10 %", label: "Sucres libres / énergie", detail: "Recommandation OMS (idéalement <5 %)." },
      { value: "Faible", label: "Preuve addiction humaine", detail: "Revues : prudence ; pas équivalent cocaïne." },
    ],
    facts: [
      {
        heading: "Santé ≠ addiction cocaïne",
        paragraphs: [
          "L'OMS recommande de limiter les sucres libres. Caries, prise de poids, risque cardiométabolique : documentés.",
          "Les revues sur l'« addiction au sucre » chez l'humain concluent souvent à un manque de preuves solides de dépendance comparable aux substances psychoactives. Des comportements compulsifs alimentaires existent — autre objet.",
        ],
      },
    ],
    limits: ["Certains individus vulnérables peuvent avoir des comportements alimentaires compulsifs."],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« Plus que la cocaïne » dramatise pour vendre un régime / un produit.",
          "On peut réduire le sucre sans ce mensonge d'échelle.",
        ],
      },
      {
        label: "Debunk",
        paragraphs: [
          "Risques nutritionnels : oui. Hiérarchie cocaïne : non.",
        ],
      },
    ],
    sources: [
      {
        title: "Guideline: Sugars intake for adults and children",
        publisher: "OMS",
        url: "https://www.who.int/publications/i/item/9789241549028",
        date: "2015",
        note: "Limites sucres libres.",
      },
      {
        title: "Les sucres : questions courantes",
        publisher: "EUFIC",
        url: "https://www.eufic.org/fr/que-contient-la-nourriture/article/les-sucres-reponses-aux-questions-frequemment-posees-et-deconstruction-de-mythes",
        date: "Synthèse",
        note: "Pas de preuve d'addiction au sucre chez l'humain comparable.",
      },
    ],
    argumentaire:
      "« Le sucre est plus addictif que la cocaïne » est très exagéré. OMS : limiter les sucres libres. Addiction humaine type cocaïne : non établie. Sources : OMS, synthèses scientifiques.",
  },
  {
    slug: "huiles-graines-poison",
    title: "Les huiles végétales de graines sont du poison industriel pur",
    themes: ["sante", "environnement"],
    tags: ["huiles", "anses", "oméga"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "Anses : colza = source d'oméga-3 (ALA) ; tournesol riche en oméga-6. Le débat porte sur l'équilibre des apports et les usages (friture), pas sur « poison pur ».",
    ],
    argumentaireCourt:
      "Trop catégorique. Aucune évaluation Anses ne pose « poison industriel pur ». Colza/noix : ALA utile. Excès d'oméga-6, chauffage intense, huiles très transformées : vrais points de débat — pas l'essence toxique.",
    reviewed: "2026-11-26",
    summary: [
      "« Poison pur » est un absolu sanitaire non retenu par les agences.",
      "Les huiles diffèrent (composition, raffinage, usage à froid / chaud).",
      "Le vrai débat : équilibre oméga-3/6, qualité, mode de cuisson — pas le slogan unique.",
    ],
    figures: [
      { value: "ALA", label: "Oméga-3 végétal", detail: "Colza, noix, lin — Anses : indispensables." },
      { value: "≠ poison", label: "Cadre", detail: "Pas de verdict Anses « toxique par essence »." },
    ],
    facts: [
      {
        heading: "Ce que dit l'Anses",
        paragraphs: [
          "L'acide alpha-linolénique (oméga-3) est indispensable ; on le trouve notamment dans les huiles de colza, noix, lin. Les oméga-6 (ex. tournesol) sont largement couverts par l'alimentation française.",
          "Des recommandations portent sur l'équilibre des acides gras et les usages culinaires. Ce n'est pas « toutes les huiles de graines = poison ».",
        ],
      },
    ],
    limits: ["Qualité industrielle, oxydation, fritures répétées : hors du slogan absolu, sujets techniques."],
    lectures: [
      {
        label: "Poncif",
        paragraphs: ["Un mot (« graines ») pour tout diaboliser."],
      },
      {
        label: "Débat",
        paragraphs: ["Quelle huile, quelle dose, quelle cuisson — Anses / Ciqual."],
      },
    ],
    sources: [
      {
        title: "Les acides gras oméga 3",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/article/acides-gras-omega-3",
        date: "Page thématique",
        note: "ALA dans colza, noix, lin.",
      },
      {
        title: "Healthy diet",
        publisher: "OMS",
        url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
        date: "Fiche",
        note: "Huiles de tournesol, soja, colza/canola, olive parmi les graisses insaturées préférables — ≠ « poison ».",
      },
    ],
    argumentaire:
      "« Les huiles de graines sont du poison industriel pur » est trop catégorique. Anses : colza = source d'ALA ; pas de verdict poison. Débat = équilibre et usages. Source : Anses.",
  },
  {
    slug: "cancer-remede-cache",
    title: "Le cancer est un business trop rentable pour qu'on sorte le remède qui existe déjà",
    themes: ["sante"],
    tags: ["cancer", "anses", "oms"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "OMS / Anses : pas d'aliment ou de molécule unique « anticancer » miracle cachée. Des traitements existent et progressent selon les cancers — taux de survie publiés.",
    ],
    argumentaireCourt:
      "Non établi. « Le remède qui existe déjà » n'a pas de référence primaire. Anses : aucun aliment/nutriment n'est anticancer à lui seul. Des cancers se guérissent ou se chronisent — ce n'est pas la preuve d'un remède unique caché.",
    reviewed: "2026-11-26",
    summary: [
      "« Le cancer » n'est pas une seule maladie : des centaines d'entités, des centaines de protocoles.",
      "Un remède unique universel « déjà là » mais caché : affirmation sans document.",
      "Les profits de l'industrie existent ; ils ne démontrent pas la dissimulation d'une molécule miracle.",
    ],
    figures: [
      { value: "Pluralité", label: "Cancers", detail: "Pas un seul « remède »." },
      { value: "Non établi", label: "Remède caché", detail: "Aucune source primaire." },
    ],
    facts: [
      {
        heading: "Ce que disent les agences",
        paragraphs: [
          "Anses (nutrition et cancers) : il n'existe pas d'aliment ou de nutriment « anticancer » en soi. Prévention = alimentation globale, activité physique, etc.",
          "Les registres et essais cliniques publient des survies et des réponses thérapeutiques. Un complot mondial de dissimulation d'un remède unique n'y figure pas.",
        ],
      },
    ],
    limits: ["Critiquer prix / accès aux traitements est un autre débat."],
    lectures: [
      {
        label: "Poncif",
        paragraphs: ["Vend la méfiance totale et des « cures » non évaluées."],
      },
      {
        label: "Débat",
        paragraphs: ["Accès, prix, recherche — sans le remède caché."],
      },
    ],
    sources: [
      {
        title: "Nutrition et cancers : quelles recommandations ?",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/actualite/nutrition-cancers-quelles-recommandations",
        date: "Avis",
        note: "Pas d'aliment anticancer unique.",
      },
    ],
    argumentaire:
      "« Le remède contre le cancer existe déjà mais on le cache » est non établi. Anses : pas de nutriment miracle. Les cancers sont multiples ; les traitements publiés aussi. Source : Anses.",
  },
  {
    slug: "soleil-ok-creme-solaire-poison",
    title: "Le soleil ne donne pas le cancer, c'est la crème solaire chimique qui te rend malade",
    themes: ["sante", "environnement"],
    tags: ["uv", "oms", "cancer peau"],
    verdict: "faux",
    solidity: 1,
    international: [
      "OMS : surexposition UV = cause majeure des cancers de la peau. Écran solaire FPS ≥ 30 large spectre recommandé (avec ombre / vêtements). Pas « la crème donne le cancer ».",
    ],
    argumentaireCourt:
      "Faux. OMS : UV = cause sous-jacente des effets cutanés graves ; 4 cancers de la peau sur 5 évitables avec protection. La crème ne remplace pas l'ombre ; elle ne « donne » pas le cancer à la place du soleil.",
    reviewed: "2026-11-26",
    summary: [
      "Les UV endommagent l'ADN cutané. Le lien avec les cancers de la peau est le consensus OMS.",
      "L'écran solaire réduit l'exposition UV s'il est bien appliqué. Ce n'est pas une autorisation de s'exposer sans limite.",
      "Des débats existent sur certains filtres / environnement marin — autre phrase que « crème = cancer ».",
    ],
    figures: [
      { value: "4/5", label: "Cancers peau évitables", detail: "OMS : protection adaptée." },
      { value: "FPS ≥ 30", label: "Large spectre", detail: "Recommandation OMS (UVA+UVB)." },
    ],
    facts: [
      {
        heading: "Ce que dit l'OMS",
        paragraphs: [
          "La surexposition aux UV est reconnue comme cause sous-jacente d'effets néfastes sur la peau. L'OMS recommande ombre, vêtements, et écran solaire large spectre FPS au moins 30 sur les zones découvertes.",
          "L'écran ne bloque pas 100 % des UV et ne doit pas servir à prolonger l'exposition. Inverser la causalité (« crème malade / soleil innocent ») contredit ce cadre.",
        ],
      },
    ],
    limits: ["Composition de chaque produit, allergies, impact environnemental : hors du slogan inversé."],
    lectures: [
      {
        label: "Poncif",
        paragraphs: ["Inverse agresseur (UV) et outil de protection."],
      },
      {
        label: "Debunk",
        paragraphs: ["UV → risque ; crème = réduction d'exposition, pas cause du cancer."],
      },
    ],
    sources: [
      {
        title: "Se protéger du cancer cutané",
        publisher: "OMS",
        url: "https://www.who.int/fr/news-room/questions-and-answers/item/radiation-protecting-against-skin-cancer",
        date: "2024",
        note: "UV, FPS ≥ 30, 4/5 évitables.",
      },
    ],
    argumentaire:
      "« Le soleil ne donne pas le cancer, c'est la crème » est faux. OMS : UV = cause ; écran solaire = protection (avec ombre/vêtements). Source : OMS.",
  },
  {
    slug: "depression-nexiste-pas-sport",
    title: "La dépression n'existe pas, il suffit d'aller à la salle et de prendre des douches froides",
    themes: ["sante"],
    tags: ["dépression", "has", "oms"],
    verdict: "faux",
    solidity: 1,
    international: [
      "OMS / HAS : la dépression est une pathologie réelle avec traitements (psychothérapie, médicaments selon sévérité). L'activité physique aide — surtout formes légères/modérées — elle ne prouve pas que « ça n'existe pas ».",
    ],
    argumentaireCourt:
      "Faux. OMS et HAS reconnaissent la dépression. Le sport peut réduire les symptômes (HAS) ; les douches froides ne sont pas un protocole de première ligne. « N'existe pas » nie la pathologie.",
    reviewed: "2026-11-26",
    summary: [
      "La dépression est décrite, diagnostiquée, traitée dans les référentiels OMS/HAS.",
      "L'activité physique adaptée est un levier utile, parfois en première intention sur les formes légères à modérées.",
      "Réduire ça à « salle + douches froides » et nier l'existence de la maladie est faux et dangereux.",
    ],
    figures: [
      { value: "Existe", label: "Cadre OMS/HAS", detail: "Trouble avec prises en charge." },
      { value: "APA", label: "Levier utile", detail: "HAS : programmes 2–3×/sem. sur formes légères/modérées." },
    ],
    facts: [
      {
        heading: "Ce que disent OMS et HAS",
        paragraphs: [
          "OMS : traitements efficaces (psychothérapies ; antidépresseurs selon intensité). Consulter.",
          "HAS : chez les patients avec épisode dépressif léger à modéré, un programme d'activité physique adaptée peut être aussi efficace qu'un traitement médicamenteux ou une psychothérapie sur certains critères — ce qui confirme l'utilité du mouvement, pas l'inexistence de la maladie.",
        ],
      },
    ],
    limits: ["Les douches froides n'ont pas le statut de recommandation HAS de première ligne ici."],
    lectures: [
      {
        label: "Poncif",
        paragraphs: ["Shame + recette miracle. Empêche de consulter."],
      },
      {
        label: "Debunk",
        paragraphs: ["Maladie réelle ; sport = outil parmi d'autres."],
      },
    ],
    sources: [
      {
        title: "Principaux repères sur la dépression",
        publisher: "OMS",
        url: "https://www.who.int/fr/news-room/fact-sheets/detail/depression",
        date: "Fiche",
        note: "Existence, traitements.",
      },
      {
        title: "Dépression — activité physique",
        publisher: "HAS",
        url: "https://www.has-sante.fr/upload/docs/application/pdf/2022-08/synthese_aps_depression_vf.pdf",
        date: "2022",
        note: "APA utile ; ne nie pas la pathologie.",
      },
    ],
    argumentaire:
      "« La dépression n'existe pas, salle + douches froides suffisent » est faux. OMS/HAS : pathologie réelle. Le sport aide ; il ne remplace pas le cadre de soins. Sources : OMS, HAS.",
  },
  {
    slug: "gluten-lait-detruisent-cerveau",
    title: "Le gluten et le lait de vache détruisent ton cerveau et tes intestins en silence",
    themes: ["sante"],
    tags: ["gluten", "lait", "anses"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "OMS / NIH : cœliaque et allergies alimentaires sont des diagnostics. Aucune ligne directrice populationnelle ne pose gluten et lait comme destruction silencieuse du cerveau.",
    ],
    argumentaireCourt:
      "Trop catégorique. Cœliaquie, allergie, intolérance : réels pour des sous-populations. « Détruisent ton cerveau et tes intestins » pour tout le monde, « en silence » : pas le cadre des agences.",
    reviewed: "2026-11-26",
    summary: [
      "Des personnes doivent exclure gluten ou lait pour des raisons médicales documentées.",
      "Généraliser à toute l'humanité comme destruction cérébrale silencieuse dépasse les preuves populationnelles.",
      "L'auto-diagnostic viral n'est pas un bilan Anses.",
    ],
    figures: [
      { value: "Sous-groupes", label: "Pathologies", detail: "Cœliaquie, allergie PLV — pas « tout le monde »." },
      { value: "Trop absolu", label: "Slogan", detail: "Cerveau + intestins + silence." },
    ],
    facts: [
      {
        heading: "Pathologie ≠ slogan universel",
        paragraphs: [
          "La maladie cœliaque et certaines allergies/intolérances imposent des régimes d'éviction sous diagnostic. Ce n'est pas la preuve que gluten et lait « détruisent le cerveau » de chacun.",
          "Les régimes d'exclusion non indiqués peuvent aussi créer des carences. Le « en silence » empêche de distinguer symptôme, mode et diagnostic.",
        ],
      },
    ],
    limits: ["Cette fiche ne remplace pas un avis médical individuel."],
    lectures: [
      {
        label: "Poncif",
        paragraphs: ["Vend l'éviction totale comme vérité cachée."],
      },
      {
        label: "Débat",
        paragraphs: ["Qui doit exclure, sur quel diagnostic — pas l'apocalypse digestive universelle."],
      },
    ],
    sources: [
      {
        title: "Healthy diet / Food allergy",
        publisher: "OMS / NIH",
        url: "https://www.niaid.nih.gov/diseases-conditions/food-allergy",
        date: "Cadre",
      },
      {
        title: "Anses — alimentation et santé",
        publisher: "Anses",
        url: "https://www.anses.fr/fr",
        date: "Portail",
        note: "Cadre d'évaluation des risques alimentaires ; pas le slogan universel.",
      },
    ],
    argumentaire:
      "« Gluten et lait détruisent cerveau et intestins en silence » est trop catégorique. Pathologies spécifiques : oui. Universel silencieux : non. Source : cadre Anses / distinction clinique.",
  },
  {
    slug: "eau-robinet-testosterone",
    title: "L'eau du robinet est pleine de perturbateurs endocriniens qui baissent la testostérone",
    themes: ["sante", "environnement"],
    tags: ["eau", "anses", "perturbateurs"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "OMS Guidelines for Drinking-water Quality : valeurs guides et paramètres contrôlés. Pas de libellé « pleine de perturbateurs qui baissent la testostérone » pour les réseaux conformes.",
    ],
    argumentaireCourt:
      "Trop catégorique. L'eau du robinet est très contrôlée (Anses). Des questions sur micropolluants / résidus existent en recherche. « Pleine de » + effet testostérone universel : pas établi comme fait de robinet français.",
    reviewed: "2026-11-26",
    summary: [
      "L'eau potable doit respecter des limites de qualité strictes.",
      "La présence de traces et la recherche sur les perturbateurs endocriniens dans l'environnement sont des sujets réels.",
      "Le slogan fusionne « traces possibles » et « castration chimique au robinet ».",
    ],
    figures: [
      { value: "Contrôlée", label: "Eau robinet", detail: "Anses : produit alimentaire le plus contrôlé." },
      { value: "Trop absolu", label: "Testostérone", detail: "Pas une conclusion d'agence sur l'eau courante." },
    ],
    facts: [
      {
        heading: "Ce que dit l'Anses",
        paragraphs: [
          "L'eau du robinet est présentée comme le produit alimentaire le plus contrôlé, avec des limites sur une soixantaine de paramètres. Traitement et chlore assurent la sécurité microbiologique.",
          "Cela n'interdit pas la recherche sur les micropolluants. Cela interdit le raccourci « pleine de perturbateurs qui baissent la testostérone » comme description du service public d'eau potable.",
        ],
      },
    ],
    limits: ["Qualité locale (canalisation plomb ancienne, etc.) : cas particuliers, analyses locales."],
    lectures: [
      {
        label: "Poncif",
        paragraphs: ["Vend la bouteille ou le filtre miracle."],
      },
      {
        label: "Débat",
        paragraphs: ["Micropolluants, normes, investissements réseau — chiffrés."],
      },
    ],
    sources: [
      {
        title: "Guidelines for Drinking-water Quality",
        publisher: "OMS",
        url: "https://www.who.int/teams/environment-climate-change-and-health/water-sanitation-and-health/water-safety-and-quality/drinking-water-quality-guidelines",
        date: "Cadre",
      },
      {
        title: "Eau en bouteille ou eau du robinet",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/article/eau-bouteille-eau-du-robinet-bonnes-pratiques-consommation",
        date: "Page",
        note: "Contrôle, bonnes pratiques.",
      },
    ],
    argumentaire:
      "« L'eau du robinet est pleine de perturbateurs qui baissent la testostérone » est trop catégorique. Anses : eau très contrôlée. Recherche micropolluants ≠ slogan de castration. Source : Anses.",
  },
  {
    slug: "homeopathie-marche-mieux-placebo",
    title: "L'homéopathie marche mieux que le placebo, c'est prouvé",
    themes: ["sante"],
    tags: ["homéopathie", "has", "placebo", "cochrane", "nhmrc"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Australie, NHMRC 2015 (rapport d'évidence) : pas de condition de santé pour laquelle il existe des preuves fiables que l'homéopathie est efficace. Royaume-Uni : le NHS a cessé de financer l'homéopathie en routine. Cadre Cochrane : les revues sur l'homéopathie convergent vers l'absence d'effet propre démontré face au placebo quand la qualité des études est prise en compte.",
    ],
    argumentaireCourt:
      "Faux. HAS 2019 : efficacité insuffisante pour justifier un remboursement, sur ~1 200 médicaments et >1 000 publications. L'Assurance maladie a arrêté le remboursement. Placebo / guérison spontanée ≠ preuve d'un effet propre des granules.",
    reviewed: "2026-12-03",
    summary: [
      "Le slogan dit un effet supérieur au placebo, « prouvé ». Les évaluations institutionnelles ne le portent pas.",
      "HAS, commission de la transparence (2019) : pour les 24 affections examinées, efficacité insuffisamment démontrée. Avis défavorable au remboursement. Ne pas retarder les soins nécessaires.",
      "À l'étranger : NHMRC (Australie) — pas de condition avec preuves fiables d'efficacité ; NHS (Royaume-Uni) — financement de routine arrêté. Le débat utile porte sur l'accompagnement et le risque de retard de soins, pas sur un « secret Big Pharma ».",
    ],
    figures: [
      {
        value: "1 200",
        label: "Médicaments évalués (HAS)",
        detail: "Souches / dilutions / combinaisons examinées par la commission de la transparence, 2019.",
      },
      {
        value: ">1 000",
        label: "Publications analysées",
        detail: "HAS + dossiers des laboratoires (Boiron, Weleda, Rocal-Lehning).",
      },
      {
        value: "24",
        label: "Affections avec données",
        detail: "Pour toutes : efficacité insuffisante au sens du remboursement.",
      },
      {
        value: "2021",
        label: "Fin du remboursement",
        detail: "Suite à l'avis HAS 2019 ; décision ministérielle / Assurance maladie.",
      },
    ],
    facts: [
      {
        heading: "Ce que dit la HAS",
        paragraphs: [
          "En 2019, saisie par le ministère, la HAS a mené la première évaluation scientifique française des médicaments homéopathiques en vue du remboursement. Près de 1 200 médicaments, plus de 1 000 publications, contributions des parties prenantes et dossiers des laboratoires.",
          "Pour l'ensemble des affections et symptômes où des données existaient (anxiété, verrues, soins de support en oncologie, infections respiratoires de l'enfant, etc.), la commission a jugé l'efficacité insuffisamment démontrée : données cliniques insuffisantes ou absentes, pathologies souvent spontanément résolutives, pas d'impact robuste montré sur qualité de vie, consommation d'autres médicaments ou retards de prise en charge.",
          "La HAS souligne que le recours à l'homéopathie ne doit pas retarder les soins nécessaires, surtout pour les maladies graves et évolutives.",
        ],
      },
      {
        heading: "Placebo, dilution, « ça marche sur moi »",
        paragraphs: [
          "Un ressenti favorable peut être un effet placebo, une guérison spontanée, ou le suivi relationnel. Ce n'est pas, à lui seul, la preuve d'un principe actif des dilutions extrêmes (souvent au-delà du nombre d'Avogadro).",
          "Les revues Cochrane et le rapport NHMRC australien vont dans le même sens que la HAS : pas de preuve fiable d'efficacité au-delà du placebo pour les indications examinées. « Prouvé » au sens du slogan dépasse ces évaluations.",
        ],
      },
    ],
    limits: [
      "Absence de preuve d'efficacité suffisante ≠ démonstration mathématique que « zéro effet » dans absolument tous les protocoles futurs.",
      "Cette fiche ne traite pas chaque préparation « dérivée » hors cadre homéopathique classique.",
      "Le ressenti individuel n'est pas nié ; il n'est pas une méta-analyse.",
      "Ne remplace pas un avis médical pour une pathologie donnée.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il transforme un ressenti ou une tradition commerciale en « preuve » scientifique, et accuse souvent Big Pharma de cacher un remède.",
          "Il autorise à retarder un traitement recommandé — ce que la HAS signale explicitement comme risque.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "HAS 2019 : efficacité insuffisante pour le remboursement. NHMRC / cadre Cochrane : pas d'effet propre fiable face au placebo.",
          "Débat ouvert ensuite : placebo éthique, information du patient, place des approches non médicamenteuses validées — pas le slogan « c'est prouvé ».",
        ],
      },
    ],
    chart: {
      title: "Homéopathie — jalons institutionnels",
      unit: "année",
      note: "Repères de calendrier, pas un score d'efficacité.",
      data: [
        { label: "HAS avis", value: 2019 },
        { label: "Fin remb. FR", value: 2021 },
      ],
    },
    sources: [
      {
        title: "Médicaments homéopathiques : une efficacité insuffisante…",
        publisher: "HAS",
        url: "https://www.has-sante.fr/jcms/p_3066934/fr/medicaments-homeopathiques-une-efficacite-insuffisante-pour-etre-proposes-au-remboursement",
        date: "28 juin 2019",
        note: "Avis défavorable au remboursement ; ~1 200 médicaments ; >1 000 publications.",
      },
      {
        title: "NHMRC Information Paper — Evidence on the effectiveness of homeopathy for treating health conditions",
        publisher: "NHMRC (Australie)",
        url: "https://www.nhmrc.gov.au/about-us/resources/homeopathy",
        date: "2015",
        note: "Pas de condition avec preuves fiables d'efficacité.",
      },
      {
        title: "Homeopathy on the NHS",
        publisher: "NHS England",
        url: "https://www.england.nhs.uk/wp-content/uploads/2017/11/items-which-should-not-routinely-be-prescribed-in-primary-care-v2.pdf",
        date: "Guidance prescriptions",
        note: "Homéopathie parmi les items à ne pas prescrire en routine.",
      },
    ],
    argumentaire:
      "« L'homéopathie marche mieux que le placebo, c'est prouvé » est faux au regard des évaluations institutionnelles. HAS 2019 : efficacité insuffisante pour ~1 200 médicaments et 24 affections examinées ; avis défavorable au remboursement (arrêt effectif ensuite). NHMRC / cadre Cochrane : pas d'effet propre fiable face au placebo. Ne pas retarder les soins nécessaires. Sources : HAS, NHMRC, NHS.",
  },
  {
    slug: "osteopathie-soigne-mieux-medecine",
    title: "L'ostéo soigne mieux que la médecine classique",
    themes: ["sante"],
    tags: ["ostéopathie", "inserm", "lombalgie", "ap-hp", "jama"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "Essai LC-OSTEO (AP-HP / Inserm), JAMA Internal Medicine 2021 : manipulations ostéopathiques vs manipulations placebo dans la lombalgie subaiguë/chronique — effet faible, non cliniquement pertinent sur le retentissement fonctionnel ; pas d'effet clair sur la douleur ni la consommation de médicaments. NICE (Royaume-Uni) et guides lombalgie : manipulations manuelles possibles dans un panier de soins, pas une supériorité « mieux que toute la médecine ».",
    ],
    argumentaireCourt:
      "Trop catégorique. Inserm 2012 : au mieux intérêt modeste pour les douleurs vertébrales, sans supériorité prouvée vs alternatives classiques ; autres indications non concluantes. LC-OSTEO 2021 (400 patients) : vs placebo, effet faible / non cliniquement pertinent. « Mieux que la médecine » dépasse les séries.",
    reviewed: "2026-12-03",
    summary: [
      "Le slogan pose une supériorité générale de l'ostéopathie sur la médecine. Les évaluations disent autre chose.",
      "Inserm 2012 (expertise pour le ministère) : résultats inconstants sur le rachis ; au mieux effet modeste ; ailleurs, données trop faibles. Accidents rares mais graves possibles lors de manipulations cervicales.",
      "LC-OSTEO (JAMA Intern Med 2021) : vs manipulations factices, pas d'avantage cliniquement pertinent à 3 et 12 mois sur le retentissement de la lombalgie. L'ostéo peut s'inscrire dans une prise en charge multimodale — ce n'est pas « mieux que la médecine ».",
    ],
    figures: [
      {
        value: "2012",
        label: "Expertise Inserm",
        detail: "À la demande du ministère. Douleurs vertébrales : au mieux modeste ; autres indications non concluantes.",
      },
      {
        value: "400",
        label: "Patients LC-OSTEO",
        detail: "Essai randomisé AP-HP / Inserm, lombalgie > 6 semaines. Publié JAMA Intern Med 2021.",
      },
      {
        value: "Faible",
        label: "Effet vs placebo",
        detail: "Non cliniquement pertinent sur le retentissement fonctionnel ; pas d'effet clair sur douleur / médicaments.",
      },
      {
        value: "Rare",
        label: "Risque cervical",
        detail: "Inserm : accidents vertébro-basilaires rares mais très préoccupants lors de manipulations cervicales.",
      },
    ],
    facts: [
      {
        heading: "Ce que dit l'Inserm (2012)",
        paragraphs: [
          "L'expertise Inserm pour la Direction générale de la santé rappelle que l'ostéopathie regroupe des pratiques et des formations hétérogènes. Sur les douleurs d'origine vertébrale, les essais sont limités et souvent biaisés (aveugle difficile, critères subjectifs).",
          "Certaines études ne montrent pas de supériorité face à des manipulations factices, un traitement médical classique ou des conseils hygiéno-diététiques. D'autres suggèrent un intérêt modeste en add-on. Pour les autres indications : trop rare ou trop faible méthodologiquement pour conclure.",
          "Effets indésirables : notamment risque rare mais grave d'accident vasculaire lié aux manipulations cervicales.",
        ],
      },
      {
        heading: "LC-OSTEO : ostéo vs placebo (2021)",
        paragraphs: [
          "Essai randomisé promu par l'AP-HP, 400 personnels AP-HP lombalgiques. Comparaison manipulations ostéopathiques / manipulations placebo.",
          "Résultat principal : effet faible et non cliniquement pertinent sur le retentissement de la lombalgie dans la vie quotidienne à 3 et 12 mois. Pas d'effet démontré sur la douleur, la qualité de vie ou la consommation de médicaments dans cette étude.",
          "Ce n'est pas « l'ostéo ne soulage jamais personne ». C'est « mieux que la médecine classique » / « mieux que le placebo de manipulation » qui ne tient pas comme slogan général.",
        ],
      },
    ],
    limits: [
      "Ostéopathie ≠ kinésithérapie ni rhumatologie : formations et actes diffèrent.",
      "Une lombalgie n'est pas toutes les indications marketing (crâne du nourrisson, « tout le corps », etc.).",
      "Un essai ne clôt pas toute la littérature ; LC-OSTEO + Inserm 2012 suffisent à casser le « mieux que la médecine ».",
      "Ne remplace pas un avis médical (urgence, red flags lombaires).",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il oppose un camp « ostéo » à un camp « médecine » et déclare le premier vainqueur — sans essais de non-infériorité globale.",
          "Il peut retarder imagerie, kiné validée ou prise en charge d'une pathologie grave.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Inserm 2012 + LC-OSTEO 2021 : pas de supériorité générale ; effet au mieux modeste / non cliniquement pertinent vs placebo de manipulation sur la lombalgie étudiée.",
          "Débat ouvert : place des manipulations dans un panier de soins, formation, sécurité cervicale — pas le slogan total.",
        ],
      },
    ],
    chart: {
      title: "Lombalgie — ce que LC-OSTEO ne montre pas",
      unit: "repère",
      note: "Lecture qualitative de l'essai (pas un score d'efficacité inventé).",
      data: [
        { label: "Patients", value: 400 },
        { label: "Suivi (mois)", value: 12 },
      ],
    },
    sources: [
      {
        title: "Évaluation de l'efficacité de la pratique de l'ostéopathie",
        publisher: "Inserm",
        url: "https://www.inserm.fr/rapport/evaluation-de-lefficacite-de-la-pratique-de-losteopathie-2012/",
        date: "2012",
        note: "Expertise pour le ministère. Rachis : au mieux modeste ; risque cervical rare mais grave.",
      },
      {
        title: "Effect of Osteopathic Manipulative Treatment vs Sham Treatment on Activity Limitations… (LC-OSTEO)",
        publisher: "JAMA Internal Medicine / AP-HP",
        url: "https://www.aphp.fr/actualites/ap-hp-etude-de-leffet-des-manipulations-osteopathiques-chez-les-patients-souffrant-de",
        date: "15 mars 2021",
        note: "400 patients ; effet faible / non cliniquement pertinent vs placebo.",
      },
      {
        title: "Low back pain and sciatica in over 16s",
        publisher: "NICE (Royaume-Uni)",
        url: "https://www.nice.org.uk/guidance/ng59",
        date: "NG59",
        note: "Cadre de prise en charge multimodale — pas « ostéo > médecine ».",
      },
    ],
    argumentaire:
      "« L'ostéo soigne mieux que la médecine classique » est trop catégorique. Inserm 2012 : au mieux effet modeste sur les douleurs vertébrales, sans supériorité prouvée ; autres indications non concluantes ; risque cervical rare mais grave. LC-OSTEO (JAMA 2021, n=400) : vs manipulations placebo, effet faible non cliniquement pertinent. Sources : Inserm, AP-HP/JAMA, NICE.",
  },
  {
    slug: "tdah-gosses-capricieux",
    title: "Les TDAH, ce sont juste des gosses capricieux, mal éduqués",
    themes: ["sante"],
    tags: ["tdah", "has", "neurodéveloppement", "oms", "nice"],
    verdict: "faux",
    solidity: 1,
    international: [
      "OMS (CIM-11, code 6A05) et APA (DSM-5-TR) classent le TDAH / ADHD parmi les troubles du neurodéveloppement — pas parmi les « caprices éducatifs ». NICE NG87 (Royaume-Uni) : diagnostic par spécialiste formé, critères DSM/CIM, retentissement dans au moins deux milieux ; pas une étiquette de mauvaise éducation.",
    ],
    argumentaireCourt:
      "Faux. HAS 2024 : le TDAH est un trouble du neurodéveloppement (inattention ± hyperactivité/impulsivité), chronique, avec critères CIM-11 / DSM-5-TR. Prévalence ~5 % chez l'enfant ; héritabilité >70 %. Un diagnostic exige retentissement durable dans plusieurs milieux — ce n'est pas « juste du caprice » ni « mal éduqué ».",
    reviewed: "2026-12-03",
    summary: [
      "Le slogan réduit le TDAH à une faute parentale ou un caractère. Les classifications et la HAS disent autre chose : trouble du neurodéveloppement.",
      "HAS 2024 : symptômes d'inattention ± hyperactivité/impulsivité inappropriés à l'âge, persistants, avec retentissement scolaire, social ou familial. Prévalence estimée ~5 % chez l'enfant ; ~3 % chez l'adulte. Héritabilité >70 %.",
      "Les programmes d'habiletés parentales aident à adapter l'environnement au trouble — ils ne prouvent pas que « mal éduquer » crée le TDAH.",
    ],
    figures: [
      {
        value: "~5 %",
        label: "Prévalence enfant",
        detail: "HAS 2024 : estimation internationale autour de 5 % chez l'enfant / adolescent ; ~3 % chez l'adulte.",
      },
      {
        value: ">70 %",
        label: "Héritabilité",
        detail: "HAS : l'héritabilité élevée suggère fortement des facteurs génétiques — pas une « mauvaise éducation » comme cause unique.",
      },
      {
        value: "CIM-11",
        label: "Classification OMS",
        detail: "Code 6A05 — trouble du neurodéveloppement. Même famille conceptuelle que le DSM-5-TR.",
      },
      {
        value: "≥2",
        label: "Milieux concernés",
        detail: "Diagnostic : symptômes dans plusieurs environnements (famille, école…), pas un seul contexte « caprice ».",
      },
    ],
    facts: [
      {
        heading: "Ce que dit la HAS (2024)",
        paragraphs: [
          "Recommandation HAS « Trouble du neurodéveloppement / TDAH » (enfants et adolescents) : le TDAH appartient aux troubles du neurodéveloppement. Il associe inattention, avec ou sans hyperactivité et impulsivité, d'intensité inappropriée à l'âge.",
          "Le trouble est a priori chronique : il affecte l'enfance et peut persister à l'adolescence et à l'âge adulte. Un retard de diagnostic ou d'intervention augmente les risques (scolarité, estime de soi, accidents, addictions, etc.).",
          "Le diagnostic est clinique (entretien, examen, informations multi-informateurs). Pas de biomarqueur sanguin. Critères de référence : CIM-11 (OMS) ou DSM-5-TR. Ce n'est pas une étiquette posée sur un enfant « mal élevé ».",
        ],
      },
      {
        heading: "Caprice / mauvaise éducation : ce que le diagnostic exclut",
        paragraphs: [
          "Un enfant turbulent ou mal cadré n'est pas automatiquement TDAH. Inversement, un TDAH n'est pas « juste » du caprice : les critères exigent persistance, intensité hors norme d'âge, et retentissement dans plusieurs milieux.",
          "La HAS distingue facteurs de risque génétiques (héritabilité >70 %) et environnementaux. Les pratiques éducatives et le climat familial comptent pour le retentissement et l'accompagnement — pas comme preuve que le trouble « n'existe pas ».",
          "Psychoéducation et programmes d'entraînement aux habiletés parentales (PEHP) sont recommandés pour aider les parents à adapter leurs stratégies. C'est du soin / du soutien, pas un aveu que « c'est de leur faute ».",
        ],
      },
    ],
    limits: [
      "Surdiagnostic et sous-diagnostic coexistent selon les contextes ; le débat sur les pratiques n'annule pas l'existence du trouble.",
      "TDAH ≠ tous les troubles du comportement ; diagnostics différentiels et comorbidités (anxiété, TSA, etc.) font partie de l'évaluation.",
      "Les facteurs environnementaux (prématurité, etc.) existent : « génétique » n'efface pas le milieu — « milieu » n'efface pas le trouble.",
      "Fiche informative : ne remplace pas un avis médical.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il transforme une catégorie clinique internationale en jugement moral sur les parents et l'enfant.",
          "Il peut retarder repérage, aménagements scolaires et prise en charge — alors que la HAS alerte sur le coût du retard.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "HAS 2024 + CIM-11 / DSM-5-TR + NICE NG87 : trouble du neurodéveloppement, critères multi-milieux, prévalence ~5 %, héritabilité élevée.",
          "Débat ouvert ensuite : accès aux soins, seuils, médicaments — pas le slogan « juste des gosses mal éduqués ».",
        ],
      },
    ],
    chart: {
      title: "TDAH — repères HAS (ordre de grandeur)",
      unit: "%",
      note: "Prévalences estimées citées par la HAS 2024 ; pas un recensement français exhaustif.",
      data: [
        { label: "Enfants (~)", value: 5 },
        { label: "Adultes (~)", value: 3 },
      ],
    },
    sources: [
      {
        title: "Trouble du neurodéveloppement / TDAH : diagnostic et interventions thérapeutiques auprès des enfants et adolescents",
        publisher: "HAS",
        url: "https://www.has-sante.fr/jcms/p_3302482/fr/trouble-du-neurodeveloppement/tdah-diagnostic-et-interventions-therapeutiques-aupres-des-enfants-et-adolescents",
        date: "septembre 2024",
        note: "Recommandation : TND ; ~5 % enfants ; héritabilité >70 % ; critères CIM-11 / DSM-5-TR.",
      },
      {
        title: "TDAH : repérer la souffrance, accompagner l'enfant et la famille — questions / réponses",
        publisher: "HAS",
        url: "https://www.has-sante.fr/jcms/c_2025618/fr/trouble-deficit-de-l-attention-avec-ou-sans-hyperactivite-tdah-reperer-la-souffrance-accompagner-l-enfant-et-la-famille-questions-/-reponses",
        date: "Q&A HAS",
        note: "Définition des 3 dimensions ; diagnostic clinique sans biomarqueur.",
      },
      {
        title: "Attention deficit hyperactivity disorder: diagnosis and management (NG87)",
        publisher: "NICE (Royaume-Uni)",
        url: "https://www.nice.org.uk/guidance/ng87",
        date: "NG87",
        note: "Diagnostic spécialisé ; critères DSM/CIM ; retentissement multi-milieux.",
      },
    ],
    argumentaire:
      "« Les TDAH, ce sont juste des gosses capricieux, mal éduqués » est faux. HAS 2024 : trouble du neurodéveloppement (CIM-11 / DSM-5-TR), prévalence ~5 % chez l'enfant, héritabilité >70 %, retentissement dans plusieurs milieux. Les PEHP aident à adapter l'éducation au trouble — ils ne réduisent pas le TDAH à une faute parentale. Sources : HAS, OMS/CIM-11, NICE NG87.",
  },
  {
    slug: "maintenant-tous-hpi-tdah-autiste",
    title: "Maintenant tous les gosses sont HPI, TDAH, autiste",
    themes: ["sante"],
    tags: ["tsa", "tdah", "hpi", "has", "dsm-5", "prévalence", "drees", "covid"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "Danemark (Hansen et al., JAMA Pediatrics 2015) : ~60 % de la hausse de prévalence rapportée des TSA attribuable aux pratiques de déclaration. CDC : les taux d'identification varient avec l'accès aux soins. Mécanisme général : plus d'accès / plus de tests → plus de diagnostics visibles — pas une « mode » magique.",
    ],
    argumentaireCourt:
      "Trop absolu. « Tous » est faux. La hausse des diagnostics est réelle : spectre élargi + meilleur repérage. Corrélation plausible (pas un r magique) : démocratisation psy / PCO / post-Covid et indicateurs TND (méthylphénidate ×3, TSA SNDS doublé) montent ensemble — plus de gens testés, plus de gens détectés.",
    reviewed: "2026-12-03",
    summary: [
      "Le slogan ironique dit : trop d'étiquettes, c'est une mode. Les séries disent : plus de diagnostics, pour des raisons documentées — pas « tous les gosses ».",
      "Spectre + registres : TED → TSA (DSM-5) ; RHE31 ~2,3 → ~10/1 000 ; bien plus de formes sans DI. En parallèle : psy en hausse (DREES), PCO, méthylphénidate en forte hausse post-2020 — même sens : plus d'accès, plus de détection.",
      "TDAH ~5 %, HPI ~2 % par seuil, TSA ~1 % : « tous » reste faux. Empiler les trois mélange des objets différents.",
    ],
    figures: [
      {
        value: "2,3→10",
        label: "TSA /1 000 (RHE31)",
        detail: "À 8 ans : ~2,3 (nés 1995-97) → ~7,7 (2007-09) → ~10,2 (2010). HAS argumentaire 2026.",
      },
      {
        value: "×2,7",
        label: "Dépenses psychologues",
        detail: "DREES comptes de la santé : ~497 M€ (2014) → ~1,35 Md€ (2024). Post-Covid + Mon Soutien Psy.",
      },
      {
        value: "×3,3",
        label: "Méthylphénidate 0-19 ans",
        detail: "Dispensations /1 000 : ×3,3 entre 2014 et 2024 (étude OPENMEDIC) ; pente plus raide après 2022.",
      },
      {
        value: "~90 000",
        label: "Enfants repérés PCO",
        detail: "Plateformes de coordination TND depuis 2019 : ~83 000 (0-6 ans) + ~6 000 (7-12) — canal de dépistage organisé.",
      },
    ],
    facts: [
      {
        heading: "Ce que le « tous » ne tient pas",
        paragraphs: [
          "TDAH : HAS ~5 % chez l'enfant — une minorité, pas « tous ». HPI : seuil QI (~130) = ~2 % par construction. TSA : ~1 % ordre de grandeur registres récents. Trois objets, trois ordres de grandeur — pas « tout le monde ».",
          "L'ironie du slogan traite la hausse comme une blague. Les séries traitent une hausse de détection.",
        ],
      },
      {
        heading: "Spectre élargi + meilleur repérage",
        paragraphs: [
          "DSM-5 (2013) : autisme, Asperger, TED-NS → un continuum TSA. Registres FR : hausse nette à 8 ans et chute de la part de déficience intellectuelle associée (~70 % → ~35 %) — formes autrefois sous-repérées.",
          "Document préparatoire stratégie TND : la prévalence observée dépend aussi de « la diffusion des connaissances… ou encore l'offre de soin ». Hansen (DK) : ~60 % d'une hausse historique liée au reporting.",
        ],
      },
      {
        heading: "Corrélation accès / détection (sans r inventé)",
        paragraphs: [
          "Pas d'étude française publiant un coefficient de corrélation unique « consultations psy ↔ diagnostics HPI/TDAH/TSA ». En revanche les tendances parallèles sont claires et le mécanisme est trivial : plus de gens qui consultent / passent des bilans → plus de diagnostics posés.",
          "DREES : dépenses de psychologues en ville ~497 M€ (2014) → ~1,08 Md (2021) → ~1,35 Md (2024) ; volume en forte hausse post-2020, prolongée par Mon Soutien Psy. Psychiatrie ambulatoire établissement : rebond +7,3 % en 2021 après le creux Covid ; actes au-dessus de 2019 en 2023. Open data / analyses assureurs : dépenses psychiatrie 0-19 ans nettement au-dessus du pré-Covid.",
          "Côté TND : méthylphénidate (proxy de prise en charge TDAH) ×3,3 chez les 0-19 ans entre 2014 et 2024, accélération post-2022 + réforme de prescription 2021 ; ~+154 % de prescriptions 2020→2024 (bases Assurance maladie / AFP). PCO depuis 2019 : ~90 000 enfants repérés. Diagnostics TSA via SNDS : ~×2 entre 2010 et 2022 (dont ~0,45 % → ~0,94 % à 8 ans).",
          "Attention au calendrier : la hausse TSA des registres commence bien avant le Covid. Le post-Covid / boom psy est un accélérateur et un canal de détection supplémentaire — pas toute l'histoire depuis les années 1990.",
        ],
      },
    ],
    limits: [
      "Tendances parallèles + mécanisme plausible ≠ preuve causale unique ni coefficient de corrélation officiel psy↔TND.",
      "Hausse diagnostiquée ≠ hausse équivalente d'incidence biologique ; les deux peuvent coexister.",
      "Surdiagnostic et sous-diagnostic coexistent ; méthylphénidate mesure des dispensations, pas « tous les TDAH ».",
      "HPI n'est pas un diagnostic médical HAS au même titre que TSA/TDAH.",
      "Fiche informative : ne remplace pas un avis clinique.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il transforme une hausse de repérage en ridicule : « maintenant tout le monde a une étiquette ».",
          "Il ignore que démocratiser les bilans fait mécaniquement monter le compteur de diagnostics.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "« Tous » est faux. Spectre élargi + plus d'accès (psy, PCO) + proxies TDAH/TSA en hausse : même sens.",
          "Débat ouvert : qualité des diagnostics, files d'attente, part d'incidence vraie — pas l'ironie « mode ».",
        ],
      },
    ],
    chart: {
      title: "Psychologues en ville — dépenses (M€, DREES)",
      unit: "M€",
      note: "Comptes de la santé. Proxy de démocratisation / volume de recours — pas un compteur de TDAH/TSA.",
      data: [
        { label: "2014", value: 497 },
        { label: "2020", value: 881 },
        { label: "2021", value: 1082 },
        { label: "2024", value: 1355 },
      ],
    },
    sources: [
      {
        title: "Trouble du spectre de l'autisme : interventions et parcours de vie… — Argumentaire",
        publisher: "HAS",
        url: "https://www.has-sante.fr/jcms/p_3448980/fr/trouble-du-spectre-de-l-autisme-interventions-et-parcours-de-vie-du-nourrisson-de-l-enfant-et-de-l-adolescent",
        date: "janvier 2026",
        note: "Prévalences registres FR ; TED→TSA ; baisse de la part DI associée.",
      },
      {
        title: "Les soins des auxiliaires médicaux hors soins infirmiers (CNS fiche 08)",
        publisher: "DREES",
        url: "https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-09/CNS%20-%20Fiche%2008%20-%20Les%20soins%20des%20auxiliaires%20m%C3%A9dicaux%20hors%20soins%20infirmiers.pdf",
        date: "2025",
        note: "Psychologues : 497 M€ (2014) → 1 355 M€ (2024) ; dynamique post-Covid / Mon Soutien Psy.",
      },
      {
        title: "Trends in methylphenidate dispensing… France 2014–2024",
        publisher: "BMC Public Health",
        url: "https://link.springer.com/article/10.1186/s12889-026-28213-3",
        date: "2014–2024",
        note: "Dispensations 0-19 ans ×3,3 ; pente plus raide post-2022 (contexte réforme + Covid).",
      },
      {
        title: "Document préparatoire — Stratégie nationale TND 2023-2027",
        publisher: "Handicap.gouv / DI TND",
        url: "https://handicap.gouv.fr/sites/handicap/files/2025-04/Document-preparatoire-strategie-nationale-TND%202023-2027.pdf",
        date: "stratégie TND",
        note: "Prévalence observée liée aussi à diffusion des connaissances et offre de soin.",
      },
      {
        title: "Explaining the Increase in the Prevalence of Autism Spectrum Disorders…",
        publisher: "JAMA Pediatrics (Hansen et al.)",
        url: "https://jamanetwork.com/journals/jamapediatrics/fullarticle/1919642",
        date: "2015",
        note: "~60 % de la hausse danoise liée aux pratiques de reporting.",
      },
    ],
    argumentaire:
      "« Maintenant tous les gosses sont HPI, TDAH, autiste » est trop absolu. « Tous » est faux. La hausse des diagnostics est réelle (spectre DSM-5, registres TSA, formes sans DI). Corrélation d'accès : dépenses psychologues ×2,7 (2014→2024, DREES), méthylphénidate ×3,3 (0-19, 2014→2024), PCO ~90 000 enfants — plus de tests / bilans, plus de détection. Pas un coefficient r unique publié ; tendances parallèles + mécanisme. Le Covid accélère, il n'invente pas toute la hausse depuis les années 1990. Sources : HAS, DREES, BMC Public Health, stratégie TND, JAMA Pediatrics.",
  },
  {
    slug: "autodiag-reseaux-ca-me-suffit",
    title: "J'ai vu les caractéristiques partout, je me suis autodiagnostiqué, ça me suffit",
    themes: ["sante", "numerique"],
    tags: ["autodiagnostic", "réseaux", "tdah", "tsa", "has", "santé mentale"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "info.gouv / psychiatrie clinique : le savoir expérientiel des réseaux peut sensibiliser, il ne remplace pas un diagnostic. HAS (TDAH) : entretien, examen, infos multi-milieux, comorbidités et diagnostics différentiels — pas une checklist TikTok.",
    ],
    argumentaireCourt:
      "Trop catégorique. Se reconnaître dans une vidéo peut être un premier pas utile. En faire un diagnostic qui « suffit » saute l'entretien clinique, le retentissement multi-contextes et les diagnostics différentiels. Risques : faux positifs, retard de vrai soin, automédication.",
    reviewed: "2026-12-04",
    summary: [
      "Oui : les réseaux ont ouvert la parole (info.gouv) ; se sentir concerné n'est pas ridicule.",
      "Non : une liste de traits viraux n'est pas un diagnostic médical.",
      "HAS / NICE : diagnostic formé, retentissement, comorbidités — autre temporalité que le scroll.",
    ],
    figures: [
      {
        value: "Sensibiliser",
        label: "Ce que ça peut faire",
        detail: "info.gouv : savoir expérientiel utile pour informer — pas pour accompagner seul.",
      },
      {
        value: "Pas un bilan",
        label: "Checklist virale",
        detail: "HAS TDAH : pas de biomarqueur ; outils aident, ils ne concluent pas tout seuls.",
      },
      {
        value: "Différentiels",
        label: "Ce qu'on rate",
        detail: "Anxiété, sommeil, burn-out, TSA, haut potentiel… se croisent avec les mêmes « symptômes » de scroll.",
      },
    ],
    facts: [
      {
        heading: "Ce que dit info.gouv (et la clinique)",
        paragraphs: [
          "Dr Liova Yon (GHU Paris Neurosciences, interview info.gouv) : après la stigmatisation, la santé mentale devient un sujet de société — plutôt une bonne nouvelle. Les patients arrivent avec des contenus réseaux ; une partie de la consult consiste à trier le utile.",
          "Risques nommés : banaliser la pathologie et retarder un vrai diagnostic ; mal interpréter un flux trop rapide ; rater des symptômes ; basculer vers automédication ou offres hors recommandations. « Ça me suffit » ferme exactement cette porte.",
        ],
      },
      {
        heading: "Pourquoi une checklist ne suffit pas (HAS)",
        paragraphs: [
          "HAS (TDAH enfants/ados) : diagnostic par médecin formé — entretien général puis spécifique, examen clinique, recueil auprès des intervenants. Pas de biomarqueur. Complexité : comorbidités + élimination des diagnostics différentiels. Les échelles guident ; elles ne remplacent pas la démarche.",
          "Même logique pour d'autres étiquettes virales (TSA, bipolarité, HPI…) : se reconnaître dans trois traits courants (distraction, fatigue sociale, sautes d'humeur) est facile — le biais de confirmation sélectionne ce qui colle. Angle sœur de « maintenant tous les gosses sont… » : là c'est la hausse des vrais diagnostics ; ici c'est le « j'ai mon étiquette sans bilan ».",
        ],
      },
    ],
    limits: [
      "Pénurie de soignants et files d'attente : vraie raison de se tourner vers les réseaux — ça n'en fait pas un diagnostic.",
      "Autodiag ≠ mensonge : beaucoup finissent par un vrai bilan. Le poncif, c'est « ça me suffit ».",
      "Fiche informative : ne remplace pas un avis clinique.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Une vidéo + une checklist = mon étiquette, point.",
          "Ça autorise à skipper le parcours de soin ou à s'automédiquer.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "info.gouv : sensibiliser oui ; diagnostic/accompagnement non.",
          "HAS : démarche multi-sources, différentiels. Débat ouvert : comment orienter sans pathologiser tout le monde.",
        ],
      },
    ],
    sources: [
      {
        title: "Santé mentale sur les réseaux sociaux : quels sont les risques de l'autodiagnostic ?",
        publisher: "info.gouv.fr (SIG)",
        url: "https://www.info.gouv.fr/actualite/sante-mentale-sur-les-reseaux-sociaux-quels-sont-les-risques-de-lautodiagnostic",
        date: "oct. 2024 / MAJ 2025",
        note: "Savoir expérientiel vs retard diagnostic, mauvaise interprétation, automédication.",
      },
      {
        title: "TDAH : diagnostic et interventions… enfants et adolescents",
        publisher: "HAS",
        url: "https://www.has-sante.fr/jcms/p_3302482/fr/trouble-du-neurodeveloppement/tdah-diagnostic-et-interventions-therapeutiques-aupres-des-enfants-et-adolescents",
        date: "2024",
        note: "Entretien, multi-intervenants, pas de biomarqueur, différentiels.",
      },
      {
        title: "Attention deficit hyperactivity disorder… (NG87)",
        publisher: "NICE",
        url: "https://www.nice.org.uk/guidance/ng87",
        date: "NG87",
        note: "Diagnostic spécialisé ; retentissement multi-milieux.",
      },
    ],
    argumentaire:
      "« J'ai vu les caractéristiques, je me suis autodiagnostiqué, ça me suffit » est trop catégorique. Se reconnaître peut aider à consulter ; ça ne remplace pas un diagnostic clinique (HAS, info.gouv). Sources : info.gouv, HAS, NICE.",
  },
  {
    slug: "vitamines-tous-les-jours-forme",
    title: "Il faut prendre des vitamines tous les jours pour être en forme",
    themes: ["sante"],
    tags: ["vitamines", "compléments", "anses", "e-penser", "carence"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "NIH ODS / OMS : les vitamines sont essentielles ; carences sévères (scorbut, béribéri, avitaminose A) existent encore dans le monde. Pour un adulte en bonne santé avec une alimentation variée, les agences (Anses, NIH) ne recommandent pas une multivitamine quotidienne « pour booster la forme ».",
    ],
    argumentaireCourt:
      "Trop catégorique. Les vitamines sont vitales — mais « gélule tous les jours = plus en forme » confond carence réelle et marketing. Anses : hors pathologie / groupes à risque, une alimentation variée suffit ; trop n'améliore pas un organisme déjà couvert et peut être toxique (surtout A, D, E, K). Vitamine C : soigne le scorbut, pas la fatigue ni le cancer (NCI).",
    reviewed: "2026-12-04",
    summary: [
      "Oui : sans assez de vitamines, on tombe malade (scorbut, béribéri, cécité nocturne…). L'humain n'en synthétise presque aucune (sauf D au soleil, K en partie).",
      "Non : chez quelqu'un déjà couvert par l'assiette, empiler des gélules n'apporte pas « plus de forme » et n'est pas une obligation quotidienne.",
      "Le vrai filtre : carence documentée / besoin accru (grossesse, végétalisme → B12, vitamine D…) vs rayons pharma « boost immunité ».",
    ],
    figures: [
      {
        value: "13",
        label: "Vitamines essentielles",
        detail: "A, D, E, K + groupe B + C. Besoins en mg ou µg — pas en « boost » marketing.",
      },
      {
        value: "Rare",
        label: "Carences pop. générale FR",
        detail: "Anses (Inca) : déficits graves rares hors vitamine D et situations particulières.",
      },
      {
        value: "≠ +",
        label: "Surdosage",
        detail: "Anses : un apport trop élevé n'améliore pas les performances d'un organisme déjà normal ; liposolubles = risque toxique.",
      },
      {
        value: "C",
        label: "Scorbut seulement",
        detail: "La vitamine C corrige le scorbut. Pas un stimulant fatigue / cancer (NCI PDQ ; héritage Pauling).",
      },
    ],
    facts: [
      {
        heading: "Ce que dit vraiment la bio (pas le rayon pharma)",
        paragraphs: [
          "Les vitamines sont des molécules indispensables en très petite quantité que l'organisme ne synthétise pas (ou pas assez). Casimir Funk popularise le concept en 1912 ; l'histoire des carences (scorbut, béribéri, avitaminose A) montre qu'on peut mourir pour quelques milligrammes manquants — synthèse Nobel / ODS / Merck.",
          "e-penser (nov. 2026) : argument marketing partout ≠ « gélule obligatoire ». Diversifier l'alimentation reste le premier levier ; une prise de sang / un avis médical si suspicion de carence — pas le rayon « forme » en pilotes automatiques.",
        ],
      },
      {
        heading: "Population générale : Anses vs le slogan",
        paragraphs: [
          "Anses : « Un apport trop élevé de vitamines n'améliore pas les performances d'un organisme qui fonctionne déjà normalement. » Couverture des besoins possible par une alimentation variée et une vie active ; la consommation de compléments n'est alors pas nécessaire.",
          "Inca 3 : ~22 % des adultes prennent déjà des compléments. Les carences graves restent rares dans la population générale (sauf vitamine D et groupes à besoins accrus : grossesse, personnes âgées, régimes très restrictifs, végétalisme → B12).",
          "Cumul compléments + aliments enrichis : risque de dépasser les limites de sécurité — Anses recommande un avis pro, pas le « chaque jour pour la forme ».",
        ],
      },
      {
        heading: "Vitamine C : le mythe fatigue / cancer",
        paragraphs: [
          "Carence sévère → scorbut (gencives, cicatrisation, hémorragies). Lind (1747) et la marine britannique : agrumes. Avec une assiette correcte, supplémenter « parce qu'on est fatigué » ne traite que si la cause est bien une carence en C — ce n'est pas un stimulant.",
          "Linus Pauling a popularisé des doses élevées contre cancer / rhume. Le NCI (PDQ vitamine C) : pas de preuve que ça remplace un traitement anticancéreux. Remplacer une chimio par du jus d'agrumes reste une dérive dangereuse, pas une « alternative ».",
        ],
      },
    ],
    limits: [
      "Grossesse (folates), nourrissons (D), végétalisme (B12), malabsorption, dénutrition : cas où la supplémentation a un sens médical — hors du slogan « tous les jours pour la forme ».",
      "Vitamine D / hiver / soleil : voir fiche « En hiver faut prendre de la vitamine D… » — pas un blanc-seing aux multivitamines.",
      "Fiche informative : ne remplace pas un bilan ni un avis médical.",
      "Appui pédagogique : vidéo e-penser « Vitamines = La différence entre vivre et mourir » (sources listées dans sa description).",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il transforme une vérité (« les vitamines sont vitales ») en ordonnance marketing (« gélule quotidienne = forme »).",
          "Il flatte la peur de manquer et vend une solution sans diagnostic.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Essentielles + carences historiques/mondiales réelles. Anses/NIH : assiette d'abord ; trop ≠ mieux ; C ≠ stimulant/cancer.",
          "Débat ouvert : qui doit être dosé (D, B12…), qualité des allégations — pas l'obligation universelle de pilules.",
        ],
      },
    ],
    chart: {
      title: "Deux erreurs symétriques",
      unit: "score",
      note: "Lecture qualitative du débat Anses / ODS / e-penser — pas un score clinique.",
      data: [
        { label: "« Vitamines = flan marketing »", value: 0 },
        { label: "Réalité (assiette / carence)", value: 50 },
        { label: "« Gélule quotidienne = forme »", value: 100 },
      ],
    },
    sources: [
      {
        title: "Que sont les vitamines ?",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/article/que-sont-vitamines",
        date: "2012 (cadre)",
        note: "Essentielles ; trop n'améliore pas un organisme déjà normal ; toxicité possible.",
      },
      {
        title: "Les compléments alimentaires, nécessité d'une consommation éclairée",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/article/complements-alimentaires-necessite-dune-consommation-eclairee",
        date: "mars 2025",
        note: "Pop. générale : compléments non nécessaires si alimentation variée ; Inca 3 ~22 % adultes.",
      },
      {
        title: "Vitamin C — Health Professional Fact Sheet",
        publisher: "NIH ODS",
        url: "https://ods.od.nih.gov/factsheets/VitaminC-HealthProfessional/",
        date: "Fiche ODS",
        note: "Rôles, apports, carence/scorbut — source listée par e-penser.",
      },
      {
        title: "Vitamin C (PDQ) — Health Professional Version",
        publisher: "NCI / cancer.gov",
        url: "https://www.cancer.gov/about-cancer/treatment/cam/hp/vitamin-c-pdq",
        date: "PDQ",
        note: "Pas de preuve pour remplacer un traitement anticancéreux (angle Pauling).",
      },
      {
        title: "Vitamin A deficiency",
        publisher: "OMS",
        url: "https://www.who.int/data/nutrition/nlis/info/vitamin-a-deficiency",
        date: "NLIS",
        note: "Carences encore massives chez l'enfant dans certaines régions — ≠ « forme » occidentale.",
      },
      {
        title: "Thiamin — Health Professional Fact Sheet",
        publisher: "NIH ODS",
        url: "https://ods.od.nih.gov/factsheets/Thiamin-HealthProfessional/",
        date: "Fiche ODS",
        note: "B1 / béribéri — source e-penser.",
      },
      {
        title: "James Lind and scurvy: 1747 to 1795",
        publisher: "James Lind Library",
        url: "https://www.jameslindlibrary.org/articles/james-lind-and-scurvy-1747-to-1795/",
        date: "Histoire",
        note: "Proto-essai agrumes vs scorbut — source e-penser.",
      },
      {
        title: "The Nobel Prize and the discovery of vitamins",
        publisher: "Nobel Prize",
        url: "https://www.nobelprize.org/prizes/themes/the-nobel-prize-and-the-discovery-of-vitamins/",
        date: "Thème Nobel",
        note: "Histoire de la découverte — source e-penser.",
      },
      {
        title: "Vitamines = La différence entre vivre et mourir (et on ne les produit pas)",
        publisher: "e-penser 2.0 (YouTube)",
        url: "https://www.youtube.com/watch?v=w7w705_Tf4o",
        date: "30 nov. 2026",
        note: "Appui pédagogique ; sources primaires reprises depuis la description de la vidéo.",
      },
    ],
    argumentaire:
      "« Il faut prendre des vitamines tous les jours pour être en forme » est trop catégorique. Les vitamines sont essentielles et les carences tuent encore. Anses : hors pathologie / groupes à risque, une alimentation variée suffit ; trop n'améliore pas un organisme déjà couvert. Vitamine C : scorbut, pas fatigue/cancer (NCI). Sources : Anses, NIH ODS, OMS, NCI, James Lind Library, e-penser.",
  },
  {
    slug: "vitamine-d-hiver-complement-soleil",
    title: "En hiver faut prendre de la vitamine D, y a plus de soleil, on te le répète partout !",
    themes: ["sante"],
    tags: ["vitamine D", "hiver", "soleil", "anses", "hcsp", "compléments", "ciqual"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "HCSP 2022 : ~80–90 % de la D vient du soleil ; éviter l'autoprescription. Anses : poissons gras, huile/foie de morue, jaune d'œuf, champignons, produits enrichis — RNP 15 µg/j (hors soleil). NHS UK : dose hivernale encadrée, pas un « boost » rayon.",
    ],
    argumentaireCourt:
      "Partiellement vrai. Moins de soleil l'hiver : vrai. La bonne méthode : assiette (poissons gras…) d'abord, complément si besoin / avis médical — pas laisser une carence, et pas le réflexe gélule pour tous dès qu'il fait gris. HCSP déconseille l'autoprescription ; Anses pousse l'alimentation avant le rayon.",
    reviewed: "2026-12-05",
    summary: [
      "Oui : UVB bas l'hiver → synthèse cutanée en berne ; des carences / insuffisances existent.",
      "Méthode : assiette (hareng, sardines, huile de foie de morue, œufs…) → complément si besoin, pas l'inverse marketing.",
      "Non : « gélule pour tous dès qu'il fait gris » n'est pas la reco — et ignorer une carence documentée non plus.",
    ],
    figures: [
      {
        value: "1 → 2",
        label: "Assiette puis complément",
        detail: "Anses : sources alimentaires d'abord ; complément / médicament si besoin, pas laisser une carence.",
      },
      {
        value: "80–90 %",
        label: "Via le soleil",
        detail: "HCSP : biosynthèse cutanée vs 10–20 % alimentaire quand il y a du soleil.",
      },
      {
        value: "15 µg/j",
        label: "RNP adulte",
        detail: "Anses — référence alimentaire, définie sans compter le soleil.",
      },
      {
        value: "~3 µg/j",
        label: "Apport moyen FR",
        detail: "Inca 3 : l'assiette moyenne sous-livre — d'abord remonter poissons gras, pas sauter à la gélule.",
      },
    ],
    facts: [
      {
        heading: "Ce qui est vrai dans le slogan",
        paragraphs: [
          "En hiver sous latitude française, l'UVB utile à la synthèse cutanée baisse fortement. Le refrain « y a plus de soleil » tient. Des insuffisances / carences existent (ESTEBAN) — ce n'est pas un mythe inventé.",
          "Des groupes sont plus exposés : peu de soleil, peau très pigmentée, obésité, précarité, personnes âgées, nourrissons / grossesse (Anses, HCSP). Pour eux, un professionnel peut indiquer un apport — souvent médicament plutôt que rayon « boost ».",
        ],
      },
      {
        heading: "La bonne méthode : assiette → complément (pas laisser une carence)",
        paragraphs: [
          "Hiérarchie Anses / HCSP, en clair : (1) varier l'assiette — huile et foie de morue, œufs de poisson, poissons gras (hareng, sardines, saumon, maquereau, anchois), jaune d'œuf, champignons, produits enrichis ; 2 poissons/semaine dont 1 gras ; (2) soleil mesuré quand c'est possible ; (3) si besoin (groupe à risque, carence / insuffisance documentée) → complément ou médicament avec avis pro. Ni le rituel gélule pour tous dès novembre, ni « on laisse courir » une carence réelle.",
          "Ordres Ciqual / portions : ~100 g de hareng ou 1 c.à.c. d'huile de foie de morue peuvent coller à la RNP du jour ; sardines / saumon en couvrent une grosse part ; 2 œufs = appoint. L'apport moyen Inca 3 (~3 µg/j) est bas surtout faute de ces aliments — le marketing saute l'étape assiette et vend la pilule comme seul réflexe d'automne.",
        ],
      },
      {
        heading: "Où le marketing dérape",
        paragraphs: [
          "« On te le répète partout » + « renforcer l'organisme » : promesse floue. HCSP : pas d'essai randomisé solide pour une supplémentation généralisée ; dépistage 25OHD en pop. générale non recommandé ; éviter l'autoprescription (fortes doses, hypercalcémie Anses).",
          "Sœur de « vitamines tous les jours pour la forme » — ici le créneau est hiver / soleil / rayon novembre.",
        ],
      },
    ],
    limits: [
      "Pratiques de ville (prescription hivernale) ≠ reco HCSP d'autoprescription — la fiche tranche le slogan rayon, pas chaque ordonnance.",
      "Teneurs Ciqual : varient selon espèce, saison, cuisson — ordres de grandeur, pas un menu individuel.",
      "RNP 15 µg = cible alimentaire hors soleil ; avec un peu de synthèse cutanée, le besoin alimentaire baisse.",
      "Fiche informative : ne remplace pas un bilan ni un avis médical.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Dès qu'il fait gris : file à la pharmacie, sinon ton organisme s'effondre.",
          "Il transforme un vrai sujet soleil/latitude en rituel de gélule pour tous.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Moins de soleil : vrai. Méthode : assiette → complément si besoin — pas laisser une carence, pas l'autoprescription de masse.",
          "Groupes à risque / prescription : dossier médical — pas le marketing de rayon.",
        ],
      },
    ],
    chart: {
      title: "Vitamine D — ordres de grandeur (portion vs RNP)",
      unit: "µg",
      note: "Ciqual / Anses (ordres). RNP 15 µg/j hors soleil. Une portion de poisson gras ≠ menu annuel ; apport moyen Inca 3 = assiette française typique.",
      data: [
        { label: "Apport moyen FR (Inca 3)", value: 3.1 },
        { label: "2 œufs", value: 2 },
        { label: "Sardines ~100 g", value: 12 },
        { label: "Huile foie morue 1 c.à.c.", value: 12.5 },
        { label: "Hareng ~100 g", value: 15 },
        { label: "RNP adulte (Anses)", value: 15 },
      ],
    },
    sources: [
      {
        title: "Vitamine D : pourquoi et comment assurer un apport suffisant ?",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/article/vitamine-pourquoi-comment-assurer-apport-suffisant",
        date: "2022",
        note: "Aliments ; RNP 15 µg ; Inca 3 ~3,1 µg/j adultes ; 2 poissons/sem. dont 1 gras.",
      },
      {
        title: "Table Ciqual — composition des aliments",
        publisher: "Anses",
        url: "https://ciqual.anses.fr/",
        date: "Table",
        note: "Teneurs D (huile foie de morue, hareng, sardines, œufs…).",
      },
      {
        title: "Nos conseils pour faire face à l'hiver — vitamine D",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/actualite/nos-conseils-faire-face-lhiver",
        date: "2023–2024",
        note: "Hiver : apport via alimentation ; prudence compléments « boost ».",
      },
      {
        title: "Avis relatif à la couverture des besoins… vitamine D et fer",
        publisher: "HCSP",
        url: "https://www.hcsp.fr/Explore.cgi/avisrapportsdomaine?clefr=1251",
        date: "21 juin 2022",
        note: "80–90 % soleil ; ESTEBAN ; pas dépistage pop. générale ; éviter autoprescription CA.",
      },
    ],
    argumentaire:
      "« En hiver faut prendre de la vitamine D, y a plus de soleil » est partiellement vrai. Moins de soleil : oui. Bonne méthode : assiette d'abord, complément si besoin — ni gélule pour tous, ni carence laissée de côté. Sources : Anses, Ciqual, HCSP.",
  },
  {
    slug: "vitamine-c-boost-immunite-rhume",
    title: "La vitamine C booste l'immunité et soigne le rhume",
    themes: ["sante"],
    tags: ["vitamine C", "rhume", "immunité", "cochrane", "pauling"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "Revue Cochrane (Hemilä & Chalker) : en population générale, la vitamine C en prévention ne réduit quasiment pas l'incidence des rhumes (RR ≈ 0,97). Effet plus net seulement sous stress physique extrême (marathon, ski, exercices arctiques).",
    ],
    argumentaireCourt:
      "Très exagéré. La C est essentielle (scorbut). En pop. générale : pas de « boost immunité » qui empêche le rhume. Cochrane : incidence inchangée ; durée un peu plus courte si on en prend régulièrement (−8 % adultes, −14 % enfants) — pas « soigne ». Traitement au premier éternuement : pas d'effet constant. Pauling / cancer : NCI, pas un substitut de traitement.",
    reviewed: "2026-12-04",
    summary: [
      "Slogan pharma + héritage Pauling : « C = immunité / anti-rhume ».",
      "Cochrane : prévention inutile pour le grand public ; petit raccourcissement des symptômes en prise régulière ; pas de miracle thérapeutique au début des symptômes.",
      "e-penser : la C ne soigne rien d'autre que le scorbut — bon slogan pédagogique, à nuancer sur la durée du rhume (effet mineur documenté).",
    ],
    figures: [
      {
        value: "RR 0,97",
        label: "Incidence (pop. générale)",
        detail: "Cochrane : quasiment aucun effet préventif sur le risque d'attraper un rhume.",
      },
      {
        value: "−8 % / −14 %",
        label: "Durée (prise régulière)",
        detail: "Adultes / enfants : rhumes un peu plus courts — pas « soigné ».",
      },
      {
        value: "RR 0,48",
        label: "Exception stress extrême",
        detail: "Marathoniens, skieurs, soldats en exercice arctique — pas ton open space.",
      },
      {
        value: "Scorbut",
        label: "Ce que la C soigne vraiment",
        detail: "Carence sévère. Pas le cancer (NCI PDQ).",
      },
    ],
    facts: [
      {
        heading: "Rhume : ce que dit Cochrane",
        paragraphs: [
          "Hemilä & Chalker (Cochrane) : ~29 comparaisons, >11 000 participants pour l'incidence. En communauté, RR 0,97 (IC 0,94–1,00) — la supplémentation régulière ne justifie pas une prévention de masse du rhume.",
          "Sur la durée : prise régulière → −8 % chez l'adulte, −14 % chez l'enfant (parfois jusqu'à −18 % à 1–2 g/j chez l'enfant). Effet réel mais petit. Essais « thérapeutiques » (avaler de la C dès les symptômes) : pas d'effet constant sur durée/sévérité.",
          "Sous-groupe stress physique bref et sévère : incidence divisée par ~2. Extrapolable aux ultramarathoniens, pas à « j'ai pris froid dans le métro ».",
        ],
      },
      {
        heading: "Immunité marketing vs biologie",
        paragraphs: [
          "La vitamine C intervient dans des fonctions immunitaires et antioxydantes (ODS NIH). Ça ne se traduit pas par « plus de C = plus d'immunité = plus de rhume évité » chez quelqu'un déjà couvert par l'alimentation.",
          "Anses : trop de vitamines n'améliore pas les performances d'un organisme déjà normal. Le rayon « boost immunité » joue sur la peur du rhume d'hiver, pas sur une indication Cochrane de prévention générale.",
        ],
      },
      {
        heading: "Pauling, cancer, e-penser",
        paragraphs: [
          "Linus Pauling a popularisé des mégadoses contre rhume et cancer. e-penser le cite pour rappeler qu'un double Nobel ne transforme pas une hypothèse en preuve. NCI PDQ : pas de preuve pour remplacer un traitement anticancéreux par de la vitamine C.",
          "Lien avec la fiche « vitamines tous les jours pour la forme » : même molécule, même marketing — ici le slogan cible rhume/immunité, pas « forme » générique.",
        ],
      },
    ],
    limits: [
      "Effet durée (−8/−14 %) est statistiquement là : « zéro effet absolu » serait trop fort ; « soigne / booste » reste faux.",
      "Doses, timing et populations des essais varient ; Cochrane reste la synthèse de référence, pas un mode d'emploi individuel.",
      "Carence vraie en C : autre dossier (scorbut, dénutrition).",
      "Fiche informative.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il vend une ampoule orange comme vaccin anti-rhume.",
          "Il recycle Pauling en argument d'autorité grand public.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Cochrane : pas de prévention pop. générale ; petit effet durée en prise régulière ; thérapie au début = pas constant.",
          "NCI : pas un traitement cancer. Débat ouvert : qui teste individuellement une dose thérapeutique — pas le slogan « boost ».",
        ],
      },
    ],
    chart: {
      title: "Vitamine C et rhume (ordres Cochrane)",
      unit: "%",
      note: "Lecture qualitative. Incidence ≈ inchangée ; durée un peu réduite en prise régulière.",
      data: [
        { label: "Prévention incidence (effet ~)", value: 3 },
        { label: "Raccourci durée adultes", value: 8 },
        { label: "Raccourci durée enfants", value: 14 },
      ],
    },
    sources: [
      {
        title: "Vitamin C for preventing and treating the common cold",
        publisher: "Cochrane (Hemilä & Chalker)",
        url: "https://www.cochrane.org/evidence/CD000980_vitamin-c-preventing-and-treating-common-cold",
        date: "revue",
        note: "RR incidence 0,97 pop. générale ; −8/−14 % durée ; exception stress extrême.",
      },
      {
        title: "Vitamin C — Health Professional Fact Sheet",
        publisher: "NIH ODS",
        url: "https://ods.od.nih.gov/factsheets/VitaminC-HealthProfessional/",
        date: "Fiche ODS",
        note: "Rôles, carence, limites des allégations rhume — aussi listée par e-penser.",
      },
      {
        title: "Vitamin C (PDQ) — Health Professional Version",
        publisher: "NCI / cancer.gov",
        url: "https://www.cancer.gov/about-cancer/treatment/cam/hp/vitamin-c-pdq",
        date: "PDQ",
        note: "Angle Pauling / cancer.",
      },
      {
        title: "Que sont les vitamines ?",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/article/que-sont-vitamines",
        date: "Cadre",
        note: "Trop n'améliore pas un organisme déjà normal.",
      },
      {
        title: "Vitamines = La différence entre vivre et mourir…",
        publisher: "e-penser 2.0",
        url: "https://www.youtube.com/watch?v=w7w705_Tf4o",
        date: "30 nov. 2026",
        note: "« La vitamine C ne soigne absolument rien d'autre que le scorbut » — slogan pédagogique lié.",
      },
    ],
    argumentaire:
      "« La vitamine C booste l'immunité et soigne le rhume » est très exagéré. Cochrane : pas de prévention en pop. générale ; durée un peu réduite en prise régulière ; pas d'effet thérapeutique constant. Stress physique extrême = exception. Cancer : NCI, pas Pauling. Sources : Cochrane, NIH ODS, NCI, Anses, e-penser.",
  },
  {
    slug: "jus-orange-matin-essentiel-forme",
    title: "Boire son jus d'orange le matin, c'est essentiel pour être en forme",
    themes: ["sante"],
    tags: ["jus d'orange", "sucres libres", "glycémie", "fibres", "marketing", "petit-déjeuner"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "OMS : même un 100 % pur jus = sucres libres à limiter. Tables GI (Sydney) : orange entière IG bas (~40–45) ; jus un cran au-dessus (~50) — et surtout plus de sucre / moins de fibres par portion.",
    ],
    argumentaireCourt:
      "Trop catégorique. Le marketing sous-entend : vitamine C du jus = énergie toute la journée. En vrai : sucres libres concentrés, quasi sans fibres → glycémie plus vive qu'en croquant l'orange ; satiété plus faible. Ameli/Anses : jus ≠ fruit, ≤ ~1 verre/j. « Essentiel le matin » = pub, pas repère.",
    reviewed: "2026-12-04",
    summary: [
      "Sous-entendu pub : « C + jus matinal = forme / énergie durable ».",
      "Réalité boisson : sucre de 2–3 oranges sans la matrice fibres → absorption plus rapide, moins de satiété.",
      "Croquer l'orange : meilleure affaire glycémique / satiété pour une portion fruit.",
    ],
    figures: [
      {
        value: "≠ fruit",
        label: "Statut Ameli / Anses",
        detail: "Pur jus ou nectar : ne compte pas comme portion de fruits.",
      },
      {
        value: "~50 vs ~43",
        label: "IG jus / orange",
        detail: "Ordres tables Sydney : jus un peu plus haut ; l'écart utile = fibres + quantité de sucre par portion.",
      },
      {
        value: "2–3×",
        label: "Sucre d'un verre",
        detail: "~200 ml ≈ plusieurs oranges pressées, sans mâcher ni fibres.",
      },
      {
        value: "C ≠ ATP",
        label: "« Énergie » marketing",
        detail: "La vitamine C n'est pas un carburant. L'« énergie » du jus, c'est surtout du sucre.",
      },
    ],
    facts: [
      {
        heading: "Ce que le marketing sous-entend",
        paragraphs: [
          "Slogan type : jus d'orange le matin = vitamine C = tonus / énergie pour la journée. Deux glissements : (1) la C n'est pas un combustible énergétique ; (2) « toute la journée » n'est pas une mesure clinique, c'est une promesse pub.",
          "Pour le débat « gélules / C soigne le rhume », fiches vitamines. Ici : la boisson présentée comme pilier de forme, alors que c'est surtout un shot de sucres libres.",
        ],
      },
      {
        heading: "Glycémie : jus vs orange croquée",
        paragraphs: [
          "Sans fibres, le sucre du jus passe plus vite. Tables GI internationales (Sydney) : orange entière souvent ~40–45 (bas) ; jus d'orange autour de ~50 — écart modéré sur l'IG, mais la charge par portion monte parce qu'un verre concentre le sucre de plusieurs fruits.",
          "Ordres de grandeur usuels : une orange moyenne → CG plutôt basse ; un grand verre de jus → CG plus élevée pour moins de satiété. Ameli le dit sans jargon : jus moins rassasiant, quasi sans fibres.",
          "Donc le scénario « pic puis coup de mou » est plausible après un verre sucré à jeun — ce n'est pas une fatalité individuelle mesurée pour chaque consommateur, mais l'inverse du sous-entendu « énergie stable grâce à la vitamine C ».",
        ],
      },
      {
        heading: "Repères : pas d'obligation matinale",
        paragraphs: [
          "Ameli / Anses : jus ≠ portion fruit ; plafond courant ~1 verre/j ; fruit entier préférable. OMS : sucres des jus = sucres libres.",
          "Aucun horaire « avant 9 h sinon pas en forme ». Croquer l'orange (ou un autre fruit) reste le meilleur deal fibres / satiété / glycémie pour le même marketing « agrume ».",
        ],
      },
    ],
    limits: [
      "IG/CG varient selon marque, concentration, portion — ordres de grandeur, pas une ordonnance diabète.",
      "« Coup de barre » post-jus : mécanisme plausible, pas une courbe glycémique unique publiée pour tous.",
      "Un verre de pur jus sous le plafond n'est pas « poison » — le poncif, c'est essentiel + énergie durable via la C.",
      "Fiche informative.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il vend la C du jus comme carburant de la journée.",
          "Il confond boisson sucrée et fruit « énergie stable ».",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Ameli/OMS/Anses : jus ≠ fruit ; sucres libres ; fruit entier > jus.",
          "IG/CG : orange croquée plus douce qu'un verre concentré — pas « énergie C toute la journée ».",
        ],
      },
    ],
    chart: {
      title: "Charge glycémique — ordres de grandeur (portion)",
      unit: "CG",
      note: "Ordres tables GI / calculs usuels (1 orange vs ~200–250 ml jus). Pas un bilan individuel.",
      data: [
        { label: "1 orange (~CG)", value: 5 },
        { label: "Verre de jus (~CG)", value: 10 },
      ],
    },
    sources: [
      {
        title: "Fruits et légumes — jus de fruits",
        publisher: "Ameli",
        url: "https://www.ameli.fr/assure/sante/themes/alimentation/fruits-et-legumes/fruits-legumes-consommation",
        date: "Repères",
        note: "Jus ≠ portion fruit ; ≤ 1 verre/j ; fibres / satiété.",
      },
      {
        title: "Alimentation saine — sucres libres et jus",
        publisher: "OMS",
        url: "https://www.who.int/fr/news-room/fact-sheets/detail/healthy-diet",
        date: "Fiche",
        note: "Jus = sucres libres à limiter.",
      },
      {
        title: "Actualisation des repères PNNS enfants 4–17 ans",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/system/files?file=NUT2017SA0142.pdf",
        date: "2019 (avis)",
        note: "Jus = boissons sucrées ; < 1 verre/j.",
      },
      {
        title: "International tables of glycemic index and glycemic load values: 2008",
        publisher: "Diabetes Care (Atkinson / Sydney GI)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2584181/",
        date: "2008 (+ MAJ 2021 AJCN)",
        note: "Jus d'orange IG moyen ~50 ; orange entière IG bas ; CG portion jus souvent ~10–12 / 250 ml.",
      },
    ],
    argumentaire:
      "« Jus d'orange le matin = essentiel / énergie grâce à la C » est trop catégorique. Marketing : C ≠ carburant. Ameli/Anses/OMS : jus ≠ fruit, sucres libres, fruit entier préférable. IG/CG : verre de jus plus chargé qu'une orange croquée. Sources : Ameli, OMS, Anses, Atkinson/Sydney GI.",
  },
];

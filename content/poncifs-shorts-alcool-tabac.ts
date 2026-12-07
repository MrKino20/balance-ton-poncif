import type { Poncif } from "@/lib/types";

/**
 * Lot cholestérol / alcool / tabac — mythes TV & conversation.
 * Preuves : Santé.fr, HAS/ESC, OMS, Inserm, SPF, Ameli, HCL, Tabac Info Service.
 */
export const PONCIFS_SHORTS_ALCOOL_TABAC: Poncif[] = [
  {
    slug: "mauvais-cholesterol-mais-plus-bon-ca-va",
    title: "J'ai du mauvais cholestérol, mais j'ai plus de bon, donc ça va",
    themes: ["sante"],
    tags: ["cholestérol", "ldl", "hdl", "cardio", "sante.fr"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "ESC/EAS : la cible thérapeutique principale reste le LDL selon le risque global. Un HDL élevé n'efface pas un LDL trop haut.",
    ],
    argumentaireCourt:
      "Trop catégorique. LDL élevé reste un levier de risque ; HDL haut est favorable mais ne « annule » pas un mauvais LDL. Santé.fr / scores : HDL ≥0,60 g/L peut compenser *un* facteur de risque dans d'anciens comptages — pas une absolution du LDL.",
    reviewed: "2026-12-04",
    summary: [
      "LDL = dépôt artériel ; HDL = facteur favorable en pop. générale.",
      "Le risque se lit en bilan + âge, tabac, HTA, diabète… pas en duel « bon vs mauvais ».",
      "Cibles LDL selon niveau de risque (ESC/HAS) — pas « mon HDL est plus haut donc OK ».",
    ],
    figures: [
      { value: "LDL", label: "Cible principale", detail: "Traitement / objectifs selon risque CV (ESC/EAS, HAS)." },
      { value: "≥0,60 g/L", label: "HDL « protecteur »", detail: "Santé.fr : peut annuler *un* FDR dans le comptage — pas le LDL élevé." },
      { value: "<0,40", label: "HDL bas (H)", detail: "Facteur de risque (seuils H/F diffèrent)." },
    ],
    facts: [
      {
        heading: "Ce que dit Santé.fr",
        paragraphs: [
          "LDL (« mauvais ») favorise l'athérosclérose. HDL (« bon ») est associé à moins de maladies CV. Les objectifs de LDL dépendent des autres facteurs de risque (âge, tabac, HTA, diabète, antécédents…).",
          "Un HDL > 0,60 g/L est présenté comme protecteur et peut « annuler un facteur de risque » dans ce cadre pédagogique — ça ne veut pas dire qu'un LDL hors cible devient sans conséquence.",
        ],
      },
      {
        heading: "Nuance clinique",
        paragraphs: [
          "Le HDL n'est pas toujours un miroir parfait du risque (formes génétiques, courbe en U aux extrêmes). Les preuves d'intérêt à baisser le LDL sont plus solides que celles à « monter le HDL » par médicament. D'où le slogan faux : « j'ai plus de bon → ça va ».",
        ],
      },
    ],
    limits: [
      "Interprétation individuelle = médecin (SCORE2, antécédents, triglycérides).",
      "Unités g/L vs mmol/L : ne pas comparer sans conversion.",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Le bon cholestérol rachète le mauvais."] },
      { label: "Ce que tiennent les séries", paragraphs: ["LDL selon risque global. HDL favorable ≠ absolution."] },
    ],
    sources: [
      {
        title: "Cholestérol",
        publisher: "Santé.fr",
        url: "https://www.sante.fr/cholesterol",
        date: "Fiche",
        note: "LDL / HDL ; FDR ; HDL ≥0,60.",
      },
      {
        title: "2019 ESC/EAS Guidelines for the management of dyslipidaemias",
        publisher: "ESC/EAS",
        url: "https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Dyslipidaemias-Management-of",
        date: "2019 (+ MAJ)",
        note: "Cibles LDL selon risque.",
      },
    ],
    argumentaire:
      "« Plus de bon cholestérol → ça va » est trop catégorique. LDL reste la cible ; HDL haut n'efface pas un LDL élevé. Sources : Santé.fr, ESC/EAS.",
  },
  {
    slug: "vin-french-paradoxe-bon-coeur",
    title: "Le vin est bon pour la santé — tu as vu le French paradoxe / un verre par jour pour le cœur",
    themes: ["sante"],
    tags: ["vin", "alcool", "oms", "inserm", "cancer"],
    verdict: "faux",
    solidity: 2,
    international: [
      "OMS Europe 2023 (Lancet Public Health) : aucun niveau d'alcool n'est sans danger. CIRC groupe 1. Inserm : pas de bénéfice santé démontré des faibles doses ; French paradoxe biaisé.",
    ],
    argumentaireCourt:
      "Faux comme recommandation santé. Le French paradoxe / « 1 verre de vin = cœur » ne tient pas face aux données cancer et aux biais des études observationnelles. SPF : repères de moindre risque (max 2/j, pas tous les jours, ≤10/sem.) — pas une invitation à boire.",
    reviewed: "2026-12-04",
    summary: [
      "Vin = alcool = cancérigène (sein, foie, digestif…).",
      "Effets « protecteurs » CV : non démontrés net ; biais de sélection.",
      "Moins = moins de risque. Zéro = le plus sûr.",
    ],
    figures: [
      { value: "0", label: "Seuil sûr OMS", detail: "Risque dès la première goutte (cancer)." },
      { value: "Groupe 1", label: "CIRC", detail: "Alcool = cancérogène certain." },
      { value: "≤10 / sem.", label: "Repère FR", detail: "SPF : moindre risque, pas bénéfice." },
    ],
    facts: [
      {
        heading: "OMS / Inserm vs marketing du vignoble",
        paragraphs: [
          "OMS Europe : on ne peut pas définir un niveau « sûr » ; le risque cancer croît avec la dose dès de faibles consommations. Aucune étude ne montre que d'éventuels bénéfices CV/diabète l'emportent sur le risque cancer aux mêmes doses.",
          "Inserm : les faibles consommations n'ont pas de bénéfice santé démontré ; le French paradoxe s'explique en partie par des biais. Santé publique France : si on boit, plafonds — jamais « buvez pour votre cœur ».",
        ],
      },
    ],
    limits: [
      "Polyphénols du raisin ≠ justification du vin alcoolisé (jus/raisin sans éthanol ≠ même risk).",
      "Repères FR = réduction de risque relatif, pas absolution.",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Un verre de rouge, c'est médical."] },
      { label: "Ce que tiennent les séries", paragraphs: ["OMS/Inserm : pas de seuil sûr ; pas de bénéfice prouvé. SPF = plafonds."] },
    ],
    sources: [
      {
        title: "Aucun niveau de consommation d'alcool n'est sans danger",
        publisher: "OMS Europe",
        url: "https://www.who.int/europe/fr/news/item/04-01-2023-no-level-of-alcohol-consumption-is-safe-for-our-health",
        date: "4 janv. 2023",
        note: "Lancet Public Health ; cancer dès faible dose.",
      },
      {
        title: "Alcool & Santé",
        publisher: "Inserm",
        url: "https://www.inserm.fr/dossier/alcool-sante/",
        date: "Dossier",
        note: "Pas de bénéfice faible dose ; French paradoxe ; repères SPF.",
      },
      {
        title: "Alcool",
        publisher: "OMS",
        url: "https://www.who.int/fr/news-room/fact-sheets/detail/alcohol",
        date: "Fiche",
        note: "Cancérogène ; aucune forme sans risque.",
      },
    ],
    argumentaire:
      "« Vin / French paradoxe / 1 verre pour le cœur » est faux comme conseil santé. OMS : pas de seuil sûr. Inserm : pas de bénéfice démontré. Sources : OMS, Inserm.",
  },
  {
    slug: "alcool-digestif-fait-digerer",
    title: "L'alcool « digestif » fait digérer",
    themes: ["sante"],
    tags: ["digestif", "alcool", "estomac", "ameli", "bmj"],
    verdict: "faux",
    solidity: 2,
    international: [
      "BMJ 2010 (fondue) : vin/schnaps ralentissent la vidange gastrique vs thé/eau. Ameli : alcool irrite / gastrite. Autorités CH : le digestif n'aide pas, il ralentit.",
    ],
    argumentaireCourt:
      "Faux. Le nom « digestif » est culturel. L'alcool tend à ralentir la vidange de l'estomac et peut irriter la muqueuse — l'inverse d'une aide à digérer.",
    reviewed: "2026-12-04",
    summary: [
      "Cognac après le repas ≠ enzyme magique.",
      "Essai BMJ : digestion plus lente avec alcool.",
      "Ameli : limiter l'alcool si brûlures / gastrite.",
    ],
    figures: [
      { value: "Plus lent", label: "Vidange gastrique", detail: "BMJ fondue : vin/schnaps vs thé/eau." },
      { value: "Gastrite", label: "Risque Ameli", detail: "Alcool = irritation muqueuse / maladies digestives." },
    ],
    facts: [
      {
        heading: "Ce que montre la science (et Ameli)",
        paragraphs: [
          "Essai croisé BMJ : après une fondue, la vidange gastrique est nettement plus lente avec vin (± schnaps) qu'avec thé/eau. Relation dose-alcool / ralentissement.",
          "Ameli : l'alcool favorise gastrite chronique, pancréatite, maladies hépatiques. En cas de brûlures d'estomac : limiter ou supprimer l'alcool. Le « digestif » n'est pas un traitement digestif.",
        ],
      },
    ],
    limits: [
      "Effets variables selon dose, repas, individu.",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Un cognac et ça passe."] },
      { label: "Ce que tiennent les séries", paragraphs: ["Ralentit plutôt. Ameli : irritation / gastrite."] },
    ],
    sources: [
      {
        title: "Wine, tea or schnapps with Swiss cheese fondue…",
        publisher: "BMJ",
        url: "https://doi.org/10.1136/bmj.c6731",
        date: "2010",
        note: "Vidange gastrique ralentie avec alcool.",
      },
      {
        title: "Maladies liées à l'alcool",
        publisher: "Ameli",
        url: "https://www.ameli.fr/assure/sante/themes/alcool-sante/maladies-liees-alcool",
        date: "2026",
        note: "Gastrite, foie, pancréas.",
      },
      {
        title: "Mal à l'estomac — mesures",
        publisher: "Ameli",
        url: "https://www.ameli.fr/assure/sante/themes/douleurs-estomac-gastrite/mal-l-estomac-et-brulures-d-estomac-que-faire",
        date: "2024",
        note: "Limiter/éviter l'alcool.",
      },
    ],
    argumentaire:
      "« L'alcool digestif fait digérer » est faux. BMJ : ralentit la vidange. Ameli : irritation. Sources : BMJ, Ameli.",
  },
  {
    slug: "peu-de-cigarettes-sans-danger",
    title: "Fumer juste 1 à 4 cigarettes par jour (ou seulement le soir), c'est sans danger",
    themes: ["sante"],
    tags: ["tabac", "infarctus", "hcl", "tabac-info-service"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Tabac Info Service / HCL : 1–4 cigarettes/j ≈ ×3 risque de mourir d'un infarctus. Pas de seuil sans risque ; durée d'exposition compte autant que la quantité.",
    ],
    argumentaireCourt:
      "Faux. Même une « petite » consommation multiplie déjà le risque cardio. Ancienneté du tabagisme pèse lourd. Soirée only ≠ anodin.",
    reviewed: "2026-12-04",
    summary: [
      "Pas de dose sûre.",
      "1–4 /j : ×3 mortalité infarctus (chiffre TIS/HCL).",
      "Arrêt : risques réversibles progressivement.",
    ],
    figures: [
      { value: "×3", label: "Infarctus (1–4/j)", detail: "Tabac Info Service / HCL." },
      { value: "0", label: "Seuil sûr", detail: "Quelle que soit la quantité / le type." },
    ],
    facts: [
      {
        heading: "Ce que disent HCL et Tabac Info Service",
        paragraphs: [
          "HCL vrai/faux : « quelques cigarettes = pas dangereux » = faux ; 1–4/j = 3× plus de risque de mourir d'un infarctus.",
          "TIS : risques CV et cancer augmentent avec la durée d'exposition même à faible consommation quotidienne ; dès ~5 ans, hausse nette. Pas de consommation sans risques.",
        ],
      },
    ],
    limits: [
      "Le risque croît aussi avec la quantité — « peu » ≠ « autant que 20 », mais ≠ zéro.",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Juste deux le soir, ça ne compte pas."] },
      { label: "Ce que tiennent les séries", paragraphs: ["TIS/HCL : déjà ×3 infarctus à 1–4/j. Pas de seuil."] },
    ],
    sources: [
      {
        title: "Tabagisme : démêler le vrai du faux",
        publisher: "HCL",
        url: "https://www.chu-lyon.fr/tabagisme-demeler-le-vrai-du-faux",
        date: "Fiche",
        note: "1–4 cig. ; ×3 infarctus.",
      },
      {
        title: "Nombre de cigarettes",
        publisher: "Tabac Info Service",
        url: "https://www.tabac-info-service.fr/questions-reponses/04_questions-mises-en-ligne/nombre-de-cigarette2",
        date: "FAQ",
        note: "Pas de seuil ; durée d'exposition.",
      },
    ],
    argumentaire:
      "« Petite conso sans danger » est faux. TIS/HCL : 1–4/j ≈ ×3 infarctus. Sources : HCL, Tabac Info Service.",
  },
  {
    slug: "cigarette-detend-concentre",
    title: "La cigarette détend / aide à se concentrer",
    themes: ["sante"],
    tags: ["nicotine", "stress", "manque", "tabac"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "Nicotine = stimulant. Le « calme » ressenti = surtout soulagement du manque. HCL : nicotine responsable du syndrome de manque à l'arrêt.",
    ],
    argumentaireCourt:
      "Très exagéré / mal cadré. Au cinéma le stressé allume une clope. En physiologie : la nicotine stimule ; la détente est surtout la fin du craving. Arrêter casse ce cycle.",
    reviewed: "2026-12-04",
    summary: [
      "Soulagement du manque ≠ anxiolytique sain.",
      "Stimulation nicotinique (cardiaque, vigilance perçue).",
      "Concentration « améliorée » : souvent retour à la baseline du non-fumeur.",
    ],
    figures: [
      { value: "Stimulant", label: "Nicotine", detail: "Pas un calmant pharmacologique." },
      { value: "Manque", label: "« Détente »", detail: "Soulage le malaise créé par la cigarette précédente." },
    ],
    facts: [
      {
        heading: "Calme de cinéma vs mécanisme",
        paragraphs: [
          "HCL : la nicotine n'est pas le cancérigène principal ; elle entretient la dépendance et le manque. Entre deux cigarettes, l'irritabilité / le stress du sevrage mini pousse à rallumer — d'où l'illusion « ça me détend ».",
          "Tabac Info Service cadre le sevrage : le vrai calme durable vient de l'arrêt (+ accompagnement), pas de la bouffée.",
        ],
      },
    ],
    limits: [
      "Effets cognitifs aigus de la nicotine chez dépendants : débat fin — le poncif « ça détend vraiment » reste trompeur.",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Sans clope je stresse / je ne me concentre pas."] },
      { label: "Ce que tiennent les séries", paragraphs: ["Nicotine stimulant + soulagement du manque. Pas un outil zen."] },
    ],
    sources: [
      {
        title: "Tabagisme : démêler le vrai du faux",
        publisher: "HCL",
        url: "https://www.chu-lyon.fr/tabagisme-demeler-le-vrai-du-faux",
        date: "Fiche",
        note: "Nicotine / manque vs toxiques combustion.",
      },
      {
        title: "Tabac Info Service",
        publisher: "SPF / TIS",
        url: "https://www.tabac-info-service.fr/",
        date: "Portail",
        note: "Sevrage, dépendance.",
      },
    ],
    argumentaire:
      "« La cigarette détend / concentre » est très exagéré. Nicotine stimulante ; « calme » = fin du manque. Sources : HCL, TIS.",
  },
  {
    slug: "tabac-rouler-plus-naturel-moins-nocif",
    title: "Le tabac à rouler / « sans additifs » est plus naturel donc moins dangereux",
    themes: ["sante"],
    tags: ["tabac à rouler", "goudrons", "hcl", "filtre"],
    verdict: "faux",
    solidity: 2,
    international: [
      "HCL : cigarettes roulées = plus de goudrons, CO, nicotine ; souvent sans filtre ; combustion plus difficile → aspirer plus fort.",
    ],
    argumentaireCourt:
      "Faux. « Naturel / sans additifs » ≠ moins toxique. Le roulé délivre souvent plus de goudrons et de monoxyde de carbone qu'une cigarette industrielle filtrée.",
    reviewed: "2026-12-04",
    summary: [
      "Authentique ≠ safe.",
      "Sans filtre + bouffées plus profondes.",
      "Même famille de risques (cancer, CV, BPCO).",
    ],
    figures: [
      { value: "Plus", label: "Goudrons / CO", detail: "HCL : roulé ≥ industriel sur plusieurs toxiques." },
      { value: "Sans filtre", label: "Souvent", detail: "Exposition directe accrue." },
    ],
    facts: [
      {
        heading: "HCL vrai/faux",
        paragraphs: [
          "« Les cigarettes roulées sont moins dangereuses » = faux. Plus de goudrons, CO, nicotine ; sans filtre le plus souvent ; combustion difficile → rallumer / aspirer plus profondément à la première bouffée.",
        ],
      },
    ],
    limits: [
      "Compositions varient ; le message est « pas plus sûr », pas un classement marque par marque.",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Sans additifs = presque bio = OK."] },
      { label: "Ce que tiennent les séries", paragraphs: ["HCL : souvent plus de goudrons/CO. Pas moins dangereux."] },
    ],
    sources: [
      {
        title: "Tabagisme : démêler le vrai du faux",
        publisher: "HCL",
        url: "https://www.chu-lyon.fr/tabagisme-demeler-le-vrai-du-faux",
        date: "Fiche",
        note: "Roulé vs industriel.",
      },
    ],
    argumentaire:
      "« Roulé / sans additifs = moins dangereux » est faux. HCL : plus de goudrons/CO souvent. Source : HCL.",
  },
  {
    slug: "sport-nettoie-poumons-tabac",
    title: "Le sport nettoie les poumons / compense le tabac",
    themes: ["sante"],
    tags: ["sport", "tabac", "poumons", "tabac-info-service"],
    verdict: "faux",
    solidity: 2,
    international: [
      "HCL : le sport ne module pas les effets du tabac (bronches, CV, stress oxydatif). TIS : CO + nicotine aggravent le travail cardiaque à l'effort.",
    ],
    argumentaireCourt:
      "Faux. Le sport reste bénéfique, il n'efface ni dépôts artériels ni risque cancer, et le tabac réduit l'oxygénation pendant l'effort. Ne pas fumer 1 h avant/après l'effort (TIS).",
    reviewed: "2026-12-04",
    summary: [
      "Sport ≠ gomme à tabac.",
      "CO empêche une bonne oxygénation.",
      "Arrêt + activité = combo ; sport seul = illusion.",
    ],
    figures: [
      { value: "FAUX", label: "Compensation", detail: "HCL : sport ne compense pas." },
      { value: "1 h", label: "Avant/après effort", detail: "TIS : éviter de fumer autour de l'effort." },
    ],
    facts: [
      {
        heading: "HCL + Tabac Info Service",
        paragraphs: [
          "HCL : fumer irrite les bronches, favorise bronchites chroniques, maladies CV, stress oxydatif — le sport ne vient pas « moduler » ces effets.",
          "TIS : monoxyde de carbone + nicotine → cœur qui travaille plus avant même l'effort ; risque de troubles de fréquence. Conseils : ne pas fumer 1 h avant et/ou après l'effort — et viser l'arrêt.",
        ],
      },
    ],
    limits: [
      "L'activité physique aide au sevrage (humeur, poids) — autre bénéfice, pas « nettoyage » des goudrons.",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Je cours, donc mes poumons sont clean."] },
      { label: "Ce que tiennent les séries", paragraphs: ["Sport utile ≠ compensation. HCL/TIS : non."] },
    ],
    sources: [
      {
        title: "Tabagisme : démêler le vrai du faux",
        publisher: "HCL",
        url: "https://www.chu-lyon.fr/tabagisme-demeler-le-vrai-du-faux",
        date: "Fiche",
        note: "Sport ne compense pas.",
      },
      {
        title: "Le sport",
        publisher: "Tabac Info Service",
        url: "https://www.tabac-info-service.fr/questions-reponses/04_questions-mises-en-ligne/le-sport2",
        date: "FAQ",
        note: "CO, nicotine, 1 h avant/après.",
      },
    ],
    argumentaire:
      "« Le sport nettoie / compense le tabac » est faux. HCL/TIS : pas de compensation ; oxygénation dégradée. Sources : HCL, TIS.",
  },
  {
    slug: "nicotine-vape-meme-poison-combustion",
    title: "Nicotine = ce qui tue / la vape c'est pareil que la cigarette",
    themes: ["sante"],
    tags: ["nicotine", "vape", "combustion", "hcl", "sevrage"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "HCL / TIS : nicotine = dépendance (et effets CV) ; goudrons/CO/combustion = gros du cancer et de la toxicité. Vape : réduction de risque pour fumeurs en sevrage — pas anodine, pas pour non-fumeurs.",
    ],
    argumentaireCourt:
      "Trop catégorique. Confusion TV : toxicité de la combustion ≠ rôle de la nicotine. Nicotine crée la dépendance ; ce sont surtout les milliers de substances de combustion qui tuent. Vape ≠ cigarette, mais ≠ « sans risque ».",
    reviewed: "2026-12-04",
    summary: [
      "Séparer dépendance nicotinique et fumée de combustion.",
      "Vape : outil de sevrage possible (HCL) ; réservée aux fumeurs.",
      "Double usage cigarette+vape = bénéfice sabordé.",
    ],
    figures: [
      { value: "Dépendance", label: "Nicotine", detail: "Manque ; pas le cancérigène principal de la fumée." },
      { value: "Goudrons/CO", label: "Combustion", detail: "Milliers de toxiques — HCL." },
      { value: "Fumeurs only", label: "Vape", detail: "HCL : sevrage ; pas les non-fumeurs." },
    ],
    facts: [
      {
        heading: "HCL : nicotine vs combustion",
        paragraphs: [
          "HCL : « c'est la nicotine qui est mauvaise » = faux au sens cancer/combustion. Nicotine = manque à l'arrêt. Toxiques/cancérigènes : goudrons, CO, milliers de composés de la fumée.",
          "Vape : peut aider à arrêter en apportant de la nicotine sans combustion ; risques nettement plus bas que fumer selon synthèses citées HCL — mais effets long terme encore étudiés. Usage : fumeurs en sevrage uniquement ; viser sevrage aussi de la nicotine.",
        ],
      },
    ],
    limits: [
      "Nicotine n'est pas « inoffensive » (grossesse, CV, ado).",
      "Chiffre « 95 % moins risqué » = estimation UK souvent citée, pas une mesure individuelle HCL garantie à vie.",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Nicotine = poison total ; vape = cigarette."] },
      { label: "Ce que tiennent les séries", paragraphs: ["Combustion tue surtout. Vape = réduction de risque sevrage, pas jouet."] },
    ],
    sources: [
      {
        title: "Tabagisme : démêler le vrai du faux",
        publisher: "HCL",
        url: "https://www.chu-lyon.fr/tabagisme-demeler-le-vrai-du-faux",
        date: "Fiche",
        note: "Nicotine / vape / combustion.",
      },
      {
        title: "Tabac Info Service",
        publisher: "SPF / TIS",
        url: "https://www.tabac-info-service.fr/",
        date: "Portail",
        note: "Sevrage, produits.",
      },
    ],
    argumentaire:
      "Amalgamer nicotine et combustion / vape et cigarette est trop catégorique. HCL : dépendance vs goudrons/CO ; vape pour sevrage fumeurs. Sources : HCL, TIS.",
  },
  {
    slug: "trop-tard-arreter-tabac",
    title: "Après des décennies de tabac, c'est trop tard pour arrêter",
    themes: ["sante"],
    tags: ["arrêt tabac", "bénéfices", "tabac-info-service"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Tabac Info Service : bénéfices CV dès 24 h ; risques diminuent quel que soit l'âge. Après 10–15 ans d'arrêt, risques proches des jamais-fumeurs pour plusieurs issues.",
    ],
    argumentaireCourt:
      "Faux. Il n'est jamais trop tard : bénéfices cardiovasculaires rapides, baisse progressive des risques à tout âge. Le « mal est fait » décourage sans fondement.",
    reviewed: "2026-12-04",
    summary: [
      "24 h : risque infarctus déjà en baisse.",
      "Semaines → mois → années : gains cumulés.",
      "Accompagnement TIS / médecin utile à tout âge.",
    ],
    figures: [
      { value: "24 h", label: "1er bénéfice CV", detail: "TIS : risque infarctus diminue déjà." },
      { value: "10–15 ans", label: "Rapprochement", detail: "Risques proches non-fumeurs (plusieurs maladies)." },
    ],
    facts: [
      {
        heading: "Chronologie Tabac Info Service",
        paragraphs: [
          "TIS : 24 h après la dernière cigarette, le risque d'infarctus diminue déjà ; poumons commencent à éliminer mucus et résidus. Les bénéfices s'accumulent ensuite (circulation, respiration, cancers à plus long terme).",
          "Quelle que soit la durée du tabagisme, l'arrêt améliore le pronostic. Le slogan « trop tard » est un frein psychologique, pas un fait médical.",
        ],
      },
    ],
    limits: [
      "Certains dommages (emphysème avancé) ne sont pas 100 % réversibles — l'arrêt freine quand même la progression.",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["J'ai fumé 30 ans, autant continuer."] },
      { label: "Ce que tiennent les séries", paragraphs: ["TIS : bénéfices dès 24 h, à tout âge."] },
    ],
    sources: [
      {
        title: "Bienfaits de l'arrêt de fumer",
        publisher: "Tabac Info Service",
        url: "https://www.tabac-info-service.fr/questions-reponses/04_questions-mises-en-ligne/bienfaits-de-l-arret-de-fumer2",
        date: "FAQ",
        note: "24 h ; chronologie des bénéfices.",
      },
      {
        title: "Nombre de cigarettes",
        publisher: "Tabac Info Service",
        url: "https://www.tabac-info-service.fr/questions-reponses/04_questions-mises-en-ligne/nombre-de-cigarette2",
        date: "FAQ",
        note: "Réversibilité 10–15 ans.",
      },
    ],
    argumentaire:
      "« Trop tard pour arrêter » est faux. TIS : bénéfices CV dès 24 h, à tout âge. Sources : Tabac Info Service.",
  },
  {
    slug: "arreter-tabac-avant-30-poumons-neufs",
    title: "Si tu arrêtes la cigarette avant 30 ans, tes poumons se nettoient et redeviennent sains",
    themes: ["sante"],
    tags: ["arrêt tabac", "avant 30 ans", "poumons", "doll-peto", "ameli"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "Doll & Peto : arrêt vers 30 ans ≈ +10 ans d'espérance de vie, évite presque tout l'excès de mortalité du tabac. OMS : même ordre. Ameli : risque cumulé décès cancer poumon à 75 ans ≈ 2 % si arrêt à 30 vs 16 % si on continue.",
    ],
    argumentaireCourt:
      "Partiellement vrai. Arrêter vers 30 ans annule presque l'excès de mortalité / cancer lié au tabac (Doll–Peto, Ameli, OMS) — excellent. « Poumons remis à neuf comme un jamais-fumeur » est trop fort : risques très bas, pas identité anatomique totale. Complète la fiche « trop tard » (angle inverse).",
    reviewed: "2026-12-04",
    summary: [
      "Oui : arrêt précoce ≈ récupérer ~10 ans d'espérance de vie vs continuer.",
      "Oui : cancer poumon cumulé à 75 ans ~2 % si arrêt à 30 (Ameli) vs ~16 % fumeurs.",
      "Non : « se nettoient = comme neufs » n'est pas un reset tissu à tissu.",
    ],
    figures: [
      {
        value: "~10 ans",
        label: "Espérance de vie",
        detail: "Doll & Peto / OMS : gain si arrêt vers 30 vs continuer.",
      },
      {
        value: "~2 % vs 16 %",
        label: "Cancer poumon (75 ans)",
        detail: "Ameli : risque cumulé décès — arrêt à 30 vs poursuite.",
      },
      {
        value: "≠ 100 %",
        label: "« Comme neufs »",
        detail: "Risques proches jamais-fumeurs, pas preuve de poumons identiques.",
      },
    ],
    facts: [
      {
        heading: "Ce que mesurent Doll–Peto, OMS, Ameli",
        paragraphs: [
          "Étude des médecins britanniques (Doll & Peto) : fumeurs qui continuent perdent ~10 ans ; arrêt vers 60 / 50 / 40 / 30 récupère ~3 / 6 / 9 / 10 ans. Arrêt vers 30 évite presque tout l'excès de mortalité du tabac. OMS reprend le gain ~10 ans vers 30 ans.",
          "Ameli : à 75 ans, risque cumulé de décès par cancer du poumon ≈ 16 % chez ceux qui continuent, 6 % si arrêt à 50, 2 % si arrêt à 30. Peto et al. (BMJ) : arrêt avant le milieu de vie évite >90 % du risque cancer attribuable au tabac.",
        ],
      },
      {
        heading: "Où le slogan dérape",
        paragraphs: [
          "« Se nettoient et redeviennent sains » mélange : (1) clairance mucus / fonction qui s'améliorent (TIS), (2) risques épidémiologiques qui se rapprochent des jamais-fumeurs. Ce n'est pas une IRM prouvant des poumons identiques à ceux d'un non-fumeur.",
          "Lien avec `trop-tard-arreter-tabac` : là on combat le fatalisme des longs fumeurs ; ici on nuance l'optimisme « reset magique avant 30 » sans retirer l'intérêt majeur d'arrêter tôt.",
        ],
      },
    ],
    limits: [
      "Durée/intensité avant 30 ans, comorbidités, cannabis/autres expositions : nuances individuelles.",
      "Emphysème déjà installé : pas 100 % réversible — rare si arrêt très précoce et courte carrière.",
      "Fiche informative.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Avant 30, tu peux fumer « sans trace » — les poumons s'effacent.",
          "Peut retarder l'arrêt (« j'ai le temps jusqu'à 29 »).",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Doll–Peto/OMS/Ameli : arrêt ~30 ≈ annuler l'essentiel de l'excès de risque.",
          "« Comme neufs » = vulgarisation excessive. Arrêter plus tôt reste mieux.",
        ],
      },
    ],
    chart: {
      title: "Risque cumulé décès cancer poumon à 75 ans (Ameli)",
      unit: "%",
      note: "Ordres Ameli — pas un pronostic individuel.",
      data: [
        { label: "Arrêt à 30 ans", value: 2 },
        { label: "Arrêt à 50 ans", value: 6 },
        { label: "Continue de fumer", value: 16 },
      ],
    },
    sources: [
      {
        title: "Les bonnes raisons d'arrêter de fumer",
        publisher: "Ameli",
        url: "https://www.ameli.fr/assure/sante/themes/tabac/bonnes-raisons-arreter-fumer",
        date: "2025",
        note: "Risque cumulé cancer poumon : 2 % / 6 % / 16 % selon âge d'arrêt.",
      },
      {
        title: "Mortality in relation to smoking: 50 years' observations…",
        publisher: "BMJ (Doll & Peto)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC437139/",
        date: "2004",
        note: "Arrêt ~30 ≈ +10 ans ; évite presque tout l'excès.",
      },
      {
        title: "Tabac : bienfaits du sevrage",
        publisher: "OMS",
        url: "https://www.who.int/fr/news-room/questions-and-answers/item/tobacco-health-benefits-of-smoking-cessation",
        date: "Q&A",
        note: "~10 ans d'espérance de vie si arrêt vers 30.",
      },
      {
        title: "Smoking, smoking cessation, and lung cancer in the UK…",
        publisher: "BMJ (Peto et al.)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC27446/",
        date: "2000",
        note: "Risque cumulé cancer : arrêt à 30 ≈ 2 %.",
      },
    ],
    argumentaire:
      "« Arrêt avant 30 = poumons comme neufs » est partiellement vrai. Doll–Peto/OMS/Ameli : quasi-annulation de l'excès de mortalité/cancer. Reset anatomique total : trop dit. Sources : Ameli, Doll & Peto, OMS, Peto BMJ.",
  },
];

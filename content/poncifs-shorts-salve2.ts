import type { Poncif } from "@/lib/types";

/**
 * Salve 2 Shorts — nov. 2026.
 * Psychologie · Éducation · Écolo clash · Tech/IA · Histoire · Quotidien.
 */
export const PONCIFS_SHORTS_SALVE2: Poncif[] = [
  // ——— Psychologie ———
  {
    slug: "tout-est-mindset-si-tu-veux",
    title: "Si tu veux vraiment, tu peux tout — c'est juste une question de mindset",
    themes: ["societe", "economie"],
    tags: ["mindset", "méritocratie", "insee"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "OCDE (mobilité sociale) : origine parentale (revenu, diplôme) prédit encore une part importante des destinées. La motivation compte ; « juste le mindset » n'annule pas ces corrélations.",
    ],
    argumentaireCourt:
      "Trop catégorique. L'effort et les croyances aident. « Tout » + « juste le mindset » nie les contraintes mesurées (revenus parents, santé, discriminations). Jugement de coach vendu comme loi.",
    reviewed: "2026-11-26",
    summary: [
      "Le sentiment d'efficacité personnelle prédit une partie des comportements — psychologie.",
      "Les statistiques de mobilité montrent que l'origine sociale pèse encore lourd.",
      "« Juste le mindset » transforme une ressource en explication totale.",
    ],
    figures: [
      { value: "Partiel", label: "Effet mindset", detail: "Utile, pas suffisant seul." },
      { value: "Mesuré", label: "Départ inégal", detail: "Insee / PISA : écarts sociaux dès l'école." },
    ],
    facts: [
      {
        heading: "Motivation ≠ structure",
        paragraphs: [
          "On peut documenter des écarts de réussite selon le milieu (Insee, PISA). On ne peut pas conclure que la seule variable manquante est « vouloir assez fort ».",
          "Le slogan sert souvent à culpabiliser l'échec sans ouvrir les contraintes.",
        ],
      },
    ],
    limits: ["Des trajectoires individuelles démentent les moyennes — elles ne les effacent pas."],
    lectures: [
      { label: "Poncif", paragraphs: ["Vend des formations mindset." ] },
      { label: "Débat", paragraphs: ["Effort + institutions + hasard — pas l'un sans les autres."] },
    ],
    sources: [
      {
        title: "A Broken Social Elevator / social mobility",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/topics/sub-issues/social-mobility.html",
        date: "Cadre",
      },
      {
        title: "Inégalités sociales dans l'enseignement scolaire",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8242339",
        date: "2024",
        note: "Écarts sociaux dès le CP / PISA.",
      },
    ],
    argumentaire:
      "« Tout est mindset » est trop catégorique. Effort utile ; départ inégal documenté (Insee). Source : Insee.",
  },
  {
    slug: "positivite-toxique-obligatoire",
    title: "Il faut être positif en permanence, les émotions négatives sont toxiques",
    themes: ["societe"],
    tags: ["psychologie", "has", "émotions"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "OMS (dépression / santé mentale) : tristesse et émotions négatives font partie du fonctionnement clinique à prendre au sérieux. La positivité permanente n'est pas une recommandation officielle.",
    ],
    argumentaireCourt:
      "Trop catégorique. Les émotions négatives ont des fonctions (signal, deuil, alerte). Les nier en permanence n'est pas un protocole de santé mentale. Distinction émotion / trouble.",
    reviewed: "2026-11-26",
    summary: [
      "Être « positif » peut aider ponctuellement.",
      "Interdire la tristesse ou la colère comme « toxiques » contredit la clinique.",
      "Le vrai sujet : régulation, pas censure émotionnelle.",
    ],
    figures: [
      { value: "Fonction", label: "Émotions négatives", detail: "Signaux — pas « poison »." },
      { value: "≠ trouble", label: "Tristesse vs dépression", detail: "OMS/HAS." },
    ],
    facts: [
      {
        heading: "Clinique vs slogan",
        paragraphs: [
          "Les référentiels distinguent un état émotionnel adapté d'un épisode dépressif caractérisé. Forcer le sourire n'est pas le traitement.",
          "La « positivité toxique » (minimiser systématiquement la souffrance d'autrui) est critiquée en psychologie populaire précisément parce qu'elle empêche l'aide.",
        ],
      },
    ],
    limits: ["Cette fiche n'est pas une thérapie."],
    lectures: [
      { label: "Poncif", paragraphs: ["Shame émotionnel déguisé en sagesse."] },
      { label: "Débat", paragraphs: ["Comment réguler sans nier — outils cliniques."] },
    ],
    sources: [
      {
        title: "Dépression — repères",
        publisher: "OMS",
        url: "https://www.who.int/fr/news-room/fact-sheets/detail/depression",
        date: "Fiche",
        note: "Trouble ≠ émotion ponctuelle.",
      },
    ],
    argumentaire:
      "« Être positif 24/7, émotions négatives toxiques » est trop catégorique. OMS : distinction émotion / pathologie. Source : OMS.",
  },
  {
    slug: "gens-toxiques-seule-cause",
    title: "Si tu souffres, c'est uniquement à cause des gens toxiques autour de toi",
    themes: ["societe"],
    tags: ["psychologie", "relations"],
    verdict: "non-etabli",
    solidity: 5,
    international: [],
    argumentaireCourt:
      "Non établi / jugement. Des relations nuisibles existent. « Uniquement » exclut santé, deuil, précarité, biologie. Mot « toxique » flou = slogan, pas diagnostic.",
    reviewed: "2026-11-26",
    summary: [
      "Limiter les relations destructrices peut aider.",
      "Réduire toute souffrance à « les toxiques » est un monocausalisme.",
      "Sans définition opérationnelle, le mot ferme le débat.",
    ],
    figures: [
      { value: "Jugement", label: "« Uniquement »", detail: "Cause unique non établie." },
    ],
    facts: [
      {
        heading: "Mot vs causes",
        paragraphs: [
          "On peut décrire harcèlement, violence, manipulation — faits. « Toxique » sans critère devient une étiquette pour quiconque dérange.",
          "La souffrance a souvent plusieurs facteurs (HAS/OMS sur la santé mentale). Le slogan en choisit un seul.",
        ],
      },
    ],
    limits: ["Ne minimise pas les violences réelles."],
    lectures: [
      { label: "Poncif", paragraphs: ["Externe toute responsabilité contextuelle."] },
      { label: "Débat", paragraphs: ["Relations + santé + conditions matérielles."] },
    ],
    sources: [
      {
        title: "Santé mentale",
        publisher: "OMS",
        url: "https://www.who.int/fr/news-room/fact-sheets/detail/mental-health-strengthening-our-response",
        date: "Fiche",
        note: "Déterminants multiples.",
      },
    ],
    argumentaire:
      "« Souffrance = uniquement gens toxiques » est non établi. Relations nuisibles : réelles. Cause unique : slogan. Source : cadre OMS déterminants multiples.",
  },

  // ——— Éducation ———
  {
    slug: "ecole-inutile-youtube-suffit",
    title: "L'école ne sert à rien, tout est sur YouTube maintenant",
    themes: ["education", "societe"],
    tags: ["école", "pisa", "diplômes"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "OCDE PISA / Insee : l'école reste le principal lieu de certification et d'acquisition de compétences de base. YouTube peut compléter ; il ne délivre pas le diplôme ni l'effet pairs mesuré.",
    ],
    argumentaireCourt:
      "Trop catégorique. Tutoriels utiles : oui. « Ne sert à rien » ignore alphabétisation, socialisation, diplômes et écarts PISA. YouTube n'est pas un système scolaire évalué.",
    reviewed: "2026-11-26",
    summary: [
      "Des compétences se trouvent en ligne.",
      "L'école concentre encore lecture, maths, orientation et titre reconnu sur le marché du travail.",
      "Le slogan confond complément et remplacement.",
    ],
    figures: [
      { value: "474", label: "PISA maths FR 2022", detail: "Mesure scolaire OCDE — pas YouTube." },
      { value: "Complément", label: "Vidéos", detail: "≠ diplôme / collège unique." },
    ],
    facts: [
      {
        heading: "Ce que l'école fait encore",
        paragraphs: [
          "PISA, DEPP, Insee mesurent des acquis scolaires et des inégalités. Aucune de ces séries ne conclut à l'inutilité de l'école face à YouTube.",
          "Le marché du travail continue d'utiliser des diplômes comme signal. Les vidéos n'y figurent pas comme substitut institutionnel.",
        ],
      },
    ],
    limits: ["Qualité de l'école et contenus numériques : débats séparés."],
    lectures: [
      { label: "Poncif", paragraphs: ["Vend l'autodidacte absolu."] },
      { label: "Débat", paragraphs: ["Quelle école, quels outils numériques — pas le zéro."] },
    ],
    sources: [
      {
        title: "PISA 2022 — note France",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/pisa-2022-results-volume-i_53f23881-en.html",
        date: "2023",
        note: "Mesure des acquis scolaires.",
      },
    ],
    argumentaire:
      "« L'école ne sert à rien, YouTube suffit » est trop catégorique. Acquis et diplômes restent scolaires. Source : OCDE PISA.",
  },
  {
    slug: "bac-donne-a-tout-le-monde",
    title: "Le bac est donné à tout le monde maintenant",
    themes: ["education"],
    tags: ["bac", "depp", "réussite"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "OCDE Education at a Glance / PISA : massification du secondaire supérieur dans l'OCDE, sans taux de 100 %. « Bac donné à tout le monde » n'est pas un libellé de ces tables.",
    ],
    argumentaireCourt:
      "Très exagéré. Le taux de réussite est haut (souvent >80–90 % selon sessions/filières). Ce n'est pas « tout le monde » ni un diplôme sans évaluation. Mentions et voies diffèrent.",
    reviewed: "2026-11-26",
    summary: [
      "La réussite au bac a fortement augmenté sur plusieurs décennies.",
      "Des candidats échouent encore ; les mentions structurent le signal.",
      "« Donné » est une hyperbole, pas une statistique à 100 %.",
    ],
    figures: [
      { value: "Haut", label: "Taux de réussite", detail: "DEPP — loin de 0, pas 100 %." },
      { value: "≠ donné", label: "Épreuves", detail: "Notes, rattrapage, échecs." },
    ],
    facts: [
      {
        heading: "Hausse ≠ cadeau",
        paragraphs: [
          "La DEPP publie chaque année les taux de réussite et de mentions. Une hausse historique du taux ne signifie pas l'absence d'évaluation.",
          "Comparer le bac 1960 et 2024 sans rappeler la massification scolaire trompe : plus d'élèves vont au bout du secondaire.",
        ],
      },
    ],
    limits: ["Le niveau des épreuves / reformes (contrôle continu) se discute à part."],
    lectures: [
      { label: "Poncif", paragraphs: ["Nostalgie d'un bac « élite »."] },
      { label: "Débat", paragraphs: ["Quel signal pour le supérieur — données DEPP."] },
    ],
    sources: [
      {
        title: "Education at a Glance",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/education-at-a-glance_19991487.html",
        date: "Série",
      },
      {
        title: "Le baccalauréat — résultats",
        publisher: "DEPP / education.gouv.fr",
        url: "https://www.education.gouv.fr/le-baccalaureat-12349",
        date: "Sessions récentes",
        note: "Taux de réussite et mentions publiés.",
      },
    ],
    argumentaire:
      "« Le bac est donné à tout le monde » est très exagéré. Réussite haute, pas totale ; mentions et échecs existent. Source : DEPP.",
  },
  {
    slug: "notes-mesurent-que-le-merite",
    title: "Les notes à l'école mesurent uniquement le mérite individuel",
    themes: ["education", "societe"],
    tags: ["notes", "insee", "origine sociale"],
    verdict: "partiellement-faux",
    solidity: 2,
    international: [
      "Insee / CNESCO : à acquis proches, l'orientation reste sociale. PISA : fort gradient social en France. Le mérite n'explique pas seul les notes et parcours.",
    ],
    argumentaireCourt:
      "Partiellement faux. Les notes mesurent des performances. « Uniquement le mérite » ignore l'origine sociale, le capital culturel et l'établissement. Insee : inégalités dès le CP.",
    reviewed: "2026-11-26",
    summary: [
      "Travailler aide souvent à mieux réussir — vrai.",
      "Les écarts sociaux de maîtrise existent dès l'entrée au CP.",
      "Le mérite pur est une idéologie ; les séries montrent un mélange.",
    ],
    figures: [
      { value: "Dès CP", label: "Écarts", detail: "Insee : REP+ vs privé." },
      { value: "9/10 vs 1/2", label: "Orientation GT", detail: "Cadres vs ouvriers (ordre Insee)." },
    ],
    facts: [
      {
        heading: "Ce que montrent Insee / PISA",
        paragraphs: [
          "À l'entrée en CP, les taux de maîtrise divergent fortement selon le type d'établissement (REP+, public, privé). Ce n'est pas « uniquement le mérite » de l'enfant de 6 ans.",
          "En fin de 3e, neuf enfants de cadres sur dix poursuivent en voie GT contre environ un enfant d'ouvrier sur deux — même avec des acquis qui jouent, le social reste.",
        ],
      },
    ],
    limits: ["Des élèves résilients existent (PISA) — exception, pas négation du gradient."],
    lectures: [
      { label: "Poncif", paragraphs: ["Légitime les inégalités comme justice."] },
      { label: "Débat", paragraphs: ["Comment réduire le poids de l'origine — politiques scolaires."] },
    ],
    sources: [
      {
        title: "Inégalités sociales dans l'enseignement scolaire",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8242339",
        date: "2024",
        note: "CP, collège, PISA.",
      },
      {
        title: "Orientation après la 3e",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/7666905",
        date: "Portrait social",
        note: "Cadres 9/10 vs ouvriers ~1/2 en GT.",
      },
    ],
    argumentaire:
      "« Les notes mesurent uniquement le mérite » est partiellement faux. Performance oui ; origine sociale pèse (Insee, PISA). Sources : Insee.",
  },

  // ——— Écolo clash ———
  {
    slug: "avion-une-fois-detruit-planete",
    title: "Prendre l'avion une seule fois détruit la planète",
    themes: ["environnement"],
    tags: ["aviation", "co2", "ipcc"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "Aviation ≈ 2,5 % du CO₂ mondial (OWID / bilans) ; impact climatique total un peu plus élevé (trainées). Intensif par passager-km, pas « une fois = planète détruite ».",
    ],
    argumentaireCourt:
      "Très exagéré. Un vol long-courrier pèse lourd pour un individu. L'aviation n'est pas 100 % des émissions mondiales. « Détruit la planète » en un trajet : hyperbole.",
    reviewed: "2026-11-26",
    summary: [
      "L'avion est carboné par heure / km passager.",
      "Sa part mondiale de CO₂ tourne autour de 2–3 % (plus avec effets non-CO₂).",
      "Le débat utile : fréquence, alternatives, kérosène — pas l'apocalypse à un billet.",
    ],
    figures: [
      { value: "~2,5 %", label: "Part CO₂ aviation", detail: "Ordre mondial (hors autres forçages)." },
      { value: "Intensif", label: "Par trajet", detail: "Fort pour un budget carbone perso." },
    ],
    facts: [
      {
        heading: "Ordre de grandeur",
        paragraphs: [
          "IPCC : l'aviation est une part significative du transport, en croissance. Our World in Data situe ~2,5 % du CO₂ mondial, davantage si l'on compte les effets non-CO₂.",
          "Un aller-retour long-courrier peut représenter des tonnes de CO₂e pour un individu — pertinent pour un budget personnel. Ce n'est pas la destruction du système Terre à lui seul.",
        ],
      },
    ],
    limits: ["Répartition très inégalitaire : une minorité vole beaucoup."],
    lectures: [
      { label: "Poncif", paragraphs: ["Coupable unique facile."] },
      { label: "Débat", paragraphs: ["Qui vole, combien, quelles normes."] },
    ],
    sources: [
      {
        title: "What share of global CO₂ emissions come from aviation?",
        publisher: "Our World in Data",
        url: "https://ourworldindata.org/global-aviation-emissions",
        date: "2024",
        note: "~2,5 % CO₂ ; ~4 % réchauffement cumulé estimé.",
      },
    ],
    argumentaire:
      "« Un vol détruit la planète » est très exagéré. Aviation ~2,5 % du CO₂ mondial ; trajet individuel lourd, pas apocalypse unique. Source : OWID / IPCC.",
  },
  {
    slug: "recycler-plastique-regle-tout",
    title: "Recycler le plastique règle le problème de la pollution",
    themes: ["environnement"],
    tags: ["plastique", "recyclage", "unep"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "PNUE / synthèses : <10 % du plastique mondial réellement recyclé. Le recyclage retarde souvent l'élimination ; réduction et réemploi comptent davantage.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). Recycler aide à la marge. Moins de 10 % recyclé mondialement ; production continue d'augmenter. Réduire / réemployer > « tout recycler ».",
    reviewed: "2026-11-26",
    summary: [
      "Le recyclage est utile quand il fonctionne.",
      "La majorité du plastique n'est pas recyclée en boucle fermée.",
      "Le slogan sert souvent d'absolution de consommation.",
    ],
    figures: [
      { value: "<10 %", label: "Recyclé mondial", detail: "Ordre PNUE / synthèses." },
      { value: "Pas suffisant", label: "Seul levier", detail: "Réduction amont nécessaire." },
    ],
    facts: [
      {
        heading: "Ce que disent les bilans",
        paragraphs: [
          "Les estimations internationales placent le recyclage effectif du plastique sous 10 %. Une grande part finit en décharge, nature ou incinération.",
          "Recycler un emballage une fois n'annule pas les émissions et fuites du cycle de vie. Le slogan « ça règle le problème » survente un maillon faible.",
        ],
      },
    ],
    limits: ["Taux nationaux varient ; certains flux (PET) recyclent mieux."],
    lectures: [
      { label: "Poncif", paragraphs: ["Greenwashing individuel."] },
      { label: "Débat", paragraphs: ["Normes conception, consignes, réduction."] },
    ],
    sources: [
      {
        title: "What do plastics have to do with climate change?",
        publisher: "PNUD / UNEP (synthèse)",
        url: "https://stories.undp.org/what-do-plastics-have-to-do-with-climate-change",
        date: "2022",
        note: "<10 % recyclé ; émissions du cycle plastique.",
      },
    ],
    argumentaire:
      "« Recycler règle le problème plastique » est partiellement vrai (trop absolu). <10 % recyclé mondialement. Source : synthèses PNUE/PNUD.",
  },
  {
    slug: "voiture-electrique-pollue-plus-diesel",
    title: "Les voitures électriques polluent plus que les diesels",
    themes: ["environnement", "energie"],
    tags: ["ve", "ademe", "cycle de vie"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Analyses de cycle de vie (ADEME / études UE) : sur la durée de vie, le VE émet généralement moins de GES qu'un thermique en Europe, surtout avec un mix électrique peu carboné comme la France.",
    ],
    argumentaireCourt:
      "Faux en bilan GES sur cycle de vie en Europe/France. Fabrication batterie plus émissive au départ ; à l'usage le VE rattrape. « Plus que le diesel » absolu : contredit les ACV courantes.",
    reviewed: "2026-11-26",
    summary: [
      "La batterie pèse lourd à la fabrication.",
      "Sur des dizaines de milliers de km, le VE bas-carbone sort souvent devant.",
      "Le mix électrique français favorise ce résultat.",
    ],
    figures: [
      { value: "ACV", label: "Méthode", detail: "Fabrication + usage + fin de vie." },
      { value: "FR", label: "Mix bas-carbone", detail: "Avantage usage électrique." },
    ],
    facts: [
      {
        heading: "Cycle de vie, pas pot d'échappement",
        paragraphs: [
          "Comparer seulement l'échappement ignore la batterie. Comparer seulement l'usine ignore les km. Les ACV publiées (ADEME et homologues européens) concluent en général à un avantage GES du VE sur la durée de vie en Europe.",
          "Particules de freins/pneus : débat réel pour tous les véhicules. Il ne restaure pas le slogan « VE > diesel » en GES totaux.",
        ],
      },
    ],
    limits: ["Autonomie, mines, pays à mix charbon : nuances. Pas l'absolu inverse."],
    lectures: [
      { label: "Poncif", paragraphs: ["Bloque la transition par un demi-fait batterie."] },
      { label: "Débat", paragraphs: ["Taille des batteries, durée de vie, réseau."] },
    ],
    sources: [
      {
        title: "Véhicules électriques et ACV",
        publisher: "ADEME",
        url: "https://www.ademe.fr/",
        date: "Travaux ACV mobilité",
        note: "Bilan GES sur cycle de vie — VE généralement favorable en FR/UE.",
      },
    ],
    argumentaire:
      "« Les VE polluent plus que les diesels » est faux en ACV GES Europe/France. Batterie plus lourde au départ ; rattrapage à l'usage. Source : cadre ADEME/ACV.",
  },
  {
    slug: "arbres-compensent-tout",
    title: "Planter des arbres suffit à compenser toutes nos émissions",
    themes: ["environnement"],
    tags: ["foret", "compensation", "ipcc"],
    verdict: "faux",
    solidity: 2,
    international: [
      "IPCC : puits forestiers utiles mais limités (surface, temps, feux, saturation). Pas un substitut à la réduction des fossiles.",
    ],
    argumentaireCourt:
      "Faux. Planter aide. Les surfaces et délais ne « compensent » pas le pétrole/gaz mondiaux. Compensation ≠ licence à émettre sans limite.",
    reviewed: "2026-11-26",
    summary: [
      "Les forêts stockent du carbone.",
      "Le rythme des émissions fossiles dépasse ce que la plantation réaliste absorbe.",
      "Le slogan sert souvent de permis de polluer.",
    ],
    figures: [
      { value: "Utile", label: "Puits", detail: "Pas illimité." },
      { value: "Réduire", label: "Priorité IPCC", detail: "Couper à la source." },
    ],
    facts: [
      {
        heading: "Limites physiques",
        paragraphs: [
          "Stockage forestier : décennies, risques (incendie, maladie), concurrence d'usages des sols. IPCC place la réduction des émissions fossiles au centre.",
          "Les crédits carbone « arbres » sont souvent contestés (additionnalité, permanence). « Suffit à tout » n'est pas une conclusion AR6.",
        ],
      },
    ],
    limits: ["Reforestation bien faite reste positive — pas magique."],
    lectures: [
      { label: "Poncif", paragraphs: ["Absolution par plantation."] },
      { label: "Débat", paragraphs: ["Combien d'ha, où, avec quelle réduction amont."] },
    ],
    sources: [
      {
        title: "IPCC AR6 — mitigation",
        publisher: "IPCC",
        url: "https://www.ipcc.ch/report/ar6/wg3/",
        date: "2022",
        note: "Puits utiles ; réduction fossile centrale.",
      },
    ],
    argumentaire:
      "« Les arbres compensent toutes les émissions » est faux. Puits limités ; priorité = réduire. Source : IPCC.",
  },

  // ——— Tech / IA ———
  {
    slug: "chatgpt-qi-doctorat",
    title: "ChatGPT a le même niveau qu'un doctorant, l'école est finie",
    themes: ["numerique", "education", "societe"],
    tags: ["ia", "llm", "évaluation"],
    verdict: "tres-exagere",
    solidity: 3,
    international: [
      "OCDE (AI / Employment Outlook) : l'IA est traitée comme outil à gains et risques (biais, hallucinations). Aucun indicateur n'équivaut un LLM à un doctorat ni ne déclare l'école terminée.",
    ],
    argumentaireCourt:
      "Très exagéré. Impressionnant sur du texte. Hallucinations, absence de responsabilité, pas de recherche empirique autonome = pas un doctorat. L'école n'est pas « finie ».",
    reviewed: "2026-11-26",
    summary: [
      "Les modèles de langage réussissent certains examens bien préparés.",
      "Ils inventent des sources, manquent de terrain et de validation expérimentale.",
      "Un diplôme sanctionne un parcours, pas un prompt.",
    ],
    figures: [
      { value: "Tâche", label: "≠ titre", detail: "Score à un QCM ≠ thèse." },
      { value: "Hallucinations", label: "Limite", detail: "Faits inventés possibles." },
    ],
    facts: [
      {
        heading: "Performance partielle",
        paragraphs: [
          "Des benchmarks montrent des scores élevés sur des examens standardisés. Ce n'est pas équivalent à la production d'une thèse encadrée, reproductible et soutenue.",
          "L'OCDE sur l'IA et l'emploi insiste sur l'exposition aux tâches, pas sur le remplacement instantané des cursus.",
        ],
      },
    ],
    limits: ["L'outil change déjà devoirs et métiers — sans valider le slogan."],
    lectures: [
      { label: "Poncif", paragraphs: ["Hype marketing."] },
      { label: "Débat", paragraphs: ["Comment enseigner avec l'IA."] },
    ],
    sources: [
      {
        title: "OECD Artificial intelligence / Employment Outlook 2023",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/topics/ai.htm",
        date: "Cadre",
      },
      {
        title: "AI and jobs / exposure",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/oecd-employment-outlook-2023_08785bba-en/full-report/artificial-intelligence-and-jobs-no-signs-of-slowing-labour-demand-yet_5aebe670.html",
        date: "2023",
        note: "Exposition ≠ remplacement total des parcours.",
      },
    ],
    argumentaire:
      "« ChatGPT = doctorant, école finie » est très exagéré. Fort en texte ; faible en vérité garantie et recherche. Source : cadre OCDE IA.",
  },
  {
    slug: "internet-rend-plus-stupide",
    title: "Internet a rendu l'humanité plus stupide",
    themes: ["numerique", "societe", "education"],
    tags: ["internet", "qi", "attention"],
    verdict: "non-etabli",
    solidity: 4,
    international: [
      "Pas de consensus scientifique sur un « appauvrissement cognitif mondial » dû à Internet. Attention / multitâche : débats. QI / PISA : mouvements complexes, pas une courbe unique « stupide ».",
    ],
    argumentaireCourt:
      "Non établi. Internet change l'attention et l'accès au savoir. « Plus stupide » n'a pas d'indicateur unique validé. Accès à l'information a aussi augmenté.",
    reviewed: "2026-11-26",
    summary: [
      "Des études pointent des effets sur la concentration.",
      "D'autres montrent des gains d'accès et de compétences numériques.",
      "Le verdict global « plus stupide » est un jugement.",
    ],
    figures: [
      { value: "Non établi", label: "Verdict global", detail: "Pas de métrique unique." },
    ],
    facts: [
      {
        heading: "Effets mixtes",
        paragraphs: [
          "On documente des usages problématiques (addiction, désinfo) et des usages bénéfiques (apprentissage, coordination).",
          "Sans définition opérationnelle de « stupidité mondiale », le slogan reste non établi.",
        ],
      },
    ],
    limits: ["Lien avec fiches écrans / PISA pour des pans mesurables."],
    lectures: [
      { label: "Poncif", paragraphs: ["Nostalgie pré-numérique."] },
      { label: "Débat", paragraphs: ["Quels usages, quels garde-fous."] },
    ],
    sources: [
      {
        title: "Écrans et enfants (lien)",
        publisher: "Rapports FR / fiche site",
        url: "https://www.education.gouv.fr/",
        date: "Cadre",
        note: "Effets attentionnels discutés ; pas « humanité plus stupide ».",
      },
      {
        title: "Programme PISA",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/about/programmes/pisa.html",
        date: "Cadre",
        note: "Compétences à 15 ans ; pas de libellé causal « Internet = humanité plus stupide ».",
      },
    ],
    argumentaire:
      "« Internet a rendu l'humanité plus stupide » est non établi. Effets mixtes documentés ; verdict global = jugement.",
  },
  {
    slug: "deepfake-plus-aucune-verite",
    title: "Avec les deepfakes, on ne pourra plus jamais savoir ce qui est vrai",
    themes: ["numerique", "societe"],
    tags: ["deepfake", "désinformation"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "Les deepfakes existent et trompent. La vérification (sources, chaînes de custody, détection) existe aussi. « Plus jamais » ignore journalisme, archives et contexte.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). Risque réel de manipulation. « Plus jamais savoir » est un absolutisme : on vérifie encore par sources multiples, métadonnées, témoins.",
    reviewed: "2026-11-26",
    summary: [
      "La technique facilite la fraude visuelle/audio.",
      "La vérité factuelle ne repose pas sur une seule image.",
      "Le slogan pousse au cynisme total — utile aux menteurs.",
    ],
    figures: [
      { value: "Risque", label: "Manipulation", detail: "Réel." },
      { value: "≠ fin", label: "Vérification", detail: "Toujours possible." },
    ],
    facts: [
      {
        heading: "Technique vs méthode",
        paragraphs: [
          "Un deepfake convaincant peut tromper un scroll rapide. Une enquête croise documents, témoins, registres — comme avant les deepfakes face au photomontage.",
          "Des outils de détection et des normes de provenance se développent. Imparfaits ; pas nuls.",
        ],
      },
    ],
    limits: ["Course technologique détection / génération."],
    lectures: [
      { label: "Poncif", paragraphs: ["Nihilisme info."] },
      { label: "Débat", paragraphs: ["Éducation média + preuves multiples."] },
    ],
    sources: [
      {
        title: "Désinformation — cadre",
        publisher: "Commission européenne / UNESCO (repères)",
        url: "https://digital-strategy.ec.europa.eu/fr/policies/online-disinformation",
        date: "Politiques",
        note: "Risque reconnu ; réponses de vérification.",
      },
    ],
    argumentaire:
      "« Deepfakes = plus jamais de vérité » est partiellement vrai (trop absolu). Risque réel ; vérification multicritère toujours. Source : cadres anti-désinfo.",
  },

  // ——— Histoire ———
  {
    slug: "histoire-uniquement-vainqueurs",
    title: "L'histoire est uniquement écrite par les vainqueurs",
    themes: ["societe", "education"],
    tags: ["histoire", "méthode"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "UNESCO (GHA) : historiographie qui croise sources et perspectives longtemps marginalisées. « Uniquement les vainqueurs » n'est pas le programme.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). Les vainqueurs pèsent sur les récits officiels. L'histoire académique croise sources adverses. « Uniquement » nie la discipline.",
    reviewed: "2026-11-26",
    summary: [
      "Propagande des vainqueurs : réelle.",
      "Archives des vaincus, fouilles, critiques : réelles aussi.",
      "Le slogan sert à tout relativiser.",
    ],
    figures: [
      { value: "Poids", label: "Récits officiels", detail: "Oui." },
      { value: "≠ monopole", label: "Discipline", detail: "Méthode critique." },
    ],
    facts: [
      {
        heading: "Méthode",
        paragraphs: [
          "L'histoire comme discipline confronte des sources contradictoires. Des révisions majeures viennent précisément de voix longtemps marginalisées.",
          "Confondre manuel scolaire d'État et recherche historique permet le « uniquement ».",
        ],
      },
    ],
    limits: ["Accès inégal aux archives : biais réel."],
    lectures: [
      { label: "Poncif", paragraphs: ["Relativisme total."] },
      { label: "Débat", paragraphs: ["Quelles sources, quels silences."] },
    ],
    sources: [
      {
        title: "Histoire générale de l'Afrique",
        publisher: "UNESCO",
        url: "https://www.unesco.org/fr/general-history-africa",
        date: "Cadre",
        note: "Historiographie multi-perspectives. Pas monopole des vainqueurs.",
      },

      {
        title: "Qu'est-ce que l'histoire ?",
        publisher: "Repères pédagogiques / universités",
        url: "https://www.education.gouv.fr/",
        date: "Cadre",
        note: "Méthode critique des sources.",
      },
    ],
    argumentaire:
      "« L'histoire est uniquement écrite par les vainqueurs » est partiellement vrai (trop absolu). Biais réels ; monopole faux. Méthode historique = croisement.",
  },
  {
    slug: "moyen-age-que-obscurantisme",
    title: "Le Moyen Âge n'était que ténèbres et obscurantisme",
    themes: ["education", "societe"],
    tags: ["moyen age", "histoire"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "British Library / patrimoine UNESCO : corpus médiévaux et sites — période hétérogène, pas « que ténèbres ».",
    ],
    argumentaireCourt:
      "Très exagéré. Violences et limites réelles. Universités, cathédrales, échanges, innovations agricoles : aussi. « Que ténèbres » = caricature.",
    reviewed: "2026-11-26",
    summary: [
      "Le cliché des Dark Ages simplifie mille ans.",
      "L'historiographie moderne refuse le noir absolu.",
      "On peut critiquer sans caricaturer.",
    ],
    figures: [
      { value: "~1000 ans", label: "Périmètre", detail: "Pas un bloc unique." },
      { value: "Cliché", label: "« Ténèbres »", detail: "Héritage rhétorique." },
    ],
    facts: [
      {
        heading: "Hétérogénéité",
        paragraphs: [
          "Du haut Moyen Âge à la fin du XVe siècle, les dynamiques divergent selon les régions. Les universités médiévales, le droit, les techniques agricoles contredisent le « que ténèbres ».",
          "La fiche Lumières du site traite un autre cliché miroir — les deux se répondent.",
        ],
      },
    ],
    limits: ["Espérance de vie, famines, guerres : réels, non niés."],
    lectures: [
      { label: "Poncif", paragraphs: ["Mépris anachronique."] },
      { label: "Débat", paragraphs: ["Quelles continuités avec la modernité."] },
    ],
    sources: [
      {
        title: "Medieval English and French Manuscripts",
        publisher: "British Library",
        url: "https://www.bl.uk/medieval-english-french-manuscripts",
        date: "Cadre",
        note: "Corpus médiévaux — hors cliché « que ténèbres ».",
      },

      {
        title: "Moyen Âge — ressources",
        publisher: "BnF / éducation",
        url: "https://www.bnf.fr/",
        date: "Médias",
        note: "Complexité de la période.",
      },
    ],
    argumentaire:
      "« Moyen Âge = que ténèbres » est très exagéré. Période hétérogène ; cliché, pas bilan. Sources : historiographie / BnF.",
  },
  {
    slug: "colonisation-que-le-mal-ou-que-le-bien",
    title: "La colonisation n'a été que le Mal, ou que le Bien — il faut choisir un camp",
    themes: ["societe", "education"],
    tags: ["colonisation", "histoire"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "UNESCO (GHA) : dossiers historiques mixtes, hors duel Mal/Bien. Des commissions nationales documentent aussi sans verdict moral unique.",
    ],
    argumentaireCourt:
      "Trop catégorique (les deux absolus). L'histoire coloniale mélange domination violente et transformations. « Que le Mal » ou « que le Bien » sont des slogans de camp, pas des bilans.",
    reviewed: "2026-11-26",
    summary: [
      "Crimes et coercition : documentés.",
      "Traces matérielles et culturelles complexes : documentées.",
      "Le site refuse les camps : on ouvre les archives, pas le match.",
    ],
    figures: [
      { value: "Absolus", label: "Deux slogans", detail: "Symétriques, stériles." },
      { value: "Dossiers", label: "Méthode", detail: "Empire, période, lieu." },
    ],
    facts: [
      {
        heading: "Ni hagiographie ni effacement",
        paragraphs: [
          "Les travaux (histoire, démographie, économie) décrivent exploitation, massacres, et aussi chemins de fer, écoles, urbanisme sous logique coloniale. Les deux phrases absolues sélectionnent une moitié.",
          "La fiche « France coloniale » du site traite déjà un pan ; ici on refuse le duel moral stérile.",
        ],
      },
    ],
    limits: ["Chaque empire (FR, UK, ES…) a son dossier."],
    lectures: [
      { label: "Poncif", paragraphs: ["Match de camps."] },
      { label: "Débat", paragraphs: ["Faits par territoire et période."] },
    ],
    sources: [
      {
        title: "Histoire générale de l'Afrique",
        publisher: "UNESCO",
        url: "https://www.unesco.org/fr/general-history-africa",
        date: "Cadre GHA",
        note: "Dossiers historiques ; hors duel Mal/Bien.",
      },

      {
        title: "Histoire coloniale — repères",
        publisher: "Institutions de recherche / éducation",
        url: "https://www.vie-publique.fr/",
        date: "Synthèses",
        note: "Complexité ; pas le duel Mal/Bien.",
      },
    ],
    argumentaire:
      "« Colonisation = que le Mal / que le Bien » est trop catégorique. Bilans historiques mixtes et locaux. Pas de camp : des dossiers.",
  },

  // ——— Quotidien ———
  {
    slug: "verre-vin-bon-sante",
    title: "Un verre de vin par jour, c'est bon pour la santé",
    themes: ["sante"],
    tags: ["alcool", "oms"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "OMS : l'alcool comporte des risques même à faible dose ; la plupart des dommages viennent des consommations élevées. Plus de « safe level » marketing type French paradox simplifié.",
    ],
    argumentaireCourt:
      "Trop catégorique. OMS : pas de niveau sans risque. Le « verre salutaire » du French paradox est largement nuancé. Moins = mieux pour la santé.",
    reviewed: "2026-11-26",
    summary: [
      "Des études anciennes ont suggéré des bénéfices cardiovasculaires à faible dose.",
      "Le consensus récent insiste sur les risques nets (cancer, etc.).",
      "« Bon pour la santé » comme slogan : trompeur.",
    ],
    figures: [
      { value: "Risque", label: "Même faible dose", detail: "OMS." },
      { value: "2,6 M", label: "Morts liés alcool 2019", detail: "OMS mondial." },
    ],
    facts: [
      {
        heading: "Ce que dit l'OMS",
        paragraphs: [
          "L'alcool est toxique et peut créer une dépendance. Même à faible niveau, des risques existent ; la majorité des dommages viennent des fortes consommations.",
          "Le message de santé publique moderne n'est plus « un verre rouge protège le cœur » comme évidence.",
        ],
      },
    ],
    limits: ["Abstinence totale vs réduction : conseils individuels médicaux."],
    lectures: [
      { label: "Poncif", paragraphs: ["Marketing viticole / tradition."] },
      { label: "Débat", paragraphs: ["Seuils, prévention, cancers."] },
    ],
    sources: [
      {
        title: "Alcohol",
        publisher: "OMS",
        url: "https://www.who.int/news-room/fact-sheets/detail/alcohol",
        date: "2024",
        note: "Risques même à faible dose ; 2,6 M morts 2019.",
      },
    ],
    argumentaire:
      "« Un verre de vin par jour c'est bon pour la santé » est trop catégorique. OMS : risques dès faible dose. Source : OMS.",
  },
  {
    slug: "dormir-moins-suffit-motivation",
    title: "Dormir moins de 6 heures suffit si tu es motivé",
    themes: ["sante", "travail"],
    tags: ["sommeil", "santé"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "Consensus santé publique : la plupart des adultes ont besoin d'environ 7 h ou plus. Le manque chronique de sommeil dégrade cognition et santé — la motivation ne remplace pas la physiologie.",
    ],
    argumentaireCourt:
      "Trop catégorique. Une minorité a un besoin plus bas (génétique rare). Pour la majorité, <6 h chronique = risque. « Motivé » ne change pas les besoins de sommeil.",
    reviewed: "2026-11-26",
    summary: [
      "Le sleep hustle vend la privation comme vertu.",
      "Les recommandations tournent autour de 7 h+ pour les adultes.",
      "Performance subjective ≠ absence de dette de sommeil.",
    ],
    figures: [
      { value: "~7 h+", label: "Besoin typique adulte", detail: "Ordre des recommandations." },
      { value: "Rare", label: "Short sleeper", detail: "Pas « si motivé »." },
    ],
    facts: [
      {
        heading: "Physiologie",
        paragraphs: [
          "Le manque de sommeil altère attention, humeur, métabolisme. Les messages hustle (« 4 h suffisent ») n'ont pas de base populationnelle.",
          "Se sentir « motivé » un matin ne mesure pas la dette accumulée.",
        ],
      },
    ],
    limits: ["Insomnie pathologique : autre prise en charge."],
    lectures: [
      { label: "Poncif", paragraphs: ["Productivité toxique."] },
      { label: "Débat", paragraphs: ["Horaires de travail, siestes, chronotypes."] },
    ],
    sources: [
      {
        title: "Sommeil et santé",
        publisher: "Inserm / SPF (repères)",
        url: "https://www.inserm.fr/dossier/sommeil/",
        date: "Dossier",
        note: "Besoins et risques du manque de sommeil.",
      },
      {
        title: "Guidelines on physical activity, sedentary behaviour and sleep for children under 5",
        publisher: "OMS",
        url: "https://www.who.int/publications/i/item/9789241550536",
        date: "2019",
        note: "Durées de sommeil recommandées selon l'âge — objet de santé, pas de motivation.",
      },
      {
        title: "About Sleep",
        publisher: "CDC",
        url: "https://www.cdc.gov/sleep/about/",
        date: "Fiche",
        note: "Adultes 18–60 ans : 7 h ou plus recommandées.",
      },
    ],
    argumentaire:
      "« <6 h suffit si motivé » est trop catégorique. Besoin typique ~7 h+ ; motivation ≠ physiologie. Source : Inserm.",
  },
  {
    slug: "loyers-que-airbnb",
    title: "Les loyers explosent uniquement à cause d'Airbnb",
    themes: ["economie", "societe"],
    tags: ["logement", "loyers", "airbnb"],
    verdict: "partiellement-faux",
    solidity: 3,
    international: [
      "OCDE / Eurostat : la location courte durée peut réduire l'offre résidentielle dans certains centres. Construction, taux et revenus pèsent aussi — « uniquement Airbnb » n'est pas le cadre.",
    ],
    argumentaireCourt:
      "Partiellement faux. Airbnb peut tendre des marchés touristiques. Les loyers dépendent aussi d'offre, taux, démographie. Cause unique = slogan.",
    reviewed: "2026-11-26",
    summary: [
      "Effet local documenté dans certaines villes.",
      "Crise du logement française : multifactorielle.",
      "Réguler la courte durée ≠ résoudre tout.",
    ],
    figures: [
      { value: "Partiel", label: "Effet platformes", detail: "Local, réel possible." },
      { value: "≠ unique", label: "Causes", detail: "Offre, taux, revenus…" },
    ],
    facts: [
      {
        heading: "Multifactoriel",
        paragraphs: [
          "Insee et observatoires des loyers suivent loyers, construction, vacance. Aucune publication nationale ne pose Airbnb comme seule cause.",
          "Des municipalités réglementent la courte durée précisément parce qu'un effet existe — localement. Le « uniquement » national reste faux.",
        ],
      },
    ],
    limits: ["Lien avec fiches construction / plafonnement."],
    lectures: [
      { label: "Poncif", paragraphs: ["Boucs émissaires faciles."] },
      { label: "Débat", paragraphs: ["Offre, fiscalité locative, régulation courte durée."] },
    ],
    sources: [
      {
        title: "Housing / short-term rentals",
        publisher: "OCDE / Eurostat",
        url: "https://www.oecd.org/en/topics/sub-issues/housing.html",
        date: "Cadre",
      },
      {
        title: "Variation trimestrielle des loyers — tous secteurs",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/serie/010605029",
        date: "Série CVS",
        note: "Loyers multifactoriels ; pas une cause Airbnb unique.",
      },
    ],
    argumentaire:
      "« Les loyers explosent uniquement à cause d'Airbnb » est partiellement faux. Effet local possible ; causes multiples. Source : cadre Insee / observatoires.",
  },
];

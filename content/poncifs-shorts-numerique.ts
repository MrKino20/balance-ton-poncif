import type { Poncif } from "@/lib/types";

/**
 * Lot Shorts « Numérique » — décembre 2026.
 * Slogans viraux IA / plateformes / vie privée. Sources OCDE, OIT, CNIL, OMS, Anses.
 */
export const PONCIFS_SHORTS_NUMERIQUE: Poncif[] = [
  {
    slug: "chatgpt-conscient-comprend",
    title: "ChatGPT est conscient, il comprend vraiment ce qu'on lui dit",
    themes: ["numerique"],
    tags: ["ia", "llm", "conscience", "butlin"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Rapport Butlin, Long et al. (2023, avec Y. Bengio et al.) : aucun système d'IA actuel n'est un bon candidat pour la conscience phénoménale au regard des théories neuroscientifiques retenues. Haut-commissariat à la stratégie et au plan : la représentation « machine consciente qui choisit seule » est très loin de la réalité des outils déployés.",
    ],
    argumentaireCourt:
      "Faux au regard de l'état de l'art cité. Un LLM prédit du texte plausible ; l'impression de compréhension n'est pas une preuve de conscience. Butlin/Long 2023 : pas de candidat conscient actuel. Débat ouvert sur le futur — pas le slogan « ChatGPT est conscient ».",
    reviewed: "2026-12-03",
    summary: [
      "Le slogan confond imitation linguistique et expérience subjective.",
      "Les grands modèles génèrent la suite la plus probable d'un texte ; ils n'ont pas de « vécu » démontré.",
      "Butlin & Long (2023) : aucun système actuel ne coche solidement les indicateurs issus des théories de la conscience ; le Haut-commissariat dit la même chose côté grand public.",
    ],
    figures: [
      {
        value: "2023",
        label: "Rapport Butlin/Long",
        detail: "Indicateurs issus de théories (workspace global, etc.) : pas de candidat conscient parmi les systèmes évalués.",
      },
      {
        value: "LLM",
        label: "Mécanisme",
        detail: "Prédiction de tokens / suite de texte — pas un test de conscience.",
      },
    ],
    facts: [
      {
        heading: "Comprendre ≠ paraître comprendre",
        paragraphs: [
          "Un agent conversationnel peut coller à une conversation, citer un contexte et simuler de l'empathie. C'est une performance statistique sur du langage, pas une preuve qu'il « ressent » ou « comprend » au sens phénoménal.",
          "Le Haut-commissariat à la stratégie et au plan rappelle que l'imaginaire d'une IA consciente et autonome dépasse largement les dispositifs existants.",
        ],
      },
      {
        heading: "Ce que dit l'évaluation scientifique citée",
        paragraphs: [
          "Butlin, Long et al. (arXiv 2308.08708) dérivent des « propriétés indicatrices » à partir de théories scientifiques de la conscience, puis les appliquent à des systèmes récents (LLM, agents, etc.).",
          "Conclusion du rapport : aucun système actuel n'est un fort candidat pour la conscience ; ils n'excluent pas qu'on puisse un jour construire des systèmes qui satisfont ces indicateurs — ce n'est pas « ChatGPT est conscient aujourd'hui ».",
        ],
      },
    ],
    limits: [
      "Absence de preuve actuelle ≠ démonstration métaphysique qu'aucune IA future ne pourrait être consciente.",
      "« Comprendre » a plusieurs sens (linguistique, causal, phénoménal) : le slogan mélange les registres.",
      "Fiche informative.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il anthropomorphise l'outil et transforme une illusion de conversation en preuve de conscience.",
          "Il évite la question technique : prédiction de texte vs expérience subjective.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Butlin/Long + cadre institutionnel FR : pas de conscience établie des systèmes actuels.",
          "Débat ouvert : indicateurs futurs, éthique si un jour un candidat sérieux apparaît.",
        ],
      },
    ],
    sources: [
      {
        title: "Consciousness in Artificial Intelligence: Insights from the Science of Consciousness",
        publisher: "Butlin, Long et al.",
        url: "https://arxiv.org/abs/2308.08708",
        date: "2023",
        note: "Aucun système actuel n'est un fort candidat pour la conscience.",
      },
      {
        title: "Idées préconçues à propos de l'intelligence artificielle",
        publisher: "Haut-commissariat à la stratégie et au plan",
        url: "https://www.strategie-plan.gouv.fr/idees-preconcues-propos-de-lintelligence-artificielle",
        date: "maj. 2025",
        note: "Représentation « conscience / autonomie » très loin des outils déployés.",
      },
    ],
    argumentaire:
      "« ChatGPT est conscient, il comprend vraiment » est faux au sens du slogan. Les LLM prédisent du texte ; Butlin/Long 2023 : pas de candidat conscient actuel. Sources : arXiv 2308.08708, Haut-commissariat.",
  },
  {
    slug: "ia-ne-hallucine-plus",
    title: "L'IA n'hallucine plus, elle ne se trompe presque plus",
    themes: ["numerique"],
    tags: ["ia", "llm", "hallucinations", "ocde"],
    verdict: "faux",
    solidity: 2,
    international: [
      "OCDE (Initial policy considerations for generative AI, 2023 ; Digital Economy Outlook 2024) : les « hallucinations » — sorties incorrectes mais convaincantes — restent un risque central des LLM, avec sur-confiance des utilisateurs.",
    ],
    argumentaireCourt:
      "Faux. Les modèles récents réduisent certaines erreurs grossières ; l'OCDE continue de lister hallucinations et pollution informationnelle comme risques majeurs. « Presque plus » / « plus » dépasse les séries.",
    reviewed: "2026-12-03",
    summary: [
      "Le marketing vend la fiabilité. Les cadres OCDE vendent encore le risque d'invention crédible.",
      "Un LLM optimise une suite plausible, pas la vérité. Quand la bonne réponse manque, il peut inventer.",
      "Progrès ≠ fin des hallucinations.",
    ],
    figures: [
      {
        value: "OCDE 2023/24",
        label: "Risque nommé",
        detail: "Hallucinations + sur-confiance listés dans les considérations politiques sur l'IA générative.",
      },
      {
        value: "Plausible",
        label: "≠ vrai",
        detail: "Sortie convaincante peut être fausse — c'est le cœur du problème.",
      },
    ],
    facts: [
      {
        heading: "Ce que retient l'OCDE",
        paragraphs: [
          "Les documents OCDE sur l'IA générative décrivent la propension des LLM à « halluciner » : produire des contenus incorrects mais convaincants, surtout hors données d'entraînement.",
          "Le Digital Economy Outlook 2024 relie hallucinations, pollution informationnelle et risque d'entraîner d'autres modèles sur du contenu déjà généré de mauvaise qualité.",
        ],
      },
      {
        heading: "Pourquoi le slogan séduit",
        paragraphs: [
          "Chaque génération de modèles affiche de meilleurs scores sur des benchmarks. L'utilisateur moyen voit moins d'erreurs grossières au quotidien.",
          "Passer de « moins d'erreurs visibles » à « ne se trompe presque plus » saute l'étape vérification. Les cadres politiques insistent encore sur la sur-confiance.",
        ],
      },
    ],
    limits: [
      "Les taux d'erreur varient selon tâches, modèles et garde-fous (RAG, citations) — pas un score unique « IA ».",
      "Fiche informative.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il transforme un progrès marketing en fiabilité quasi humaine.",
          "Il décourage la vérification — exactement le risque de sur-confiance que l'OCDE signale.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Hallucinations toujours listées comme enjeu politique et technique.",
          "Débat ouvert : comment les réduire sans promettre l'infaillibilité.",
        ],
      },
    ],
    sources: [
      {
        title: "Initial policy considerations for generative artificial intelligence",
        publisher: "OCDE",
        url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/09/initial-policy-considerations-for-generative-artificial-intelligence_1a9ab450/fae2d1e6-en.pdf",
        date: "sept. 2023",
        note: "Hallucinations = risque majeur des LLM.",
      },
      {
        title: "OECD Digital Economy Outlook 2024 (Volume 1) — avenir de l'IA",
        publisher: "OCDE",
        url: "https://www.oecd.org/fr/publications/2024/05/oecd-digital-economy-outlook-2024-volume-1_d30a04c9/full-report/component-5.html",
        date: "2024",
        note: "Hallucinations, pollution informationnelle, empoisonnement de données.",
      },
    ],
    argumentaire:
      "« L'IA n'hallucine plus / ne se trompe presque plus » est faux. L'OCDE 2023–2024 liste toujours hallucinations et pollution informationnelle. Progrès ≠ infaillibilité. Sources : OCDE.",
  },
  {
    slug: "ia-va-remplacer-humain",
    title: "L'IA va remplacer l'humain",
    themes: ["numerique", "travail"],
    tags: ["ia", "oit", "ocde", "emploi"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "OIT (2023/24) : pour l'IA générative, l'effet dominant attendu est l'augmentation / transformation des tâches, pas l'automatisation totale des métiers ; seule une petite part de l'emploi mondial est dans la catégorie la plus exposée à l'automatisation. OCDE : redéfinition des tâches et qualité de l'emploi, pas disparition de « l'humain ».",
    ],
    argumentaireCourt:
      "Très exagéré. Exposition ≠ remplacement de l'espèce ou de tous les métiers. OIT / OCDE : surtout transformation des tâches ; automatisation totale rare. Des métiers bougent déjà — ce n'est pas « remplacer l'humain ».",
    reviewed: "2026-12-03",
    summary: [
      "Le slogan passe de « certaines tâches » à « l'humain ».",
      "OIT : clerical work le plus exposé ; ailleurs, peu de tâches en haute exposition. Augmentation du travail plus probable que suppression des occupations.",
      "info.gouv / spécialistes : fantasme récurrent ; enjeux réels = usages, pouvoir des plateformes, compétences.",
    ],
    figures: [
      {
        value: "~5,5 %",
        label: "Emploi pays riches — autom. potentielle",
        detail: "OIT : part potentiellement exposée aux effets d'automatisation (hauts revenus) — pas « tout l'humain ».",
      },
      {
        value: "Augmenter",
        label: "Effet dominant",
        detail: "OIT : automatiser des tâches dans un métier en laissant du temps pour d'autres — plus que supprimer le métier.",
      },
    ],
    facts: [
      {
        heading: "Ce que mesurent OIT et OCDE",
        paragraphs: [
          "L'OIT estime l'exposition des tâches à l'IA générative : le travail de bureau/clerical concentre l'essentiel de la haute exposition ; pour les autres groupes, la part de tâches très exposées reste faible. Conclusion : transformation / augmentation plus probable que disparition massive des occupations.",
          "L'OCDE Employment Outlook insiste : jusqu'ici, les travailleurs rapportent surtout une redéfinition des tâches et de la qualité du travail, pas une extinction de l'emploi.",
        ],
      },
      {
        heading: "Le raccourci « remplacer l'humain »",
        paragraphs: [
          "Il mélange SF (IA générale qui prend le contrôle), marketing (automatiser X %), et angoisse légitime sur des métiers précis (traduction, support, code junior…).",
          "Des perturbations sectorielles existent. Elles ne valident pas le slogan total. Voir aussi la fiche « 90 % des emplois de bureau d'ici 2 ans ».",
        ],
      },
    ],
    limits: [
      "Scénarios à long terme (AGI) hors séries OIT/OCDE actuelles.",
      "Effets sur embauches de juniors / qualité du travail : débats en cours.",
      "Fiche informative.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il absolutise une transformation technique en remplacement de l'humanité au travail.",
          "Il évite les chiffres d'exposition et le distinguo tâches / emplois.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "OIT / OCDE : surtout augmentation et redéfinition ; automatisation totale rare.",
          "Débat ouvert : formation, régulation, concentration des plateformes.",
        ],
      },
    ],
    chart: {
      title: "OIT — exposition potentielle (ordres de grandeur)",
      unit: "% emploi",
      note: "Lecture OIT generative AI & jobs : effets potentiels, pas prévisions certifiées de suppressions.",
      data: [
        { label: "Autom. (hauts revenus)", value: 5.5 },
        { label: "Augment. (hauts revenus)", value: 13.4 },
      ],
    },
    sources: [
      {
        title: "Generative AI and jobs: A global analysis…",
        publisher: "OIT",
        url: "https://www.ilo.org/sites/default/files/2024-07/WP96_web.pdf",
        date: "2023/24",
        note: "Augmentation > automatisation totale ; clerical le plus exposé.",
      },
      {
        title: "Perspectives de l'emploi de l'OCDE 2023 — IA",
        publisher: "OCDE",
        url: "https://www.oecd.org/fr/publications/perspectives-de-l-emploi-de-l-ocde-2023_aae5dba0-fr/full-report/component-8.html",
        date: "2023",
        note: "Redéfinition des tâches / qualité de l'emploi.",
      },
      {
        title: "Intelligence artificielle : va-t-elle remplacer l'humain ?",
        publisher: "info.gouv.fr",
        url: "https://www.info.gouv.fr/actualite/intelligence-artificielle-va-t-elle-remplacer-l-humain",
        date: "oct. 2025",
        note: "Cadre grand public : assister / transformer, pas remplacer « l'humain ».",
      },
    ],
    argumentaire:
      "« L'IA va remplacer l'humain » est très exagéré. OIT : effet dominant = augmentation des tâches ; automatisation potentielle limitée en part d'emploi. OCDE : redéfinition, pas extinction. Sources : OIT, OCDE, info.gouv.",
  },
  {
    slug: "gratuit-vous-etes-le-produit",
    title: "Quand c'est gratuit, c'est vous le produit",
    themes: ["numerique", "economie"],
    tags: ["cnil", "données", "publicité", "plateformes"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "CNIL / LINC : modèles bifaces gratuits souvent financés par publicité et exploitation commerciale des données (avec consentement quand requis). CEPD 2024 : « consentir ou payer » encadré — le débat UE suppose bien un modèle attention/données, sans dire que tout service gratuit est « vous = produit ».",
    ],
    argumentaireCourt:
      "Trop absolu mais fond solide. Beaucoup de plateformes « gratuites » monétisent attention et données (CNIL). Contre-exemples : services publics gratuits, freemium payé autrement, open source. « Toujours vous le produit » dépasse la formule.",
    reviewed: "2026-12-03",
    summary: [
      "La formule vise juste les plateformes pub / data.",
      "CNIL : gratuité côté utilisateur ≠ absence de financement ; attention et données sont le « prix » indirect fréquent.",
      "Elle devient fausse si on l'applique à tout ce qui est gratuit (impôts, dons, freemium, logiciels libres).",
    ],
    figures: [
      {
        value: "Biface",
        label: "Modèle typique",
        detail: "Gratuit pour l'usager, facturé aux annonceurs — CNIL / LINC.",
      },
      {
        value: "Pas tout",
        label: "Contre-exemples",
        detail: "Service public, mécénat, abonnement, open source : autres logiques.",
      },
    ],
    facts: [
      {
        heading: "Ce que dit la CNIL",
        paragraphs: [
          "Les analyses CNIL / LINC sur les modèles « gratuits » : le service est souvent financé par l'exploitation commerciale des données et la publicité ciblée. L'utilisateur « paie » en attention et, le cas échéant, en données.",
          "Des travaux LINC trouvent, sur un échantillon de sites, que le modèle gratuit tend à être plus intrusif (traceurs) que d'autres modèles — tendance, pas loi universelle.",
        ],
      },
      {
        heading: "Où le slogan casse",
        paragraphs: [
          "Wikipédia (dons), applications de l'État, logiciels libres, freemium financé par une minorité d'abonnés : la gratuité n'implique pas toujours « vous êtes le produit ».",
          "Le RGPD / avis CEPD sur « consentir ou payer » montrent qu'il existe un cadre pour limiter le chantage au consentement — le slogan ignore aussi ces garde-fous.",
        ],
      },
    ],
    limits: [
      "« Produit » est une métaphore : juridiquement vous restez une personne, pas une marchandise.",
      "Fiche informative.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il résume bien le modèle pub/data des GAFAM grand public.",
          "Il devient un mantra qui efface services publics, dons et alternatives payantes.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "CNIL : gratuité → incitation forte à monétiser données/attention — souvent vrai.",
          "Débat ouvert : consentement, cookie walls, modèles contextuels vs comportementaux.",
        ],
      },
    ],
    sources: [
      {
        title: "Les modèles d'affaires « gratuits » dans l'économie numérique…",
        publisher: "CNIL / LINC",
        url: "https://linc.cnil.fr/les-modeles-daffaires-gratuits-dans-leconomie-numerique-et-la-protection-des-donnees-personnelles",
        date: "LINC",
        note: "Gratuité souvent financée par données / pub ; sites gratuits plus souvent intrusifs.",
      },
      {
        title: "Services en ligne : si c'est gratuit…",
        publisher: "CNIL",
        url: "https://www.cnil.fr/fr/services-en-ligne-si-cest-gratuit",
        date: "Fiche CNIL",
        note: "Pédagogie grand public sur le modèle économique.",
      },
      {
        title: "Avis CEPD — Consentir ou payer",
        publisher: "CNIL (relais CEPD)",
        url: "https://www.cnil.fr/fr/consentir-ou-payer-le-comite-europeen-de-la-protection-des-donnees-adopte-un-avis",
        date: "2024",
        note: "Encadrement du choix binaire consentement / paiement.",
      },
    ],
    argumentaire:
      "« Quand c'est gratuit, c'est vous le produit » est partiellement vrai (trop absolu). Fond juste pour beaucoup de plateformes pub/data (CNIL/LINC). Faux comme loi universelle (service public, dons, freemium, open source). Sources : CNIL, CEPD.",
  },
  {
    slug: "reseaux-rendent-tous-accro",
    title: "Les réseaux sociaux rendent tout le monde accro",
    themes: ["numerique", "sante"],
    tags: ["réseaux", "addiction", "anses", "oms"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "OMS : trouble du jeu vidéo (CIM-11) reconnu pour une petite proportion de joueurs — pas un diagnostic « addiction aux réseaux sociaux » pour tout le monde. Anses : « addiction aux réseaux » absente des classifications ; préfère « usage problématique ».",
    ],
    argumentaireCourt:
      "Trop catégorique. Usages problématiques et design captant l'attention : réels. « Tout le monde accro » et « addiction » au sens clinique pour les réseaux : pas le consensus Anses / classifications. OMS reconnaît le gaming disorder pour une minorité, pas les réseaux pour tous.",
    reviewed: "2026-12-03",
    summary: [
      "Les plateformes optimisent le temps passé : vrai (économie de l'attention).",
      "Anses : pas d'entrée « addiction aux réseaux » dans DSM-5-TR / CIM-11 ; vocabulaire retenu = usage problématique.",
      "OMS gaming disorder : petite part des joueurs — modèle inverse du « tous accro ».",
    ],
    figures: [
      {
        value: "Absent",
        label: "Diag. « addiction réseaux »",
        detail: "Anses : pas dans DSM-5-TR / CIM-11 ; débat scientifique ouvert.",
      },
      {
        value: "Minorité",
        label: "Gaming disorder (OMS)",
        detail: "Seule une petite proportion des joueurs — même logique anti-« tous ».",
      },
    ],
    facts: [
      {
        heading: "Design captant ≠ diagnostic pour tous",
        paragraphs: [
          "Scroll infini, notifications, recommandations : mécanismes documentés pour retenir l'attention. Le débat parlementaire / chercheurs parlent souvent de comportements compulsifs ou d'usage problématique plutôt que d'« addiction » pour tout le monde.",
          "Anses (avis réseaux sociaux / adolescents) : le terme addiction circule, mais n'est pas dans les classifications internationales ; le groupe de travail retient « usage problématique ».",
        ],
      },
      {
        heading: "Ce que reconnaît l'OMS",
        paragraphs: [
          "Trouble du jeu vidéo (CIM-11) : perte de contrôle, priorité au jeu, poursuite malgré les conséquences, retentissement significatif, en principe ≥ 12 mois. L'OMS précise que cela concerne une petite proportion des personnes qui jouent.",
          "Ce n'est pas « les réseaux rendent tous accro ». C'est un trouble défini, rare à l'échelle des usagers, pour le gaming — pas un tampon sur Instagram pour l'humanité entière.",
        ],
      },
    ],
    limits: [
      "Absence de catégorie CIM « addiction réseaux » ≠ absence de souffrance ou de risques (estime de soi, sommeil, harcèlement).",
      "Fiche informative : ne remplace pas un avis clinique.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il pathologise tout usage et efface la gradation usage / usage problématique / trouble.",
          "Il peut servir autant la panique morale que le déni (« si ce n'est pas une addiction officielle, aucun problème »).",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Anses + OMS : pas « tous accro » ; usage problématique réel ; gaming disorder = minorité.",
          "Débat ouvert : régulation des designs, mineurs, critères futurs.",
        ],
      },
    ],
    sources: [
      {
        title: "Usages des réseaux sociaux numériques et santé des adolescents",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/content/AP2019-SA-0152-RA",
        date: "déc. 2025 / janv. 2026",
        note: "Addiction réseaux absente des classifications ; design captant ; risques santé mentale.",
      },
      {
        title: "Gaming disorder / Trouble du jeu vidéo",
        publisher: "OMS",
        url: "https://www.who.int/fr/news-room/questions-and-answers/item/gaming-disorder",
        date: "Q&A OMS",
        note: "Trouble CIM-11 ; petite proportion des joueurs.",
      },
    ],
    argumentaire:
      "« Les réseaux sociaux rendent tout le monde accro » est trop catégorique. Design captant et usages problématiques : réels. Anses : pas d'addiction réseaux dans les classifications. OMS gaming disorder : minorité. Sources : Anses, OMS.",
  },
  {
    slug: "plus-aucune-vie-privee-en-ligne",
    title: "En ligne, on n'a plus aucune vie privée",
    themes: ["numerique"],
    tags: ["rgpd", "cnil", "vie privée", "données"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "RGPD (UE) : droits d'accès, opposition, effacement, bases légales, sanctions. CNIL : outils et décisions concrètes. « Aucune » vie privée ignore le cadre — sans nier les fuites, le tracking et les modèles pub.",
    ],
    argumentaireCourt:
      "Trop catégorique. Surveillance commerciale et fuites : réelles. « Aucune » vie privée : contredit RGPD / CNIL (droits, amendes, consentement). La protection est imparfaite — pas nulle.",
    reviewed: "2026-12-03",
    summary: [
      "Le tracking et les modèles data sont massifs : le fond du malaise est réel.",
      "Le droit UE (RGPD) et la CNIL existent précisément pour limiter et sanctionner — « plus aucune » est un absolutisme.",
      "Vie privée en ligne = continuum de risques et de droits, pas un zéro absolu.",
    ],
    figures: [
      {
        value: "RGPD",
        label: "Cadre UE",
        detail: "Depuis 2018 : droits, obligations, sanctions — incompatible avec « zéro vie privée juridique ».",
      },
      {
        value: "Imparfait",
        label: "≠ nul",
        detail: "Fuite / dark patterns / non-conformité existent — le cadre aussi.",
      },
    ],
    facts: [
      {
        heading: "Le malaise a un fond",
        paragraphs: [
          "Publicité comportementale, traceurs, courtage de données, deepfakes, fuites : la CNIL documente des risques concrets. Dire « tout va bien » serait aussi faux que « plus rien ».",
        ],
      },
      {
        heading: "Ce que « aucune » efface",
        paragraphs: [
          "RGPD : consentement, minimisation, droits (accès, effacement, portabilité…), autorités de contrôle. La CNIL sanctionne et publie des recommandations (cookies, consentir-ou-payer, etc.).",
          "Des services chiffrés, des réglages, des alternatives moins trackées existent. Imparfaits et inégaux selon le niveau technique — pas « zéro vie privée pour tout le monde ».",
        ],
      },
    ],
    limits: [
      "Effectivité du RGPD variable selon acteurs et pays.",
      "États et renseignement : autre débat que la pub ciblée (ne pas tout fusionner).",
      "Fiche informative.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il résume un sentiment d'impuissance face aux plateformes.",
          "Il décourage l'usage des droits (« à quoi bon ») alors que le droit est un levier.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Risques réels + cadre RGPD/CNIL réel. « Aucune » est trop fort.",
          "Débat ouvert : enforcement, modèles économiques, chiffrement.",
        ],
      },
    ],
    sources: [
      {
        title: "Le règlement général sur la protection des données (RGPD)",
        publisher: "CNIL",
        url: "https://www.cnil.fr/fr/reglement-europeen-protection-donnees",
        date: "Cadre",
        note: "Droits et obligations — incompatible avec « zéro vie privée » juridique.",
      },
      {
        title: "Publicité ciblée en ligne : enjeux pour les données personnelles",
        publisher: "CNIL",
        url: "https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookie-walls/publicite-ciblee-en-ligne-quels-enjeux-pour-la-protection-des-donnees-personnelles",
        date: "Fiche",
        note: "Risques du ciblage — et cadre de choix / transparence.",
      },
    ],
    argumentaire:
      "« En ligne, on n'a plus aucune vie privée » est trop catégorique. Tracking et fuites : réels. RGPD / CNIL : droits et sanctions réels. Imparfait ≠ nul. Sources : CNIL, RGPD.",
  },
  {
    slug: "ia-hallucine-pas-confiance",
    title: "L'IA hallucine, elle dit n'importe quoi, on ne peut pas lui faire confiance",
    themes: ["numerique"],
    tags: ["ia", "llm", "hallucinations", "cnil", "ocde"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "OCDE : les LLM peuvent inventer des faits convaincants (hallucinations) ; le risque central est la sur-confiance. CNIL : ce ne sont pas des bases de connaissance — vérifier les sorties. Ni « jamais fiable », ni « toujours n'importe quoi ».",
    ],
    argumentaireCourt:
      "Trop absolu. Hallucinations : réelles (OCDE, CNIL). « Dit n'importe quoi » / « aucune confiance » ignore les usages où ça aide (brouillon, code assisté) avec vérification. Confiance sans contrôle = problème ; méfiance totale = autre raccourci. Voir aussi « L'IA n'hallucine plus ».",
    reviewed: "2026-12-03",
    summary: [
      "Le fond tient : un LLM peut inventer avec assurance. OCDE et CNIL le disent.",
      "Le slogan casse sur « n'importe quoi » et « on ne peut pas » : la plupart des réponses ne sont pas du bruit aléatoire ; le risque est la plausibilité fausse, pas le chaos permanent.",
      "La bonne règle institutionnelle : regard critique + vérification selon l'enjeu — pas confiance aveugle, pas rejet total.",
    ],
    figures: [
      {
        value: "Réel",
        label: "Risque hallucination",
        detail: "OCDE / CNIL : sorties inexactes mais plausibles ; sur-confiance = danger.",
      },
      {
        value: "≠ chaos",
        label: "« N'importe quoi »",
        detail: "Probabiliste ≠ pile ou face. Beaucoup de tâches restent utiles avec relecture.",
      },
    ],
    facts: [
      {
        heading: "Ce que disent CNIL et OCDE",
        paragraphs: [
          "CNIL : les systèmes génératifs ne sont pas des bases de connaissance ; ils produisent le résultat statistiquement le plus probable. Ils peuvent générer des résultats inexacts qui paraissent plausibles (hallucinations). Une confiance excessive sans vérification peut mener à des décisions erronées.",
          "OCDE : même constat — inventions crédibles, risque de désinformation et de sur-reliance. Les cadres recommandent transparence sur les limites et supervision humaine adaptée au contexte.",
        ],
      },
      {
        heading: "Où le slogan dépasse",
        paragraphs: [
          "« Dit n'importe quoi » suggère du bruit inutilisable. En pratique : souvent correct sur des tâches courantes, parfois faux de façon convaincante — c'est plus piégeux que « n'importe quoi ».",
          "« On ne peut pas lui faire confiance » en absolu ignore la gradation : brouillon d'e-mail ≠ diagnostic médical ≠ citation juridique. CNIL : exiger plus selon la sensibilité de l'usage ; toujours un regard critique sur les sorties.",
        ],
      },
    ],
    limits: [
      "Taux d'erreur très variables selon modèle, tâche, RAG, version — pas un score unique.",
      "Pôle inverse du slogan « l'IA n'hallucine plus » : les deux extrêmes ratent le même objet.",
      "Fiche informative.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il transforme un risque réel (hallucination) en invalidation totale de l'outil.",
          "Il peut servir à clore le débat sans parler de vérification ni d'usages adaptés.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Hallucinations + sur-confiance : documentés. Utilité sous contrôle humain : le cadrage CNIL/OCDE.",
          "Débat ouvert : quels garde-fous selon les domaines à haut risque.",
        ],
      },
    ],
    sources: [
      {
        title: "Questions-réponses — utilisation d'un système d'IA générative",
        publisher: "CNIL",
        url: "https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative",
        date: "Q&A CNIL",
        note: "Pas une base de connaissance ; hallucinations ; vérifier selon l'enjeu.",
      },
      {
        title: "Initial policy considerations for generative artificial intelligence",
        publisher: "OCDE",
        url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/09/initial-policy-considerations-for-generative-artificial-intelligence_1a9ab450/fae2d1e6-en.pdf",
        date: "sept. 2023",
        note: "Hallucinations + sur-confiance listés comme risques majeurs.",
      },
    ],
    argumentaire:
      "« L'IA hallucine, dit n'importe quoi, on ne peut pas lui faire confiance » est partiellement vrai (trop absolu). Hallucinations et sur-confiance : réels (CNIL, OCDE). « N'importe quoi » / méfiance totale dépassent : outil utile avec vérification selon l'enjeu. Sources : CNIL, OCDE.",
  },
  {
    slug: "ia-consomme-enormement-eau",
    title: "L'IA consomme énormément d'eau",
    themes: ["numerique", "environnement"],
    tags: ["ia", "eau", "datacenter", "iea", "li"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "AIE (Energy and AI) : ~560 milliards de litres d'eau liés aux data centers en 2023 (refroidissement + électricité + une part fabrication) — tous data centers, pas « l'IA seule ». Li et al. : empreinte eau réelle et sous-déclarée ; estimation virale ~0,5 L pour 20–50 requêtes selon hypothèses. Google (Gemini) : ~0,26 ml d'eau « directe » médiane par prompt texte — hors eau indirecte du réseau électrique selon critiques.",
    ],
    argumentaireCourt:
      "Trop vague / trop absolu. Oui : DC (dont IA) consomment de l'eau (AIE). Non : « énormément » / « tout le lac » à l'échelle d'une requête. Ordre du quotidien : 1 chasse d'eau (~6–9 L) ≫ 1 prompt (ml) ; 1 douche courte ADEME (~35 L) encore plus. L'agrégat flottes/entraînement reste un vrai dossier.",
    reviewed: "2026-12-03",
    summary: [
      "L'eau des serveurs et de l'électricité est un vrai sujet (AIE, Li et al.).",
      "Démystifier « ça pompe le lac » à la requête : une chasse d'eau (6–9 L, Agences de l'eau / INC) vaut des centaines à des dizaines de milliers de prompts selon la fourchette ml ; une douche rapide ADEME ~35 L.",
      "À l'échelle des data centers : centaines de Md L/an — autre objet que le scroll TikTok « une question = sécheresse ».",
    ],
    figures: [
      {
        value: "6–9 L",
        label: "1 chasse d'eau",
        detail: "Repère FR (Agences de l'eau / INC : ~6 L double touche, ~9 L classique). Eau potable qui part à l'égout.",
      },
      {
        value: "~35 L",
        label: "Douche rapide",
        detail: "ADEME : douche ~5 min ≈ 35 L. Une douche longue peut monter vers ~100 L.",
      },
      {
        value: "~0,3–50 ml",
        label: "1 prompt texte",
        detail: "Google ~0,26 ml (périmètre constructeur) ; Li et al. jusqu'à quelques dizaines de ml selon site/scope.",
      },
      {
        value: "~560 Md L",
        label: "Total DC 2023",
        detail: "AIE — tous data centers. Part IA élec. ~15 % (2024). Pas « une requête = le lac ».",
      },
    ],
    facts: [
      {
        heading: "Comparaison du quotidien (légitime)",
        paragraphs: [
          "Pour débunker « l'IA va pomper tout le lac » au niveau d'une question : compare à un geste d'eau potable du même ordre mental — une chasse d'eau. En France : souvent 6 L (double touche) à ~9–12 L (ancienne). Même en prenant un haut de fourchette académique (~50 ml / réponse), une seule chasse ≈ 120+ requêtes ; avec ~0,3 ml constructeur, on parle de dizaines de milliers de prompts pour une chasse.",
          "ADEME : une douche rapide (~5 min) ≈ 35 L ; une douche de 15 min peut avoisiner 100 L. Une douche courte pèse encore un ordre de grandeur au-dessus d'une chasse — et des ordres de grandeur au-dessus d'un prompt.",
          "Pourquoi c'est plus honnête que le steak : ici on compare de l'eau bleue / potable utilisée « maintenant » (sanitaires) à l'eau associée à une inférence, pas de la pluie verte sur des pâturages mondiaux.",
        ],
      },
      {
        heading: "Ce qui reste documenté à grande échelle",
        paragraphs: [
          "Les data centers consomment de l'eau sur site et via l'électricité. AIE : ~560 milliards de litres en 2023 pour les DC ; IA ≈ 15 % de l'électricité DC en 2024 (hors crypto). Li et al. : empreinte sous-déclarée, très variable selon le site.",
          "« Énormément » sans échelle trompe : ml/prompt et Md L/flotte coexistent. Le lac n'est pas vidé par un chat — les bassins locaux près de campus en stress hydrique, eux, peuvent être un vrai enjeu d'aménagement.",
        ],
      },
    ],
    limits: [
      "Peu de reporting séparé IA vs autres charges dans les DC.",
      "Chasse/douche = usage domestique ; training massif ≠ une requête.",
      "Eau consommée ≠ eau prélevée ; stress local ≠ moyenne mondiale.",
      "Fiche informative.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il dramatise sans échelle : une requête devient une catastrophe hydrique.",
          "Il évite les repères du quotidien (chasse, douche) qui calibrent l'ordre de grandeur.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "1 prompt ≪ 1 chasse ≪ 1 douche. Agrégat DC : dossier AIE réel.",
          "Débat ouvert : localisation, cooling, transparence — pas le lac magique.",
        ],
      },
    ],
    chart: {
      title: "Ordres de grandeur — eau (ml)",
      unit: "ml",
      note: "Prompt ~1 ml (ordre) ; chasse 6 L = 6 000 ml ; douche rapide 35 L = 35 000 ml. Lecture qualitative.",
      data: [
        { label: "Prompt (~1)", value: 1 },
        { label: "Chasse 6 L", value: 6000 },
        { label: "Douche 35 L", value: 35000 },
      ],
    },
    sources: [
      {
        title: "Energy and AI",
        publisher: "AIE (IEA)",
        url: "https://www.iea.org/reports/energy-and-ai",
        date: "2025",
        note: "~560 Md L eau DC 2023 ; part IA ~15 % élec. DC 2024.",
      },
      {
        title: "Nos conseils pour économiser l'eau à la maison",
        publisher: "ADEME",
        url: "https://agirpourlatransition.ademe.fr/particuliers/economiser/eau/conseils-economie-eau-maison",
        date: "2026",
        note: "Douche rapide ~35 L ; douche 15 min ~100 L ; ~145 L/jour/personne.",
      },
      {
        title: "L'eau du robinet dans la salle de bains",
        publisher: "INC",
        url: "https://www.inc-conso.fr/content/leau-du-robinet-dans-la-salle-de-bains",
        date: "Fiche INC",
        note: "Chasse ~3/6 L (éco) vs ~9 L classique ; WC ~20 % de la conso.",
      },
      {
        title: "Measuring the environmental impact of AI inference",
        publisher: "Google Cloud",
        url: "https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference",
        date: "août 2025",
        note: "~0,26 ml eau médiane / prompt Gemini texte.",
      },
      {
        title: "Making AI Less Thirsty…",
        publisher: "Li et al. / arXiv",
        url: "https://arxiv.org/abs/2304.03271",
        date: "2023+",
        note: "Fourchettes plus hautes selon localisation / scope.",
      },
    ],
    argumentaire:
      "« L'IA consomme énormément d'eau » est partiellement vrai. À la requête : ml — une chasse d'eau (6–9 L) ou une douche courte (~35 L ADEME) en pompent bien plus. À l'échelle DC : AIE ~560 Md L/an, IA croissante. « Tout le lac » pour un prompt est faux. Sources : AIE, ADEME, INC, Google, Li et al.",
  },
  {
    slug: "ia-moins-eau-que-viande-vache",
    title: "Une requête IA consomme moins d'eau que de produire de la viande de vache",
    themes: ["numerique", "environnement"],
    tags: ["ia", "eau", "viande", "chasse", "ademe"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "Comparaison plus propre que le steak : 1 chasse d'eau (6–9 L, FR) ou 1 douche courte (~35 L ADEME) ≫ 1 prompt (ml). Mekonnen/Hoekstra ~15 400 L/kg bœuf tient arithmétiquement aussi, mais mélange eau verte (pluie) et un aliment — moins pédagogique pour débunker « le lac ».",
    ],
    argumentaireCourt:
      "Le fond « 1 requête ≪ plein de litres du quotidien » est vrai. Meilleur exemple : chasse d'eau / douche (eau potable). Le steak viral marche en litres mais clash d'unités (pluie / kg de viande). Ni l'un ni l'autre n'annule l'agrégat data centers.",
    reviewed: "2026-12-03",
    summary: [
      "Pour démystifier « ça pompe le lac » : regarde tes WC. 1 chasse (6–9 L) ≫ 1 prompt (ml).",
      "Douche rapide ADEME ~35 L : encore plus flagrant, même famille d'eau (robinet).",
      "Agrégat data centers : autre échelle — fiche « L'IA consomme énormément d'eau ».",
    ],
    figures: [
      {
        value: "6–9 L",
        label: "1 chasse d'eau",
        detail: "Repère FR — comparaison légitime : même type d'eau « qui part maintenant ».",
      },
      {
        value: "~35 L",
        label: "1 douche rapide",
        detail: "ADEME (~5 min). Ordre de grandeur du quotidien.",
      },
      {
        value: "~0,3–50 ml",
        label: "1 prompt",
        detail: "Google / Li et al. selon périmètre — toujours ≪ une chasse.",
      },
    ],
    facts: [
      {
        heading: "La comparaison qui démystifie vraiment",
        paragraphs: [
          "Si la peur est « chaque question vide le lac » : non. Une chasse d'eau classique (souvent 6 à 9 L en France) consomme des milliers de fois plus qu'un prompt typique en ml. Même au haut de fourchette Li et al. (~dizaines de ml), tu restes largement sous une seule chasse.",
          "ADEME : douche rapide ≈ 35 L ; douche longue ≈ 100 L. Tu peux faire des centaines à des dizaines de milliers de questions « Gemini-like » avant d'égaler une douche courte — selon la méthodo ml retenue.",
          "Ni chasse ni douche n'effacent l'enjeu AIE des data centers à l'échelle des flottes et des bassins locaux — voir la fiche « L'IA consomme énormément d'eau ».",
        ],
      },
    ],
    limits: [
      "Inférence ≠ entraînement ; milliards de requêtes s'additionnent.",
      "Chiffres constructeurs souvent incomplets (scope 2).",
      "Fiche informative.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il collait un steak à un prompt pour ridiculiser l'inquiétude eau — clash d'unités.",
          "La calibration utile : chasse / douche, pour tuer le fantasme du lac à chaque question.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "1 prompt ≪ 1 chasse ≪ 1 douche (eau potable). Agrégat DC : toujours sur la table.",
        ],
      },
    ],
    chart: {
      title: "Eau — prompt vs quotidien (ml)",
      unit: "ml",
      note: "Ordres de grandeur. Prompt ~1 ; chasse 6 000 ; douche 35 000.",
      data: [
        { label: "Prompt (~1)", value: 1 },
        { label: "Chasse 6 L", value: 6000 },
        { label: "Douche 35 L", value: 35000 },
      ],
    },
    sources: [
      {
        title: "Nos conseils pour économiser l'eau à la maison",
        publisher: "ADEME",
        url: "https://agirpourlatransition.ademe.fr/particuliers/economiser/eau/conseils-economie-eau-maison",
        date: "2026",
        note: "Douche rapide ~35 L ; ~145 L/jour/personne.",
      },
      {
        title: "L'eau du robinet dans la salle de bains",
        publisher: "INC",
        url: "https://www.inc-conso.fr/content/leau-du-robinet-dans-la-salle-de-bains",
        date: "Fiche INC",
        note: "Chasse 3/6 L vs ~9 L ; WC ~20 % de la conso domestique.",
      },
      {
        title: "Measuring the environmental impact of AI inference",
        publisher: "Google Cloud",
        url: "https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference",
        date: "août 2025",
        note: "~0,26 ml / prompt Gemini texte.",
      },
    ],
    argumentaire:
      "Pour démystifier « l'IA pompe le lac » : 1 prompt (ml) ≪ 1 chasse d'eau (6–9 L) ≪ 1 douche courte (~35 L ADEME). N'annule pas l'agrégat data centers. Le mème viande : Ailleurs. Sources : ADEME, INC, Google.",
  },
];

import type { Poncif } from "@/lib/types";

/**
 * Lot prioritaire — 26 novembre 2026.
 * Sourcé sur publications primaires quand c'est possible.
 * Sinon : non établi / jugement de valeur (solidité 4–5).
 */
export const PONCIFS_NOUVEAUX: Poncif[] = [
  {
    slug: "plus-de-classes-moyennes",
    title: "Il n'y a plus de classes moyennes en France",
    themes: ["economie", "societe"],
    tags: ["insee", "niveau de vie", "médiane", "redistribution"],
    verdict: "faux",
    solidity: 2,
    international: [
      "La catégorisation « ménages médians » est une proposition de l'Insee pour la France. Elle n'est pas un standard OCDE unique de « classe moyenne ».",
    ],
    argumentaireCourt:
      "« Plus de classes moyennes » est faux sous la définition Insee des ménages médians. 2023 : 26 % entre 90 % et 120 % du niveau de vie médian ; 75 % ni pauvres ni aisés (60–180 %). Médiane 2024 : 26 740 €.",
    reviewed: "2026-11-26",
    summary: [
      "L'Insee écrit que la statistique publique ne définit pas « les classes moyennes ». Elle propose une catégorie de ménages médians.",
      "En 2023, avec un intervalle 90 %–120 % du niveau de vie médian, 26 % des personnes sont dans un ménage médian. 75 % sont ni pauvres ni aisées (60 %–180 %).",
      "En 2024, le niveau de vie médian atteint 26 740 € par unité de consommation (+1,8 % en euros constants). Une médiane qui monte n'efface pas une catégorie centrale.",
    ],
    figures: [
      { value: "26 %", label: "Ménages médians (2023)", detail: "90 % à 120 % du niveau de vie médian. Insee, redistribution élargie." },
      { value: "75 %", label: "Ni pauvres ni aisés", detail: "60 % à 180 % du médian, même publication." },
      { value: "26 740 €", label: "Niveau de vie médian 2024", detail: "France métropolitaine, logement ordinaire. +1,8 % en euros constants." },
      { value: "Pas de définition unique", label: "« Classes moyennes »", detail: "L'Insee le dit : pas de catégorie officielle unique sous ce nom." },
    ],
    facts: [
      {
        heading: "Ce que publie l'Insee",
        paragraphs: [
          "Dans « 2027 : la statistique publique au service des débats », l'Insee rappelle qu'elle ne définit pas les classes moyennes. En 2017, France portrait social proposait les ménages médians entre 90 % et 110 % du médian (18,7 % en 2014).",
          "Les analyses récentes de redistribution élargie élargissent un peu l'intervalle à 90 %–120 % : 26 % en 2023. Trois quarts de la population sont entre 60 % et 180 % du médian.",
          "Insee Première sur 2024 : médiane 26 740 €, soit 2 228 € mensuels pour une personne seule. La hausse en euros constants touche toute l'échelle, y compris le centre.",
        ],
      },
    ],
    limits: [
      "« Classe moyenne » au sens de sentiment, de patrimoine ou de CSP n'est pas le ménage médian de niveau de vie.",
      "26 % et 75 % sont deux définitions d'intervalle. Elles ne se contredisent pas ; elles ne se moyennent pas.",
      "La part de patrimoine des ménages médians est hétérogène : l'Insee le soulignait déjà en 2017.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« Il n'y a plus » traite un sentiment de déclassement, un coût du logement ou une CSP en tension comme une disparition statistique.",
          "Le mot « plus » ferme le débat avant d'ouvrir la distribution des niveaux de vie.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Sous la définition Insee des ménages médians, la catégorie existe et représente une part centrale de la population.",
          "Le niveau de vie médian de 2024 n'est pas une ligne vide au milieu de l'échelle.",
        ],
      },
    ],
    chart: {
      title: "Position dans l'échelle des niveaux de vie (définition Insee)",
      unit: "% de la population",
      note: "Insee, analyses de redistribution élargie, 2023. Intervalles par rapport au niveau de vie médian.",
      data: [
        { label: "Ménages médians 90–120 %", value: 26 },
        { label: "Ni pauvres ni aisés 60–180 %", value: 75 },
      ],
    },
    sources: [
      {
        title: "Que peut-on dire des classes moyennes ?",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8996928?sommaire=8996963",
        date: "2027 : la statistique publique au service des débats",
        note: "Pas de définition unique ; 26 % et 75 % selon les intervalles.",
      },
      {
        title: "Niveau de vie et pauvreté en 2024",
        publisher: "Insee Première",
        url: "https://www.insee.fr/fr/statistiques/fichier/9019316/ip2117.pdf",
        date: "2024",
        note: "Médiane 26 740 €, +1,8 % en euros constants.",
      },
      {
        title: "Distribution des niveaux de vie",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2416808",
        date: "Série 2020–2024",
        note: "Déciles en euros 2024 constants.",
      },
      {
        title: "Under Pressure: The Squeezed Middle Class",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/under-pressure-the-squeezed-middle-class_689afed1-en/full-report/component-6.html",
        date: "2019 (données ~2016)",
        note: "75–200 % du médian : ≈ 68 % FR vs ≈ 61 % OCDE. ≠ ménages médians Insee 90–120 %.",
      },
    ],
    argumentaire:
      "« Il n'y a plus de classes moyennes » est faux sous la définition Insee des ménages médians. L'institut ne fixe pas une « classe moyenne » unique, mais compte 26 % entre 90 % et 120 % du médian en 2023, et 75 % ni pauvres ni aisés. Médiane 2024 : 26 740 € (+1,8 % constants).",
  },
  {
    slug: "france-en-faillite",
    title: "La France est en faillite",
    themes: ["economie", "fiscalite"],
    tags: ["dette", "déficit", "insee", "maastricht"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "Le ratio dette/PIB de Maastricht compare des États. « Faillite » au sens d'un ménage qui ne paie plus n'est pas l'indicateur publié.",
    ],
    argumentaireCourt:
      "Très exagéré. « En faillite » n'est pas un statut Insee. 2025 : déficit 5,1 % du PIB, dette 115,7 %. T2 2026 : 119,0 %. Situation dégradée. Pas une cessation de paiements mesurée.",
    reviewed: "2026-11-26",
    summary: [
      "« Faillite » désigne, dans le langage courant, l'incapacité à payer. Ce n'est pas le ratio de Maastricht ni le déficit annuel.",
      "Insee : en 2025, déficit public 5,1 % du PIB (152,5 Md€), dette brute 115,7 % du PIB (3 460,5 Md€).",
      "Fin T2 2026, la dette s'établit à 119,0 % du PIB. Le Trésor parle de situation dégradée et de redressement nécessaire — pas d'un défaut en cours.",
    ],
    figures: [
      { value: "5,1 %", label: "Déficit / PIB, 2025", detail: "152,5 Md€. Après 5,8 % en 2024. Insee Première n° 2106." },
      { value: "115,7 %", label: "Dette / PIB, fin 2025", detail: "3 460,5 Md€ au sens de Maastricht." },
      { value: "119,0 %", label: "Dette / PIB, T2 2026", detail: "3 595,5 Md€. Informations rapides Insee." },
      { value: "Pas un statut", label: "« Faillite »", detail: "Aucun tableau Insee ne classe la France « en faillite »." },
    ],
    facts: [
      {
        heading: "Ce que mesurent les comptes",
        paragraphs: [
          "Le besoin de financement des administrations publiques et la dette de Maastricht sont publiés chaque année. Ils décrivent un déficit et un stock, pas une procédure collective.",
          "En 2025, le déficit baisse à 5,1 % après 5,8 %. La dette en points de PIB continue de monter.",
          "Trésor-Éco (septembre 2026) : un déficit n'est pas forcément problématique en soi pour un État ; l'enjeu est la soutenabilité. « Faillite » ajoute une cessation que ces pages ne constatent pas.",
        ],
      },
    ],
    limits: [
      "Une dette haute n'est pas une situation saine. Cette fiche ne dit pas le contraire.",
      "La soutenabilité dépend des taux, de la croissance et du solde primaire — débats ouverts, pas tranchés par le seul ratio.",
      "119 % au T2 2026 n'est pas le chiffre de fin d'année 2025. Les deux dates restent séparées.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« En faillite » transforme un ratio élevé et un déficit persistant en cessation de paiements, comme pour un ménage.",
          "Le raccourci sert à clore le débat budgétaire avant de lire déficit, dette nette et charge d'intérêts.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Les comptes publient déficit et dette. Ils ne publient pas « faillite ».",
          "La situation est dégradée au sens du Trésor et de la Cour des comptes. Ce n'est pas le même mot.",
        ],
      },
    ],
    sources: [
      {
        title: "Le compte des administrations publiques en 2025",
        publisher: "Insee Première n° 2106",
        url: "https://www.insee.fr/fr/statistiques/8997691",
        date: "29 mai 2026",
        note: "Déficit 5,1 %, dette 115,7 %.",
      },
      {
        title: "Dette publique au T2 2026",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/9053525",
        date: "29 septembre 2026",
        note: "119,0 % du PIB.",
      },
      {
        title: "Finances publiques : une situation dégradée, un redressement nécessaire",
        publisher: "Trésor-Éco n° 403",
        url: "https://www.tresor.economie.gouv.fr/Articles/f43a5119-ed52-4b0c-9acb-24ca166d47ed/files/b228845d-3226-4438-b19f-c64ed0cb0f9e",
        date: "Septembre 2026",
        note: "Soutenabilité, pas statut de faillite.",
      },
      {
        title: "Structure of government debt",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Structure_of_government_debt",
        date: "Fin 2025",
        note: "France 115,7 % ; Italie 136,7 % ; Grèce 145,4 % ; Allemagne 62,8 %. Pas de statut « faillite ».",
      },
    ],
    argumentaire:
      "« La France est en faillite » est très exagéré. Insee 2025 : déficit 5,1 % du PIB, dette 115,7 %. T2 2026 : 119,0 %. Situation dégradée selon le Trésor. Aucune série ne constate une cessation de paiements sous le mot « faillite ».",
  },
  {
    slug: "oqtf-en-48h",
    title: "On peut expulser tous les OQTF en 48 heures",
    themes: ["immigration", "securite"],
    tags: ["oqtf", "éloignement", "intérieur", "dsed"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Eurostat 2024 : environ 453 000 obligations de quitter dans l'UE pour environ 110 000 retours vers un pays tiers. L'exécution n'est pas automatique en 48 heures — même ordre d'idée que l'écart décisions / exécutions DGEF.",
    ],
    argumentaireCourt:
      "« Tous » et « 48 h » sont faux. 2025 : 156 180 mesures d'éloignement prononcées, 24 985 exécutées (réponse ministérielle). Recours, délai de départ, pays tiers : la procédure n'est pas un délai de deux jours.",
    reviewed: "2026-11-26",
    summary: [
      "Une OQTF est une mesure. Son exécution n'est pas automatique en 48 heures.",
      "Réponse du ministère de l'Intérieur à l'Assemblée : 156 180 mesures prononcées en 2025, 24 985 exécutées (forcés, aidés, spontanés).",
      "Le même ministère liste des causes de non-exécution immédiate : recours suspensif, incarcération, délai de départ volontaire, départ non signalé.",
    ],
    figures: [
      { value: "156 180", label: "Mesures prononcées, 2025", detail: "Réponse ministérielle, MI-DGEF-DSED." },
      { value: "24 985", label: "Mesures exécutées, 2025", detail: "Même source. Pas « toutes »." },
      { value: "15 569", label: "Éloignements forcés, 2025", detail: "Sous-ensemble des exécutions." },
      { value: "48 h", label: "Délai du poncif", detail: "Absent des tableaux d'exécution publiés." },
    ],
    facts: [
      {
        heading: "Prononcé et exécuté",
        paragraphs: [
          "Les séries du ministère distinguent mesures prononcées et mesures exécutées. L'écart est structurel, pas une ligne oubliée.",
          "En 2024 : 145 107 prononcées, 21 601 exécutées. En 2025 : 156 180 et 24 985.",
          "La page DGEF sur 2025 détaille aussi un total d'éloignements mis en œuvre avec des conventions de champ parfois corrigées (réadmissions simplifiées). Cette fiche retient les totaux de la réponse parlementaire pour le couple prononcé/exécuté.",
        ],
      },
    ],
    limits: [
      "Le taux d'exécution n'est pas un jugement sur ce qui « devrait » être fait. C'est un écart constaté.",
      "Pays d'origine, laissez-passer consulaires et contentieux ne sont pas dans le seul ratio annuel.",
      "Deux publications du même ministère peuvent présenter des totaux d'éloignements légèrement différents selon le champ. On cite chaque source avec son tableau.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« Tous » et « 48 h » traitent l'éloignement comme un bouton administratif, sans juge, sans pays tiers, sans délai de départ.",
          "Le raccourci transforme un stock de mesures en une opération de week-end.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Les tableaux publient un écart massif entre prononcé et exécuté, et des motifs de report.",
          "Des éloignements ont lieu. Ce n'est pas « tous » en deux jours.",
        ],
      },
    ],
    chart: {
      title: "Mesures d'éloignement : prononcées vs exécutées",
      unit: "nombre",
      note: "Réponse ministérielle, question AN n° 12755. MI-DGEF-DSED.",
      data: [
        { label: "Prononcées 2025", value: 156180 },
        { label: "Exécutées 2025", value: 24985 },
        { label: "Prononcées 2024", value: 145107 },
        { label: "Exécutées 2024", value: 21601 },
      ],
    },
    sources: [
      {
        title: "Immigration law enforcement in the EU: 2024 figures",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20250522-1",
        date: "2024 (mai 2025)",
      },
      {
        title: "Question n° 12755 : non-exécution des OQTF",
        publisher: "Assemblée nationale / ministère de l'Intérieur",
        url: "https://questions.assemblee-nationale.fr/q17/17-12755QE.htm",
        date: "Données 2022–2025",
        note: "Prononcées, exécutées, motifs de report.",
      },
      {
        title: "Éloignements d'étrangers en situation irrégulière en 2025",
        publisher: "DGEF",
        url: "https://www.immigration.interieur.gouv.fr/chiffres-de-limmigration-en-france/eloignements-detrangers-en-situation-irreguliere-en-2025-dynamique-ascendante",
        date: "2025",
        note: "Détail forcés / aidés / spontanés ; corrections de champ.",
      },
    ],
    argumentaire:
      "« On peut expulser tous les OQTF en 48 h » est faux. 2025 : 156 180 mesures prononcées, 24 985 exécutées (ministère de l'Intérieur). Recours, délai de départ et pays tiers figurent dans les motifs de non-exécution immédiate.",
  },
  {
    slug: "sans-papiers-aucun-droit",
    title: "Les sans-papiers n'ont droit à rien",
    themes: ["immigration", "societe"],
    tags: ["ame", "hébergement", "service-public", "école"],
    verdict: "faux",
    solidity: 1,
    international: [
      "FRA (UE) : inventaires d'accès minimaux (soins urgents, école, hébergement d'urgence) pour personnes en séjour irrégulier dans plusieurs États membres. « Aucun droit » n'est pas le constat de ces cadres.",
    ],
    argumentaireCourt:
      "« Droit à rien » est faux. Service-public : AME sous conditions de résidence et de ressources ; soins urgents possibles sans AME ; hébergement d'urgence via le 115 sans condition de régularité rappelée pour l'accès d'urgence.",
    reviewed: "2026-11-26",
    summary: [
      "« Rien » est une formule absolue. Le droit positif ouvre plusieurs accès, sous conditions.",
      "L'aide médicale de l'État (AME) s'adresse aux étrangers en situation irrégulière résidant depuis plus de 3 mois, sous plafond de ressources (10 421 €/an pour une personne seule en métropole, fiche vérifiée le 1er avril 2026).",
      "Sans AME, des soins urgents hospitaliers peuvent être pris en charge. L'hébergement d'urgence (115) est présenté pour les personnes en précarité, y compris sans abri.",
    ],
    figures: [
      { value: "AME", label: "Accès aux soins", detail: "Situation irrégulière, +3 mois, plafond de ressources. Service-public." },
      { value: "10 421 €", label: "Plafond personne seule", detail: "Métropole, ressources sur 12 mois. DOM : 11 599 €." },
      { value: "115", label: "Hébergement d'urgence", detail: "Numéro gratuit 24 h/24. Service-public, solutions d'hébergement." },
      { value: "Pas « rien »", label: "Soins urgents", detail: "Prise en charge possible à l'hôpital sans AME, sous conditions." },
    ],
    facts: [
      {
        heading: "Santé et hébergement",
        paragraphs: [
          "Service-public décrit l'AME : dispense d'avance de frais dans la limite des tarifs de la sécurité sociale, pour les personnes éligibles. Mayotte est hors dispositif.",
          "Ameli confirme le public : situation irrégulière, résidence stable, ressources sous plafond.",
          "La fiche hébergement d'urgence liste CHU, CHRS et le 115. Elle ne pose pas la régularité du séjour comme condition d'appel au Samu social dans le texte cité.",
        ],
      },
    ],
    limits: [
      "Avoir un droit théorique n'est pas obtenir une place chaque nuit. Les refus d'hébergement existent ; ils ne sont pas chiffrés ici.",
      "L'AME n'est pas la PUMa des personnes en situation régulière. Les paniers de soins diffèrent.",
      "Le travail salarié déclaré n'est pas ouvert par ces fiches. « Des droits » n'est pas « tous les droits d'un résident régulier ».",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« Droit à rien » sert à dire que toute aide serait indue, ou à l'inverse que l'État abandonnerait toute personne.",
          "Le mot « rien » évite la liste réelle : AME, soins urgents, urgence sociale.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Les fiches Service-public et Ameli décrivent des droits conditionnels, pas une absence totale.",
          "Conditionnel n'est pas « illimité ». Ce n'est pas « rien » non plus.",
        ],
      },
    ],
    sources: [
      {
        title: "Asylum, migration and borders — FRA",
        publisher: "Agence des droits fondamentaux de l'UE",
        url: "https://fra.europa.eu/en/theme/asylum-migration-borders",
        date: "Cadre",
      },
      {
        title: "Aide médicale de l'État (AME)",
        publisher: "Service-public.fr",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F3079",
        date: "Vérifié le 1er avril 2026",
        note: "Conditions, plafonds, soins urgents.",
      },
      {
        title: "AME : vos démarches",
        publisher: "Ameli",
        url: "https://www.ameli.fr/assure/droits-demarches/situations-particulieres/situation-irreguliere-ame",
        date: "Fiche assurés",
        note: "Public et conditions.",
      },
      {
        title: "Solutions d'hébergement",
        publisher: "Service-public.fr",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2003",
        date: "Vérifié le 6 août 2026",
        note: "115, CHU, CHRS.",
      },
    ],
    argumentaire:
      "« Les sans-papiers n'ont droit à rien » est faux. Service-public : AME sous résidence et ressources ; soins urgents possibles ; 115 pour l'hébergement d'urgence. Des droits conditionnels existent. Ce n'est pas l'absence totale.",
  },
  {
    slug: "hlm-pour-immigres",
    title: "Le logement social, c'est pour les immigrés",
    themes: ["immigration", "societe"],
    tags: ["hlm", "insee", "parc social", "nationalité"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "OCDE / Eurostat : le logement social cible des ressources, pas une nationalité. Une surreprésentation d'immigrés parmi les bas revenus n'équivaut pas à « le HLM est pour les immigrés ».",
    ],
    argumentaireCourt:
      "« C'est pour les immigrés » est très exagéré. Insee, début 2024 : 82,5 % des locataires du parc social ont une personne de référence française ; 17,5 % étrangère. Les ménages étrangers y sont surreprésentés (38,6 %), ils n'en sont pas le public exclusif.",
    reviewed: "2026-11-26",
    summary: [
      "Deux lectures du même tableau se croisent souvent. L'une regarde qui occupe le parc. L'autre regarde où logent les étrangers.",
      "Début 2024, parmi les locataires du parc social, 82,5 % ont une personne de référence française et 17,5 % étrangère.",
      "Parmi les ménages dont la personne de référence est étrangère, 38,6 % sont locataires du parc social, contre 15,1 % pour les ménages français. Surreprésentation n'est pas « le parc est pour ».",
    ],
    figures: [
      { value: "82,5 %", label: "Parc social, personne de réf. française", detail: "Insee, enquête Logement 2023-2024, début 2024." },
      { value: "17,5 %", label: "Parc social, personne de réf. étrangère", detail: "Même tableau." },
      { value: "38,6 %", label: "Ménages étrangers en HLM", detail: "Part des ménages étrangers locataires du social." },
      { value: "15,1 %", label: "Ménages français en HLM", detail: "Même statut d'occupation." },
    ],
    facts: [
      {
        heading: "Deux sens du pourcentage",
        paragraphs: [
          "Insee, statut d'occupation et nationalité : en 2024, le parc social compte une large majorité de ménages à personne de référence française.",
          "La propension à être en HLM est plus forte chez les ménages étrangers. Les deux chiffres sont vrais ensemble. « C'est pour » n'en sort pas.",
          "Étranger n'est pas immigré : un immigré naturalisé est français dans ce tableau. Une autre publication DGEF sur les immigrés en 2022 donne d'autres parts HLM ; cette fiche ne les fusionne pas.",
        ],
      },
    ],
    limits: [
      "La file d'attente, les critères de priorité et le peuplement par commune ne sont pas dans ces deux tableaux.",
      "17,5 % n'est pas négligeable. La fiche écarte « c'est pour », pas « il n'y a aucun écart ».",
      "Mayotte et les communautés hors logement ordinaire sont hors champ de l'enquête Logement citée.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "On prend la surreprésentation des ménages étrangers parmi leurs propres ménages, et on la lit comme si le parc entier leur était réservé.",
          "Le mot « pour » transforme une propension en attribution exclusive.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "82,5 % des locataires du social ont une personne de référence française.",
          "38,6 % des ménages étrangers sont en social : écart réel, pas un monopole du parc.",
        ],
      },
    ],
    chart: {
      title: "Qui occupe le parc social ? (personne de référence)",
      unit: "%",
      note: "Insee, enquêtes Logement, début 2024.",
      data: [
        { label: "Française", value: 82.5 },
        { label: "Étrangère", value: 17.5 },
      ],
    },
    sources: [
      {
        title: "Affordable housing / Housing statistics",
        publisher: "OCDE / Eurostat",
        url: "https://www.oecd.org/en/topics/sub-issues/affordable-housing.html",
        date: "Cadre",
      },
      {
        title: "Statut d'occupation et nationalité",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/9055253",
        date: "Données 2014 et 2024",
        note: "Deux tableaux : propension et composition du parc.",
      },
    ],
    argumentaire:
      "« Le logement social, c'est pour les immigrés » est très exagéré. Insee, début 2024 : 82,5 % des locataires du parc social ont une personne de référence française. Les ménages étrangers y sont plus souvent locataires (38,6 %), ils n'en forment pas l'essentiel.",
  },
  {
    slug: "medecins-numerus-uniquement",
    title: "On manque de médecins à cause du numerus clausus uniquement",
    themes: ["societe"],
    tags: ["drees", "médecins", "numerus", "déserts médicaux"],
    verdict: "partiellement-faux",
    solidity: 3,
    international: [
      "La densité 346 pour 100 000 est française (DREES/Insee, 1er janvier 2025). Pas un classement OCDE dans cette fiche.",
    ],
    argumentaireCourt:
      "Partiellement faux. Le numerus a joué. « Uniquement » est trop catégorique. 237 214 médecins au 1er janv. 2025, densité 346/100 000. La loi de 2019 a remplacé le clausus par un apertus ; la répartition territoriale et les besoins restent des objets distincts (DREES, Sénat).",
    reviewed: "2026-11-26",
    summary: [
      "Le numerus clausus historique a réduit les flux formés pendant des années. Le Sénat le rappelle dans le rapport sur la loi Neuder.",
      "« Uniquement » écarte la répartition géographique, le temps médical, les spécialités et le virage ambulatoire.",
      "Au 1er janvier 2025 : 237 214 médecins, 346 pour 100 000 habitants (Insee d'après DREES). La densité nationale ne dit pas l'accès local (indicateur APL).",
    ],
    figures: [
      { value: "237 214", label: "Médecins en activité", detail: "1er janvier 2025. Insee / DREES." },
      { value: "346", label: "Pour 100 000 habitants", detail: "Densité moyenne nationale. Généralistes 146, spécialistes 200." },
      { value: "2019", label: "Fin du numerus clausus", detail: "Remplacé par un numerus apertus (loi OTSS), puis ajusté en 2025." },
      { value: "APL", label: "Accès local", detail: "Indicateur DREES : offre, demande et distances — pas la seule densité." },
    ],
    facts: [
      {
        heading: "Effectifs et règle de formation",
        paragraphs: [
          "Le numerus clausus, instauré dans les années 1970, a été fortement abaissé puis critiqué pour les tensions démographiques. La loi de 2019 l'a remplacé par un numerus apertus lié aux capacités universitaires et aux besoins.",
          "Le rapport sénatorial de juin 2025 sur la proposition Neuder écrit qu'une hausse d'environ 11 % des admis MMOP a suivi, avec des disparités entre filières et territoires.",
          "La densité nationale coexiste avec des zones sous-dotées. L'APL de la DREES est conçu pour cette adéquation locale.",
        ],
      },
    ],
    limits: [
      "Cette fiche n'ouvre pas le nombre exact d'admis année par année hors du rapport cité.",
      "« Manque » peut viser les généralistes, les délais de rendez-vous ou la charge hospitalière — trois objets.",
      "Former plus n'installe pas automatiquement dans un désert médical.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« Uniquement » fait du numerus la cause unique, et de sa suppression la solution unique.",
          "Le débat local (installation, temps partiel, spécialités) disparaît derrière un seul levier.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Les effectifs nationaux existent. Le numerus a compté dans l'histoire des flux.",
          "L'accès aux soins se mesure aussi localement. Une seule cause ne tient pas toute la phrase.",
        ],
      },
    ],
    sources: [
      {
        title: "Professionnels de santé au 1er janvier 2025",
        publisher: "Insee / DREES",
        url: "https://www.insee.fr/fr/statistiques/2012677",
        date: "1er janvier 2025",
        note: "237 214 médecins, densité 346.",
      },
      {
        title: "Loi Neuder — numerus apertus",
        publisher: "Vie-publique",
        url: "https://www.vie-publique.fr/loi/292250-loi-neuder-numerus-apertus-etudes-de-medecine-27-juin-2025",
        date: "27 juin 2025",
        note: "Priorité aux besoins de territoire.",
      },
      {
        title: "Rapport Sénat sur le numerus apertus",
        publisher: "Sénat",
        url: "https://www.senat.fr/rap/l24-712/l24-7121.pdf",
        date: "10 juin 2025",
        note: "Historique clausus / apertus, +11 % admis.",
      },
      {
        title: "Health at a Glance 2025 — France",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/health-at-a-glance-2025_15a55280-en/france_fea63dd5-en.html",
        date: "2023 / publié 2025",
        note: "≈ 3,9 médecins / 1 000 (= moyenne OCDE). ≠ APL local.",
      },
    ],
    argumentaire:
      "« On manque de médecins à cause du numerus uniquement » est partiellement faux. Le clausus a pesé. Au 1er janvier 2025 : 237 214 médecins (346/100 000). Répartition, spécialités et APL restent d'autres objets. Sources : Insee/DREES, Sénat, Vie-publique.",
  },
  {
    slug: "hopital-public-seffondre",
    title: "L'hôpital public s'effondre",
    themes: ["societe"],
    tags: ["drees", "lits", "effectifs", "hôpital"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "Les séries DREES portent sur les établissements de santé en France. Pas un indice européen d'« effondrement ».",
    ],
    argumentaireCourt:
      "« S'effondre » est très exagéré. Fin 2024 : 367 100 lits (−0,6 % sur un an, −11,1 % depuis 2013) mais places d'hospitalisation partielle en hausse. Effectifs hospitaliers publics encore en hausse en 2024 (+0,6 %).",
    reviewed: "2026-11-26",
    summary: [
      "Des tensions réelles existent : baisse des lits d'hospitalisation complète, réorganisations, charge de travail.",
      "« Effondrement » suggère une disparition des capacités et des personnels. Les séries DREES ne décrivent pas cela.",
      "Fin 2024 : 367 100 lits (−2 300 sur un an). Places en hospitalisation partielle : 91 000 (+2,9 %). Effectifs salariés du public : +0,6 % en 2024.",
    ],
    figures: [
      { value: "367 100", label: "Lits d'hospitalisation complète", detail: "Fin 2024. −0,6 % sur un an. DREES." },
      { value: "−11,1 %", label: "Lits depuis fin 2013", detail: "−45 700 lits. Tendance longue, virage ambulatoire." },
      { value: "91 000", label: "Places d'hospitalisation partielle", detail: "+2,9 % sur un an, +34,2 % depuis 2013." },
      { value: "+0,6 %", label: "Effectifs salariés du public, 2024", detail: "Hausse portée notamment par médecins, internes, infirmiers." },
    ],
    facts: [
      {
        heading: "Lits, places, personnels",
        paragraphs: [
          "La DREES décrit une baisse régulière des lits d'hospitalisation complète et une hausse des alternatives ambulatoires.",
          "Les effectifs salariés hospitaliers, public compris, progressent encore en 2024, après un fort rebond en 2023.",
          "Une baisse de lits n'est pas, à elle seule, un effondrement des soins : une partie est un transfert de mode de prise en charge. Une autre part peut refléter des fermetures contraintes par le personnel.",
        ],
      },
    ],
    limits: [
      "Les files d'attente aux urgences et les fermetures de services de nuit ne sont pas dans ces totaux nationaux de lits.",
      "Effectifs en hausse ne disent pas le ratio patients/soignants ni le turn-over.",
      "Public et privé sont séparés dans plusieurs tableaux. Cette fiche cite le public quand la source le fait.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« S'effondre » agrège grèves, fermetures ponctuelles et baisse de lits en une fin d'institution.",
          "Le mot absolu empêche de lire la hausse des places partielles et des effectifs.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Lits complets en baisse longue. Places partielles et effectifs en hausse récente.",
          "Tension ≠ effondrement au sens des totaux publiés.",
        ],
      },
    ],
    sources: [
      {
        title: "Capacités d'accueil — établissements de santé 2024",
        publisher: "DREES",
        url: "https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2026-07/ES%202026%20-%20Fiche%2002%20-%20Les%20capacit%C3%A9s%20d%E2%80%99accueil%20en%20hospitalisation%20compl%C3%A8te%20et%20partielle.pdf",
        date: "Fin 2024",
        note: "367 100 lits, 91 000 places.",
      },
      {
        title: "Évolutions des effectifs salariés du secteur hospitalier",
        publisher: "DREES",
        url: "https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2026-07/ES%202026%20-%20Fiche%2007%20-%20Les%20%C3%A9volutions%20des%20effectifs%20salari%C3%A9s%20du%20secteur%20hospitalier.pdf",
        date: "2013–2024",
        note: "Public +0,6 % en 2024.",
      },
      {
        title: "Health at a Glance 2025 — France",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/health-at-a-glance-2025_15a55280-en/france_fea63dd5-en.html",
        date: "2023 / publié 2025",
        note: "≈ 5,4 lits / 1 000 vs ≈ 4,2 moyenne OCDE. Densité ≠ urgences.",
      },
    ],
    argumentaire:
      "« L'hôpital public s'effondre » est très exagéré. DREES, fin 2024 : lits complets 367 100 (−0,6 %), places partielles en hausse, effectifs publics encore +0,6 %. Tensions réelles. Pas un effondrement des totaux.",
  },
  {
    slug: "laicite-interdit-religieux-rue",
    title: "La laïcité, c'est l'interdiction du religieux dans l'espace public",
    themes: ["societe"],
    tags: ["laïcité", "1905", "conseil constitutionnel", "neutralité"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Québec / Belgique : laïcité de l'État ou interdiction du voile intégral ne signifient pas l'effacement de tout signe religieux dans la rue. Même logique de distinction que le cadre français (neutralité publique / liberté de conscience).",
    ],
    argumentaireCourt:
      "Faux. laicite.gouv : la laïcité protège la liberté de croire et de manifester ses convictions dans l'espace public, sous réserve de l'ordre public. La neutralité pèse sur l'État et ses agents, pas sur « tout religieux dans la rue ».",
    reviewed: "2026-11-26",
    summary: [
      "La laïcité française organise la neutralité de l'État et la liberté de conscience, pas l'effacement du religieux hors des murs privés.",
      "laicite.gouv.fr : chaque citoyen peut manifester ses convictions par des signes, des manifestations ou des lieux de culte, dans le respect de l'ordre public.",
      "Le Conseil constitutionnel (2013) : neutralité de l'État, aucun culte salarié, respect des croyances, libre exercice des cultes. Des lois sectorielles (école 2004, visage 2010) ne redéfinissent pas la rue entière.",
    ],
    figures: [
      { value: "Art. 1er", label: "Constitution", detail: "République laïque ; respecte toutes les croyances." },
      { value: "1905", label: "Séparation", detail: "Liberté de conscience ; libre exercice des cultes sous réserve de l'ordre public." },
      { value: "État", label: "Neutralité", detail: "Agents et services publics. Pas l'usager dans la rue en règle générale." },
      { value: "2004 / 2010", label: "Lois sectorielles", detail: "École publique ; dissimulation du visage. Pas « tout signe partout »." },
    ],
    facts: [
      {
        heading: "Ce que disent les textes de référence",
        paragraphs: [
          "L'Observatoire / site laicite.gouv distingue trois piliers : liberté religieuse, pluralisme, neutralité de l'État. Il écrit explicitement que le port de signes dans l'espace public relève de la liberté, sous réserve de l'ordre public.",
          "La décision 2012-297 QPC du Conseil constitutionnel résume la laïcité : neutralité, pas de culte salarié, égalité, libre exercice.",
          "L'article 28 de la loi de 1905 vise les signes apposés par la puissance publique sur des emplacements publics — pas le foulard d'un passant.",
        ],
      },
    ],
    limits: [
      "Des restrictions existent (école, agents, entreprises dans certains cas, visage intégral). Cette fiche dit qu'elles ne sont pas « la laïcité = rue sans religion ».",
      "Alsace-Moselle a un régime dérogatoire. Il n'est pas développé ici.",
      "L'ordre public peut limiter une manifestation. Ce n'est pas une interdiction de principe du religieux.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "On étend la neutralité des agents publics à tous les citoyens dans la rue.",
          "On confond laïcité et invisibilisation du religieux.",
        ],
      },
      {
        label: "Ce que tiennent les textes",
        paragraphs: [
          "Liberté de manifester ses convictions + neutralité de l'État.",
          "Interdictions sectorielles ≠ définition générale de l'espace public.",
        ],
      },
    ],
    sources: [
      {
        title: "Laïcité de l'État (Québec) / CEDH signes religieux",
        publisher: "Gouvernement du Québec / CEDH",
        url: "https://www.quebec.ca/gouvernement/systeme-politique/laicite-etat",
        date: "Cadre",
      },
      {
        title: "Qu'est-ce que la laïcité ?",
        publisher: "laicite.gouv.fr",
        url: "https://www.laicite.gouv.fr/quest-ce-que-laicite",
        date: "Page institutionnelle",
        note: "Trois piliers ; signes dans l'espace public.",
      },
      {
        title: "Comment la Constitution protège-t-elle la laïcité ?",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/la-constitution/comment-la-constitution-protege-t-elle-la-laicite",
        date: "Décision 2012-297 QPC",
        note: "Neutralité, libre exercice.",
      },
    ],
    argumentaire:
      "« La laïcité, c'est l'interdiction du religieux dans l'espace public » est faux. laicite.gouv et le Conseil constitutionnel : liberté de manifester ses convictions, neutralité de l'État. Des lois sectorielles existent. Elles ne redéfinissent pas toute la rue.",
  },
  {
    slug: "securite-mieux-ou-pire-30-ans",
    title: "On est beaucoup moins en sécurité qu'il y a trente ans",
    themes: ["securite"],
    tags: ["ssmsi", "homicides", "série longue", "victimation"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "Les homicides cités sont ceux enregistrés en France par le SSMSI. Comparaisons internationales hors fiche.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). SSMSI : 980 victimes d'homicide en 2024 (−2 %). Le service met en garde contre les comparaisons directes de longues séries avant 2016. « Beaucoup moins en sécurité » mélange faits, sentiments et infractions hétérogènes.",
    reviewed: "2026-11-26",
    summary: [
      "La sécurité n'est pas un indicateur unique. Homicides, vols, violences sexuelles et sentiment d'insécurité bougent différemment.",
      "SSMSI, 2024 : 980 victimes d'homicide (−2 %), première baisse depuis 2020 ; tentatives d'homicide +7 %.",
      "Le SSMSI déconseille de comparer directement certaines séries longues pré-2016. Une phrase « depuis trente ans » qui ignore cet avertissement dépasse la mesure.",
    ],
    figures: [
      { value: "980", label: "Victimes d'homicide, 2024", detail: "SSMSI, première photographie / bilan. −2 %." },
      { value: "+7 %", label: "Tentatives d'homicide, 2024", detail: "Hausse qui ralentit par rapport aux années précédentes." },
      { value: "2016+", label: "Série fiabilisée", detail: "Le SSMSI consolide surtout depuis 2016 pour plusieurs indicateurs." },
      { value: "Plusieurs objets", label: "« Sécurité »", detail: "Faits enregistrés ≠ victimation ≠ sentiment." },
    ],
    facts: [
      {
        heading: "Ce qui est mesuré — et ce qui ne l'est pas d'un seul trait",
        paragraphs: [
          "Le bilan 2024 du SSMSI montre des évolutions contrastées : certaines violences ralentissent, d'autres continuent de monter.",
          "Des publications secondaires évoquent une baisse du taux d'homicides sur très longue période. Le SSMSI lui-même souligne les ruptures de série et les risques de doublons avant certaines dates.",
          "Cette fiche ne tranche pas « plus sûr » ou « moins sûr » sur trente ans avec un seul chiffre. Elle dit que l'absolu « beaucoup moins » n'est pas une ligne du tableau.",
        ],
      },
    ],
    limits: [
      "Le sentiment d'insécurité est une autre série (enquête VRS). Il peut monter quand un fait baisse.",
      "Les cambriolages, les vols violents et les violences intrafamiliales ne sont pas résumés ici.",
      "Outre-mer et attentats entrent dans certains totaux d'homicides selon les années.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "On agrège faits divers, sentiment et une infractions en hausse pour conclure à un basculement civilisé.",
          "« Trente ans » donne l'autorité d'une tendance sans la série homogène.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Des indicateurs récents sont publiés, contrastés.",
          "La comparaison trentenaire robuste n'est pas un bouton unique du SSMSI.",
        ],
      },
    ],
    sources: [
      {
        title: "Insécurité et délinquance en 2024 — première photographie",
        publisher: "SSMSI",
        url: "https://statistiques.interieur.gouv.fr/ssmsi/files/ssmsi/2025-01/Ins%C3%A9curit%C3%A9_et_d%C3%A9linquance_en_2024_Une_premi%C3%A8re_photographie.pdf",
        date: "2024",
        note: "980 homicides, tentatives +7 %.",
      },
      {
        title: "Crime statistics",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Crime_statistics",
        date: "Série 2008–2024",
        note: "Homicides enregistrés ICCS ; comparaisons entre États à manier avec prudence.",
      },
    ],
    argumentaire:
      "« On est beaucoup moins en sécurité qu'il y a trente ans » est partiellement vrai (trop absolu). SSMSI 2024 : 980 homicides (−2 %), tentatives +7 %, bilans contrastés. Les séries longues avant 2016 sont fragiles. « Sécurité » n'est pas un seul chiffre.",
  },
  {
    slug: "frontieres-grandes-ouvertes",
    title: "Les frontières sont grandes ouvertes",
    themes: ["immigration"],
    tags: ["frontières", "oqtf", "contrôles", "schengen"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "Schengen et les contrôles aux frontières intérieures temporaires sont un cadre européen. Cette fiche s'appuie sur les éloignements français.",
    ],
    argumentaireCourt:
      "Trop catégorique. Des contrôles, des refus et des éloignements existent (21 601 éloignements en 2024, 23 549 en 2025 selon DGEF). « Grandes ouvertes » nie ces flux. Cela ne dit pas que toute entrée irrégulière est empêchée.",
    reviewed: "2026-11-26",
    summary: [
      "« Grandes ouvertes » est une image, pas un indicateur de porosité publié.",
      "La DGEF publie des éloignements et des sorties du territoire en hausse récente. Ce n'est pas une frontière sans filtre.",
      "Schengen libre circulation intérieure n'est pas l'absence de politique migratoire aux frontières extérieures ou de rétablissements temporaires.",
    ],
    figures: [
      { value: "23 549", label: "Éloignements 2025 (DGEF)", detail: "Forcés + aidés + spontanés. Champ métropole, majeurs." },
      { value: "21 601", label: "Éloignements 2024", detail: "Série DGEF / réponses ministérielles proches." },
      { value: "Pas 0", label: "Contrôles et mesures", detail: "Des décisions d'éloignement sont prononcées chaque année par dizaines de milliers." },
      { value: "Image", label: "« Grandes ouvertes »", detail: "Aucune série ne publie cet état." },
    ],
    facts: [
      {
        heading: "Ce qui contredit l'absolu",
        paragraphs: [
          "Des mesures d'éloignement sont prononcées et une partie est exécutée. L'écart d'exécution est un autre débat (voir fiche OQTF).",
          "Dire que toute frontière est étanche serait aussi faux. Cette fiche écarte seulement « grandes ouvertes » comme description.",
        ],
      },
    ],
    limits: [
      "Le nombre d'entrées irrégulières non détectées n'est pas un stock officiel unique dans les pages ouvertes ici.",
      "Frontière extérieure Schengen et contrôles intérieurs sont deux objets.",
      "Asile, visas et titres de séjour légaux ne sont pas « ouverture » au sens du slogan.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "L'image d'une porte sans serrure sert à conclure avant les chiffres d'éloignement et de contrôle.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Des éloignements et des mesures existent. La porosité complète n'est pas le tableau.",
          "L'efficacité du contrôle reste un angle mort mesurable autrement.",
        ],
      },
    ],
    sources: [
      {
        title: "Éloignements 2025",
        publisher: "DGEF",
        url: "https://www.immigration.interieur.gouv.fr/chiffres-de-limmigration-en-france/eloignements-detrangers-en-situation-irreguliere-en-2025-dynamique-ascendante",
        date: "2025",
        note: "23 549 éloignements.",
      },
      {
        title: "Irregular border crossings into EU drop sharply in 2024",
        publisher: "Frontex",
        url: "https://www.frontex.europa.eu/media-centre/news/news-release/irregular-border-crossings-into-eu-drop-sharply-in-2024-oqpweX",
        date: "2024 / janv. 2025",
        note: "≈ 239 000 détections (−38 %). Flux comptés, pas « frontières grandes ouvertes ».",
      },
      {
        title: "First-time asylum applications down 13% in 2024",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20250320-1",
        date: "2024 / publié 2025",
        note: "≈ 912 000 premières demandes UE ; France ≈ 130 900.",
      },
    ],
    argumentaire:
      "« Les frontières sont grandes ouvertes » est trop catégorique. Des éloignements sont mis en œuvre chaque année (DGEF). Ce n'est pas une étanchéité parfaite. Ce n'est pas une porte sans contrôle non plus.",
  },
  {
    slug: "construire-fait-baisser-loyers",
    title: "Construire plus fait forcément baisser les loyers",
    themes: ["economie"],
    tags: ["logement", "offre", "loyers", "causalité"],
    verdict: "partiellement-vrai",
    solidity: 4,
    international: [
      "L'effet de l'offre sur les loyers est débattu dans la littérature économique internationale. Aucune série française unique ne clôt « forcément ».",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). Débat ouvert (solidité 4). Davantage d'offre peut peser sur les prix dans certains marchés. Localisation, type de bien, demande et régulation empêchent le « forcément ».",
    reviewed: "2026-11-26",
    summary: [
      "« Forcément » est une loi mécanique. Le marché du logement n'en publie pas une sous cette forme.",
      "Construire augmente le stock. Le loyer dépend aussi de la demande, du crédit, de la localisation et du type de bien (social, intermédiaire, libre).",
      "Sans une série causale nationale unique qui isole la construction, la phrase reste trop absolue. Le débat de fond reste ouvert.",
    ],
    figures: [
      { value: "Forcément", label: "Le mot en trop", detail: "Aucune publication primaire ouverte ici n'écrit cette loi." },
      { value: "Plusieurs leviers", label: "Loyer", detail: "Offre, demande, taux, normes, aides." },
      { value: "Local", label: "Le marché", detail: "Une livraison à Limoges ne fixe pas le loyer parisien." },
      { value: "Niveau 4", label: "Solidité", detail: "Débattu : les définitions et canaux ne tranchent pas l'absolu." },
    ],
    facts: [
      {
        heading: "Pourquoi la fiche ne tranche pas « oui » ou « non »",
        paragraphs: [
          "Augmenter l'offre est un canal classique retenu par beaucoup d'analyses. Ce n'est pas une garantie toutes choses égales, partout, tout de suite.",
          "Cette fiche n'ouvre pas un modèle économétrique particulier. Elle refuse le slogan.",
        ],
      },
    ],
    limits: [
      "Des études locales étrangères montrent des baisses liées à l'offre. Elles ne sont pas transposées ici en loi française.",
      "Le logement social et le libre ne se substituent pas automatiquement.",
    ],
    lectures: [
      {
        label: "Vision offre",
        paragraphs: [
          "Elle retient que sans nouveaux logements, la demande pousse les loyers. Construire est alors nécessaire, même si ce n'est pas suffisant.",
        ],
      },
      {
        label: "Vision demande et structure",
        paragraphs: [
          "Elle retient que construire loin des emplois, ou sans maîtrise du foncier et de la location courte, peut ne pas faire baisser le loyer du segment tendu.",
        ],
      },
    ],
    sources: [
      {
        title: "Nombre de logements autorisés — France métropolitaine",
        publisher: "Insee / SDES Sitadel",
        url: "https://www.insee.fr/fr/statistiques/serie/001718162",
        date: "Série en date réelle",
        note: "L'offre autorisée se mesure. Le « forcément » sur les loyers n'y figure pas.",
      },
      {
        title: "How responsive are housing markets in the OECD?",
        publisher: "OCDE",
        url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2019/12/how-responsive-are-housing-markets-in-the-oecd-national-level-estimates_da55ee7c/4777e29a-en.pdf",
        date: "2019",
        note: "Élasticité de l'offre française significativement < 1 : construire aide, « forcément » non.",
      },
    ],
    argumentaire:
      "« Construire plus fait forcément baisser les loyers » est partiellement vrai (trop absolu). L'offre compte. Le forcément, non. Marchés locaux, types de biens et demande restent ouverts. Solidité 4.",
  },
  {
    slug: "sans-euro-mieux",
    title: "Sans l'euro, la France irait mieux",
    themes: ["economie"],
    tags: ["euro", "monnaie", "contreFactuel", "ue"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Le contreFactuel « sans euro » n'est pas un tableau Eurostat. Les pays hors zone euro ne sont pas un groupe de contrôle unique.",
    ],
    argumentaireCourt:
      "Non établi — jugement de trajectoire. Aucune série ne publie le PIB français « s'il n'y avait pas eu l'euro ». Avantages (stabilité, taux) et coûts (ajustement de change) restent deux lectures.",
    reviewed: "2026-11-26",
    summary: [
      "« Irrait mieux » est un contreFactuel. Il n'a pas de ligne dans les comptes nationaux.",
      "On peut comparer la France à des pays hors euro : ce n'est pas la France sans euro, toutes choses égales.",
      "Les deux visions (souveraineté monétaire vs stabilité de la zone) restent face à face. Le site n'en choisit pas une.",
    ],
    figures: [
      { value: "ContreFactuel", label: "Pas de série", detail: "Aucun PIB alternatif officiel « France sans euro »." },
      { value: "Deux lectures", label: "Change vs stabilité", detail: "Dévaluation possible d'un côté ; ancrage et taux de l'autre." },
      { value: "Niveau 5", label: "Jugement de trajectoire", detail: "Les faits ne confirment ni n'infirment la formule." },
    ],
    facts: [
      {
        heading: "Ce qui n'est pas mesuré",
        paragraphs: [
          "Les comptes publient le PIB, l'inflation, les taux sous l'euro. Ils ne publient pas la trajectoire absente.",
          "Des travaux d'économistes existent des deux côtés. Cette fiche ne les départage pas par un badge « vrai » ou « faux ».",
        ],
      },
    ],
    limits: [
      "Comparer la Suède ou le Danemark à la France mélange d'autres institutions.",
      "« Mieux » peut viser l'emploi, l'industrie ou le pouvoir d'achat — trois critères.",
    ],
    lectures: [
      {
        label: "Vision de la monnaie nationale",
        paragraphs: [
          "Elle retient qu'un taux de change flexible aurait amorti certains chocs et soutenu l'industrie exportatrice.",
          "Elle ne dispose pas du PIB français alternatif officiel.",
        ],
      },
      {
        label: "Vision de la monnaie unique",
        paragraphs: [
          "Elle retient la baisse des taux, l'absence de crise de change interne et l'intégration financière.",
          "Elle ne prouve pas non plus le scénario « sans euro ».",
        ],
      },
    ],
    sources: [
      {
        title: "Compte des administrations publiques / zone euro — cadre statistique",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8997691",
        date: "Comptes nationaux",
        note: "Décrit la France dans l'euro. Ne publie pas le contrefactuel « sans euro ».",
      },
      {
        title: "Structure of government debt",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Structure_of_government_debt",
        date: "Fin 2025",
        note: "Danemark ≈ 27 %, Suède ≈ 35 %, France 115,7 % — voisins hors euro ≠ France sans euro.",
      },
    ],
    argumentaire:
      "« Sans l'euro, la France irait mieux » est non établi. Aucun compte ne publie ce contrefactuel. Deux lectures restent ouvertes. Niveau 5.",
  },
  {
    slug: "pib-reponse-a-tout",
    title: "Le PIB, c'est la réponse à tout : quand il monte, le pays va mieux",
    themes: ["economie", "societe"],
    tags: ["pib", "travail domestique", "stiglitz", "emploi du temps", "bien-être"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "La commission Stiglitz-Sen-Fitoussi (2009) et l'OCDE (« Beyond GDP ») formulent la même limite : le PIB mesure surtout la production marchande, pas le bien-être. Les comptes satellites de production domestique existent dans plusieurs pays ; les chiffres d'heures cités ici sont français (Insee, 2010).",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). Le PIB mesure la production marchande. Insee, 2010 : 43 à 77 Md d'heures de travail domestique non rémunéré — au moins autant que le travail rémunéré. Valorisation intermédiaire ≈ 33 % du PIB. Ce temps productif n'entre pas dans le PIB.",
    reviewed: "2026-11-26",
    summary: [
      "Le PIB est un compte de production (surtout marchande). L'utiliser comme thermomètre unique du « pays qui va mieux » dépasse ce qu'il mesure.",
      "Insee Première n° 1423 : en 2010, le travail domestique représente 42 à 77 milliards d'heures selon le périmètre — soit 110 % à 201 % du temps de travail rémunéré. Cuisine, ménage, courses, soins : productifs, non payés, déléguables.",
      "Une valorisation intermédiaire situe ce travail autour de 33 % du PIB. Le rapport Stiglitz demande d'élargir les indicateurs aux activités non marchandes, sans remplacer le PIB pour la gestion de l'activité.",
    ],
    figures: [
      {
        value: "≈ 61 Md h",
        label: "Travail domestique, périmètre intermédiaire",
        detail: "Insee, enquête Emploi du temps 2010. Périmètre restreint : 42 Md h ; extensif : 77 Md h.",
      },
      {
        value: "159 %",
        label: "Du temps de travail rémunéré",
        detail: "Périmètre intermédiaire. Restreint : 110 %. Extensif : 201 %. Même source.",
      },
      {
        value: "≈ 33 %",
        label: "Du PIB (valorisation intermédiaire)",
        detail: "Insee Première n° 1423. Compte satellite : ordres de grandeur selon salaire imputé et périmètre.",
      },
      {
        value: "Hors PIB",
        label: "Frontière de production",
        detail: "Les services autoconsommés des ménages ne sont pas dans le PIB standard (SEC).",
      },
    ],
    facts: [
      {
        heading: "Ce que le PIB compte — et ce qu'il laisse dehors",
        paragraphs: [
          "L'Insee définit le PIB comme la somme des valeurs ajoutées des unités productrices résidentes. La convention des comptes nationaux (SEC) exclut la plupart des services produits par les ménages pour eux-mêmes : repas cuisinés chez soi, ménage, garde d'enfants non salariée.",
          "Si la même heure est payée à une assistante maternelle ou une femme de ménage, elle entre dans le PIB. Faite sans salaire par un conjoint ou un parent, elle n'y entre pas. Le pays n'a pas « moins produit » au sens du bien-être matériel ; le compte a changé de frontière.",
          "Insee Première n° 1423 (2012) : trois périmètres du travail domestique. Au niveau macro, 42 à 77 milliards d'heures en 2010, contre 38 milliards d'heures de travail rémunéré. Au minimum, autant que le travail payé ; au maximum, le double.",
        ],
      },
      {
        heading: "Valoriser sans confondre avec le PIB officiel",
        paragraphs: [
          "Pour comparer au PIB, l'Insee impute un prix fictif (Smic, ou salaire d'un substitut spécialisé). Sur une valorisation intermédiaire, l'ordre de grandeur retenu dans la Première est d'environ 33 % du PIB.",
          "Le dossier Économie française et le document de travail G2013/14 détaillent un compte satellite des ménages : production domestique de l'ordre de 959 à 1 639 Md€ en 2010 selon le périmètre. Ce sont des comptes complémentaires, pas une révision du PIB publié.",
          "La commission Stiglitz-Sen-Fitoussi (rapport français sur insee.fr) écrit que confondre PIB et bien-être économique donne des indications trompeuses. Recommandation n° 5 : élargir les indicateurs de revenus aux activités non marchandes. Elle ne dit pas d'abandonner le PIB pour piloter l'activité.",
        ],
      },
    ],
    limits: [
      "Les heures datent de l'enquête Emploi du temps 2010. Une enquête plus récente changerait les totaux ; la frontière de production, elle, reste hors PIB standard.",
      "Le partage femmes/hommes du temps domestique est massif dans l'enquête ; cette fiche porte sur l'omission macro, pas sur un taux d'écart détaillé ici.",
      "Externalités environnementales, inégalités et santé mentale sont d'autres angles morts du PIB — d'autres objets que le seul travail domestique.",
      "Valoriser au Smic ou au salaire spécialisé change le montant. L'Insee publie la sensibilité ; on ne fige pas un seul euro comme « le » PIB caché.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« Quand le PIB monte, le pays va mieux » traite un compte de production marchande comme un bilan de vie.",
          "Le raccourci rend invisible le travail non payé : une personne au foyer qui produit des services réels « disparaît » du thermomètre, alors qu'une heure salariée pour la même tâche le fait monter.",
          "On en déduit ensuite productivité, réussite nationale ou échec politique à partir d'un seul agrégat.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Le PIB reste l'outil standard pour suivre l'activité marchande, l'emploi rémunéré et beaucoup de ratios de finances publiques.",
          "L'Insee et Stiglitz documentent l'écart : dizaines de milliards d'heures domestiques, valorisation de l'ordre du tiers du PIB, hors frontière officielle.",
          "Compléter n'est pas supprimer. Le poncif tombe sur le « réponse à tout », pas sur l'utilité du compte.",
        ],
      },
    ],
    chart: {
      title: "Heures de travail : rémunéré vs domestique (France, 2010)",
      unit: "milliards d'heures",
      note: "Insee Première n° 1423. Travail rémunéré : 38 Md h (comptabilité nationale). Domestique : trois périmètres Emploi du temps.",
      data: [
        { label: "Rémunéré", value: 38 },
        { label: "Domestique restreint", value: 42 },
        { label: "Domestique intermédiaire", value: 61 },
        { label: "Domestique extensif", value: 77 },
      ],
    },
    sources: [
      {
        title: "Le travail domestique : 60 milliards d'heures en 2010",
        publisher: "Insee Première n° 1423",
        url: "https://www.insee.fr/fr/statistiques/2123967",
        date: "2012 (données 2010)",
        note: "Heures, ratios au travail rémunéré, valorisation ≈ 33 % du PIB.",
      },
      {
        title: "Households Satellite Account for France in 2010",
        publisher: "Insee, document de travail G2013/14",
        url: "https://www.insee.fr/fr/statistiques/1381046",
        date: "2013",
        note: "Compte satellite, effets sur PIB / revenu / consommation.",
      },
      {
        title: "La production domestique",
        publisher: "Insee, Économie française",
        url: "https://www.insee.fr/fr/statistiques/fichier/1372837/ecofra13e_d3_maison.pdf",
        date: "Données 2010",
        note: "959 / 1 231 / 1 639 Md€ selon périmètre.",
      },
      {
        title: "Rapport Stiglitz-Sen-Fitoussi",
        publisher: "Commission / Insee",
        url: "https://www.insee.fr/fr/statistiques/fichier/2550927/stiglitz-rapport-francais.pdf",
        date: "2009",
        note: "PIB ≠ bien-être ; élargir aux activités non marchandes.",
      },
    ],
    argumentaire:
      "« Le PIB, c'est la réponse à tout » est partiellement vrai (trop absolu). Le PIB mesure surtout la production marchande. Insee, 2010 : 42 à 77 milliards d'heures de travail domestique non rémunéré — au moins autant que le travail payé ; ≈ 33 % du PIB en valorisation intermédiaire. Stiglitz : ne pas confondre production et bien-être. Sources : Insee Première 1423, compte satellite, rapport Stiglitz.",
  },
  {
    slug: "geler-tous-les-prix-regle-pouvoir-achat",
    title: "On peut geler tous les prix, et ça règle le pouvoir d'achat",
    themes: ["economie", "fiscalite"],
    tags: ["inflation", "prix", "bouclier tarifaire", "cour des comptes", "insee"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "Les gels et plafonnements de prix observés en France ont porté sur l'énergie et certains dispositifs ciblés, pas sur « tous les prix ». L'Insee et la Cour des comptes chiffrent un amortissement réel, mais partiel et coûteux.",
    ],
    argumentaireCourt:
      "Trop catégorique. Un gel ciblé peut freiner une hausse : Insee, le bouclier énergie a abaissé l'inflation de 3,1 points entre T2 2021 et T2 2022. Mais ce n'est ni « tous les prix », ni un remède complet au pouvoir d'achat. Cour des comptes : coût brut près de 72 Md€ sur 2021-2024.",
    reviewed: "2026-11-29",
    summary: [
      "Un État peut bloquer ou plafonner certains prix, ou compenser leur hausse. Dire qu'on peut geler « tous les prix » comme solution générale dépasse ce que les dispositifs observés montrent.",
      "En France, le gel du gaz, le plafonnement de l'électricité et la remise carburant ont réellement réduit l'inflation mesurée sur la période 2021-2022. Ce n'est donc pas « totalement impossible » ni « sans effet ».",
      "Mais ces mesures ne couvrent pas toute l'économie, déplacent une partie du choc vers les finances publiques, et ne « règlent » pas à elles seules le pouvoir d'achat. La Cour des comptes insiste aussi sur la nécessité de garder un signal-prix, surtout sur l'énergie.",
    ],
    figures: [
      {
        value: "-3,1 pts",
        label: "Inflation évitée",
        detail: "Insee : effet du bouclier énergétique entre T2 2021 et T2 2022.",
      },
      {
        value: "47 %",
        label: "Hausse de gaz évitée",
        detail: "Tarifs réglementés gelés entre oct. 2021 et juin 2022, selon l'Insee.",
      },
      {
        value: "4 %",
        label: "Hausse d'électricité plafonnée",
        detail: "Août 2021 → fév. 2022, contre 35,4 % TTC dans la formule CRE.",
      },
      {
        value: "≈ 72 Md€",
        label: "Coût brut État",
        detail: "Cour des comptes, mesures énergie 2021-2024.",
      },
    ],
    facts: [
      {
        heading: "Ce qu'un gel ou un bouclier peut faire",
        paragraphs: [
          "L'Insee a mesuré l'effet des mesures françaises sur l'énergie : entre le deuxième trimestre 2021 et le deuxième trimestre 2022, la hausse des prix de l'énergie a ajouté 3,1 points d'inflation ; sans bouclier, l'inflation aurait été plus élevée de 3,1 points.",
          "Le gel des tarifs réglementés du gaz à leur niveau d'octobre 2021 a évité une hausse de 47 % entre octobre 2021 et juin 2022. Le plafonnement de l'électricité à 4 % TTC en février 2022 a remplacé une hausse de 35,4 % TTC issue de la formule usuelle. La remise carburant a limité la hausse à 34 % au lieu de 46 % sur la période retenue par l'Insee.",
          "Donc oui : un gel ciblé ou un plafonnement peut freiner temporairement certains prix et amortir un choc.",
        ],
      },
      {
        heading: "Pourquoi « tous les prix » et « ça règle » ne tiennent pas",
        paragraphs: [
          "Les dispositifs observés n'ont pas gelé toute l'économie. Ils ont surtout porté sur l'énergie, avec des règles différentes selon les tarifs réglementés, les contrats de marché, les ménages et les entreprises.",
          "La Cour des comptes estime le coût brut de l'ensemble des mesures adoptées depuis l'automne 2021 à près de 72 Md€ pour l'État, avec un besoin de financement net d'environ 36 Md€ sur 2021-2024 après divers retours de recettes. Le prix payé par le consommateur baisse alors en partie parce qu'une autre caisse prend le choc.",
          "La Cour souligne aussi qu'un prix trop écrasé brouille le signal-prix et peut décourager la sobriété ou le ciblage des aides. Un gel peut donc protéger, mais pas « régler » à lui seul la question du pouvoir d'achat dans une économie entière.",
        ],
      },
    ],
    limits: [
      "Cette fiche parle des prix administrés ou compensés en France, surtout sur l'énergie. Elle ne modélise pas un gel général de toute la structure des prix.",
      "Le pouvoir d'achat dépend aussi des salaires, des impôts, des transferts et du logement.",
      "Un gel temporaire peut être politiquement utile en crise ; la fiche conteste le « tous les prix » et le « ça règle ».",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Le slogan suppose qu'un gouvernement peut neutraliser l'inflation par simple décret, partout et durablement.",
          "Il transforme un amortisseur ciblé et coûteux en solution universelle au pouvoir d'achat.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Les prix peuvent être plafonnés ou compensés sur certains postes. L'effet existe et se mesure.",
          "Mais il est partiel, budgétairement coûteux, et ne remplace ni les revenus ni les arbitrages sur la structure des prix.",
        ],
      },
    ],
    sources: [
      {
        title: "La flambée des prix de l'énergie : un effet sur l'inflation réduit de moitié par le bouclier tarifaire",
        publisher: "Insee Analyses n° 75",
        url: "https://www.insee.fr/fr/statistiques/6524161",
        date: "2022",
        note: "Effet du bouclier sur l'inflation, gaz, électricité et carburants.",
      },
      {
        title: "Les mesures exceptionnelles de lutte contre la hausse des prix de l'énergie",
        publisher: "Cour des comptes",
        url: "https://www.vie-publique.fr/files/rapport/pdf/293446.pdf",
        date: "2024",
        note: "Coût brut proche de 72 Md€ sur 2021-2024 ; coût net élevé ; importance du signal-prix.",
      },
      {
        title: "Inflation : les causes de la soudaine hausse des prix",
        publisher: "Vie publique",
        url: "https://www.vie-publique.fr/eclairage/286182-inflation-les-causes-de-la-soudaine-hausse-des-prix",
        date: "mise à jour 2024",
        note: "Le bouclier contient certains prix mais pèse sur les finances publiques.",
      },
      {
        title: "Credibility Effects of Price Controls in Disinflation Programs",
        publisher: "FMI",
        url: "https://www.imf.org/en/publications/wp/issues/2016/12/30/credibility-effects-of-price-controls-in-disinflation-programs-833",
        date: "1992 / archive FMI",
        note: "Contrôles de prix : chute immédiate possible ; sans ancrage macro, l'inflation repart souvent.",
      },
    ],
    argumentaire:
      "« On peut geler tous les prix, et ça règle le pouvoir d'achat » est trop catégorique. Les gels et plafonnements ciblés peuvent freiner certains prix : l'Insee chiffre à 3,1 points l'inflation évitée par le bouclier énergétique entre T2 2021 et T2 2022. Mais ce ne sont ni tous les prix, ni une solution complète : la Cour des comptes évalue le coût brut des mesures énergie à près de 72 Md€ sur 2021-2024 et insiste sur la nécessité de conserver un signal-prix. Sources : Insee, Cour des comptes, Vie publique.",
  },
  {
    slug: "banques-creent-argent-a-partir-de-rien",
    title: "Les banques créent l'argent à partir de rien, donc l'argent ne vaut rien",
    themes: ["economie"],
    tags: ["banques", "monnaie", "banque de france", "bce", "crédit"],
    verdict: "partiellement-faux",
    solidity: 2,
    international: [
      "Banque de France et BCE décrivent la même architecture : la majeure partie de la monnaie utilisée au quotidien est de la monnaie bancaire créée avec le crédit, mais encadrée par les bilans bancaires, la réglementation et la banque centrale.",
    ],
    argumentaireCourt:
      "Partiellement faux. Oui : les banques créent de la monnaie scripturale en accordant du crédit, « les crédits font les dépôts ». Non : cela ne veut pas dire que l'euro « ne vaut rien ». Banque de France / BCE : création limitée par solvabilité, fonds propres, liquidité et politique monétaire.",
    reviewed: "2026-11-29",
    summary: [
      "Le début de la phrase touche un vrai mécanisme : quand une banque accorde un crédit, elle crédite le compte de l'emprunteur et crée de la monnaie scripturale.",
      "Mais « à partir de rien » écrase le reste du bilan, des garanties, des contraintes prudentielles, du refinancement et de la convertibilité avec la monnaie de banque centrale.",
      "La conclusion « donc l'argent ne vaut rien » ne suit pas. La valeur de la monnaie dépend de la confiance, de son pouvoir d'achat, de sa convertibilité et de la stabilité des prix, pas du seul fait qu'une partie de la monnaie soit bancaire.",
    ],
    figures: [
      {
        value: "> 90 %",
        label: "Monnaie scripturale",
        detail: "Banque de France : part de la monnaie en circulation dans la zone euro.",
      },
      {
        value: "Crédit = dépôt",
        label: "Création monétaire",
        detail: "Banque de France : « les crédits font les dépôts ».",
      },
      {
        value: "Remboursement",
        label: "Destruction monétaire",
        detail: "Le remboursement d'un crédit détruit la monnaie correspondante.",
      },
      {
        value: "Limites",
        label: "Pas illimité",
        detail: "Solvabilité, fonds propres, liquidité, réserves, refinancement.",
      },
    ],
    facts: [
      {
        heading: "Ce que les banques créent vraiment",
        paragraphs: [
          "La Banque de France rappelle que la monnaie existe sous forme fiduciaire (billets, pièces) et scripturale (écritures sur les comptes). La monnaie scripturale représente plus de 90 % de la monnaie en circulation dans la zone euro.",
          "Quand une banque commerciale accorde un crédit, le montant est inscrit sur le compte de l'emprunteur : de la monnaie est ainsi créée. C'est pour cela que la Banque de France résume le mécanisme par la formule « les crédits font les dépôts ».",
          "À l'inverse, quand le crédit est remboursé, la monnaie correspondante est détruite. La masse monétaire dépend donc d'un processus de création et de destruction, pas d'un tas fixe de pièces qu'on se transmettrait seulement.",
        ],
      },
      {
        heading: "Pourquoi « donc l'argent ne vaut rien » est faux",
        paragraphs: [
          "La création monétaire bancaire n'est pas illimitée. La Banque de France cite la demande de crédit solvable, les exigences de fonds propres, les exigences de liquidité, les réserves obligatoires et le besoin de refinancement comme limites au pouvoir de création des banques.",
          "La BCE rappelle que la monnaie bancaire et la monnaie de banque centrale doivent être vues comme équivalentes dans la pratique, grâce à la convertibilité et à l'architecture du système monétaire. Une banque ne peut fournir ses services durablement sans réserves suffisantes ni confiance.",
          "Dire que l'argent « ne vaut rien » confond le mode de création d'une monnaie avec sa valeur. Une monnaie peut être majoritairement scripturale et conserver une valeur stable si la confiance et la stabilité des prix sont préservées ; c'est précisément l'objet de la politique monétaire.",
        ],
      },
    ],
    limits: [
      "La fiche porte sur la monnaie bancaire moderne, pas sur l'or, les crypto-actifs ou les épisodes d'hyperinflation.",
      "Elle n'affirme pas que toute création monétaire est neutre : elle conteste le saut logique vers « donc l'argent ne vaut rien ».",
      "La part exacte de monnaie scripturale varie selon l'agrégat monétaire retenu et la date.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Le slogan part d'un vrai mécanisme technique, puis le radicalise en magie comptable sans contrainte.",
          "Il saute ensuite à une conclusion totale sur la valeur de la monnaie, comme si toute écriture bancaire annulait d'elle-même la confiance et le pouvoir d'achat.",
        ],
      },
      {
        label: "Ce que tiennent les séries et les institutions",
        paragraphs: [
          "Oui : le crédit bancaire crée de la monnaie scripturale.",
          "Non : ce pouvoir n'est pas sans borne, et il ne suffit pas à démontrer que l'euro « ne vaut rien ».",
        ],
      },
    ],
    sources: [
      {
        title: "Comment est créée la monnaie ?",
        publisher: "Banque de France",
        url: "https://www.banque-france.fr/fr/publications-et-statistiques/publications/comment-est-creee-la-monnaie",
        date: "mise à jour 2026",
        note: "Monnaie scripturale > 90 % ; les crédits font les dépôts ; rôle de la banque centrale.",
      },
      {
        title: "Paiements et infrastructures de marché à l'ère digitale — chapitre 1",
        publisher: "Banque de France",
        url: "https://www.banque-france.fr/system/files/2023-02/livre-paiements-et-infrastructures-marche_chap-1_fr.pdf",
        date: "2023",
        note: "La création monétaire par les banques n'est pas illimitée ; fonds propres, liquidité, réserves, refinancement.",
      },
      {
        title: "What is money?",
        publisher: "European Central Bank",
        url: "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_money.en.html",
        date: "page pédagogique",
        note: "La monnaie bancaire est créée par le crédit ; elle conserve sa fonction de moyen de paiement, d'unité de compte et de réserve de valeur.",
      },
    ],
    argumentaire:
      "« Les banques créent l'argent à partir de rien, donc l'argent ne vaut rien » est partiellement faux. Oui : les banques créent de la monnaie scripturale en accordant du crédit ; la Banque de France rappelle que « les crédits font les dépôts » et que cette monnaie représente plus de 90 % de la monnaie en circulation. Non : ce pouvoir est limité par la solvabilité, les fonds propres, la liquidité, les réserves et la banque centrale ; et il ne prouve pas que l'euro « ne vaut rien ». Sources : Banque de France, BCE.",
  },
];

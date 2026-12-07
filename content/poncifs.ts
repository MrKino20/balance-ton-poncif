import type { Poncif } from "@/lib/types";

/**
 * Chaque fiche fige une phrase en circulation et les séries primaires
 * qui permettent de la lire. Les dates sont celles des publications,
 * pas une actualisation silencieuse.
 * Relecture éditoriale : 8 novembre 2026.
 */
export const PONCIFS: Poncif[] = [
  {
    slug: "augmenter-le-smic",
    title: "Il faut fortement augmenter le SMIC",
    themes: ["travail", "economie"],
    tags: ["smic", "salaire", "pouvoir d'achat", "emploi"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "Le rapport du groupe d'experts au ministère du Travail situe le ratio français de 2024 au salaire net médian comme le plus élevé parmi les pays européens, et la France comme l'un des deux seuls pays de l'Union européenne au-dessus à la fois de 60 % du médian et de 50 % du moyen. Le second pays n'est pas nommé dans le passage cité. Cette fiche ne lui attribue pas de chiffre.",
    ],
    argumentaireCourt: "« Il faut fortement augmenter le SMIC » est un choix, pas une mesure. 1er juin 2026 : 12,31 € brut de l'heure. En 2024, ce minimum vaut 62,5 % du salaire net médian, au-dessus du repère de 60 % (groupe d'experts, ministère du Travail).",
    reviewed: "2026-11-08",
    summary: [
      "« Il faut » désigne un choix de politique publique. Ce n'est pas un résultat de mesure.",
      "Au 1er juin 2026, le SMIC brut est de 12,31 € de l'heure, soit 1 867,02 € par mois pour 35 heures. Le net indiqué par le service public est de 1 477,93 €, à titre indicatif.",
      "En 2024, le groupe d'experts sur le SMIC situe le minimum français à 62,5 % du salaire net médian et à 50,4 % du salaire net moyen, au-dessus des deux seuils de référence fixés en France pour appliquer la directive européenne (60 % et 50 %). Il écrit que ce ratio au médian est le plus élevé parmi les pays européens.",
      "Ces ratios ne disent pas quel montant de SMIC serait souhaitable. Ils disent où se situe le minimum légal par rapport aux salaires observés et aux repères officiels.",
    ],
    figures: [
      {
        value: "12,31 €",
        label: "SMIC horaire brut",
        detail: "Depuis le 1er juin 2026, France hors Mayotte. 9,56 € à Mayotte.",
      },
      {
        value: "1 867,02 €",
        label: "SMIC mensuel brut",
        detail: "Base 151,67 heures, soit 35 heures par semaine.",
      },
      {
        value: "62,5 %",
        label: "Du salaire net médian",
        detail: "Ratio 2024 retenu par le groupe d'experts du SMIC. Seuil de référence : 60 %.",
      },
      {
        value: "50,4 %",
        label: "Du salaire net moyen",
        detail: "Même rapport, même année. Seuil de référence : 50 %.",
      },
    ],
    facts: [
      {
        heading: "Le montant légal",
        paragraphs: [
          "L'Insee reprend la série du ministère du Travail : au Journal officiel du 22 mai 2026, le SMIC horaire brut passe à 12,31 € le 1er juin 2026, après 12,02 € depuis le 1er janvier 2026. Le mensuel brut correspondant, pour 151,67 heures, est de 1 867,02 €.",
          "Le service public, fiche vérifiée le 1er juin 2026, indique un net de 9,74 € de l'heure et de 1 477,93 € par mois, après déduction des cotisations salariales. Il précise que le net est indicatif. Un salarié de moins de 18 ans sans six mois de pratique dans la branche peut être payé en dessous : 11,08 € brut à 17 ans et 9,85 € à 16 ans ou moins, au 1er juin 2026.",
          "La même fiche rappelle la règle de revalorisation au 1er janvier : indexation sur l'inflation des 20 % des ménages aux revenus les plus faibles, et prise en compte de la moitié du gain de pouvoir d'achat du salaire horaire moyen des ouvriers et des employés. Une hausse en cours d'année intervient aussi lorsque l'indice des prix franchit un seuil.",
        ],
      },
      {
        heading: "La position du minimum par rapport aux autres salaires",
        paragraphs: [
          "Le rapport du groupe d'experts remis au ministère du Travail le 25 novembre 2025 écrit que la France est l'un des deux seuls pays de l'Union européenne où le salaire minimum dépasse à la fois 60 % du salaire médian — il le situe à 62,5 % — et 50 % du salaire moyen — il le situe à 50,4 %. Il ajoute que le ratio au salaire médian, 62,5 % en 2024, est le plus élevé parmi les pays européens.",
          "Le décret du 26 novembre 2024, cité dans ce rapport, fixe deux valeurs de référence indicatives prévues par la directive européenne sur les salaires minimums adéquats : 60 % du salaire mensuel net médian en équivalent temps plein, et 50 % du salaire mensuel net moyen en équivalent temps plein. Le rapport conclut que les ratios français de 2024 sont en ligne avec ces repères, et au-dessus.",
          "Séparément, l'Insee mesure la distribution des salaires du privé. En 2024, le salaire net moyen en équivalent temps plein est de 2 733 € par mois et le salaire net médian de 2 190 €. Ces montants n'ont pas la même définition que le ratio du groupe d'experts : cette fiche ne les divise pas entre eux pour fabriquer un second pourcentage.",
        ],
      },
    ],
    limits: [
      "La phrase « il faut fortement augmenter » n'est pas une proposition testable. Aucun tableau ne dit ce qu'il faudrait faire.",
      "Le groupe d'experts mentionne des travaux empiriques internationaux selon lesquels les risques pour l'emploi des travailleurs peu qualifiés augmentent lorsque le minimum se rapproche fortement du médian. C'est une lecture d'études, pas un effet chiffré propre à une hausse française future.",
      "Le SMIC de Mayotte, les abattements jeunes et les salaires conventionnels plus hauts ne sont pas le cas général décrit par le montant de 12,31 €.",
      "Le pouvoir d'achat d'une personne au SMIC dépend du temps de travail, du ménage, du loyer et des prestations. Le ratio au salaire médian ne mesure pas ce reste à vivre.",
    ],
    chart: {
      title: "SMIC et seuils de référence officiels, 2024",
      unit: "% du salaire net",
      note: "62,5 % et 50,4 % : groupe d'experts du SMIC, rapport du 25 novembre 2025. 60 % et 50 % : valeurs de référence du décret du 26 novembre 2024.",
      data: [
        { label: "SMIC / médian", value: 62.5 },
        { label: "Seuil médian", value: 60 },
        { label: "SMIC / moyen", value: 50.4 },
        { label: "Seuil moyen", value: 50 },
      ],
    },
    sources: [
      {
        title: "Salaire minimum interprofessionnel de croissance (Smic)",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/1375188",
        date: "Série à jour de la revalorisation du 1er juin 2026",
        note: "Source indiquée par l'Insee : ministère du Travail. Champ : France hors Mayotte, et série séparée pour Mayotte.",
      },
      {
        title: "Smic : montant et conditions",
        publisher: "Service-public.fr",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2300",
        date: "Vérifié le 1er juin 2026",
        note: "Brut, net indicatif, mineurs, règle d'indexation.",
      },
      {
        title: "Montant du Smic",
        publisher: "Urssaf",
        url: "https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/montant-smic.html",
        date: "Barème 2026",
        note: "12,02 € du 1er janvier au 31 mai 2026, puis 12,31 €.",
      },
      {
        title: "Rapport du groupe d'experts sur le SMIC",
        publisher: "Ministère du Travail",
        url: "https://travail-emploi.gouv.fr/sites/travail-emploi/files/2025-12/SMIC-RAPPORT-2025-25novembre-VF.pdf",
        date: "25 novembre 2025",
        note: "Ratios 62,5 % et 50,4 %, comparaison européenne, décret du 26 novembre 2024.",
      },
      {
        title: "Les salaires dans le secteur privé en 2024",
        publisher: "Insee Première n° 2079",
        url: "https://www.insee.fr/fr/statistiques/8657156",
        date: "Salaires 2024",
        note: "Médiane 2 190 € et moyenne 2 733 € net en équivalent temps plein. Périmètre distinct du ratio du groupe d'experts.",
      },
    ],
    argumentaire:
      "« Il faut fortement augmenter le SMIC » est un choix politique, pas un fait. Au 1er juin 2026, le SMIC est de 12,31 € brut de l'heure, soit 1 867,02 € brut par mois (35 h) et 1 477,93 € net indicatifs (service-public.fr ; Insee, série du ministère du Travail). En 2024, le groupe d'experts du SMIC place ce minimum à 62,5 % du salaire net médian et 50,4 % du salaire net moyen, au-dessus des repères de 60 % et 50 % du décret du 26 novembre 2024, et indique que le ratio au médian est le plus élevé d'Europe (rapport au ministère du Travail, 25 novembre 2025). Ces ratios ne disent pas s'il faut l'augmenter.",
  },
  {
    slug: "statistiques-ethniques",
    title: "Ils interdisent les stats ethniques pour qu'on se taise",
    themes: ["societe", "immigration"],
    tags: ["insee", "origine", "recensement", "teo", "cnil", "silence"],
    verdict: "partiellement-faux",
    solidity: 2,
    international: [
      "Le recensement britannique (ONS) et le recensement américain (Census Bureau) publient des catégories ethniques ou raciales. La statistique publique française publie le pays de naissance, la nationalité et, dans des enquêtes autorisées, l'origine des parents. Vouloir une case « à l'anglaise » reste un débat légitime : ce n'est pas ce que cette fiche traite comme faux.",
      "Suède (Brå), Danemark (DST / Justice), Pays-Bas (CBS) et Allemagne (BKA) publient déjà des écarts selon naissance / parents / nationalité. L'autre angle — « sans stats, tout est présupposé / pas d'amalgame » — est dans la fiche « Sans stats ethniques, on ne peut rien conclure : c'est du présupposé ».",
    ],
    argumentaireCourt:
      "Partiellement faux. Encadrement réel (pas de fichier de race). Mais « pour qu'on se taise » est faux : on parle déjà (Insee, TeO2, origines). Demander une case plus fine reste un débat ouvert — ce n'est pas la preuve d'un complot du silence.",
    reviewed: "2026-12-03",
    summary: [
      "Slogan du silence imposé : un encadrement réel (pas de fichier de race) est transformé en complot — « ils interdisent pour qu'on se taise ». On peut déjà parler avec des séries d'origine.",
      "Cette fiche ne moque pas la demande de stats plus fines. Elle tranche le « pour qu'on se taise » et le silence total.",
      "Publié déjà : immigrés / étrangers, Maghreb / Afrique / Europe, TeO2, SSMSI. L'autre fiche (« Sans stats ethniques, on ne peut rien conclure : c'est du présupposé ») tranche l'angle inverse : interdire toute conclusion au nom du « pas d'amalgame ».",
    ],
    figures: [
      {
        value: "11,6 %",
        label: "Immigrés dans la population",
        detail: "7,97 millions de personnes en 2025, estimation provisoire Insee. Un immigré est né étranger à l'étranger.",
      },
      {
        value: "9,1 %",
        label: "Étrangers dans la population",
        detail: "6,30 millions de personnes en 2025, estimation provisoire. Un étranger n'a pas la nationalité française.",
      },
      {
        value: "26 500",
        label: "Répondants de TeO2",
        detail: "Enquête Insee-Ined, collecte de juillet 2019 à novembre 2020, France métropolitaine.",
      },
      {
        value: "33 %",
        label: "D'immigrés devenus Français",
        detail: "2,6 millions sur 8,0 millions en 2025. Ils restent immigrés au sens de l'Insee.",
      },
    ],
    facts: [
      {
        heading: "Ce qui est encadré — pas « tout interdit »",
        paragraphs: [
          "La page « Statistiques ethniques » de l'Insee indique un encadrement strict (RGPD, loi Informatique et Libertés de 1978, décision du Conseil constitutionnel de 2007) : pas de référentiel ethno-racial dans les fichiers administratifs, pas de variable de « race » dans le répertoire d'identification.",
          "Le même cadre ouvre des études : données objectives (origine géographique, nationalité antérieure, lieu de naissance des parents) et, dans des enquêtes, ressenti d'appartenance — avec avis du Cnis et, si besoin, de la Cnil. L'Insee a même titré un billet : la statistique publique produit déjà des statistiques sur les origines, de façon encadrée.",
          "La CNIL a publié des recommandations pour mieux mesurer la diversité et les discriminations. Demander plus de données n'est donc pas « idiot » : c'est un débat de méthode et de droit, pas un interdit absolu de connaître quoi que ce soit.",
        ],
      },
      {
        heading: "Ce qui est déjà publié — donc on ne « se tait » pas",
        paragraphs: [
          "Le recensement distingue immigrés (nés étrangers à l'étranger, y compris naturalisés) et étrangers (sans nationalité française). Estimation provisoire Insee 2025 : 7,97 millions d'immigrés (11,6 %) ; 6,297 millions d'étrangers (9,1 %). Parmi les immigrés, 2,6 millions (33 %) ont acquis la nationalité française.",
          "L'enquête Trajectoires et Origines 2 (Insee-Ined, 2019-2020) interroge 26 500 personnes sur l'origine des parents, le logement, l'école, l'emploi, la religion déclarée et les discriminations ressenties. Ce n'est pas un silence statistique.",
          "Ce que ces séries ne remplacent pas : une case ethnique auto-déclarée permanente à l'anglaise. Si le débat porte sur cette case-là, il faut le dire — pas prétendre qu'aucune donnée d'origine n'existe.",
        ],
      },
    ],
    limits: [
      "Vouloir des catégories ethno-raciales plus fines (recensement, discrimination, démographie) reste un choix politique et constitutionnel ouvert — cette fiche ne le tranche pas.",
      "Pays de naissance, nationalité et origine des parents ≠ catégorie « race ». Pour certains débats, cet écart de catégorie est exactement le point contesté.",
      "TeO2 est un échantillon, pas un registre permanent. Religion et discrimination ressentie sont déclaratives.",
      "Les estimations 2024–2025 sont provisoires ; rupture de série signalée par l'Insee.",
      "Avoir une statistique ne dit pas, à elle seule, la cause des écarts ni la politique à mener.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Le slogan colle une intention : « ils interdisent » + « pour qu'on se taise ». Souvent sous-entendu : sans case ethnique, on ne pourrait pas « montrer le problème ». L'encadrement juridique devient un complot du silence.",
          "Deux choses distinctes : 1) l'encadrement existe ; 2) « donc silence total / on nous fait taire » est faux. Demander une case plus fine reste un autre débat — pas invalidé ici.",
        ],
      },
      {
        label: "Ce que tiennent les séries — et ce qu'elles n'interdisent pas de demander",
        paragraphs: [
          "On peut déjà parler avec des chiffres : immigrés, étrangers, descendants, TeO2. Le silence imposé ne tient pas.",
          "Demander davantage (case ethnique, panel) reste ouvert. L'autre fiche (« Sans stats ethniques, on ne peut rien conclure : c'est du présupposé ») traite l'angle inverse : bloquer toute lecture des tableaux au nom du « pas d'amalgame ».",
        ],
      },
    ],
    chart: {
      title: "Population vivant en France selon la naissance et la nationalité, 2025",
      unit: "% de la population",
      note: "Insee, estimations provisoires de population, 2025. Total publié : 68,852 millions.",
      data: [
        { label: "Nés en France, Français", value: 84.6 },
        { label: "Nés en France, étrangers", value: 1.4 },
        { label: "Nés à l'étranger, Français", value: 2.4 },
        { label: "Immigrés devenus Français", value: 3.8 },
        { label: "Immigrés étrangers", value: 7.8 },
      ],
    },
    sources: [
      {
        title: "Statistiques ethniques",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/information/2108548",
        date: "Page de référence de l'Institut",
        note: "Cadre juridique, décision de 2007, enquêtes TeO et TeO2.",
      },
      {
        title: "Décision n° 2007-557 DC du 15 novembre 2007",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/decision/2007/2007557DC.htm",
        date: "15 novembre 2007",
        note: "Décision visée par la page de l'Insee sur les statistiques ethniques.",
      },
      {
        title: "L'essentiel sur les immigrés et les étrangers",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/3633212",
        date: "Estimations 2025, provisoires",
        note: "Définitions, 11,6 % d'immigrés, 9,1 % d'étrangers, rupture de série.",
      },
      {
        title: "Population immigrée et étrangère en France",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2381757",
        date: "Série annuelle jusqu'en 2025 (p)",
      },
      {
        title: "Trajectoires et Origines 2",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/information/4172158",
        date: "Collecte 2019-2020",
        note: "26 500 répondants, thèmes, questions sensibles.",
      },
      {
        title: "Ethnicity",
        publisher: "Office for National Statistics",
        url: "https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/ethnicity",
        date: "Pages du recensement britannique",
        note: "Le Royaume-Uni publie des catégories ethniques. La France, non.",
      },
      {
        title: "Race",
        publisher: "U.S. Census Bureau",
        url: "https://www.census.gov/topics/population/race.html",
        date: "Pages du recensement américain",
        note: "Les États-Unis publient des catégories raciales. La France, non — débat de catégorie, pas preuve d'un silence français.",
      },
      {
        title: "Oui, la statistique publique produit des statistiques sur les origines",
        publisher: "Blog Insee",
        url: "https://blog.insee.fr/statistique-publique-produit-des-statistiques-ethniques/",
        date: "billet Insee",
        note: "Pratique encadrée et évolutive — pas une interdiction totale.",
      },
      {
        title: "Mesure de la diversité — 10 recommandations",
        publisher: "CNIL",
        url: "https://www.cnil.fr/fr/mesure-de-la-diversite-statistiques-ethniques-egalite-des-chances-les-10-recommandations-de-la-cnil",
        date: "recommandations",
        note: "La demande de mieux mesurer n'est pas hors sujet : la CNIL l'encadre.",
      },
    ],
    argumentaire:
      "« Ils interdisent les stats ethniques pour qu'on se taise » est partiellement faux. Encadrement réel (pas de fichier de race). Mais le « pour qu'on se taise » ne tient pas : Insee 2025 — 11,6 % d'immigrés, 9,1 % d'étrangers ; TeO2 — 26 500 personnes. Demander une case plus fine reste un débat légitime — ce n'est pas la preuve d'un silence total. Sources : Insee, Conseil constitutionnel, CNIL.",
  },
  {
    slug: "immigration-insecurite",
    title: "L'immigration n'a aucun lien avec l'insécurité",
    themes: ["immigration", "securite"],
    tags: ["ssmsi", "prison", "étrangers", "délits", "justice"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "Les parts citées sont françaises. Elles décrivent la nationalité des mis en cause et des détenus, pas un taux de criminalité par pays d'origine en Europe. Le ministère de la Justice détaille, au 1er mai 2026, les nationalités les plus représentées parmi l'ensemble des détenus : Algérie 6 %, Maroc 2,1 %, Tunisie 1,7 %, Roumanie 1,1 %, Portugal 0,6 %. Ces parts ne sont pas des taux de délinquance.",
    ],
    argumentaireCourt: "« Aucun lien entre immigration et insécurité » est trop catégorique. SSMSI, 2024 : étrangers = 8 % de la population de ce bilan, 39 % des mis en cause pour un vol dans un véhicule, 37 % pour un cambriolage. Pas un effet causal.",
    reviewed: "2026-11-08",
    lectures: [
      {
        label: "La lecture d'aucun lien",
        paragraphs: [
          "Elle explique les écarts par le contrôle, par l'âge ou par le lieu, et elle refuse d'en faire un lien. Le bilan ne publie pas cette cause. Il publie des parts de mis en cause et de détenus.",
          "Les nationalités des détenus, au 1er mai 2026, ne sont pas des taux de délinquance. Cette limite est dans la fiche. Elle ne ramène pas les parts de mis en cause à zéro.",
        ],
      },
      {
        label: "Ce que le bilan mesure",
        paragraphs: [
          "En 2024, les étrangers sont 8 % de la population de ce bilan, 39 % des mis en cause pour un vol dans un véhicule et 37 % pour un cambriolage. « Aucun lien » est plus absolu que ces parts.",
          "Ces parts ne disent pas pourquoi. La fiche s'arrête là. La lecture qui en fait une cause unique dépasse le tableau, comme celle qui le nie.",
        ],
      },
    ],
    summary: [
      "« Aucun lien » est une formulation absolue. Les publications du ministère de l'Intérieur et du ministère de la Justice ne la confirment pas : la part des personnes de nationalité étrangère parmi les mis en cause, pour plusieurs infractions enregistrées, et parmi les personnes détenues, est supérieure à leur part dans la population.",
      "Ces écarts ne sont pas un effet causal mesuré de « l'immigration ». Nationalité n'est pas lieu de naissance. Mis en cause n'est pas condamné. Personne détenue n'est pas un taux de criminalité.",
      "Aucune des sources citées ne fournit un coefficient unique qui isolerait la nationalité de l'âge, du sexe, de l'infraction retenue et de la situation économique.",
    ],
    figures: [
      {
        value: "9,1 %",
        label: "D'étrangers dans la population",
        detail: "Insee, estimation provisoire 2025. Le bilan SSMSI 2024, lui, compare à 8 %.",
      },
      {
        value: "24 %",
        label: "Des détenus de nationalité étrangère",
        detail: "Ministère de la Justice, réponse écrite : 21 424 sur 89 091 détenus au 1er mai 2026.",
      },
      {
        value: "39 %",
        label: "Des mis en cause pour vols dans un véhicule",
        detail: "SSMSI, bilan 2024. 18 % en 2016, selon le même bilan.",
      },
      {
        value: "37 %",
        label: "Des mis en cause pour cambriolages de logement",
        detail: "SSMSI, bilan 2024. 26 % en 2016, selon le même bilan.",
      },
    ],
    facts: [
      {
        heading: "Ce que compte le ministère de l'Intérieur",
        paragraphs: [
          "Le bilan statistique « Insécurité et délinquance en 2024 » du Service statistique ministériel de la sécurité intérieure (SSMSI) porte sur les infractions enregistrées par la police et la gendarmerie, et sur les personnes mises en cause lorsque l'infraction est élucidée. Une personne est mise en cause lorsqu'il existe des raisons plausibles de soupçonner qu'elle a commis ou tenté de commettre l'infraction. Ce n'est pas une condamnation.",
          "Sur ce champ, le bilan écrit que les étrangers sont plus fréquemment mis en cause pour des atteintes aux biens que leur part dans la population, qu'il chiffre à 8 % des résidents. Il donne, pour 2024 : 39 % des mis en cause pour vols dans les véhicules (18 % en 2016), 37 % pour les cambriolages de logement (26 % en 2016), 30 % pour les vols violents sans arme (21 % en 2016). Il donne des parts plus basses pour les vols de véhicule (11 %, après 8 % en 2016) et l'usage de stupéfiants (13 %, après 9 % en 2016).",
          "Interstats Analyse n° 78, autre publication du même service sur les stupéfiants en 2024, écrit que les étrangers représentent 8 % de la population, 22 % des mis en cause pour trafic de stupéfiants et 12 % pour usage. Le 12 % d'usage de cette note et le 13 % du bilan annuel ne sont pas la même table : cette fiche ne les moyenne pas.",
        ],
      },
      {
        heading: "Ce que compte le ministère de la Justice",
        paragraphs: [
          "Dans la réponse du ministère de la Justice à la question écrite n° 11522, publiée sur le site de l'Assemblée nationale, il est indiqué qu'au 1er mai 2026 la population carcérale compte 89 091 personnes détenues, dont 21 424 de nationalité étrangère, soit 24 %. La réponse détaille : 13 733 condamnées définitivement, 6 879 prévenues, 809 à la fois condamnées et en attente d'une décision. Les nationalités les plus représentées dans l'ensemble des détenus y sont l'Algérie (6 %), le Maroc (2,1 %), la Tunisie (1,7 %), la Roumanie (1,1 %) et le Portugal (0,6 %).",
          "La série mensuelle des personnes détenues et écrouées est publiée par le ministère de la Justice à partir de l'application Genesis. Le stock de détenus mélange des durées de peine, des détentions provisoires et des infractions différentes, dont des infractions à la législation sur les étrangers. Ce n'est pas le nombre de faits commis dans l'année.",
        ],
      },
      {
        heading: "Le dénominateur",
        paragraphs: [
          "L'Insee estime, à titre provisoire, que les étrangers représentent 8,8 % de la population en 2024 et 9,1 % en 2025 (6,297 millions). Il signale une rupture de série en 2024. Le bilan SSMSI, pour l'année 2024, compare encore à 8 %. Les deux chiffres ne se contredisent pas : ils ne décrivent pas le même millésime ni le même protocole.",
          "Même en lisant les parts de mis en cause à côté de 9,1 %, les pourcentages publiés par le SSMSI pour les vols dans les véhicules, les cambriolages et les vols violents sans arme restent supérieurs à la part des étrangers dans la population. Cet écart descriptif n'est pas une mesure de cause.",
        ],
      },
    ],
    limits: [
      "Nationalité étrangère inclut des personnes nées en France. L'Insee en compte 953 000 en 2025, soit 1,4 % de la population. À l'inverse, une partie des immigrés sont français et n'apparaissent pas dans la colonne « étrangers ».",
      "Les pourcentages du SSMSI ne sont pas standardisés par âge et par sexe. Ils ne portent que sur les faits pour lesquels un mis en cause a été identifié.",
      "La réponse ministérielle de mai 2026 ne décompose pas les 24 % de détenus étrangers par infraction. On ne peut donc pas en retirer la part des infractions au séjour.",
      "Aucun des documents cités n'écrit qu'une politique migratoire donnée produirait un nombre donné de faits. « Aucun lien » et « l'immigration explique l'insécurité » dépassent tous deux ces tables.",
    ],
    chart: {
      title: "Part d'étrangers parmi les mis en cause, 2024",
      unit: "%",
      note: "Libellés raccourcis, dans l'ordre du bilan SSMSI 2024 : part d'étrangers dans la population retenue par ce bilan (8 %), vols de véhicule, usage de stupéfiants, vols violents sans arme, cambriolages de logement, vols dans un véhicule. Ce 8 % n'est pas l'estimation Insee 2025 (9,1 %). Mis en cause ≠ condamnés.",
      data: [
        { label: "Population", value: 8 },
        { label: "Vol de véhicule", value: 11 },
        { label: "Usage de stup.", value: 13 },
        { label: "Vol violent", value: 30 },
        { label: "Cambriolage", value: 37 },
        { label: "Vol dans véhicule", value: 39 },
      ],
    },
    sources: [
      {
        title: "Insécurité et délinquance en 2024 : bilan statistique",
        publisher: "SSMSI, ministère de l'Intérieur",
        url: "https://statistiques.interieur.gouv.fr/ssmsi/files/ssmsi/2025-07/SSMSI-BA2024.pdf",
        date: "Année 2024",
        note: "Parts d'étrangers parmi les mis en cause : 39 %, 37 %, 30 %, 11 %, 13 %, et référence de population à 8 %.",
      },
      {
        title: "Interstats Analyse n° 78 — stupéfiants",
        publisher: "SSMSI, ministère de l'Intérieur",
        url: "https://statistiques.interieur.gouv.fr/ssmsi/files/ssmsi/2025-12/IA78.pdf",
        date: "Année 2024",
        note: "22 % des mis en cause pour trafic, 12 % pour usage. Définition du mis en cause.",
      },
      {
        title: "Réponse à la question écrite n° 11522",
        publisher: "Ministère de la Justice, Assemblée nationale",
        url: "https://questions.assemblee-nationale.fr/q17/17-11522QE.htm",
        date: "Situation au 1er mai 2026",
        note: "89 091 détenus, dont 21 424 de nationalité étrangère (24 %), et parts par nationalité.",
      },
      {
        title: "Statistiques mensuelles de la population détenue et écrouée",
        publisher: "Ministère de la Justice",
        url: "https://www.justice.gouv.fr/documentation/etudes-et-statistiques/statistiques-mensuelles-population-detenue-ecrouee-9",
        date: "Série mensuelle",
        note: "Source de gestion : Genesis.",
      },
      {
        title: "L'essentiel sur les immigrés et les étrangers",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/3633212",
        date: "Estimations provisoires 2024 et 2025",
        note: "8,8 % d'étrangers en 2024, 9,1 % en 2025. Rupture de série en 2024.",
      },
      {
        title: "Misstänkta för brott bland personer med inrikes respektive utrikes bakgrund",
        publisher: "Brå (Suède)",
        url: "https://bra.se/rapporter/arkiv/2021-08-25-misstankta-for-brott-bland-personer-med-inrikes-respektive-utrikes-bakgrund",
        date: "2021 (période 2015–2018)",
        note: "Sur-risque suspects ×2,5 / ×3,2 bruts ; ≈ ×1,8 après contrôles. ≠ parts SSMSI.",
      },
    ],
    argumentaire:
      "« L'immigration n'a aucun lien avec l'insécurité » est trop catégorique. Bilan SSMSI 2024 : les étrangers, comparés par le SSMSI à 8 % de la population, représentent 39 % des mis en cause pour vols dans un véhicule, 37 % pour les cambriolages de logement et 30 % pour les vols violents sans arme. Ministère de la Justice, 1er mai 2026 : 21 424 détenus de nationalité étrangère sur 89 091, soit 24 % (réponse à la question n° 11522). Insee, estimation provisoire 2025 : les étrangers sont 9,1 % de la population. Mis en cause n'est pas condamné, nationalité n'est pas lieu de naissance, et aucun de ces documents n'isole un effet causal. Sources : SSMSI-BA2024, justice.gouv.fr, insee.fr.",
  },
  {
    slug: "riches-impots",
    title: "Les riches ne paient pas d'impôts",
    themes: ["fiscalite", "economie"],
    tags: ["ir", "dgfip", "décile", "impôts"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Le constat porte sur l'impôt sur le revenu français. Il n'est pas un classement de la progressivité entre pays, ni une mesure de la TVA ou des cotisations.",
    ],
    argumentaireCourt: "« Les riches ne paient pas d'impôts » est faux pour l'impôt sur le revenu. DGFiP, revenus 2024 : le dernier décile paie en moyenne 16 395 € et près des trois quarts de l'IR net. Insee, 2022 : 74 %. Ce n'est ni la TVA ni les cotisations.",
    reviewed: "2026-11-08",
    summary: [
      "Sur l'impôt sur le revenu, la phrase est contredite par la DGFiP. Pour les revenus 2024, les foyers du dernier décile de revenu fiscal de référence par part paient en moyenne 16 395 €, soit 15,6 % de leur revenu fiscal de référence.",
      "La même publication écrit que ces foyers acquittent à eux seuls près des trois quarts de l'impôt sur le revenu net, après réductions et crédits.",
      "« Les riches » n'est pas une catégorie fiscale. Le chiffre ci-dessus décrit un dixième des foyers, pas une liste de patrimoines. Il décrit l'impôt sur le revenu, pas la TVA ni les cotisations.",
    ],
    figures: [
      {
        value: "16 395 €",
        label: "Impôt moyen du dernier décile",
        detail: "Revenus 2024, après réductions et crédits d'impôt. DGFiP, novembre 2025.",
      },
      {
        value: "≈ 75 %",
        label: "De l'impôt sur le revenu",
        detail: "Part acquittée par ce dernier décile. La DGFiP écrit « près des trois quarts », sans publier le décimal dans le passage cité.",
      },
      {
        value: "15,6 %",
        label: "Du revenu fiscal de référence",
        detail: "Impôt moyen du dernier décile rapporté à son RFR. 14,2 % des revenus déclarés.",
      },
      {
        value: "2 Md€",
        label: "Contribution exceptionnelle",
        detail: "CEHR 2024, due par des foyers du seul dernier décile. +40,1 % sur un an.",
      },
    ],
    facts: [
      {
        heading: "L'impôt sur le revenu des foyers du dernier décile",
        paragraphs: [
          "DGFiP Statistiques n° 41, novembre 2025, porte sur l'impôt sur le revenu des revenus 2024, à partir du fichier des déclarations (POTE, 3e émission). Les foyers sont classés par décile de revenu fiscal de référence par part fiscale.",
          "Le texte indique : en 2024, les foyers du dernier décile se sont acquittés d'un impôt moyen de 16 395 € après réductions et crédits. Cela correspond à 15,6 % de leur revenu fiscal de référence et à 14,2 % de leurs revenus déclarés. « Ces foyers acquittent à eux seuls près des trois quarts de l'impôt sur le revenu. »",
          "La contribution exceptionnelle sur les hauts revenus, qui ne concerne que des foyers de ce dernier décile, atteint 2 milliards d'euros en 2024, en hausse de 40,1 %.",
        ],
      },
      {
        heading: "Un constat déjà chiffré par l'Insee pour 2022",
        paragraphs: [
          "Dans France, portrait social, l'Insee écrit qu'en 2022 les 10 % des foyers les plus aisés paient 74 % de l'impôt sur le revenu. Le dernier pourcent des foyers à très hauts revenus en paie 13 %, pour un poids dans les revenus inférieur. En deçà du revenu médian, 84 % des foyers ne paient pas d'impôt sur le revenu, et le premier quart est bénéficiaire net de crédits d'impôt.",
          "Les deux millésimes ne se recopient pas : 74 % en 2022 chez l'Insee, « près des trois quarts » en 2024 chez la DGFiP. L'ordre de grandeur est le même. Le barème, les crédits et la composition des revenus ont bougé entre les deux années.",
        ],
      },
    ],
    limits: [
      "L'impôt sur le revenu n'est pas l'ensemble des prélèvements. La TVA, la taxe foncière et les cotisations sociales n'ont pas la même répartition. Cette fiche ne la reconstitue pas.",
      "« Près des trois quarts » n'est pas un 75,0 % publié dans le passage cité. Aucun graphique ne transforme cette formule en décimale.",
      "Un foyer du dernier décile de RFR par part n'est pas forcément un patrimoine élevé : le classement repose sur le revenu fiscal déclaré, rapporté aux parts.",
      "Des revenus peuvent ne pas figurer dans l'assiette, ou figurer dans un autre impôt. La DGFiP mesure ici l'impôt déclaré et liquidé, pas l'optimisation qui n'entrerait pas dans le fichier.",
    ],
    sources: [
      {
        title: "L'impôt sur le revenu 2024 a été plus dynamique que les revenus",
        publisher: "DGFiP Statistiques n° 41",
        url: "https://www.impots.gouv.fr/sites/default/files/media/9_statistiques/0_etudes_et_stats/0_publications/dgfip_statistiques/2025/num41_11/dgfip_stat_41.pdf",
        date: "Novembre 2025",
        note: "16 395 € d'impôt moyen, 15,6 % du RFR, près des trois quarts de l'IR, CEHR de 2 Md€.",
      },
      {
        title: "Entre 2003 et 2022, le revenu des plus aisés",
        publisher: "Insee, France portrait social",
        url: "https://www.insee.fr/fr/statistiques/8612588",
        date: "Revenus et impôt 2022",
        note: "Les 10 % des foyers les plus aisés paient 74 % de l'impôt sur le revenu.",
      },
      {
        title: "Fichiers statistiques de l'impôt sur le revenu",
        publisher: "impots.gouv.fr",
        url: "https://www.impots.gouv.fr/impot-sur-le-revenu",
        date: "Mise à jour indiquée au 7 avril 2026 pour plusieurs tableaux",
        note: "Répartition de l'impôt moyen par déciles de RFR par part.",
      },
      {
        title: "Revenue Statistics 2025",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/revenue-statistics-2025_c86b7db9-en.html",
        date: "2025 / année 2024 provisoire",
        note: "France ≈ 43,5 % du PIB ; ratio agrégé ≠ part du dernier décile d'IR.",
      },
    ],
    argumentaire:
      "« Les riches ne paient pas d'impôts » est faux pour l'impôt sur le revenu. DGFiP, revenus 2024 : les foyers du dernier décile paient en moyenne 16 395 €, soit 15,6 % de leur revenu fiscal de référence, et près des trois quarts de l'IR net (DGFiP Statistiques n° 41, novembre 2025). Insee, année 2022 : les 10 % des foyers les plus aisés paient 74 % de l'IR. Ceci ne décrit ni la TVA, ni les cotisations. Sources : impots.gouv.fr, insee.fr/fr/statistiques/8612588.",
  },
  {
    slug: "racisme-structurel",
    title: "La France est un pays raciste structurel",
    themes: ["societe", "travail"],
    tags: ["discrimination", "dares", "testing", "emploi"],
    verdict: "non-etabli",
    solidity: 4,
    international: [
      "Le testing cité est métropolitain et français. Il n'est pas une moyenne européenne, ni un indice de racisme structurel publié par un institut statistique.",
    ],
    argumentaireCourt: "« Pays structurellement raciste » n'est pas un indice de l'Insee. Testing Dares, 2019-2021 : 33,3 % de rappels pour un CV à consonance française, 22,8 % pour un CV à consonance maghrébine. Ce n'est pas un taux national.",
    reviewed: "2026-11-08",
    lectures: [
      {
        label: "La vision structurelle",
        paragraphs: [
          "Pour elle, 33,3 % de rappels contre 22,8 %, à dossier rendu comparable, n'est pas une anecdote. Le nom change la réponse avant que le recruteur ait vu la personne, sur 2 400 offres, pour les femmes comme pour les hommes. Un écart qui se répète sans être écrit dans une loi, c'est ce qu'elle appelle une structure. « Pays raciste structurel » est le nom qu'elle donne à ce mécanisme.",
          "La Dares ne publie pas un indice qui additionnerait l'emploi, le logement, l'école et la police. Cette vision ne l'invente pas. Elle dit que l'écart déjà mesuré suffit à écarter l'idée d'un traitement égal à l'embauche, et que le pas suivant serait ces autres mesures, qui ne sont pas dans cette fiche.",
        ],
      },
      {
        label: "La vision de l'écart limité",
        paragraphs: [
          "Pour elle, le même écart est un fait de rappel à une offre, pas un portrait du pays. Le protocole isole une consonance de nom. Il ne dit pas le motif du recruteur, il ne suit pas jusqu'au contrat, il ne voit ni la couleur ni la religion, et il couvre onze familles de métiers en métropole. Passer de ce rappel à « la France est un pays raciste structurel » change d'objet.",
          "Ce qui trancherait, pour elle, serait un indice publié à l'échelle du pays, ou un protocole qui sépare le motif de l'écart. Ces pages ne sont pas ouvertes. Elle ne dit pas que l'écart est nul. Elle dit que la cause, et l'échelle nationale, ne sont pas dans le tableau.",
        ],
      },
    ],
    summary: [
      "« Pays raciste structurel » n'est pas un indicateur de l'Insee, de la Dares ni du ministère du Travail. Aucune série officielle ne donne un taux de racisme structurel pour la France.",
      "Cela ne veut pas dire qu'aucune différence de traitement n'est mesurée. Un testing de la Dares, mené de décembre 2019 à avril 2021 sur 2 400 offres et 9 600 candidatures, trouve un taux de rappel de 33,3 % pour des CV à consonance française et de 22,8 % pour des CV à consonance maghrébine, à contenu professionnel rendu comparable.",
      "Le verdict « non établi » porte sur la phrase globale. Il ne retire pas l'écart de rappel publié par la Dares.",
    ],
    figures: [
      {
        value: "33,3 %",
        label: "De rappels, consonance française",
        detail: "Testing Dares, décembre 2019 – avril 2021. Intérêt manifeste du recruteur.",
      },
      {
        value: "22,8 %",
        label: "De rappels, consonance maghrébine",
        detail: "Même protocole. L'Insee résume l'écart par « 32 % de rappels en moins ».",
      },
      {
        value: "1,5",
        label: "Fois plus de CV à envoyer",
        detail: "33,3 / 22,8, calcul publié par la Dares pour obtenir le même nombre de rappels.",
      },
      {
        value: "9 600",
        label: "Candidatures testées",
        detail: "4 par offre, sur 2 400 offres, 11 métiers, France métropolitaine.",
      },
    ],
    facts: [
      {
        heading: "Ce que la phrase affirme, et ce qui est publié",
        paragraphs: [
          "Aucune des sources citées ici ne classe les pays selon un indice de « racisme structurel », ni ne publie la part de la société française qui serait couverte par cette expression. La phrase ne peut donc être ni confirmée ni infirmée comme un résultat statistique.",
          "La Dares a publié un testing sur CV. Quatre candidatures — femme et homme, identité à consonance française et identité à consonance maghrébine — ont été envoyées en réponse à 2 400 offres réelles, entre décembre 2019 et avril 2021, avec une interruption de mars à juin 2020. Les CV tournent d'une offre à l'autre pour que le nom ne soit pas collé à un meilleur dossier. Les candidats à consonance maghrébine indiquent des études, un diplôme et une expérience exclusivement en France.",
        ],
      },
      {
        heading: "L'écart mesuré",
        paragraphs: [
          "Le taux de rappel est de 33,3 % pour les candidatures à consonance française et de 22,8 % pour les candidatures à consonance maghrébine. L'écart est significatif au seuil de 1 %. La Dares en déduit qu'un candidat du second groupe doit envoyer 1,5 fois plus de CV pour obtenir le même nombre de rappels.",
          "L'Insee, dans Immigrés et descendants d'immigrés en France, reprend ce testing : les candidats d'origine supposée maghrébine reçoivent 32 % de rappels en moins. L'écart vaut pour les femmes (29 % de chances en moins) et pour les hommes (34 %). L'Insee précise que ces écarts moyens diminuent avec certaines caractéristiques du poste ; le chapitre ne les annule pas.",
          "Le protocole mesure une différence de réponse à un nom. Il ne mesure pas le motif déclaré par le recruteur, ni l'embauche finale, ni le salaire, ni le logement, ni les contrôles de police.",
        ],
      },
    ],
    limits: [
      "Onze familles de métiers, la métropole, et une fenêtre de temps coupée par l'épidémie de 2020 : le testing n'est pas un recensement de tous les employeurs.",
      "Le rappel n'est pas l'embauche. Un intérêt manifeste peut ne pas aboutir à un contrat, et un non-rappel peut avoir d'autres causes que celles isolées par le nom.",
      "« Consonance » est le mot de la Dares. Le test n'observe pas la nationalité réelle, la couleur de peau ni la religion du candidat, puisque les candidatures sont fictives.",
      "D'autres domaines — logement, santé, police — ont leurs propres études. Ils ne sont pas additionnés ici en un indice national, parce que les administrations ne publient pas cet indice.",
    ],
    chart: {
      title: "Taux de rappel selon l'identité suggérée par le CV",
      unit: "% des candidatures",
      note: "Dares, testing décembre 2019 – avril 2021. 9 600 candidatures, France métropolitaine. Rappel = intérêt manifeste du recruteur.",
      data: [
        { label: "Consonance française", value: 33.3 },
        { label: "Consonance maghrébine", value: 22.8 },
      ],
    },
    sources: [
      {
        title: "Discrimination à l'embauche des personnes d'origine supposée maghrébine",
        publisher: "Dares Analyses",
        url: "https://dares.travail-emploi.gouv.fr/sites/default/files/fc5a96e5fc19ccdcf46fd9d55339591b/Dares%20Analyses_testing_discrimination_embauche.pdf",
        date: "Terrain : décembre 2019 – avril 2021",
        note: "33,3 % contre 22,8 %, ratio 1,5, 2 400 offres.",
      },
      {
        title: "Discrimination à l'embauche selon l'origine : le testing",
        publisher: "Dares",
        url: "https://dares.travail-emploi.gouv.fr/publications/discrimination-a-l-embauche-selon-l-origine-que-nous-apprend-le-testing-aupres",
        date: "Page de la publication",
      },
      {
        title: "Les discriminations sur le marché du travail subies par les personnes d'origine maghrébine",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/fichier/6793310/IMMFRA23-D3.pdf",
        date: "Immigrés et descendants d'immigrés en France",
        note: "Reprise du testing : 32 % de rappels en moins, 29 % pour les femmes, 34 % pour les hommes.",
      },
    ],
    argumentaire:
      "« La France est un pays raciste structurel » n'est pas un chiffre officiel : l'Insee et la Dares ne publient pas d'indice de racisme structurel. Ils publient en revanche un testing (décembre 2019 – avril 2021, 2 400 offres, 9 600 CV) : 33,3 % de rappels pour une identité à consonance française, 22,8 % pour une identité à consonance maghrébine, à dossier rendu comparable. L'Insee résume : 32 % de rappels en moins. Ce résultat porte sur le rappel à une offre, pas sur un taux national de racisme. Sources : Dares Analyses, Insee, Immigrés et descendants d'immigrés.",
  },
  {
    slug: "ecart-salarial",
    title: "Les femmes gagnent 25 % de moins que les hommes à travail égal",
    themes: ["travail", "economie"],
    tags: ["salaires", "femmes", "hommes", "insee", "eqtp"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "L'écart Eurostat non ajusté répond à une autre question que les trois mesures de l'Insee. Cette fiche ne le mélange pas avec elles et ne lui prête pas un chiffre qui ne figure pas dans les publications Insee citées.",
    ],
    argumentaireCourt: "« Les femmes gagnent 25 % de moins à travail égal » ne correspond pas à l'Insee. Secteur privé, 2024 : écart de revenu 21,8 %, 14,0 % à temps de travail égal, 3,6 % pour le même emploi dans le même établissement.",
    reviewed: "2026-11-08",
    summary: [
      "L'Insee publie trois écarts différents pour le secteur privé en 2024. Les ajouter, ou coller 25 % sur « à travail égal », change l'objet mesuré.",
      "Le revenu salarial, qui inclut le temps partiel et les périodes sans emploi, est inférieur de 21,8 % pour les femmes. À temps de travail identique, l'écart de salaire net est de 14,0 %. Pour le même emploi dans le même établissement, il est de 3,6 %.",
      "L'Insee écrit que ce 3,6 % n'est pas, au sens strict, une mesure de discrimination : l'expérience, l'ancienneté et le diplôme ne sont pas neutralisés, et le calcul ne porte que sur les établissements où un homme et une femme occupent le même emploi.",
    ],
    figures: [
      {
        value: "21,8 %",
        label: "Écart de revenu salarial",
        detail: "2024, secteur privé. 22 060 € pour les femmes, 28 220 € pour les hommes. Le volume de travail n'est pas le même.",
      },
      {
        value: "14,0 %",
        label: "À temps de travail égal",
        detail: "Salaire net en équivalent temps plein, 2024. En 2025, l'écart EQTP publié est de 12,8 %.",
      },
      {
        value: "3,6 %",
        label: "Même emploi, même établissement",
        detail: "Estimation 2024. Sous-champ : 25 % des établissements, 40 % des équivalents temps plein.",
      },
      {
        value: "24 %",
        label: "Des postes les mieux payés",
        detail: "Part des femmes dans le 1 % des postes les plus rémunérés, contre 42 % de l'ensemble des postes en EQTP, en 2024.",
      },
    ],
    facts: [
      {
        heading: "Trois mesures, trois questions",
        paragraphs: [
          "Insee Focus n° 377, écart de salaire entre femmes et hommes en 2024, secteur privé : le revenu salarial annuel moyen est de 22 060 € pour les femmes et de 28 220 € pour les hommes, soit un écart de 21,8 %. Le volume de travail annuel des femmes est inférieur de 9,1 %, parce qu'elles sont moins souvent en emploi dans l'année et plus souvent à temps partiel. L'Insee ne répartit pas ce 9,1 % entre contrainte et choix.",
          "Une fois le temps de travail neutralisé, l'écart de salaire net en équivalent temps plein est de 14,0 % en 2024. Insee Première n° 2132, sur les salaires de 2025, donne un écart EQTP de 12,8 %, en baisse de 0,3 point sur un an et de 5,2 points en dix ans. Cette série 2025 ne republie pas, dans la livraison citée, l'écart à emploi identique.",
          "En comparant les femmes et les hommes qui exercent le même emploi dans le même établissement, l'écart net en équivalent temps plein tombe à 3,6 % en 2024. Le calcul n'est possible que là où les deux sont présents : 25 % des établissements, représentant 40 % des équivalents temps plein. Ces emplois sont plus souvent des postes d'employés, dans de très grandes entreprises, et plus souvent en CDD que l'ensemble.",
        ],
      },
      {
        heading: "Ce que l'Insee refuse d'en faire dire",
        paragraphs: [
          "L'Insee écrit que la ségrégation des métiers et des secteurs explique l'essentiel de l'écart en équivalent temps plein. En 2024, les femmes représentent 42 % des postes salariés du privé en équivalent temps plein, et 24 % du 1 % des postes les mieux rémunérés. En 2025, ces parts sont de 42,0 % et 24,7 %.",
          "Le même texte précise que les 3,6 % « ne peuvent pas être interprétés au sens strict comme une mesure de la discrimination salariale », faute d'observer l'expérience, l'ancienneté et le diplôme. Ces caractéristiques non observées peuvent agrandir ou réduire l'écart.",
        ],
      },
    ],
    limits: [
      "Le champ est le secteur privé. La fonction publique a d'autres écarts, non détaillés dans cette fiche.",
      "« À travail égal » dans la phrase courante ne correspond à aucune des trois définitions tant qu'on ne dit pas laquelle. Le 21,8 % n'est pas un écart à travail égal. Le 3,6 % n'est pas un écart de 25 %.",
      "Le temps partiel peut être subi. L'Insee le dit et ne publie pas, dans ces pages, la part subie qui expliquerait les 9,1 % de volume.",
      "La baisse de l'écart EQTP entre 2024 (14,0 % dans le Focus, 13,0 % dans Insee Première sur la moyenne des salaires) tient aussi à des définitions de livraison. On cite ici chaque pourcentage avec sa publication, sans les fusionner.",
    ],
    chart: {
      title: "Trois écarts de salaire femmes / hommes, secteur privé, 2024",
      unit: "%",
      note: "Insee Focus n° 377. Le troisième barreau n'est pas une mesure stricte de discrimination, selon l'Insee.",
      data: [
        { label: "Revenu salarial", value: 21.8 },
        { label: "Temps de travail égal", value: 14 },
        { label: "Même emploi", value: 3.6 },
      ],
    },
    sources: [
      {
        title: "Écart de salaire entre femmes et hommes en 2024",
        publisher: "Insee Focus n° 377",
        url: "https://www.insee.fr/fr/statistiques/8743657",
        date: "Année 2024",
        note: "21,8 %, 14,0 %, 3,6 %, et la mise en garde méthodologique.",
      },
      {
        title: "Les salaires dans le secteur privé en 2025",
        publisher: "Insee Première n° 2132",
        url: "https://www.insee.fr/fr/statistiques/9087193",
        date: "Année 2025",
        note: "Écart net en EQTP : 12,8 %. Femmes : 24,7 % du 1 % des salaires les plus élevés.",
      },
      {
        title: "Les salaires dans le secteur privé en 2024",
        publisher: "Insee Première n° 2079",
        url: "https://www.insee.fr/fr/statistiques/8657156",
        date: "Année 2024",
        note: "Écart EQTP de 13,0 % dans cette livraison. 24,2 % de femmes dans le 1 % supérieur.",
      },
    ],
    argumentaire:
      "« Les femmes gagnent 25 % de moins à travail égal » ne correspond pas aux mesures de l'Insee. Secteur privé, 2024 (Insee Focus n° 377) : écart de revenu salarial 21,8 % (22 060 € contre 28 220 €), dont une partie vient du volume de travail (−9,1 %). À temps égal, l'écart net est de 14,0 %. Pour le même emploi dans le même établissement, il est de 3,6 %, sur une partie seulement des établissements, et l'Insee écrit que ce n'est pas une mesure stricte de discrimination. En 2025, l'écart à temps égal est de 12,8 % (Insee Première n° 2132). Source : insee.fr/fr/statistiques/8743657.",
  },
  {
    slug: "retraites-pauvres",
    title: "Les retraités sont les plus pauvres",
    themes: ["economie", "societe"],
    tags: ["pauvreté", "retraites", "niveau de vie", "insee"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Le taux est celui de la France métropolitaine, au seuil de 60 % du niveau de vie médian. Il n'est pas le taux Eurostat, dont le champ et parfois l'année diffèrent. Les deux ne sont pas moyennés.",
    ],
    argumentaireCourt: "« Les retraités sont les plus pauvres » est faux. Insee, 2024, France métropolitaine : 10,4 % des retraités sous le seuil de pauvreté, 15,4 % pour l'ensemble, 36,1 % pour les chômeurs. 1,6 million de retraités restent sous le seuil.",
    reviewed: "2026-11-08",
    summary: [
      "En 2024, en France métropolitaine, le taux de pauvreté des retraités est de 10,4 %. Celui de l'ensemble de la population est de 15,4 %.",
      "Plusieurs catégories ont un taux plus élevé : 36,1 % des chômeurs, 34,0 % des personnes en famille monoparentale, 37,6 % des autres inactifs, 22,4 % des enfants de moins de 18 ans.",
      "Le constat ne dit pas que la pauvreté des retraités est nulle. L'Insee en compte 1,6 million sous le seuil. Il dit que « les plus pauvres », au sens du taux le plus haut, ne sont pas les retraités.",
    ],
    figures: [
      {
        value: "10,4 %",
        label: "Taux de pauvreté des retraités",
        detail: "2024, seuil à 60 % du niveau de vie médian. 11,1 % en 2023.",
      },
      {
        value: "15,4 %",
        label: "Taux de l'ensemble",
        detail: "9,8 millions de personnes, seuil de 1 337 € par mois.",
      },
      {
        value: "36,1 %",
        label: "Taux de pauvreté des chômeurs",
        detail: "Même seuil, même année, personnes de 18 ans ou plus.",
      },
      {
        value: "1,6 million",
        label: "De retraités pauvres",
        detail: "1 601 000 personnes en 2024, après 1 683 000 en 2023.",
      },
    ],
    facts: [
      {
        heading: "Le taux, le seuil, le champ",
        paragraphs: [
          "Insee Première n° 2117, niveau de vie et pauvreté en 2024 : 9,8 millions de personnes en logement ordinaire en France métropolitaine vivent sous le seuil de pauvreté monétaire, fixé à 1 337 € par mois, soit 60 % du niveau de vie médian. Le taux est stable à 15,4 %, au plus haut de la série commencée en 1996.",
          "Le taux des retraités baisse de 0,7 point et s'établit à 10,4 %, au même niveau que celui des actifs de 18 ans ou plus. Le taux des salariés est de 6,9 %, celui des indépendants de 18,4 %, celui des chômeurs de 36,1 %, celui des autres inactifs (dont les étudiants) de 37,6 %, celui des enfants de moins de 18 ans de 22,4 %, celui des familles monoparentales de 34,0 %.",
          "Le niveau de vie médian des retraités augmente de 3,5 % en euros constants en 2024, contre 1,8 % pour l'ensemble. L'Insee l'explique par les revalorisations des pensions de base (+5,3 % au 1er janvier) et de l'Agirc-Arrco (+1,6 % au 1er novembre 2023, après +4,9 % un an plus tôt), et par des mesures visant les retraités les plus modestes, dont le minimum contributif et l'allocation de solidarité aux personnes âgées. Il écrit que ce niveau de vie médian dépasse légèrement celui de l'ensemble de la population.",
        ],
      },
      {
        heading: "Ce que « pauvre » veut dire ici",
        paragraphs: [
          "Le taux est monétaire. Il rapporte les revenus du ménage, prestations incluses, au nombre d'unités de consommation. Il ne mesure pas le patrimoine, le loyer déjà payé, ni la santé.",
          "Le champ exclut les personnes hors logement ordinaire, dont une partie des résidents d'établissements pour personnes âgées. Le taux des retraités en logement ordinaire n'est donc pas celui de toutes les personnes de plus de 65 ans.",
        ],
      },
    ],
    limits: [
      "Un taux plus bas que la moyenne laisse 1,6 million de retraités sous le seuil. « Pas les plus pauvres » n'est pas « pas pauvres ».",
      "Les personnes seules de 65 ans ou plus, quand la personne de référence a cet âge, ont un taux de 17,0 % en 2024, au-dessus de la moyenne. Le statut « retraité » et le ménage « personne âgée seule » ne se confondent pas.",
      "La baisse de 0,7 point en 2024 suit une période où le taux des retraités avait augmenté, à 11,1 % en 2023. Une année ne fixe pas une tendance.",
      "Le seuil de 1 337 € est un seuil statistique, pas un budget type publié par l'Insee.",
    ],
    chart: {
      title: "Taux de pauvreté selon le statut, 2024",
      unit: "%",
      note: "Insee Première n° 2117. Seuil à 60 % du niveau de vie médian. France métropolitaine, logement ordinaire.",
      data: [
        { label: "Salariés", value: 6.9 },
        { label: "Retraités", value: 10.4 },
        { label: "Ensemble", value: 15.4 },
        { label: "Enfants < 18 ans", value: 22.4 },
        { label: "Familles mono.", value: 34 },
        { label: "Chômeurs", value: 36.1 },
      ],
    },
    sources: [
      {
        title: "Niveau de vie et pauvreté en 2024",
        publisher: "Insee Première n° 2117",
        url: "https://www.insee.fr/fr/statistiques/9019316",
        date: "Revenus 2024",
        note: "Taux par statut, seuil de 1 337 €, niveau de vie médian des retraités.",
      },
      {
        title: "Pauvreté selon le statut d'activité et le seuil",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/3565856",
        date: "Série 2020-2024",
        note: "Même taux de 10,4 % pour les retraités en 2024, au seuil de 60 %.",
      },
      {
        title: "Pensions at a Glance 2025 — pauvreté des 65+",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/old-age-income-poverty_3cd946d7.html",
        date: "2022 / publié 2025",
        note: "France ≈ 6,1 % vs moyenne OCDE ≈ 14,8 % (seuil 50 % du médian). ≠ seuil Insee 60 %.",
      },
    ],
    argumentaire:
      "« Les retraités sont les plus pauvres » est contredit par l'Insee. En 2024, au seuil de 60 % du niveau de vie médian (1 337 € par mois), le taux de pauvreté des retraités est de 10,4 %, contre 15,4 % pour l'ensemble de la population, 36,1 % pour les chômeurs, 34,0 % pour les familles monoparentales et 22,4 % pour les enfants (Insee Première n° 2117, France métropolitaine, logement ordinaire). 1,6 million de retraités restent sous ce seuil. Leur niveau de vie médian dépasse légèrement celui de l'ensemble. Source : insee.fr/fr/statistiques/9019316.",
  },
  {
    slug: "nucleaire-marginal",
    title: "Le nucléaire est marginal dans l'électricité française",
    themes: ["energie", "economie"],
    tags: ["rte", "nucléaire", "électricité", "mix"],
    verdict: "faux",
    solidity: 1,
    international: [
      "68,1 % est la part dans l'électricité produite en France métropolitaine en 2025 (RTE). La fiche ne compare pas ce mix à celui de l'Allemagne ou de la Suède, et ne le présente pas comme la part du nucléaire dans toute l'énergie.",
    ],
    argumentaireCourt: "« Le nucléaire est marginal » est faux pour l'électricité. RTE, 2025 : 373 TWh, soit 68,1 % de la production métropolitaine. Ce n'est pas 68,1 % de toute l'énergie consommée.",
    reviewed: "2026-11-08",
    summary: [
      "En 2025, le nucléaire a produit 373,0 TWh en France métropolitaine, soit 68,1 % des 547,5 TWh produits.",
      "RTE place ensuite l'hydraulique (11,4 %), l'éolien (9,1 %) et le solaire (6,0 %). Le gaz représente 3,0 %, le charbon 0,1 %.",
      "La production bas-carbone, nucléaire et renouvelable ensemble, atteint 521,1 TWh, soit 95,2 % du total. « Marginal » ne décrit pas la première filière.",
    ],
    figures: [
      {
        value: "68,1 %",
        label: "Du mix électrique",
        detail: "Nucléaire, France métropolitaine, année 2025. 373,0 TWh.",
      },
      {
        value: "547,5 TWh",
        label: "Production totale",
        detail: "RTE, bilan électrique 2025. +1,5 % par rapport à 2024.",
      },
      {
        value: "95,2 %",
        label: "Bas-carbone",
        detail: "Nucléaire et renouvelable : 521,1 TWh. 95,0 % en 2024.",
      },
      {
        value: "0,1 %",
        label: "Charbon",
        detail: "0,7 TWh en 2025. Le fioul : 1,6 TWh, soit 0,3 %.",
      },
    ],
    facts: [
      {
        heading: "Le mix publié par RTE",
        paragraphs: [
          "Le bilan électrique 2025 de RTE donne une production de 547,5 TWh en France métropolitaine. La répartition publiée est : nucléaire 373,0 TWh (68,1 %), hydraulique 62,4 TWh (11,4 %), éolien terrestre et en mer 49,6 TWh (9,1 %), solaire 32,9 TWh (6,0 %), gaz 16,4 TWh (3,0 %), thermique renouvelable et déchets 10,9 TWh (2,0 %), fioul 1,6 TWh (0,3 %), charbon 0,7 TWh (0,1 %).",
          "RTE indique que le nucléaire a augmenté de 11,3 TWh par rapport à 2024 (+3 %), troisième année de hausse après le point bas de 2022 lié à la corrosion sous contrainte. Le gestionnaire écrit qu'entre 63 % et 77 % de la production des dix dernières années ont été nucléaires.",
          "Le volume bas-carbone, nucléaire plus renouvelable, atteint 521,1 TWh, soit 95,2 %, après 95,0 % en 2024. La part renouvelable seule recule à 27 %, après 27,9 % en 2024, notamment parce que l'hydraulique baisse de 12,9 TWh après une année 2024 très arrosée.",
        ],
      },
      {
        heading: "Ce que le pourcentage ne recouvre pas",
        paragraphs: [
          "Il s'agit de la production d'électricité, pas de toute l'énergie consommée. Le pétrole des transports et le gaz de chauffage ne sont pas dans ce 68,1 %.",
          "Le chiffre est métropolitain, annuel, et net des conventions de comptage de RTE. Une heure donnée, en hiver, sans vent et avec des réacteurs arrêtés, n'a pas le même mix que l'année entière. Le bilan décrit l'année, pas chaque heure.",
        ],
      },
    ],
    limits: [
      "68,1 % de l'électricité n'est pas 68,1 % de l'énergie finale. Cette fiche ne convertit pas les deux.",
      "La production fossile restante, surtout le gaz, existe : 16,4 TWh. « Marginal » est faux pour le nucléaire ; « exclusif » serait faux aussi.",
      "Les déchets et le démantèlement ne sont pas des TWh. Ils ne sont pas comptés dans la part de production.",
      "Le SDES, dans les chiffres clés de l'énergie 2026, retient une production nette d'électricité de 559 TWh et le même ordre de grandeur nucléaire, 373 TWh. L'écart de total avec les 547,5 TWh de RTE tient au périmètre (pompage, Corse, conventions). On ne moyenne pas les deux pourcentages.",
    ],
    chart: {
      title: "Production électrique par filière, 2025",
      unit: "%",
      note: "RTE, bilan électrique 2025, France métropolitaine. Total : 547,5 TWh. « Autres » regroupe le thermique renouvelable et déchets (2,0 %), le fioul (0,3 %) et le charbon (0,1 %).",
      data: [
        { label: "Nucléaire", value: 68.1 },
        { label: "Hydraulique", value: 11.4 },
        { label: "Éolien", value: 9.1 },
        { label: "Solaire", value: 6 },
        { label: "Gaz", value: 3 },
        { label: "Autres", value: 2.4 },
      ],
    },
    sources: [
      {
        title: "Bilan électrique 2025 — production",
        publisher: "RTE",
        url: "https://analysesetdonnees.rte-france.com/bilan-electrique-2025/production",
        date: "Année 2025",
        note: "373,0 TWh nucléaires, 68,1 %, total 547,5 TWh, bas-carbone 95,2 %.",
      },
      {
        title: "Bilan électrique 2025, rapport complet",
        publisher: "RTE",
        url: "https://assets.rte-france.com/prod/public/2026-03/Bilan-electrique-2025-rapport-complet.pdf",
        date: "Mars 2026",
        note: "Figure 2.2, mêmes volumes par filière.",
      },
      {
        title: "Chiffres clés de l'énergie — électricité",
        publisher: "SDES, ministère de la Transition écologique",
        url: "https://www.statistiques.developpement-durable.gouv.fr/edition-numerique/chiffres-cles-energie/15-electricite",
        date: "Édition 2026, année 2025",
        note: "Production nette 559 TWh, nucléaire 373 TWh. Périmètre distinct de celui de RTE.",
      },
    ],
    argumentaire:
      "« Le nucléaire est marginal dans l'électricité française » est faux. RTE, bilan 2025 : 373,0 TWh nucléaires sur 547,5 TWh produits en métropole, soit 68,1 %. Suivent l'hydraulique (11,4 %), l'éolien (9,1 %) et le solaire (6,0 %). Le gaz pèse 3,0 %, le charbon 0,1 %. Nucléaire et renouvelables ensemble : 95,2 %. Ce pourcentage est celui de l'électricité sur l'année, pas celui de toute l'énergie. Source : bilan électrique RTE 2025.",
  },
  {
    slug: "pays-le-plus-taxe",
    title: "La France est le pays le plus taxé au monde",
    themes: ["fiscalite", "economie"],
    tags: ["ocde", "prélèvements", "pib", "impôts"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "OCDE, recettes fiscales 2024 provisoires : Danemark 45,2 % du PIB, France 43,5 %, Autriche 43,4 %, moyenne des 38 pays 34,1 %, Mexique 18,3 %. Le classement couvre les membres de l'OCDE, pas le monde. Les cotisations sociales obligatoires sont incluses. Ce n'est pas le prélèvement sur chaque bulletin de salaire.",
    ],
    argumentaireCourt: "« La France est le pays le plus taxé du monde » dépasse le champ de l'OCDE. 2024, provisoire : 43,5 % du PIB, 2e sur 38, derrière le Danemark (45,2 %). Moyenne OCDE : 34,1 %. Cotisations incluses.",
    reviewed: "2026-11-08",
    summary: [
      "En 2024, le ratio impôts/PIB de la France est de 43,5 % selon l'OCDE. C'est le deuxième des 38 pays membres, derrière le Danemark (45,2 %) et devant l'Autriche (43,4 %). La moyenne de l'OCDE est de 34,1 %.",
      "Le classement est celui de l'OCDE, pas celui du monde. Les cotisations sociales obligatoires sont incluses dans le ratio.",
      "43,5 % du PIB n'est pas le taux prélevé sur chaque salaire. C'est le total des recettes rapporté à la production de l'année.",
    ],
    figures: [
      {
        value: "43,5 %",
        label: "Impôts et cotisations / PIB",
        detail: "France, 2024, donnée provisoire. 43,9 % en 2023.",
      },
      {
        value: "2e / 38",
        label: "Rang dans l'OCDE",
        detail: "Revenue Statistics 2025. Le Danemark est premier, à 45,2 %.",
      },
      {
        value: "34,1 %",
        label: "Moyenne OCDE",
        detail: "2024. Écart avec la France : 9,4 points de PIB.",
      },
      {
        value: "45,2 %",
        label: "Danemark",
        detail: "Premier ratio de l'OCDE en 2024, deuxième année consécutive.",
      },
    ],
    facts: [
      {
        heading: "Le ratio et le rang",
        paragraphs: [
          "La fiche pays de Revenue Statistics 2025 indique que le ratio impôts/PIB de la France baisse de 0,4 point, de 43,9 % en 2023 à 43,5 % en 2024. La France y est classée 2e des 38 pays de l'OCDE, comme en 2023. La moyenne de l'OCDE passe de 33,7 % à 34,1 %.",
          "L'édition française du même rapport confirme le classement 2024 : Danemark 45,2 %, France 43,5 %, Autriche 43,4 %. Le Mexique est au bas du tableau, à 18,3 %. Les données 2024 sont provisoires.",
          "L'OCDE définit ici les impôts comme des versements obligatoires sans contrepartie aux administrations publiques. Les cotisations sociales obligatoires versées à ces administrations sont comptées comme des impôts. Un pays qui finance retraite et santé par cotisation affiche, à prélèvement des ménages comparable, un ratio plus haut qu'un pays qui les finance par des primes privées.",
        ],
      },
      {
        heading: "Ce que 43,5 % n'est pas",
        paragraphs: [
          "Le ratio divise des recettes par le PIB. Il ne dit pas qu'un salaire de 100 € laisse 56,50 €. Le coin socio-fiscal d'un célibataire au salaire moyen est un autre indicateur, Taxing Wages, non repris dans cette fiche.",
          "« Au monde » ajouterait des pays hors OCDE que cette livraison ne classe pas. Le dire à partir du seul tableau des 38 est une extension.",
        ],
      },
    ],
    limits: [
      "Les données 2024 sont provisoires. Le rang peut bouger lors de la révision, comme entre une estimation et les chiffres définitifs.",
      "Le ratio ne mesure ni la progressivité, ni la fraude, ni le service reçu en retour.",
      "Comparer des pays dont la protection sociale est publique ou privée sans le rappeler change le sens du classement. L'OCDE le précise dans sa définition.",
      "Cette fiche ne dit pas si 43,5 % est trop ou pas assez. Elle situe le chiffre et le rang publiés.",
    ],
    chart: {
      title: "Recettes fiscales et cotisations en % du PIB, 2024",
      unit: "% du PIB",
      note: "OCDE, Revenue Statistics 2025, données 2024 provisoires. Les cotisations sociales obligatoires sont incluses.",
      data: [
        { label: "Danemark", value: 45.2 },
        { label: "France", value: 43.5 },
        { label: "Autriche", value: 43.4 },
        { label: "Moyenne OCDE", value: 34.1 },
      ],
    },
    sources: [
      {
        title: "Revenue Statistics 2025 : France",
        publisher: "OCDE",
        url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/12/revenue-statistics-2025-country-notes_3708be73/france_77750c88/c55b0aeb-en.pdf",
        date: "Décembre 2025, année 2024 provisoire",
        note: "43,5 % du PIB, 2e sur 38, moyenne 34,1 %.",
      },
      {
        title: "Statistiques des recettes publiques 2025",
        publisher: "OCDE",
        url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2025/12/revenue-statistics-2025_07ca0a8e/f7a1e5e4-fr.pdf",
        date: "Décembre 2025",
        note: "Danemark 45,2 %, France 43,5 %, Autriche 43,4 %, Mexique 18,3 %.",
      },
    ],
    argumentaire:
      "« La France est le pays le plus taxé au monde » dépasse le classement publié. OCDE, Revenue Statistics 2025, année 2024 provisoire : la France est à 43,5 % du PIB, 2e des 38 pays membres, derrière le Danemark (45,2 %) et devant l'Autriche (43,4 %). La moyenne OCDE est de 34,1 %. Le ratio inclut les cotisations sociales obligatoires et ne mesure pas le prélèvement sur chaque salaire. Il ne classe pas les pays hors OCDE. Source : oecd.org, Revenue Statistics 2025.",
  },
  {
    slug: "plus-d-industrie",
    title: "La France n'a plus d'industrie",
    themes: ["economie"],
    tags: ["industrie", "valeur ajoutée", "pib", "insee"],
    verdict: "faux",
    solidity: 1,
    international: [
      "13,5 % est la part française de la valeur ajoutée en 2025, provisoire. Le tableau de l'Insee ne dit pas si elle est haute ou basse par rapport à un autre pays. Cette fiche ne lui ajoute pas un pourcentage étranger.",
    ],
    argumentaireCourt: "« La France n'a plus d'industrie » est faux. Insee, 2025 provisoire : 358,5 Md€ de valeur ajoutée industrielle, soit 13,5 % du total. L'industrie est minoritaire. Elle n'est pas nulle.",
    reviewed: "2026-11-08",
    summary: [
      "En 2025, la valeur ajoutée de l'industrie — manufacturière, extractive et autres — est de 358,5 milliards d'euros, sur 2 664,9 milliards pour l'ensemble des branches.",
      "Cela représente 13,5 % de la valeur ajoutée. La part est minoritaire. Elle n'est pas nulle. « N'a plus » est une phrase absolue, contredite par les comptes nationaux.",
      "Les services principalement marchands pèsent 1 536,8 milliards, soit 57,7 %. Dire que l'économie est surtout tertiaire est compatible avec les comptes. Dire que l'industrie a disparu ne l'est pas.",
    ],
    figures: [
      {
        value: "358,5 Md€",
        label: "Valeur ajoutée industrielle",
        detail: "2025, provisoire. Industrie manufacturière, industries extractives et autres.",
      },
      {
        value: "13,5 %",
        label: "De la valeur ajoutée",
        detail: "358,5 / 2 664,9. Comptes nationaux, base 2020.",
      },
      {
        value: "57,7 %",
        label: "Services marchands",
        detail: "1 536,8 Md€ en 2025. Premier bloc de la valeur ajoutée.",
      },
      {
        value: "43,6 Md€",
        label: "Matériels de transport",
        detail: "Valeur ajoutée 2025 de cette seule branche manufacturière, à l'intérieur des 358,5 Md€.",
      },
    ],
    facts: [
      {
        heading: "Les comptes de branches",
        paragraphs: [
          "Le tableau de l'Insee « Valeur ajoutée par branche », comptes nationaux base 2020, donne pour 2025, en données provisoires et en milliards d'euros courants : agriculture 41,3 ; industrie manufacturière, extractive et autres 358,5 ; construction 148,5 ; services principalement marchands 1 536,8 ; services principalement non marchands 579,8 ; ensemble 2 664,9.",
          "358,5 divisé par 2 664,9 égale 13,5 %. En 2024, données semi-définitives, l'industrie est à 366,3 milliards sur 2 624,9, soit 14,0 %. La baisse en valeur entre ces deux années provisoires n'est pas, à elle seule, une disparition : l'Insee publie aussi des volumes, et cette fiche s'en tient aux montants en euros courants du tableau cité.",
          "À l'intérieur de l'industrie, en 2025 : énergie, eau et déchets 59,3 milliards ; denrées alimentaires, boissons et tabac 48,2 ; équipements électriques, électroniques et machines 37,8 ; matériels de transport 43,6 ; autres industries manufacturières 168,0. Le raffinage est à 1,7 milliard.",
        ],
      },
      {
        heading: "Part minoritaire, activité existante",
        paragraphs: [
          "Les services principalement marchands font 57,7 % de la valeur ajoutée (1 536,8 / 2 664,9). Les services non marchands, qui regroupent administration publique, enseignement, santé et action sociale, font 21,8 % (579,8 / 2 664,9). La construction fait 5,6 %, l'agriculture 1,5 %.",
          "Une économie à majorité de services et une industrie à 358,5 milliards d'euros sont deux phrases vraies en même temps. La phrase « n'a plus d'industrie » n'est vraie avec aucune des deux.",
        ],
      },
    ],
    limits: [
      "La valeur ajoutée n'est pas l'emploi industriel, ni la production brute, ni la part dans les exportations. Un emploi détruit dans une usine n'est pas contredit par un total national encore élevé.",
      "2025 est provisoire, 2024 semi-définitif. Les comptes seront révisés.",
      "Le partage industrie / services dépend de la nomenclature. L'Insee range l'énergie dans le bloc industriel de ce tableau. Un autre découpage, limité au manufacturier, donnerait un pourcentage plus bas, toujours positif.",
      "Les pourcentages sont arrondis au dixième. Leur somme peut faire 100,1 ou 99,9.",
    ],
    chart: {
      title: "Part de la valeur ajoutée par grand bloc, 2025",
      unit: "%",
      note: "Insee, comptes nationaux, base 2020, données provisoires. 358,5 Md€ / 2 664,9 Md€ = 13,5 % pour l'industrie.",
      data: [
        { label: "Services marchands", value: 57.7 },
        { label: "Services non marchands", value: 21.8 },
        { label: "Industrie", value: 13.5 },
        { label: "Construction", value: 5.6 },
        { label: "Agriculture", value: 1.5 },
      ],
    },
    sources: [
      {
        title: "Valeur ajoutée par branche",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2830197",
        date: "Mai 2026, séries jusqu'en 2025 (p)",
        note: "358,5 Md€ pour l'industrie en 2025, ensemble 2 664,9 Md€. Base 2020, euros courants.",
      },
      {
        title: "Les comptes de la Nation en 2025",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8988793",
        date: "Paru le 29 mai 2026",
        note: "Cadre des comptes annuels, base 2020. 2025 provisoire.",
      },
      {
        title: "Valeur ajoutée par branche (NACE) — part manufacturière",
        publisher: "Eurostat, nama_10_a10",
        url: "https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table",
        date: "2024",
        note: "Manufacturier ≈ 10,2 % du PIB (FR) vs ≈ 18,1 % (DE). ≠ bloc Insee industrie 13,5 %.",
      },
    ],
    argumentaire:
      "« La France n'a plus d'industrie » est faux au sens des comptes nationaux. Insee, valeur ajoutée 2025 provisoire : 358,5 milliards d'euros pour l'industrie manufacturière, extractive et autres, sur 2 664,9 milliards, soit 13,5 %. Les services marchands pèsent 57,7 %. L'industrie est minoritaire. Elle n'est pas à zéro. Le chiffre est une valeur ajoutée en euros courants, pas un effectif d'usines. Source : insee.fr/fr/statistiques/2830197.",
  },
  {
    slug: "immigres-rapportent",
    title: "Les immigrés rapportent plus qu'ils ne coûtent",
    themes: ["immigration", "fiscalite"],
    tags: ["budget", "cotisations", "ocde", "origine", "Danemark", "nés à l'étranger"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "Sur ce sujet économique, les voisins servent de repère de débat — pas de chiffre à coller sur la France. Là où Danemark, Belgique et OCDE ventilent l'origine, la moyenne « immigrés » masque des tranches de signe ou d'intensité différents. Détail chiffré : encart ci-dessus et bloc Faits « Ce que publient les voisins ».",
      "Moyenne OCDE des 25, nés à l'étranger, 2006–2018 : +1,56 % / +0,88 % / −0,16 % du PIB selon la colonne. En C2, solde négatif pour les nés à l'étranger dans 18 pays sur 25 (et pour les natifs dans 20), budgets souvent en déficit.",
      "L'OCDE cite Chojnicki, Ragot et Sokhna (2018) pour la France, 1979–2011 : contribution nette faible, entre −0,5 % et +0,5 % du PIB.",
    ],
    argumentaireCourt:
      "Partiellement vrai. OCDE France : +1,02 / +0,25 / −0,85 % du PIB. Chez les voisins qui ventilent l'origine : Danemark +11 / −27 Md DKK ; Belgique BNB −1 224 € (UE) vs −2 506 € (hors UE) vs moyenne ; Suède OCDE 179 % / 109 %. Pas de solde fiscal Maghreb en France.",
    reviewed: "2026-12-03",
    summary: [
      "La phrase est vraie pour un périmètre, fausse pour un autre — et fausse si l'on traite « les immigrés » comme un bloc homogène.",
      "OCDE, France, nés à l'étranger, 2006-2018 : +1,02 % / +0,25 % / −0,85 % du PIB selon la colonne. Le tableau 4.1 français ne ventilue pas Maghreb / Asie.",
      "Bloc « Ce que publient les voisins » + encart Ailleurs : Danemark (+11 / −27 Md DKK, MENAPT −24), Belgique BNB (UE vs hors UE), OCDE / Suède (179 % / 109 %). Une tranche peut compenser une autre dans la moyenne.",
      "En France, le proxy publié n'est pas le solde fiscal par ethnie : c'est l'emploi par aire (UE 68,5 %, Maghreb 58,1 %, 15-64 ans, 2024).",
    ],
    figures: [
      {
        value: "+1,02 %",
        label: "France, postes individualisés",
        detail: "OCDE, nés à l'étranger, moyenne 2006-2018. Agrégat — pas une ligne Maghreb.",
      },
      {
        value: "−0,85 %",
        label: "France, budget complet",
        detail: "Colonne C2. Les nés en France sont à −3,25 % dans la même convention.",
      },
      {
        value: "+11 / −27",
        label: "Danemark, Md DKK, 2019",
        detail: "Ministère des Finances : occidentaux +11 ; non occidentaux −27 (MENAPT −24). Immigrés et descendants.",
      },
      {
        value: "179 % / 109 %",
        label: "Suède, ratio UE / hors UE",
        detail: "OCDE, 25-54 ans : recettes couvrant les dépenses imputées. Nés UE vs nés hors UE.",
      },
    ],
    facts: [
      {
        heading: "Le signe change avec la convention",
        paragraphs: [
          "Le tableau 4.1 de l'OCDE additionne, pour chaque groupe, les impôts et cotisations versés et les dépenses publiques qui lui sont attribuées. Pour la France, les nés à l'étranger sont à +1,02 % du PIB dans la spécification A, +0,25 % dans la spécification B/C1, −0,85 % dans la spécification C2.",
          "La spécification A ne compte que des postes individualisés. La spécification B ajoute les biens publics congestionnables. La spécification C2 ajoute les biens publics purs (défense, intérêts de la dette, institutions). L'OCDE présente les conventions parce que la littérature ne tranche pas laquelle est la bonne.",
          "Sur la même ligne, les personnes nées en France sont à +9,31 % (A), +4,17 % (B), −4,35 % (C1) et −3,25 % (C2). Ce ne sont pas des contributions par personne : les groupes n'ont pas la même taille.",
        ],
      },
      {
        heading: "Ce que publient les voisins",
        paragraphs: [
          "La France ne publie pas de solde budgétaire net par ethnie, ni une ligne Maghreb / Asie dans le tableau OCDE 4.1. Plusieurs voisins, eux, ventilent déjà par origine géographique ou groupe de pays. Ce n'est pas une case « race » : ce sont les nomenclatures nationales (occidental / non occidental, MENAPT, UE / hors UE).",
          "Danemark, ministère des Finances, 2019 (PDF révisé septembre 2023) : immigrés et descendants = −16 milliards de couronnes au total. Occidentaux : +11 milliards. Non occidentaux : −27 milliards. Dont MENAPT (Moyen-Orient, Afrique du Nord, Pakistan, Turquie) : −24 milliards ; autres non occidentaux : −3 milliards. Une tranche positive y compense, dans la moyenne, une tranche négative.",
          "Belgique, Banque nationale, 2020 (données 2016) : transferts nets de la 1re génération, écart à la moyenne nationale = −1 224 €/an (nés UE) contre −2 506 €/an (nés hors UE). Arrivés récents (0–5 ans) : +2 419 € (UE) contre −2 013 € (hors UE). La BNB lie surtout l'écart à l'emploi et aux salaires, pas seulement aux prestations reçues.",
          "OCDE, graphique 4.8, Europe, 25–54 ans, 2006–2018 : ratio budgétaire (recettes / dépenses imputées) plus favorable pour les nés dans un autre pays de l'UE que pour les nés hors UE. Suède : 179 % contre 109 %. Motif d'entrée (travail vs humanitaire) et emploi pèsent. Combler l'écart d'emploi à âge et diplôme donnés : plus de 0,5 pt de PIB en Belgique et en Suède ; plus d'un tiers de point au Danemark et aux Pays-Bas ; ~0,22 pt en France.",
        ],
      },
      {
        heading: "En France : l'emploi par aire, pas le solde fiscal",
        paragraphs: [
          "Le découpage français le plus proche pour parler de « qui tire / qui pèse » n'est pas fiscal : c'est l'emploi. Enquête Emploi 2024 (DGEF / Insee), 15–64 ans : immigrés UE27 68,5 % en emploi, Maghreb 58,1 %, ensemble immigrés 62,4 %, non-immigrés 69,8 %. Emploi ≠ contribution nette par personne — mais l'OCDE et la BNB lient clairement l'écart de recettes à l'écart d'emploi. Voir aussi la fiche « Les immigrés ont le même taux d'emploi ».",
        ],
      },
      {
        heading: "Rattacher les enfants change encore le solde",
        paragraphs: [
          "Le tableau 4.2 rattache aux nés à l'étranger leurs enfants nés en France. Pour la France, le solde A passe de +1,02 % à +0,46 % du PIB, le solde B/C1 de +0,25 % à −0,31 %, le solde C2 de −0,85 % à −1,41 %.",
          "L'OCDE écrit que ce déplacement est d'environ −0,5 point de PIB en moyenne, et qu'il est biaisé : les impôts que ces enfants paieront adultes ne sont pas comptés.",
        ],
      },
    ],
    limits: [
      "Origine géographique / occidental–non occidental / MENAPT ≠ « race » ni case ethnique à l'anglaise. Ce sont les catégories publiées par DST/FM ou l'OCDE.",
      "Le solde danois 2019 et le ratio suédois OCDE ne sont pas le budget français. On ne colle pas Copenhague sur Paris.",
      "La France n'a pas, dans ces sources, de grille fiscale Maghreb / Afrique / Asie comparable au ministère des Finances danois.",
      "Taux d'emploi par aire ≠ contribution nette par personne. Un solde C2 négatif ne signifie pas que le groupe « coûte la défense ».",
    ],
    chart: {
      title: "Solde budgétaire des nés à l'étranger, France",
      unit: "% du PIB",
      note: "OCDE, tableau 4.1, France, 2006-2018. Agrégat : pour la ventilation par origine, voir Danemark (FM) et ratio UE/hors UE (OCDE Europe) dans le texte.",
      data: [
        { label: "A individualisé", value: 1.02 },
        { label: "B / C1", value: 0.25 },
        { label: "C2 complet", value: -0.85 },
      ],
    },
    sources: [
      {
        title: "Perspectives des migrations internationales 2021",
        publisher: "OCDE",
        url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2021/10/international-migration-outlook-2021_ea4f9277/da2bbd99-fr.pdf",
        date: "2021, chapitre 4, tableaux 4.1–4.2, graphique 4.8",
        note: "France : +1,02 / +0,25 / −0,85. Suède 25-54 ans : ratio UE 179 %, hors UE 109 %. Écart d'emploi France ~0,22 pt PIB si comblé.",
      },
      {
        title: "Indvandreres nettobidrag til de offentlige finanser i 2019 (révisée)",
        publisher: "Finansministeriet (Danemark)",
        url: "https://fm.dk/media/5cnhiydz/indvandreres-nettobidrag-til-de-offentlige-finanser-i-2019_revideret-september-2023-a.pdf",
        date: "2019, PDF septembre 2023",
        note: "Occidentaux +11 Md DKK ; non occidentaux −27 ; MENAPT −24 ; autres non occidentaux −3 ; ensemble −16.",
      },
      {
        title: "Page de synthèse de l'analyse 2019",
        publisher: "Finansministeriet (Danemark)",
        url: "https://fm.dk/udgivelser/2023/september/oekonomisk-analyse-indvandreres-nettobidrag-til-de-offentlige-finanser-i-2019-revideret-version-september-2023/",
        date: "29 septembre 2023",
        note: "Reprend les totaux occidentaux / non occidentaux / MENAPT.",
      },
      {
        title: "L'impact économique de l'immigration en Belgique",
        publisher: "Banque nationale de Belgique",
        url: "https://www.nbb.be/doc/ts/publications/economicreview/2020/ecorev2020_special_digest_fr.pdf",
        date: "Revue économique, novembre 2020 (données 2016)",
        note: "1re génération, écart à la moyenne : UE −1 224 €/an, hors UE −2 506 €. Récents 0–5 ans : +2 419 € (UE) / −2 013 € (hors UE).",
      },
      {
        title: "Activité, emploi et chômage des immigrés de 2014 à 2024",
        publisher: "DGEF / Insee",
        url: "https://www.immigration.interieur.gouv.fr/documentation/etudes-et-statistiques/activite-emploi-et-chomage-des-immigres-de-2014-a-2024.html",
        date: "2024",
        note: "Proxy français par aire : UE27 68,5 % en emploi, Maghreb 58,1 %, ensemble immigrés 62,4 % (15-64 ans).",
      },
    ],
    argumentaire:
      "« Les immigrés rapportent plus qu'ils ne coûtent » dépend de la colonne OCDE (+1,02 / +0,25 / −0,85 % du PIB pour la France) et de qui est dans le groupe. La France ne publie pas ce solde par ethnie. Les voisins, si : Danemark FM 2019, occidentaux +11 Md DKK vs non occidentaux −27 (MENAPT −24) ; Belgique BNB, 1re génération −1 224 € (UE) vs −2 506 € (hors UE) par rapport à la moyenne ; OCDE / Suède, 25-54 ans, ratio 179 % (nés UE) contre 109 % (hors UE). En France, l'emploi par aire (Maghreb 58,1 % vs UE 68,5 %) montre la même hétérogénéité sans être un solde fiscal. Sources : OCDE 2021 ch. 4, Finansministeriet 2023, BNB 2020, DGEF/Insee.",
  },
  {
    slug: "insecurite-sentiment",
    title: "L'insécurité n'est qu'un sentiment",
    themes: ["securite"],
    tags: ["victimation", "homicide", "vrs", "ssmsi"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Les séries citées sont françaises. L'enquête de victimation et les faits enregistrés par la police ne sont pas un classement européen de la criminalité. Cette fiche ne leur ajoute pas un taux d'un autre pays.",
    ],
    argumentaireCourt: "« L'insécurité n'est qu'un sentiment » est faux. Insee, enquête VRS 2024, faits de 2023 : 643 000 victimes de violences physiques. SSMSI, faits enregistrés en 2024 : 976 victimes d'homicide. Le sentiment est mesuré à part : 22 % dans le quartier, 15 % au domicile.",
    reviewed: "2026-11-08",
    summary: [
      "Le sentiment d'insécurité est mesuré. Les actes aussi. Les deux ne sont pas la même série, et aucun des deux n'est nul.",
      "Insee, enquête Vécu et ressenti en matière de sécurité, édition 2024 : les questions de victimation portent sur 2023. 643 000 personnes de 18 ans ou plus déclarent des violences physiques (1,2 %), 325 000 des violences sexuelles physiques (0,6 %), 1 621 000 des violences sexuelles non physiques (3,1 %).",
      "SSMSI, bilan 2024, faits enregistrés par la police et la gendarmerie : 976 victimes d'homicide (−2 %, première baisse depuis 2020) et 4 290 victimes de tentative d'homicide (+7 %).",
      "Le même dispositif mesure le ressenti en 2024 : 15 % se disent souvent ou de temps en temps en insécurité à leur domicile, 22 % dans leur quartier ou village, 42 % dans les transports. 21 % ont déjà renoncé à sortir seuls.",
    ],
    figures: [
      {
        value: "643 000",
        label: "Victimes de violences physiques",
        detail: "Année 2023, enquête VRS 2024. 1,2 % des 18 ans ou plus. 47 % de femmes. Hors violences liées à un vol.",
      },
      {
        value: "976",
        label: "Victimes d'homicide enregistrées",
        detail: "Année 2024, police et gendarmerie, France. −2 % sur un an. Tentatives : 4 290, +7 %.",
      },
      {
        value: "22 %",
        label: "Insécurité dans le quartier",
        detail: "2024, souvent ou de temps en temps. Femmes 25 %, hommes 19 %.",
      },
      {
        value: "15 %",
        label: "Insécurité au domicile",
        detail: "2024. Femmes 18 %, hommes 12 %. Ce pourcentage n'est pas un nombre de victimes.",
      },
    ],
    facts: [
      {
        heading: "Les actes déclarés",
        paragraphs: [
          "La page Insee « Insécurité, victimation » reprend l'enquête VRS 2024 du SSMSI. Elle précise que les questions de victimation portent sur 2023. Le champ est la France métropolitaine, la Martinique, la Guadeloupe et La Réunion, personnes de 18 ans ou plus en logement ordinaire.",
          "Le tableau compte 643 000 victimes de violences physiques, 325 000 de violences sexuelles physiques et 1 621 000 de violences sexuelles non physiques. Ces déclarations ne sont pas les plaintes. Une partie des faits n'est pas portée à la connaissance de la police.",
        ],
      },
      {
        heading: "Les faits enregistrés",
        paragraphs: [
          "Le bilan statistique SSMSI 2024 compte, lui, ce que la police et la gendarmerie ont enregistré. En 2024 : 976 victimes d'homicide, 4 290 victimes de tentative d'homicide, 449 800 victimes de violences physiques enregistrées. Le communiqué du ministère reprend 976 et la baisse de 2 %, première depuis 2020.",
          "449 800 enregistrés et 643 000 déclarés à l'enquête ne se contredisent pas. L'année, le champ et la définition ne sont pas les mêmes. La fiche ne les additionne pas.",
        ],
      },
      {
        heading: "Le ressenti, mesuré à part",
        paragraphs: [
          "Le rapport VRS 2024 du SSMSI sépare les faits subis et le sentiment. En 2024, 15 % des personnes déclarent se sentir souvent ou de temps en temps en insécurité à leur domicile, 22 % dans leur quartier ou village, 42 % dans les transports, gares, stations ou aéroports. 21 % disent avoir renoncé à sortir seules.",
          "Le rapport donne aussi 11,5 millions de personnes pour le sentiment dans le quartier et 8,1 millions au domicile. Entre 2023 et 2024, ces effectifs augmentent de 8 % et de 13 %, hausses notées significatives au seuil de 1 %. Une personne peut se déclarer en insécurité sans avoir été victime dans l'année.",
        ],
      },
    ],
    limits: [
      "Dire que le sentiment existe ne dit pas qu'il est proportionné aux actes. Dire que les actes existent ne dit pas que le sentiment est une illusion.",
      "La victimation de l'enquête VRS 2024 décrit 2023. Le sentiment décrit 2024. Les homicides enregistrés décrivent 2024. Trois calendriers, trois définitions.",
      "976 homicides sont des victimes enregistrées, pas une enquête de victimation. Le champ géographique du bilan n'est pas celui de l'enquête.",
      "Aucun de ces chiffres n'est un taux par quartier, ni une cause, ni une comparaison avec un autre pays.",
    ],
    sources: [
      {
        title: "Insécurité, victimation",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8612552",
        date: "Enquête VRS 2024, faits de 2023",
        note: "643 000 violences physiques, 325 000 violences sexuelles physiques, 1 621 000 violences sexuelles non physiques.",
      },
      {
        title: "Insécurité et délinquance en 2024 : bilan statistique",
        publisher: "SSMSI",
        url: "https://statistiques.interieur.gouv.fr/ssmsi/files/ssmsi/2025-07/SSMSI-BA2024.pdf",
        date: "2025, année 2024",
        note: "976 victimes d'homicide (−2 %), 4 290 tentatives (+7 %), 449 800 violences physiques enregistrées.",
      },
      {
        title: "Communiqué — bilan statistique 2024",
        publisher: "Ministère de l'Intérieur",
        url: "https://www.interieur.gouv.fr/actualites/communiques-de-presse/insecurite-et-delinquance-en-2024-bilan-statistique-et-atlas-departemental-de-delinquance",
        date: "10 juillet 2025",
        note: "Reprend 976 homicides et la première baisse depuis 2020.",
      },
      {
        title: "Rapport d'enquête Vécu et ressenti en matière de sécurité, édition 2024",
        publisher: "SSMSI, ministère de l'Intérieur",
        url: "https://www.interieur.gouv.fr/documentation/etudes-et-statistiques/vecu-et-ressenti-en-matiere-de-securite-victimation-delinquance-et-sentiment-dinsecurite-rapport.html",
        date: "Édition 2024",
        note: "15 % au domicile, 22 % dans le quartier ou le village, 42 % dans les transports, 21 % de renoncement à sortir seul. Souvent ou de temps en temps.",
      },
    ],
    argumentaire:
      "« L'insécurité n'est qu'un sentiment » est faux. L'Insee, à partir de l'enquête VRS 2024, compte pour 2023 643 000 victimes de violences physiques, 325 000 de violences sexuelles physiques et 1 621 000 de violences sexuelles non physiques, parmi les 18 ans ou plus. Le SSMSI compte, pour 2024, 976 victimes d'homicide enregistrées et 4 290 tentatives. Le sentiment est une autre mesure : 15 % au domicile, 22 % dans le quartier ou le village. Les deux existent. Ils ne se remplacent pas. Sources : insee.fr/fr/statistiques/8612552 et bilan SSMSI 2024.",
  },
  {
    slug: "attentats-islam",
    title: "Les attentats n'ont rien à voir avec l'islam",
    themes: ["securite"],
    tags: ["europol", "te-sat", "djihadiste", "ue"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "Les totaux sont ceux de l'Union européenne, tels que les États membres les déclarent à Europol. En 2024, 14 États ont déclaré 58 attentats ; l'Italie en a déclaré 20 et la France 14, toutes catégories confondues. En 2025, 10 États en ont déclaré 45. La France en a déclaré 14, dont 10 classés djihadistes et 4 classés terrorisme de droite.",
      "Ces tableaux ne décrivent pas les musulmans. Europol classe des attentats et des arrestations, pas une population.",
    ],
    argumentaireCourt: "« Les attentats n'ont rien à voir avec l'islam » est trop catégorique. Europol, UE, 2024 : 24 attentats djihadistes sur 58, les plus meurtriers (5 tués). D'autres catégories existent. 2025 : 24 sur 45. Cela ne décrit pas les musulmans.",
    reviewed: "2026-11-08",
    summary: [
      "Europol classe une partie des attentats déclarés dans l'Union européenne comme djihadistes, et une autre partie autrement. « Rien à voir » ne correspond pas à ce classement.",
      "TE-SAT 2025, année 2024 : 58 attentats (34 aboutis, 5 échoués, 19 déjoués), déclarés par 14 États. 24 sont djihadistes, 21 de gauche et anarchistes, 8 autres ou non précisés, 4 séparatistes, 1 de droite.",
      "La catégorie djihadiste est la plus meurtrière cette année-là : 5 personnes tuées, 18 blessées. Six attentats djihadistes aboutis : France 2, Allemagne 2, Irlande 1, Pays-Bas 1. Dix-huit déjoués.",
      "TE-SAT 2026, année 2025 : 45 attentats. 24 djihadistes, dont 9 aboutis. Cinq personnes tuées et 81 blessées dans cette catégorie. Cinq attentats sont classés de droite, 12 de gauche et anarchistes, 4 autres, aucun séparatiste vérifié.",
    ],
    figures: [
      {
        value: "24 / 58",
        label: "Attentats djihadistes, UE, 2024",
        detail: "Plus grande part. 6 aboutis, 18 déjoués. 5 tués, 18 blessés. Seul l'attentat de Solingen a été revendiqué par l'organisation État islamique.",
      },
      {
        value: "289",
        label: "Arrestations djihadistes, 2024",
        detail: "Sur 449 arrestations liées au terrorisme. Espagne 78, France 58. Arrestation n'est pas condamnation.",
      },
      {
        value: "24 / 45",
        label: "Attentats djihadistes, UE, 2025",
        detail: "9 aboutis : Allemagne 4, France 2, Autriche 1, Irlande 1, Espagne 1. 15 déjoués. 5 tués, 81 blessés.",
      },
      {
        value: "5",
        label: "Attentats classés de droite, 2025",
        detail: "1 abouti, en France, 1 personne tuée. 4 déjoués. La catégorie djihadiste n'est pas la seule.",
      },
    ],
    facts: [
      {
        heading: "2024, tel qu'Europol le classe",
        paragraphs: [
          "Le rapport TE-SAT 2025 compte 58 attentats terroristes dans l'UE en 2024. La répartition publiée est : 24 djihadistes, 21 de gauche et anarchistes, 8 autres ou non précisés, 4 séparatistes, 1 de droite. Europol emploie ces intitulés. La fiche les reprend tels quels.",
          "Sur les 24 attentats djihadistes, 6 sont aboutis et 18 déjoués. Les aboutis : France 2, Allemagne 2, Irlande 1, Pays-Bas 1. Les déjoués : France 9, Autriche 3, Allemagne 4, Belgique 1, Espagne 1. Europol écrit que 20 des 24 sont le fait d'acteurs isolés, et que seul l'attentat de Solingen a été revendiqué par l'organisation État islamique.",
          "449 personnes ont été arrêtées pour des infractions liées au terrorisme, dont 289 dans la catégorie djihadiste. 320 condamnations pour terrorisme djihadiste ont été prononcées dans l'UE en 2024. Une arrestation, une condamnation et un attentat ne sont pas le même objet.",
        ],
      },
      {
        heading: "2025 confirme la catégorie, pas l'exclusivité",
        paragraphs: [
          "Le TE-SAT 2026 compte 45 attentats en 2025 : 22 aboutis, 20 déjoués, 3 échoués. La catégorie djihadiste en représente 24, dont 9 aboutis et 15 déjoués. Elle reste la plus meurtrière : 5 tués, 81 blessés.",
          "Les autres catégories existent dans le même tableau : 5 de droite (1 abouti en France, 1 tué), 12 de gauche et anarchistes (11 aboutis, surtout en Italie, sans victime selon Europol), 4 autres ou non précisés, aucun séparatiste vérifié. 347 arrestations djihadistes sur 486, dont 100 en Espagne et 64 en France.",
          "La France a déclaré 2 attentats djihadistes aboutis en 2024 et 2 en 2025. Europol ne dit pas que tous les attentats commis en France relèvent de cette catégorie. En 2025, la France en a aussi déclaré 4 classés terrorisme de droite.",
        ],
      },
    ],
    limits: [
      "Une catégorie Europol « djihadiste » ne décrit pas les musulmans, ni l'islam comme ensemble de croyants. La fiche ne fait pas ce glissement.",
      "Abouti, échoué et déjoué sont additionnés par Europol dans le total des attentats. Un complot déjoué n'est pas un attentat accompli. Les deux sont indiqués séparément.",
      "Les États membres déclarent les faits. Un changement de qualification d'une année à l'autre peut déplacer un attentat de catégorie.",
      "Les intitulés « droite », « gauche et anarchiste » et « séparatiste » sont ceux du rapport. Ils ne sont pas un commentaire sur des électeurs.",
    ],
    chart: {
      title: "Attentats déclarés dans l'UE en 2024, par catégorie Europol",
      unit: "attentats",
      note: "Europol, TE-SAT 2025. 58 = 24 + 21 + 8 + 4 + 1. Aboutis, échoués et déjoués sont dans le total.",
      data: [
        { label: "Djihadiste", value: 24 },
        { label: "Gauche et anarchiste", value: 21 },
        { label: "Autre", value: 8 },
        { label: "Séparatiste", value: 4 },
        { label: "Droite", value: 1 },
      ],
    },
    sources: [
      {
        title: "EU Terrorism Situation and Trend Report 2025",
        publisher: "Europol",
        url: "https://www.europol.europa.eu/cms/sites/default/files/documents/EU_TE-SAT_2025.pdf",
        date: "Publié le 24 juin 2025, année 2024",
        note: "58 attentats, dont 24 djihadistes. 5 tués et 18 blessés dans cette catégorie. 289 arrestations djihadistes.",
      },
      {
        title: "Page du TE-SAT 2025",
        publisher: "Europol",
        url: "https://www.europol.europa.eu/publication-events/main-reports/european-union-terrorism-situation-and-trend-report-2025-eu-te-sat",
        date: "24 juin 2025",
        note: "Accès au rapport et aux synthèses, dont la synthèse en français.",
      },
      {
        title: "EU Terrorism Situation and Trend Report 2026",
        publisher: "Europol",
        url: "https://www.europol.europa.eu/cms/sites/default/files/documents/EU-TE-SAT-2026.pdf",
        date: "2026, année 2025",
        note: "45 attentats, dont 24 djihadistes, 5 de droite, 12 de gauche et anarchistes, 4 autres. 5 tués et 81 blessés dans la catégorie djihadiste.",
      },
      {
        title: "TE-SAT 2026, résumé en français",
        publisher: "Europol",
        url: "https://www.europol.europa.eu/cms/sites/default/files/documents/EU-TE-SAT-2026-R%C3%A9sum%C3%A9-fr.pdf",
        date: "2026",
        note: "24 des 45 attaques et 347 des 486 arrestations classées djihadistes.",
      },
    ],
    argumentaire:
      "« Les attentats n'ont rien à voir avec l'islam » est trop catégorique. Europol, TE-SAT 2025, Union européenne, année 2024 : 24 des 58 attentats sont classés djihadistes, et cette catégorie est la plus meurtrière (5 tués, 18 blessés). Les autres catégories existent : 21 de gauche et anarchistes, 8 autres, 4 séparatistes, 1 de droite. TE-SAT 2026, année 2025 : 24 djihadistes sur 45, 5 tués et 81 blessés, à côté de 5 attentats de droite et de 12 de gauche et anarchistes. Le classement porte sur des attentats, pas sur les musulmans. Sources : rapports Europol TE-SAT 2025 et 2026.",
  },

];

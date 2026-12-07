import type { Ailleurs } from "@/lib/types";

/**
 * Lot « voisins / sources officielles internationales »
 * — fiches qui n'avaient pas encore d'encart Ailleurs, ou trop mince.
 * Règle : chiffre déjà porté (ou aligné) par une source institutionnelle ;
 * la nuance dit ce que le chiffre ne transporte pas en France.
 */
export const AILLEURS_LOT_VOISINS: Record<string, Ailleurs[]> = {
  // ——— Immigration ———
  "rien-prouver-sans-stats-ethniques": [
    {
      pays: "Suède",
      vision: "Les voisins qui croisent l'origine publient des écarts",
      fait: "Brå, 2021 (2015–2018) : être suspect est 2,5 fois plus fréquent chez les nés à l'étranger, et 3,2 fois chez les nés en Suède de deux parents nés à l'étranger, que chez les nés en Suède de deux parents nés en Suède. Après âge, sexe, revenu, diplôme et type de commune, le sur-risque des nés à l'étranger reste d'environ 1,8 — il ne disparaît pas.",
      url: "https://bra.se/rapporter/arkiv/2021-08-25-misstankta-for-brott-bland-personer-med-inrikes-respektive-utrikes-bakgrund",
      publisher: "Brå",
      date: "2021 (période 2015–2018)",
    },
    {
      pays: "Danemark · Pays-Bas · Allemagne",
      vision: "Même type d'écart descriptif, d'autres nomenclatures",
      fait: "Danemark (Justice / DST, 2023) : hommes descendants non occidentaux, index âge-corrigé ≈ ×2,6 (code pénal) et ×2,9 (violences). Pays-Bas (CBS, 2022) : 61 suspects /10 000 d'origine néerlandaise vs 202 (migration non occidentale), 295 (Maroc), 357 (Antilles). Allemagne (BKA, PKS 2024) : 41,8 % des suspects non-allemands ; TVBZ hors droit des étrangers 5 091 vs 1 878. Ce n'est pas du « présupposé » — et ce n'est pas un taux français.",
      url: "https://www.justitsministeriet.dk/wp-content/uploads/2025/05/Kriminalitet-og-herkomst-2023-WT.pdf",
      publisher: "Justitsministeriet / DST ; CBS ; BKA",
      date: "2022–2024",
    },
  ],
  "aucun-lien-immigration-criminalite-racisme": [
    {
      pays: "Suède",
      vision: "« Aucun lien » ne résiste pas aux tables voisines",
      fait: "Brå publie des sur-risques d'enregistrement comme suspect selon le lieu de naissance et l'origine des parents (×2,5 / ×3,2 bruts ; ≈ ×1,8 après contrôles). Citer cette table n'est pas « du racisme » : c'est lire une publication officielle. Suspect ≠ cause unique.",
      url: "https://bra.se/rapporter/arkiv/2021-08-25-misstankta-for-brott-bland-personer-med-inrikes-respektive-utrikes-bakgrund",
      publisher: "Brå",
      date: "2021",
    },
    {
      pays: "Allemagne · Danemark · Pays-Bas",
      vision: "Des écarts descriptifs, pas un verdict moral",
      fait: "BKA, DST et CBS publient aussi des surreprésentations parmi suspects ou condamnés selon nationalité / origine. Le BKA rappelle âge, sexe et facteurs de risque. Coller un TVBZ allemand ou un index danois sur le SSMSI français serait un autre raccourci.",
      url: "https://www.bka.de/DE/AktuelleInformationen/StatistikenLagebilder/PolizeilicheKriminalstatistik/PKS2024/pks2024_node.html",
      publisher: "BKA ; Justitsministeriet ; CBS",
      date: "2022–2024",
    },
  ],
  "immigres-meme-taux-emploi": [
    {
      pays: "OCDE / Union européenne",
      vision: "L'égalité des taux d'emploi n'est pas le constat publié",
      fait: "Indicateurs de l'intégration des immigrés 2023 : écart d'emploi d'environ 7 points en France entre personnes nées à l'étranger et nées dans le pays. Même sens que l'enquête Emploi (62,4 % vs 69,8 % pour immigrés / non-immigrés).",
      url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2023/06/indicators-of-immigrant-integration-2023_70d202c4/d5253a21-fr.pdf",
      publisher: "OCDE / UE",
      date: "2023",
    },
    {
      pays: "OCDE",
      vision: "« Né à l'étranger » n'est pas « immigré » Insee",
      fait: "Le champ OCDE est proche, pas identique. L'écart documente une inégalité de taux — pas une cause unique, ni un modèle d'emploi à copier. En France, Maghreb 58,1 % vs UE27 68,5 % (DGEF 2024) montre en plus l'hétérogénéité par aire.",
      url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2023/06/indicators-of-immigrant-integration-2023_70d202c4/d5253a21-fr.pdf",
      publisher: "OCDE / UE",
      date: "2023",
    },
  ],
  "migrants-tous-argent-gratuit": [
    {
      pays: "OCDE",
      vision: "Les motifs administrés ne sont pas « l'aide »",
      fait: "Dans les Perspectives des migrations internationales, les flux se structurent surtout autour du travail, de la famille, de l'asile et des études. « Juste pour les aides » n'est pas le motif dominant dans ces séries standard.",
      url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2021/10/international-migration-outlook-2021_ea4f9277/da2bbd99-fr.pdf",
      publisher: "OCDE, Perspectives des migrations internationales",
      date: "2021 (cadre de motifs)",
    },
    {
      pays: "OCDE",
      vision: "Un motif n'est pas un solde budgétaire français",
      fait: "Dire que les motifs ne se réduisent pas aux prestations n'efface ni la discussion sur le coût public, ni les écarts d'emploi. Ça ruine seulement le « tous » absolu. Les soldes danois ou belges d'autres fiches ne se collent pas ici comme preuve française.",
      url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2021/10/international-migration-outlook-2021_ea4f9277/da2bbd99-fr.pdf",
      publisher: "OCDE",
      date: "2021",
    },
  ],
  "droit-du-sol-automatique": [
    {
      pays: "États-Unis",
      vision: "Un jus soli large à la naissance existe — ailleurs",
      fait: "Aux États-Unis, la naissance sur le territoire ouvre en principe la nationalité (14e amendement), sous réserve des cas limites de diplomatie. C'est un régime plus large à la naissance que le droit français.",
      url: "https://www.uscis.gov/citizenship/learn-about-citizenship/citizenship-and-naturalization",
      publisher: "USCIS",
      date: "Cadre citizenship / naturalization",
    },
    {
      pays: "États-Unis",
      vision: "Ce n'est pas le droit français",
      fait: "En France, né de parents étrangers ≠ français automatique à la naissance (sauf cas particuliers / double droit du sol). Acquisition à 18 ans sous conditions de résidence (art. 21-7) ou déclaration anticipée. Le 14e amendement ne réécrit pas Légifrance.",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039366780",
      publisher: "Code civil, art. 21-7 (repère FR)",
      date: "En vigueur",
    },
  ],
  "surtout-immigration-de-travail": [
    {
      pays: "Union européenne",
      vision: "Libre circulation ≠ premiers titres pays tiers",
      fait: "Les ressortissants UE en libre circulation n'entrent pas dans le compte DGEF des premiers titres de séjour. Ce compte (études, famille, économique, humanitaire) décrit les pays tiers — pas « toute l'immigration » européenne.",
      url: "https://www.immigration.interieur.gouv.fr/documentation/etudes-et-statistiques/titres-de-sejour-en-2024.html",
      publisher: "DGEF (périmètre) / cadre UE",
      date: "2024",
    },
    {
      pays: "OCDE",
      vision: "Ailleurs aussi, le travail n'est pas toujours le premier motif",
      fait: "Les Perspectives des migrations internationales distinguent travail, famille, asile et études. Selon les pays et les années, la famille ou l'humanitaire peuvent peser autant ou plus que le travail. « Surtout des bras » n'est pas le constat standard des flux administrés.",
      url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2021/10/international-migration-outlook-2021_ea4f9277/da2bbd99-fr.pdf",
      publisher: "OCDE",
      date: "Cadre de motifs",
    },
  ],
  // ——— Santé / biologie (mécanisme universel) ———
  "sucre-plus-addictif-cocaine": [
    {
      pays: "OMS",
      vision: "L'OMS borne les sucres libres — pas la cocaïne",
      fait: "Guideline 2015 : réduire les sucres libres à moins de 10 % de l'apport énergétique (idéalement sous 5 %). C'est un seuil nutritionnel mondial, pas un classement « plus addictif que la coke ».",
      url: "https://www.who.int/publications/i/item/9789241549028",
      publisher: "Organisation mondiale de la Santé",
      date: "2015",
    },
    {
      pays: "OMS",
      vision: "Risque nutritionnel ≠ drogue dure",
      fait: "L'OMS documente caries, surpoids, maladies liées aux sucres libres. Elle ne publie pas d'équivalence pharmacologique sucre / cocaïne. Le slogan mélange deux objets.",
      url: "https://www.who.int/publications/i/item/9789241549028",
      publisher: "OMS",
      date: "2015",
    },
  ],
  "soleil-ok-creme-solaire-poison": [
    {
      pays: "OMS",
      vision: "Le cadre officiel pointe les UV, pas la crème",
      fait: "L'OMS classe le rayonnement UV comme cause majeure de cancers de la peau et recommande une protection (ombre, vêtements, écran FPS élevé). Le soleil n'est pas « sans risque » dans ce cadre.",
      url: "https://www.who.int/fr/news-room/questions-and-answers/item/radiation-protecting-against-skin-cancer",
      publisher: "OMS",
      date: "Q&A cancers cutanés",
    },
    {
      pays: "OMS",
      vision: "Débattre des filtres ≠ inverser la cause",
      fait: "Un débat sur certains filtres ou l'environnement marin n'efface pas le message UV. Transformer la crème en « poison » et le soleil en anodin contredit le Q&A OMS.",
      url: "https://www.who.int/fr/news-room/questions-and-answers/item/radiation-protecting-against-skin-cancer",
      publisher: "OMS",
      date: "Q&A",
    },
  ],
  "depression-nexiste-pas-sport": [
    {
      pays: "OMS",
      vision: "La dépression est une pathologie reconnue",
      fait: "Fiche OMS : la dépression est un trouble courant, avec critères, fardeau mondial et traitements (psychothérapie, médicaments, activité physique comme levier — pas comme négation).",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/depression",
      publisher: "OMS",
      date: "Fiche dépression",
    },
    {
      pays: "OMS",
      vision: "Bouger aide — ça ne « n'existe pas »",
      fait: "L'activité physique figure parmi les approches utiles. Elle ne remplace pas le diagnostic ni le suivi clinique dans les cas sévères. Le slogan « n'existe pas » n'est pas le texte OMS.",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/depression",
      publisher: "OMS",
      date: "Fiche",
    },
  ],
  "verre-vin-bon-sante": [
    {
      pays: "OMS",
      vision: "Pas de « safe level » marketing",
      fait: "L'OMS : l'alcool comporte des risques même à faible dose ; environ 2,6 millions de décès liés en 2019 dans le monde. La majorité des dommages viennent des fortes consommations — sans faire du verre quotidien un slogan santé.",
      url: "https://www.who.int/news-room/fact-sheets/detail/alcohol",
      publisher: "OMS",
      date: "Fiche alcool",
    },
    {
      pays: "OMS",
      vision: "Risque ≠ interdiction morale transplantée",
      fait: "Le message est sanitaire (cancer, dépendance, accidents), pas un modèle culturel à coller sur la France. « Moins = mieux » pour la santé reste le sens du cadre OMS, contre le French paradox simplifié.",
      url: "https://www.who.int/news-room/fact-sheets/detail/alcohol",
      publisher: "OMS",
      date: "Fiche",
    },
  ],
  "obesite-manque-volonte": [
    {
      pays: "OMS",
      vision: "L'obésité est un enjeu de santé publique multifactoriel",
      fait: "L'OMS traite l'obésité comme maladie / condition liée à l'alimentation, l'activité, l'environnement et la biologie — pas comme un simple « manque de volonté » individuel.",
      url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
      publisher: "OMS",
      date: "Fiche obesity and overweight",
    },
    {
      pays: "OMS",
      vision: "Le comportement compte — sans slogan de motivation",
      fait: "Alimentation et activité restent des leviers. Les réduire à la seule volonté ignore l'environnement alimentaire et les déterminants sociaux que l'OMS liste aussi.",
      url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
      publisher: "OMS",
      date: "Fiche",
    },
  ],
  // ——— Économie / travail ———
  "impots-racket-legal": [
    {
      pays: "OCDE",
      vision: "Un ratio élevé n'est pas un « racket » juridique",
      fait: "Revenue Statistics : la France est autour de 43,5 % du PIB (2024 provisoire), 2e des 38 derrière le Danemark. C'est un prélèvement légal mesuré — le débat porte sur le niveau et les services, pas sur un délit.",
      url: "https://www.oecd.org/en/publications/revenue-statistics-2025_c86b7db9-en.html",
      publisher: "OCDE, Revenue Statistics",
      date: "2025 / année 2024 provisoire",
    },
    {
      pays: "Danemark",
      vision: "Un voisin encore plus haut",
      fait: "Danemark ≈ 45,2 % du PIB dans la même table. Ratio ≠ qualité des services ni « vol ». Coller le mot racket sur un classement OCDE est un jugement, pas une ligne du tableau.",
      url: "https://www.oecd.org/en/publications/revenue-statistics-2025_c86b7db9-en.html",
      publisher: "OCDE",
      date: "2024 provisoire",
    },
  ],
  "ia-remplace-90-emplois-bureau": [
    {
      pays: "OCDE",
      vision: "L'exposition des emplois de bureau est réelle",
      fait: "Employment Outlook / travaux OCDE sur l'IA : une part importante des tâches white-collar est exposée à l'automatisation. Exposition ≠ destruction déjà réalisée de 90 % des emplois de bureau.",
      url: "https://www.oecd.org/en/publications/oecd-employment-outlook-2023_08785bba-en.html",
      publisher: "OCDE, Employment Outlook",
      date: "2023 (cadre exposition IA)",
    },
    {
      pays: "OCDE",
      vision: "Exposition ≠ −90 % en deux ans",
      fait: "Les scénarios OCDE distinguent tâches automatisables, complémentarité humain-machine et création d'emplois. Le slogan « 90 % remplacés » n'est pas un résultat de table.",
      url: "https://www.oecd.org/en/publications/oecd-employment-outlook-2023_08785bba-en.html",
      publisher: "OCDE",
      date: "2023",
    },
  ],
  "nucleaire-facture-europe": [
    {
      pays: "Union européenne",
      vision: "La France n'a pas l'électricité ménages la plus chère",
      fait: "Eurostat, 2e semestre 2025, ménages tranche DC TTC : France 0,2561 €/kWh, soit environ 11,6 % sous la moyenne UE (0,2896). Irlande et Allemagne sont nettement plus hautes.",
      url: "https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_204/default/table",
      publisher: "Eurostat nrg_pc_204",
      date: "H2 2025",
    },
    {
      pays: "Union européenne",
      vision: "Prix TTC ≠ verdict sur la filière",
      fait: "Le prix ménages mélange énergie, réseaux et taxes. Être sous la moyenne UE ne « prouve » pas le nucléaire à lui seul, et n'autorise pas le slogan « facture la plus chère à cause du nucléaire ».",
      url: "https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_204/default/table",
      publisher: "Eurostat",
      date: "H2 2025",
    },
  ],
  "on-produit-plus-rien-europe": [
    {
      pays: "Union européenne",
      vision: "Des milliers de milliards de valeur ajoutée manufacturière",
      fait: "Insee / Eurostat : UE-27 environ 2 552 Md€ de VA manufacturière en 2024 ; France 279 Md€. Ce n'est pas « plus rien » ni « tout vient de Chine ».",
      url: "https://www.insee.fr/fr/statistiques/2045089",
      publisher: "Insee (série UE)",
      date: "2024",
    },
    {
      pays: "Union européenne",
      vision: "Un total UE n'efface pas les fragilités sectorielles",
      fait: "On peut discuter délocalisations, parts de marché et dépendance — sans transformer 2 500 Md€ en zéro. Le slogan total est contredit par les comptes.",
      url: "https://www.insee.fr/fr/statistiques/2045089",
      publisher: "Insee",
      date: "2024",
    },
  ],
  "fonctionnaires-coutent-plus-que-pib": [
    {
      pays: "Union européenne",
      vision: "Un poste réel — loin de « plus que le PIB »",
      fait: "Eurostat : rémunérations des administrations autour de 10 % du PIB en moyenne UE ; France plus haute (~12 %). C'est un ratio de comptes nationaux, pas une dépense supérieure au PIB entier.",
      url: "https://ec.europa.eu/eurostat",
      publisher: "Eurostat (rémunérations APU)",
      date: "Comptes nationaux",
    },
    {
      pays: "Danemark · Finlande",
      vision: "Des voisins encore plus hauts sur ce ratio",
      fait: "Des pays nordiques affichent des rémunérations publiques / PIB plus élevées que la France. Le débat de modèle existe ; l'hyperbole « plus que le PIB » non.",
      url: "https://ec.europa.eu/eurostat",
      publisher: "Eurostat",
      date: "Comptes",
    },
  ],
  "brics-detruisent-dollar-annee": [
    {
      pays: "FMI",
      vision: "Le dollar reste dominant dans les réserves",
      fait: "COFER (FMI) : le dollar US pèse encore autour de 58 % des réserves de change allouées — en baisse lente sur vingt ans, pas un effondrement « cette année ».",
      url: "https://data.imf.org/regular.aspx?key=41175",
      publisher: "FMI, Currency Composition of Official Foreign Exchange Reserves",
      date: "Série COFER",
    },
    {
      pays: "FMI",
      vision: "Diversification ≠ destruction annuelle",
      fait: "Yuan et autres devises progressent depuis une base basse. Les BRICS peuvent pousser des alternatives ; aucune table COFER ne valide « le dollar est détruit cette année ».",
      url: "https://data.imf.org/regular.aspx?key=41175",
      publisher: "FMI",
      date: "COFER",
    },
  ],
  "ecart-salarial": [
    {
      pays: "Union européenne",
      vision: "Un écart salarial femmes-hommes se publie partout en Europe",
      fait: "Eurostat publie le gender pay gap non ajusté pour chaque État membre. La France n'est ni à zéro ni isolée : l'écart existe dans presque toute l'UE, avec des niveaux différents.",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Gender_pay_gap_statistics",
      publisher: "Eurostat",
      date: "Gender pay gap statistics",
    },
    {
      pays: "Union européenne",
      vision: "Écart brut ≠ « à travail égal » sans contrôle",
      fait: "Le gap non ajusté mélange structure des emplois, temps partiel, secteurs. Les écarts ajustés sont plus faibles. Le chiffre UE sert de repère — pas d'une copie du débat français « à poste égal ».",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Gender_pay_gap_statistics",
      publisher: "Eurostat",
      date: "Méthode",
    },
  ],
  "femmes-gagnent-10-pourcent": [
    {
      pays: "Union européenne",
      vision: "L'ordre de grandeur d'un écart existe en Europe",
      fait: "Eurostat : gender pay gap non ajusté souvent de l'ordre de 10–15 % selon les pays et les années. Un chiffre « autour de 10 % » peut coller à certaines lectures — selon le champ.",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Gender_pay_gap_statistics",
      publisher: "Eurostat",
      date: "Gender pay gap",
    },
    {
      pays: "Union européenne",
      vision: "Le pourcentage exact dépend du champ",
      fait: "Temps plein / tous emplois, privé / public, ajusté / non ajusté : le chiffre bouge. Importer un round number UE comme vérité unique française reste un raccourci.",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Gender_pay_gap_statistics",
      publisher: "Eurostat",
      date: "Méthode",
    },
  ],
  // ——— Climat / environnement ———
  "arbres-compensent-tout": [
    {
      pays: "GIEC (IPCC)",
      vision: "Les puits forestiers sont utiles et bornés",
      fait: "AR6 WG3 : afforestation et gestion forestière aident, avec limites de surface, de temps, de feux et de saturation. Ce n'est pas un substitut à la réduction des fossiles.",
      url: "https://www.ipcc.ch/report/ar6/wg3/",
      publisher: "IPCC AR6 Working Group III",
      date: "2022",
    },
    {
      pays: "GIEC (IPCC)",
      vision: "Planter ≠ licence à émettre sans limite",
      fait: "Le rapport place la coupure des émissions à la source au centre. La compensation forestière ne « règle » pas le pétrole et le gaz mondiaux au rythme actuel.",
      url: "https://www.ipcc.ch/report/ar6/wg3/",
      publisher: "IPCC",
      date: "AR6 WG3",
    },
  ],
  "voiture-electrique-pollue-plus-diesel": [
    {
      pays: "AIE / analyses cycle de vie",
      vision: "Sur le cycle de vie, l'électrique l'emporte souvent en Europe",
      fait: "Agence internationale de l'énergie et ACV européennes : avec le mix électrique moyen UE, les émissions de cycle de vie d'une voiture électrique sont en général inférieures à celles d'un diesel équivalent — batterie incluse.",
      url: "https://www.iea.org/topics/electric-vehicles",
      publisher: "Agence internationale de l'énergie",
      date: "Cadre EV",
    },
    {
      pays: "AIE",
      vision: "Le mix compte — le slogan total non",
      fait: "Sur un réseau très charbonné, l'avantage se réduit. En France (électricité bas carbone), il s'élargit. « Pollue plus que le diesel » comme loi universelle ne tient pas.",
      url: "https://www.iea.org/topics/electric-vehicles",
      publisher: "AIE",
      date: "EV",
    },
  ],
  "recycler-plastique-regle-tout": [
    {
      pays: "ONU Environnement",
      vision: "Le recyclage reste minoritaire dans le monde",
      fait: "PNUE / bilans plastiques : seule une faible part des plastiques produits est effectivement recyclée (souvent citée sous 10 % à l'échelle mondiale selon les rapports). Le recyclage n'« absorbe » pas tout le flux.",
      url: "https://www.unep.org/resources/report/chemicals-plastics",
      publisher: "UNEP",
      date: "Rapports plastiques",
    },
    {
      pays: "ONU Environnement",
      vision: "Réduire et réemployer restent prioritaires",
      fait: "Le cadre international insiste sur la réduction à la source et la réutilisation. Recycler aide ; « ça règle tout » non.",
      url: "https://www.unep.org/resources/report/chemicals-plastics",
      publisher: "UNEP",
      date: "Plastiques",
    },
  ],

  // ——— Sécurité / Europe ———
  "insecurite-sentiment": [
    {
      pays: "Union européenne",
      vision: "Victimation et sentiment se mesurent aussi ailleurs",
      fait: "Eurostat et enquêtes nationales européennes distinguent faits déclarés, faits enregistrés et sentiment d'insécurité — comme l'Insee/SSMSI. Le « ce n'est qu'un sentiment » se heurte aux mêmes distinctions hors France.",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Crime_statistics",
      publisher: "Eurostat, Crime statistics",
      date: "Statistics Explained",
    },
    {
      pays: "Union européenne",
      vision: "Comparer les taux bruts reste piégeux",
      fait: "Définitions légales et propension à porter plainte diffèrent. L'existence d'enquêtes de victimation UE n'autorise pas à coller un taux allemand ou suédois sur 643 000 victimes françaises.",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Crime_statistics",
      publisher: "Eurostat",
      date: "Méthode",
    },
  ],

  // ——— Monnaie / BCE ———
  "cash-bientot-interdit": [
    {
      pays: "Zone euro (BCE)",
      vision: "L'euro numérique est conçu comme un complément",
      fait: "FAQ BCE : l'euro numérique coexisterait avec les espèces, sans s'y substituer. Les billets et pièces continueraient d'avoir cours légal. Ce n'est pas une feuille de route « interdiction du cash ».",
      url: "https://www.ecb.europa.eu/euro/digital_euro/faqs/html/ecb.faq_digital_euro.fr.html",
      publisher: "BCE",
      date: "FAQ euro numérique",
    },
    {
      pays: "Zone euro (BCE)",
      vision: "Recul d'usage ≠ disparition légale",
      fait: "Le débat porte aussi sur plafonds et données d'un euro numérique — légitime. Les textes préparatoires européens insistent sur le maintien du choix espèces / numérique, pas sur l'abolition du liquide. Coller un calendrier français « demain plus de cash » sur la FAQ BCE serait un autre raccourci.",
      url: "https://www.ecb.europa.eu/euro/digital_euro/faqs/html/ecb.faq_digital_euro.fr.html",
      publisher: "BCE",
      date: "FAQ",
    },
  ],
  "banques-creent-argent-a-partir-de-rien": [
    {
      pays: "Zone euro (BCE)",
      vision: "Oui : le crédit bancaire crée de la monnaie scripturale",
      fait: "Explainer BCE « What is money? » : la monnaie bancaire est créée lorsque les banques accordent des crédits. C'est le mécanisme standard de la zone euro — pas une particularité française.",
      url: "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_money.en.html",
      publisher: "Banque centrale européenne",
      date: "Page pédagogique",
    },
    {
      pays: "Zone euro (BCE)",
      vision: "Création ≠ « donc ça ne vaut rien »",
      fait: "La même architecture lie monnaie bancaire et monnaie de banque centrale (convertibilité, refinancement, politique monétaire). Le mode de création n'annule pas les fonctions de moyen de paiement, d'unité de compte et de réserve de valeur. Le saut vers « l'argent ne vaut rien » n'est pas dans l'explainer.",
      url: "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_money.en.html",
      publisher: "BCE",
      date: "Explainer",
    },
  ],
  "inflation-vol-banques-centrales": [
    {
      pays: "Zone euro (BCE)",
      vision: "Le mandat publié vise ~2 %, pas un « vol »",
      fait: "La BCE décrit ses achats d'actifs et sa politique monétaire comme visant une inflation de 2 % à moyen terme. C'est un objectif de stabilité des prix — pas une définition de hold-up.",
      url: "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/asset-purchase.fr.html",
      publisher: "Banque centrale européenne",
      date: "Page explicative (cible 2 %)",
    },
    {
      pays: "Zone euro (BCE)",
      vision: "Érosion du pouvoir d'achat ≠ complot permanent",
      fait: "Que l'inflation redistribue (créanciers / débiteurs) est un débat économique. Il ne transforme pas le mandat de stabilité en « vol organisé ». Causes d'offre (énergie, alimentation) et de demande restent distinctes du slogan.",
      url: "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/asset-purchase.fr.html",
      publisher: "BCE",
      date: "Cadre monétaire",
    },
  ],

  // ——— UE / budget / industrie ———
  "europe-nous-vole": [
    {
      pays: "Union européenne",
      vision: "Des contributeurs nets et des bénéficiaires nets existent",
      fait: "Le budget de l'UE distingue recettes et dépenses par État membre. Un pays peut être contributeur net une année donnée — c'est une ligne budgétaire, pas un « vol ».",
      url: "https://commission.europa.eu/strategy-and-policy/eu-budget_en",
      publisher: "Commission européenne, EU budget",
      date: "Cadre budgétaire",
    },
    {
      pays: "Union européenne",
      vision: "Solde net ≠ « juste pour les autres »",
      fait: "Un solde négatif signifie que l'on verse plus que l'on reçoit en paiements budgétaires directs — pas que l'on ne reçoit rien (PAC, recherche, cohésion partielle), ni que le marché unique disparaît du bilan. Coller le mot « vole » sur la page Commission reste un jugement, pas une case comptable.",
      url: "https://commission.europa.eu/strategy-and-policy/eu-budget_en",
      publisher: "Commission européenne",
      date: "Budget",
    },
  ],
  "bruxelles-interdit-usines": [
    {
      pays: "Union européenne",
      vision: "Des milliers de milliards de VA manufacturière",
      fait: "Eurostat via Insee : UE-27 environ 2 553 Md€ de valeur ajoutée manufacturière en 2024. Ce total est incompatible avec une « interdiction générale d'avoir des usines ».",
      url: "https://www.insee.fr/fr/statistiques/2045089",
      publisher: "Insee (série UE / Eurostat)",
      date: "2024",
    },
    {
      pays: "Union européenne",
      vision: "Normes et aides d'État ≠ ban de produire",
      fait: "Le TFUE organise le marché intérieur ; la Commission encadre les aides d'État. Encadrement ≠ règlement « il est interdit d'avoir une industrie ». Le débat de coût réglementaire existe ; le slogan total non.",
      url: "https://competition-policy.ec.europa.eu/state-aid_en",
      publisher: "Commission européenne, State aid",
      date: "Encadrement",
    },
  ],
  "jeunes-tous-feignants": [
    {
      pays: "OCDE",
      vision: "Emploi des jeunes et NEET se mesurent — pas « feignants »",
      fait: "Employment Outlook / indicateurs OCDE : taux d'emploi des jeunes et part NEET (ni emploi ni formation) varient fortement selon les pays. Ce sont des séries d'insertion — aucun tableau ne dit « les jeunes préfèrent les aides » comme loi.",
      url: "https://www.oecd.org/en/publications/oecd-employment-outlook-2023_08785bba-en.html",
      publisher: "OCDE, Employment Outlook",
      date: "Cadre emploi / jeunes",
    },
    {
      pays: "OCDE",
      vision: "Un taux NEET n'est pas une essence morale",
      fait: "Comparer des NEET entre pays ouvre un débat d'insertion et de qualité d'emploi. Transformer ça en « tous feignants » n'est pas une ligne du Outlook — et ne se colle pas comme verdict français.",
      url: "https://www.oecd.org/en/publications/oecd-employment-outlook-2023_08785bba-en.html",
      publisher: "OCDE",
      date: "Employment Outlook",
    },
  ],

  // ——— Santé (essais / cadre intl) ———
  "chloroquine-guerit-covid-raoult": [
    {
      pays: "Royaume-Uni (RECOVERY)",
      vision: "Un grand essai randomisé n'a pas trouvé de bénéfice de mortalité",
      fait: "RECOVERY / NEJM : chez les hospitalisés, mortalité à 28 jours 27,0 % sous hydroxychloroquine contre 25,0 % sous soins standards (rate ratio 1,09 ; IC 95 % 0,97–1,23). Pas de baisse de mortalité démontrée.",
      url: "https://www.nejm.org/doi/full/10.1056/nejmoa2022926",
      publisher: "RECOVERY / NEJM",
      date: "2020",
    },
    {
      pays: "Royaume-Uni (RECOVERY)",
      vision: "Absence de bénéfice ≠ preuve de complot",
      fait: "Les inclusions du bras HCQ ont été fermées faute d'efficacité. D'autres bras de la même plateforme ont pu montrer des bénéfices pour d'autres molécules — le design n'était pas « anti-Raoult » par construction. Controverse médiatique ≠ preuve que « ça guérit ».",
      url: "https://www.recoverytrial.net/results/hydroxychloroquine-results",
      publisher: "RECOVERY Trial",
      date: "2020",
    },
  ],

  // ——— Santé (agences / tables officielles déjà citées) ———
  "regime-alcalin-ph-corps": [
    {
      pays: "Canada",
      vision: "Une société nationale du cancer refuse le mythe pH",
      fait: "Société canadienne du cancer : aucune preuve que le régime alcalin prévienne ou traite le cancer. Le slogan « alcalinise ton corps » n'est pas un protocole oncologique publié.",
      url: "https://cancer.ca/fr/cancer-information/reduce-your-risk/myths-and-controversies/is-an-alkaline-diet-better-for-me",
      publisher: "Société canadienne du cancer",
      date: "Page mythes / controverses",
    },
    {
      pays: "Revue (BMJ Open)",
      vision: "La revue systématique ne sauve pas l'hypothèse",
      fait: "Fenton et al. (BMJ Open, 2016) : quasi aucune étude utilisable ; pas de soutien à « charge acide alimentaire → cancer ». Fruits et légumes peuvent aider pour d'autres raisons — sans la théorie pH. Ce n'est pas un taux français à coller.",
      url: "https://bmjopen.bmj.com/content/6/6/e010438",
      publisher: "BMJ Open (Fenton et al.)",
      date: "2016",
    },
  ],
  "alcool-evapore-cuisson": [
    {
      pays: "États-Unis (USDA)",
      vision: "Les tables de rétention ne disent pas « zéro »",
      fait: "Tables USDA de facteurs de rétention (synthèse Augustin et al.) : selon la méthode, environ 5 % (longue cuisson ~2,5 h) à 85 % (ajout dans un liquide chaud puis retrait) d'alcool restant. Flambé ≈ 75 % dans les protocoles tabulés.",
      url: "https://www.ars.usda.gov/ARSUserFiles/80400525/Data/retn/retn06.pdf",
      publisher: "USDA / J Am Diet Assoc (Augustin et al.)",
      date: "1992 / Retention Factors Release 6",
    },
    {
      pays: "États-Unis (USDA)",
      vision: "Une table américaine n'est pas une dose française",
      fait: "Ces facteurs mesurent une rétention relative selon le protocole de cuisine — pas la quantité d'alcool dans une portion française, ni un seuil réglementaire Ameli. « Il n'en reste rien » reste faux ; « donc autant qu'un verre » serait un autre raccourci.",
      url: "https://www.ars.usda.gov/ARSUserFiles/80400525/Data/retn/retn06.pdf",
      publisher: "USDA",
      date: "Facteurs de rétention",
    },
  ],
  "cancer-remede-cache": [
    {
      pays: "OMS",
      vision: "Le cancer n'est pas une seule maladie à un remède unique",
      fait: "Cadre OMS : les cancers sont multiples, avec prévention, dépistage et traitements selon le type. Aucune fiche institutionnelle ne pose un remède universel « déjà là » mais dissimulé.",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/cancer",
      publisher: "Organisation mondiale de la Santé",
      date: "Fiche cancer",
    },
    {
      pays: "OMS",
      vision: "Progrès publiés ≠ complot de dissimulation",
      fait: "L'OMS documente fardeau, facteurs de risque et prise en charge. Critiquer prix ou accès reste un autre débat. Transformer l'existence de profits industriels en preuve d'un remède caché n'est pas dans le texte OMS — et ne se colle pas comme fait français.",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/cancer",
      publisher: "OMS",
      date: "Fiche",
    },
  ],

  // ——— Économie (cadre Beyond GDP / Stiglitz déjà cité) ———
  "pib-reponse-a-tout": [
    {
      pays: "Commission Stiglitz-Sen-Fitoussi",
      vision: "Le PIB n'est pas un thermomètre de bien-être",
      fait: "Rapport 2009 : confondre PIB et bien-être économique donne des indications trompeuses. Recommandation n° 5 : élargir les indicateurs aux activités non marchandes — sans abandonner le PIB pour piloter l'activité.",
      url: "https://www.insee.fr/fr/statistiques/fichier/2550927/stiglitz-rapport-francais.pdf",
      publisher: "Commission Stiglitz-Sen-Fitoussi / Insee",
      date: "2009",
    },
    {
      pays: "OCDE",
      vision: "« Beyond GDP » dit la même limite de cadre",
      fait: "L'OCDE (Beyond GDP / measuring well-being) rappelle que le PIB mesure surtout la production marchande, pas le bien-être. Les heures domestiques Insee 2010 (≈ 33 % du PIB en valorisation intermédiaire) sont un compte satellite français — pas un ratio à importer d'un voisin.",
      url: "https://www.oecd.org/en/topics/sub-issues/measuring-well-being-and-progress.html",
      publisher: "OCDE, Measuring well-being and progress",
      date: "Cadre Beyond GDP",
    },
  ],

  // ——— Éducation (PISA déjà cité) ———
  "ecole-inutile-youtube-suffit": [
    {
      pays: "OCDE",
      vision: "PISA mesure l'école — pas YouTube",
      fait: "PISA 2022 : la France à 474 en mathématiques (moyenne OCDE 472). C'est une mesure d'acquis scolaires à 15 ans. Aucune publication PISA ne conclut que « l'école ne sert à rien » face aux tutoriels vidéo.",
      url: "https://www.oecd.org/en/publications/pisa-2022-results-volume-i_53f23881-en.html",
      publisher: "OCDE, PISA 2022",
      date: "2022 / publié 2023",
    },
    {
      pays: "OCDE",
      vision: "Complément numérique ≠ substitut institutionnel",
      fait: "PISA compare des systèmes scolaires. YouTube peut aider à apprendre une tâche ; il ne délivre ni le diplôme ni le cadre d'évaluation que l'OCDE utilise. Coller le score 474 comme « preuve anti-YouTube » serait un autre détournement — la fiche dit seulement que le slogan absolu ne tient pas.",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/11/pisa-2022-results-volume-i-and-ii-country-notes_2fca04b9/france_d1a5bb8b/8008535b-en.pdf",
      publisher: "OCDE, note France PISA 2022",
      date: "2023",
    },
  ],
  "notes-mesurent-que-le-merite": [
    {
      pays: "OCDE",
      vision: "PISA documente un gradient social — pas le mérite pur",
      fait: "PISA croise performance et statut socio-économique (ESCS). La fiche retient un fort gradient social en France. Ce n'est pas un tableau qui dit « les notes = uniquement le mérite ».",
      url: "https://www.oecd.org/en/publications/pisa-2022-results-volume-i_53f23881-en.html",
      publisher: "OCDE, PISA 2022",
      date: "2022",
    },
    {
      pays: "OCDE",
      vision: "Des résilients existent — sans nier le gradient",
      fait: "PISA parle aussi d'élèves résilients (bons résultats malgré un milieu défavorisé). C'est une exception statistique, pas la preuve que l'origine sociale ne pèse pas. Les 9/10 vs ~1/2 d'orientation GT (Insee) restent des faits français — pas un rang PISA à coller.",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/11/pisa-2022-results-volume-i-and-ii-country-notes_2fca04b9/france_d1a5bb8b/8008535b-en.pdf",
      publisher: "OCDE, note France PISA 2022",
      date: "2023",
    },
  ],

  // ——— Environnement (part mondiale déjà citée) ———
  "avion-une-fois-detruit-planete": [
    {
      pays: "Mondial (OWID / bilans IPCC-alignés)",
      vision: "L'aviation pèse — pas 100 % du CO₂",
      fait: "Our World in Data (bilans alignés sur les inventaires) : l'aviation ≈ 2,5 % du CO₂ mondial ; l'impact climatique total est un peu plus élevé si l'on compte les traînées. Intensif par passager-km, incompatible avec « une fois = planète détruite ».",
      url: "https://ourworldindata.org/global-aviation-emissions",
      publisher: "Our World in Data",
      date: "2024",
    },
    {
      pays: "Mondial",
      vision: "Part mondiale ≠ budget carbone individuel français",
      fait: "Un long-courrier peut peser lourd dans un budget perso — pertinent. Transformer ça en destruction du système Terre à un billet mélange échelle individuelle et agrégat mondial. L'IPCC traite l'aviation comme un poste de transport en croissance, pas comme l'apocalypse à un trajet.",
      url: "https://ourworldindata.org/global-aviation-emissions",
      publisher: "OWID (cadre IPCC / inventaires)",
      date: "2024",
    },
  ],

  // ——— Fiscalité hauts revenus / fortune (Revenue Statistics / voisin fortune) ———
  "milliardaires-zero-impot": [
    {
      pays: "OCDE",
      vision: "Un pays à prélèvements élevés n'est pas un pays à « zéro impôt »",
      fait: "Revenue Statistics 2025 : France ≈ 43,5 % du PIB (2024 provisoire), 2e des 38 derrière le Danemark (≈ 45,2 %). Moyenne OCDE ≈ 34,1 %. Le ratio agrège impôts et cotisations obligatoires — il contredit le slogan « zéro » au niveau du système, sans mesurer le taux effectif d'un milliardaire.",
      url: "https://www.oecd.org/en/publications/revenue-statistics-2025_c86b7db9-en.html",
      publisher: "OCDE, Revenue Statistics",
      date: "2025 / année 2024 provisoire",
    },
    {
      pays: "OCDE",
      vision: "Référence de débat — pas un taux IPP transplanté",
      fait: "Le ratio impôts/PIB ne dit pas le ~26 % IPP au très sommet français, ni l'IS des holdings. C'est une référence de débat sur le niveau global de prélèvement, pas une preuve française que « les milliardaires paient déjà assez » ni un modèle à coller.",
      url: "https://www.oecd.org/en/publications/revenue-statistics-2025_c86b7db9-en.html",
      publisher: "OCDE, Revenue Statistics",
      date: "2025",
    },
  ],
  "riches-impots": [
    {
      pays: "OCDE",
      vision: "La France figure parmi les ratios les plus hauts",
      fait: "Même table Revenue Statistics : France 43,5 % du PIB, Danemark 45,2 %, moyenne OCDE 34,1 % (2024 provisoire). Un système qui prélève autant au total n'est pas compatible avec « les riches ne paient pas d'impôts » au sens absolu — sans pour autant publier la part du dernier décile d'IR.",
      url: "https://www.oecd.org/en/publications/revenue-statistics-2025_c86b7db9-en.html",
      publisher: "OCDE, Revenue Statistics",
      date: "2024 provisoire",
    },
    {
      pays: "OCDE",
      vision: "Ratio agrégé ≠ répartition DGFiP",
      fait: "Référence de débat uniquement : le classement OCDE ne remplace pas « près des trois quarts » de l'IR net payés par le dernier décile (DGFiP). Ce n'est pas un transplant de progressivité étrangère sur le fichier POTE français.",
      url: "https://www.oecd.org/en/publications/revenue-statistics-2025_c86b7db9-en.html",
      publisher: "OCDE",
      date: "2025",
    },
  ],
  "impots-riches-rapportent": [
    {
      pays: "OCDE",
      vision: "Les recettes fiscales pèsent déjà lourd dans le PIB",
      fait: "Revenue Statistics : France autour de 43,5 % du PIB. Le débat « augmenter les riches rapporte énormément » s'ouvre sur un pays déjà parmi les plus prélevés de l'OCDE — sans simuler le rendement d'un barème futur.",
      url: "https://www.oecd.org/en/publications/revenue-statistics-2025_c86b7db9-en.html",
      publisher: "OCDE, Revenue Statistics",
      date: "2024 provisoire",
    },
    {
      pays: "OCDE",
      vision: "Niveau global ≠ produit d'une hausse IFI",
      fait: "Référence de débat, pas un transplant : 43,5 % ne dit pas ce que rapporterait un taux nouveau, ni les 2,3 Md€ d'IFI 2025. Coller le rang OCDE sur une simulation de hausse française serait un autre raccourci.",
      url: "https://www.oecd.org/en/publications/revenue-statistics-2025_c86b7db9-en.html",
      publisher: "OCDE",
      date: "2025",
    },
  ],
  "baisser-impots-riches": [
    {
      pays: "OCDE",
      vision: "Baisser « les taxes » n'a pas le même objet partout",
      fait: "Revenue Statistics place la France à 43,5 % du PIB (impôts + cotisations). Selon l'impôt retiré, l'incidence change : l'IR est concentré en haut ; la TVA pèse davantage en bas (Insee). Le ratio OCDE rappelle seulement que le panier fiscal est large.",
      url: "https://www.oecd.org/en/publications/revenue-statistics-2025_c86b7db9-en.html",
      publisher: "OCDE, Revenue Statistics",
      date: "2024 provisoire",
    },
    {
      pays: "OCDE",
      vision: "Pas un mode d'emploi de baisse française",
      fait: "Référence de débat : le classement ne prescrit ni de baisser l'IR du dernier décile ni la TVA. Ce n'est pas un transplant de barème voisin sur la DGFiP.",
      url: "https://www.oecd.org/en/publications/revenue-statistics-2025_c86b7db9-en.html",
      publisher: "OCDE",
      date: "2025",
    },
  ],
  "remettre-isf": [
    {
      pays: "Norvège",
      vision: "Un voisin OCDE taxe encore le stock de patrimoine",
      fait: "Formuesskatt 2024 : environ 1,0 % du patrimoine net taxable au-delà de 1,7 M NOK (1,1 % au-delà de 20 M NOK), commune + État. C'est un impôt fortune encore en vigueur — même famille (stock), autre seuil, autre assiette que l'ISF/IFI français.",
      url: "https://www.skatteetaten.no/en/rates/wealth-tax/",
      publisher: "Skatteetaten (administration fiscale norvégienne)",
      date: "Barème 2024–2025",
    },
    {
      pays: "Norvège",
      vision: "Existence ≠ « il faut » rétablir l'ISF",
      fait: "Référence de débat uniquement : la Norvège ne vote pas à la place du législateur français, et ses décotes d'évaluation ne se collent pas sur l'IFI. Ce n'est pas un transplant du barème norvégien, ni la preuve qu'un ISF « comme avant » rapporterait 4,2 Md€.",
      url: "https://www.skatteetaten.no/en/rates/wealth-tax/",
      publisher: "Skatteetaten",
      date: "Barème",
    },
  ],
  "taxe-zucman-californie-prouve": [
    {
      pays: "Norvège",
      vision: "Un impôt fortune annuel voisin existe — sans « preuve » californienne",
      fait: "La Norvège prélève ≈ 1,0–1,1 % sur le patrimoine net taxable au-dessus de seuils (formuesskatt). Même famille que le plancher Zucman (taxer le stock), paramètres très différents (seuils, décotes, taux). Ce n'est ni Prop. 40 ni un bilan d'échec français.",
      url: "https://www.skatteetaten.no/en/rates/wealth-tax/",
      publisher: "Skatteetaten",
      date: "Barème 2024–2025",
    },
    {
      pays: "Norvège",
      vision: "Référence de débat — pas un transplant Zucman",
      fait: "Avoir un voisin à impôt fortune n'implique ni que 2 %/an « marche » en France, ni que la Californie l'a « déjà prouvé ». Barème norvégien ≠ plancher 100 M€, ≠ one-shot Prop. 40. Débat de paramètres, pas copié-collé.",
      url: "https://www.skatteetaten.no/en/rates/wealth-tax/",
      publisher: "Skatteetaten",
      date: "Barème",
    },
  ],

  // ——— Retraites (Pensions at a Glance) ———
  "retraites-pauvres": [
    {
      pays: "OCDE",
      vision: "Les 65+ français sont moins souvent sous le seuil OCDE que la moyenne",
      fait: "Pensions at a Glance 2025 : taux de pauvreté relative des plus de 65 ans ≈ 6,1 % en France contre ≈ 14,8 % en moyenne OCDE (seuil à 50 % du revenu médian équivalent, 2022 ou dernière année). Plusieurs pays nordiques sont à ≤ 5 %.",
      url: "https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/old-age-income-poverty_3cd946d7.html",
      publisher: "OCDE, Pensions at a Glance 2025",
      date: "2022 / publié 2025",
    },
    {
      pays: "OCDE",
      vision: "Seuil OCDE 50 % ≠ Insee 60 % — pas un transplant",
      fait: "Référence de débat : 6,1 % (OCDE, 50 %) et 10,4 % (Insee retraités, 60 %) ne se moyennent pas. La table internationale ne dit pas « zéro pauvre » en France, et elle ne remplace pas le 1,6 million sous le seuil Insee.",
      url: "https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/old-age-income-poverty_3cd946d7.html",
      publisher: "OCDE",
      date: "2025",
    },
  ],
  "retraites-ponzi-legale": [
    {
      pays: "OCDE",
      vision: "La répartition est le modèle dominant — avec pilotage",
      fait: "Pensions at a Glance documente des régimes publics par répartition dans la plupart des pays OCDE, avec âges effectifs de sortie et espérances de vie à 65 ans publiés. Un schéma de Ponzi n'est pas la catégorie de ces tableaux : les paramètres (âge, taux, indexation) y sont des leviers.",
      url: "https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/effective-age-of-labour-market-exit_fd1212b7.html",
      publisher: "OCDE, Pensions at a Glance 2025",
      date: "2024 / publié 2025",
    },
    {
      pays: "OCDE",
      vision: "Moyenne OCDE ≠ date d'effondrement française",
      fait: "Référence de débat : sortie effective moyenne OCDE ≈ 64,7 ans (H) / 63,6 (F) et EV à 65 ≈ 18,5 / 21,6 ans ne prouvent ni l'équilibre COR 2070, ni un « Ponzi ». Ce n'est pas un transplant de régime voisin sur les soldes français.",
      url: "https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/life-expectancy_02c88784.html",
      publisher: "OCDE",
      date: "2025",
    },
  ],

  // ——— Industrie / classes moyennes / dette / euro ———
  "plus-d-industrie": [
    {
      pays: "Allemagne · France (Eurostat)",
      vision: "Le manufacturier français est plus bas que l'allemand — pas à zéro",
      fait: "Eurostat nama_10_a10 : part de la valeur ajoutée manufacturière dans le PIB ≈ 10,2 % en France et ≈ 18,1 % en Allemagne (2024). L'écart de structure est réel. « N'a plus d'industrie » reste contredit par un ratio positif.",
      url: "https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table",
      publisher: "Eurostat, nama_10_a10",
      date: "2024",
    },
    {
      pays: "Union européenne",
      vision: "Part manufacturière ≠ disparition des 358 Md€ Insee",
      fait: "Référence de débat : 10 % du PIB manufacturier n'est pas le bloc Insee « industrie » à 13,5 % (énergie incluse). Coller le rang allemand sur les comptes français serait un autre raccourci — pas un transplant de politique industrielle.",
      url: "https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table",
      publisher: "Eurostat",
      date: "2024",
    },
  ],
  "plus-de-classes-moyennes": [
    {
      pays: "OCDE",
      vision: "Sous la définition OCDE, la classe moyenne française reste large",
      fait: "Under Pressure (2019) : ménages à revenu intermédiaire entre 75 % et 200 % du médian = ≈ 68 % de la population en France contre ≈ 61 % en moyenne OCDE (données autour de 2016). La catégorie centrale n'est pas vide dans cette table.",
      url: "https://www.oecd.org/en/publications/under-pressure-the-squeezed-middle-class_689afed1-en/full-report/component-6.html",
      publisher: "OCDE, Under Pressure: The Squeezed Middle Class",
      date: "2019 (données ~2016)",
    },
    {
      pays: "OCDE",
      vision: "75–200 % médian ≠ ménages médians Insee 90–120 %",
      fait: "Référence de débat uniquement : 68 % (OCDE) et 26 % (Insee 90–120 %) ne se moyennent pas. Ce n'est pas un transplant de « classe moyenne » OCDE sur le sentiment de déclassement français.",
      url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2019/05/under-pressure-the-squeezed-middle-class_f3fa7167/2b47d7a4-fr.pdf",
      publisher: "OCDE (version FR)",
      date: "2019",
    },
  ],
  "france-en-faillite": [
    {
      pays: "Union européenne",
      vision: "Des dettes plus hautes que la France existent sans « faillite » Eurostat",
      fait: "Eurostat (Maastricht, fin 2025) : France 115,7 % du PIB ; Italie 136,7 % ; Grèce 145,4 %. L'Allemagne est à 62,8 %. Des ratios > 100 % sont publiés pour plusieurs États — aucun tableau ne les classe « en faillite ».",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Structure_of_government_debt",
      publisher: "Eurostat, Structure of government debt",
      date: "Fin 2025",
    },
    {
      pays: "Union européenne",
      vision: "Ratio voisin ≠ cessation de paiements française",
      fait: "Référence de débat : comparer 115,7 % à l'Italie ou à l'Allemagne ne dit pas la soutenabilité française (taux, solde primaire). Ce n'est pas un transplant de trajectoire italienne, ni la preuve d'une procédure collective.",
      url: "https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table",
      publisher: "Eurostat, gov_10dd_edpt1",
      date: "2025",
    },
  ],
  "sans-euro-mieux": [
    {
      pays: "Danemark · Suède",
      vision: "Des voisins hors zone euro existent — avec d'autres monnaies",
      fait: "Danemark (couronne, quasi-peg ERM II) et Suède (couronne flottante) restent hors euro. Fin 2025, Eurostat place leur dette Maastricht bien plus bas que la France (Danemark ≈ 27 %, Suède ≈ 35 %, France 115,7 %). Ce sont des trajectoires publiées, pas la France « sans euro ».",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Structure_of_government_debt",
      publisher: "Eurostat",
      date: "Fin 2025",
    },
    {
      pays: "Danemark · Suède",
      vision: "Pas un groupe de contrôle du contreFactuel français",
      fait: "Référence de débat uniquement : institutions, taille et chocs diffèrent. Un ratio de dette danois ne prouve pas que « sans l'euro, la France irait mieux ». Ce n'est pas un transplant monétaire.",
      url: "https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table",
      publisher: "Eurostat, gov_10dd_edpt1",
      date: "2025",
    },
  ],

  // ——— Santé / OMS / OCDE Health ———
  "rhume-antibiotiques-automatiques": [
    {
      pays: "OMS",
      vision: "Les antibiotiques ne traitent pas les infections virales",
      fait: "Fiche OMS sur la résistance aux antimicrobiens : mésusage et surusage (prendre des antibiotiques quand ce n'est pas nécessaire) sont des moteurs majeurs de résistance. Les rhumes / grippes sont viraux — les antibiotiques n'y agissent pas.",
      url: "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance",
      publisher: "Organisation mondiale de la Santé",
      date: "Fiche antimicrobial resistance",
    },
    {
      pays: "OMS",
      vision: "Cadre mondial ≠ posologie Ameli transplantée",
      fait: "Référence de débat sanitaire : l'OMS ne remplace pas la fiche mémo HAS « pas d'antibiotique » pour la rhinopharyngite. Vigilance antibiorésistance ≠ copié-collé de campagne étrangère sur le rhume français.",
      url: "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance",
      publisher: "OMS",
      date: "Fiche",
    },
  ],
  "crispr-bebes-sur-mesure-fin-humanite": [
    {
      pays: "OMS",
      vision: "L'édition germinale clinique est jugée irresponsable pour l'instant",
      fait: "Déclaration OMS (2019) : il serait irresponsable de procéder à des applications cliniques d'édition du génome de la lignée germinale humaine ; les autorités ne devraient pas autoriser ce travail tant que les implications n'ont pas été correctement examinées.",
      url: "https://www.who.int/news/item/26-07-2019-statement-on-governance-and-oversight-of-human-genome-editing",
      publisher: "Organisation mondiale de la Santé",
      date: "26 juillet 2019",
    },
    {
      pays: "OMS",
      vision: "Gouvernance ≠ dystopie « fin de l'humanité »",
      fait: "Référence de débat : le cadre OMS (registre, oversight) traite risques et éthique — pas un marché ouvert de bébés sur mesure. Ce n'est pas un transplant de gouvernance mondiale sur le droit français, ni la preuve d'une extinction.",
      url: "https://www.who.int/publications/i/item/9789240030060",
      publisher: "OMS, Human genome editing: a framework for governance",
      date: "2021",
    },
  ],
  "huiles-graines-poison": [
    {
      pays: "OMS",
      vision: "Des huiles de graines figurent parmi les graisses à privilégier",
      fait: "Fiche OMS Healthy diet : les graisses insaturées (poisson, avocat, noix, et huiles de tournesol, soja, colza/canola, olive) sont préférables aux saturées et aux trans. Remplacer beurre/saindoux par ces huiles est dans les conseils pratiques — incompatible avec « poison industriel pur ».",
      url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
      publisher: "Organisation mondiale de la Santé",
      date: "Fiche healthy diet",
    },
    {
      pays: "OMS",
      vision: "Préférer ≠ dose libre ni friture illimitée",
      fait: "Référence de débat : l'OMS plafonne aussi les lipides totaux (souvent ≤ 30 % de l'énergie) et vise les trans industriels. Ce n'est pas un blanc-seing à toute huile raffinée, ni un transplant de régime sur l'Anses française.",
      url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
      publisher: "OMS",
      date: "Fiche",
    },
  ],
  "hopital-public-seffondre": [
    {
      pays: "OCDE",
      vision: "La France a plus de lits que la moyenne OCDE",
      fait: "Health at a Glance 2025 : ≈ 5,4 lits d'hôpital pour 1 000 habitants en France contre ≈ 4,2 en moyenne OCDE (2023). L'Allemagne est plus haute (≈ 7,7). Densité nationale ≠ files d'attente aux urgences.",
      url: "https://www.oecd.org/en/publications/health-at-a-glance-2025_15a55280-en/france_fea63dd5-en.html",
      publisher: "OCDE, Health at a Glance 2025 (note France)",
      date: "2023 / publié 2025",
    },
    {
      pays: "OCDE",
      vision: "Lits OCDE ≠ verdict d'effondrement DREES",
      fait: "Référence de débat : être au-dessus de la moyenne OCDE n'efface ni la baisse des lits complets français (−11 % depuis 2013), ni les tensions de personnel. Ce n'est pas un transplant de densités allemandes sur l'hôpital public.",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/11/health-at-a-glance-2025_a894f72e/8f9e3f98-en.pdf",
      publisher: "OCDE, Health at a Glance 2025",
      date: "2025",
    },
  ],
  "medecins-numerus-uniquement": [
    {
      pays: "OCDE",
      vision: "La densité médicale française est dans la moyenne",
      fait: "Health at a Glance 2025 : ≈ 3,9 médecins en exercice pour 1 000 habitants en France — égal à la moyenne OCDE (2023). L'Allemagne est à ≈ 4,7. Le numerus a pesé sur les flux ; « uniquement » ignore répartition et organisation.",
      url: "https://www.oecd.org/en/publications/health-at-a-glance-2025_15a55280-en/france_fea63dd5-en.html",
      publisher: "OCDE, Health at a Glance 2025 (note France)",
      date: "2023 / publié 2025",
    },
    {
      pays: "OCDE · Allemagne",
      vision: "Densité moyenne ≠ accès local français",
      fait: "Référence de débat : 3,9 ‰ OCDE ne mesure pas l'APL DREES ni les déserts. Coller 4,7 allemands sur la carte française serait un autre raccourci — pas un transplant de numerus voisin.",
      url: "https://www.oecd.org/en/publications/health-at-a-glance-2025_15a55280-en/germany_99d672fb-en.html",
      publisher: "OCDE, Health at a Glance 2025 (note Allemagne)",
      date: "2025",
    },
  ],

  // ——— Éducation / sécurité / minima ———
  "enfants-immigres-reussissent": [
    {
      pays: "OCDE (PISA 2022)",
      vision: "À 15 ans, un écart de performance existe en France",
      fait: "Note pays PISA 2022 : en mathématiques, les élèves non issus de l'immigration devancent les élèves immigrés (parents nés à l'étranger) de 51 points ; 52 points en lecture. Après statut socio-économique, l'écart reste significatif (≈ 17 et 16 points).",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/11/pisa-2022-results-volume-i-and-ii-country-notes_2fca04b9/france_d1a5bb8b/8008535b-en.pdf",
      publisher: "OCDE, note France PISA 2022",
      date: "2022 / publié 2023",
    },
    {
      pays: "OCDE",
      vision: "Score PISA ≠ diplôme des 30–64 ans Insee",
      fait: "Référence de débat : PISA mesure des acquis à 15 ans, pas le 38 % vs 41 % de diplôme supérieur des descendants (Insee). « Aussi bien » dépend de l'objet — ce n'est pas un transplant de rang PISA sur l'emploi à la sortie des études.",
      url: "https://www.oecd.org/en/publications/pisa-2022-results-volume-i_53f23881-en/full-report/immigrant-background-and-student-performance_f469d45e.html",
      publisher: "OCDE, PISA 2022 vol. I",
      date: "2023",
    },
  ],
  "securite-mieux-ou-pire-30-ans": [
    {
      pays: "Union européenne",
      vision: "Eurostat publie des homicides — avec garde-fous",
      fait: "Statistics Explained Crime : Eurostat compile les homicides intentionnels enregistrés par la police (ICCS). Pour la France, la série crim_off_cat donne un ordre de grandeur autour de 1,0–1,5 pour 100 000 habitants selon les années 2008–2024 — pas un verdict unique « beaucoup moins en sécurité ».",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Crime_statistics",
      publisher: "Eurostat, Crime statistics",
      date: "Série 2008–2024",
    },
    {
      pays: "Union européenne",
      vision: "Taux Eurostat ≠ sentiment ni séries SSMSI pré-2016",
      fait: "Référence de débat / carte de prudence : définitions et propension à porter plainte diffèrent entre États. Coller un taux allemand ou une moyenne UE sur les 980 victimes SSMSI 2024, ou sur « trente ans », serait un autre raccourci — pas un transplant.",
      url: "https://ec.europa.eu/eurostat/databrowser/view/crim_off_cat/default/table",
      publisher: "Eurostat, crim_off_cat",
      date: "Cadre ICCS",
    },
  ],
  "rsa-smic": [
    {
      pays: "Union européenne",
      vision: "Le SMIC français est déjà haut face au médian",
      fait: "Eurostat (Kaitz, 2024) : le salaire minimum français représente plus de 60 % du salaire médian brut — parmi les ratios les plus élevés de l'UE (plusieurs pays entre 50 et 60 %, Estonie plus bas). Un minimum déjà haut rend le slogan « RSA > SMIC » encore plus fragile face aux cas-types.",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Minimum_wage_statistics",
      publisher: "Eurostat, Minimum wage statistics",
      date: "2024",
    },
    {
      pays: "Union européenne",
      vision: "Kaitz ≠ barème RSA Service-public",
      fait: "Référence de débat uniquement : le ratio minimum/médian ne calcule pas les 586 € vs ≈ 1 632 € de la fiche. Ce n'est pas un transplant d'aide sociale européenne sur la CAF française.",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Minimum_wage_statistics",
      publisher: "Eurostat",
      date: "2024",
    },
  ],

  // ——— Immigration / sécurité : upgrade (remplace ONS faible via spread) ———
  "immigration-insecurite": [
    {
      pays: "Suède",
      vision: "Des tables voisines croisent origine et suspects",
      fait: "Brå (2021, période 2015–2018) : être enregistré comme suspect est 2,5 fois plus fréquent chez les nés à l'étranger, et 3,2 fois chez les nés en Suède de deux parents nés à l'étranger, que chez les nés en Suède de deux parents nés en Suède. Après contrôles socio-démographiques, le sur-risque des nés à l'étranger reste ≈ 1,8. Suspect ≠ cause unique.",
      url: "https://bra.se/rapporter/arkiv/2021-08-25-misstankta-for-brott-bland-personer-med-inrikes-respektive-utrikes-bakgrund",
      publisher: "Brå",
      date: "2021 (2015–2018)",
    },
    {
      pays: "Suède",
      vision: "Sur-risque suédois ≠ parts SSMSI françaises",
      fait: "Référence de débat : la table Brå (lieu de naissance / parents) n'est pas la nationalité des mis en cause du bilan SSMSI (39 % vols véhicule, 37 % cambriolages). Origine ≠ race. Ce n'est pas un transplant du ×2,5 suédois sur les 8 % d'étrangers du bilan français.",
      url: "https://bra.se/rapporter/arkiv/2021-08-25-misstankta-for-brott-bland-personer-med-inrikes-respektive-utrikes-bakgrund",
      publisher: "Brå",
      date: "2021",
    },
  ],

  // ——— Climat / environnement (sources institutionnelles) ———
  "climat-justifie-decroissance": [
    {
      pays: "GIEC (IPCC AR6 WG III)",
      vision: "Les trajectoires publiées ne font pas de la décroissance un devoir",
      fait: "Résumé pour décideurs AR6 WG III (C.12.2) : dans les scénarios modélisés évalués, le PIB mondial double au moins entre 2020 et 2050 quel que soit le niveau d'atténuation ; limiter le réchauffement à 2 °C (>67 %) réduit le PIB 2050 d'environ 1,3–2,7 % face aux politiques de fin 2020 — soit ≈ 0,04–0,09 point de croissance annuelle. Atténuation ≠ arrêt absolu de l'activité.",
      url: "https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_SummaryVolume.pdf",
      publisher: "GIEC / IPCC, AR6 WG III Summary Volume",
      date: "2022",
    },
    {
      pays: "GIEC",
      vision: "Scénario IPCC ≠ devoir français de décroissance",
      fait: "Référence de débat : le GIEC évalue des trajectoires ; il ne prescrit pas « la France doit arrêter le PIB ». Coller un écart de PIB mondial 2050 sur l'Insee (valeur ajoutée) comme preuve d'obligation serait un autre raccourci — pas un transplant.",
      url: "https://www.ipcc.ch/report/ar6/wg3/",
      publisher: "IPCC AR6 Working Group III",
      date: "2022",
    },
  ],
  "riches-polluent-100-fois": [
    {
      pays: "PNUE (UNEP)",
      vision: "Inégalité carbone réelle — pas un ×100 officiel",
      fait: "Emissions Gap Report 2023 : les 10 % les plus riches (revenu) pèsent près de la moitié (48 %) des émissions de consommation mondiales ; les 50 % du bas en pèsent 12 %. Écart massif et publié — incompatible avec « 100 fois » comme libellé institutionnel unique.",
      url: "https://www.unep.org/resources/emissions-gap-report-2023",
      publisher: "Programme des Nations Unies pour l'environnement",
      date: "2023",
    },
    {
      pays: "PNUE",
      vision: "Parts mondiales ≠ déciles Insee français",
      fait: "Référence de débat : 48 % / 12 % compare des parts de population mondiales, pas les 19,8 vs 5,2 t Insee (×3,8). Ce n'est pas un transplant du top 10 % mondial sur le dernier décile français, ni une validation de « 100 fois ».",
      url: "https://www.unep.org/resources/emissions-gap-report-2023",
      publisher: "PNUE / UNEP",
      date: "2023",
    },
  ],
  "foret-disparait": [
    {
      pays: "FAO",
      vision: "La déforestation mondiale continue — à un rythme qui a ralenti",
      fait: "Global Forest Resources Assessment 2020 : ≈ 10 millions d'hectares de forêt convertis par an en 2015–2020 (contre ≈ 16 Mha/an dans les années 1990). Perte nette mondiale 2010–2020 ≈ 4,7 Mha/an. Constat tropical/global — pas « la forêt française disparaît ».",
      url: "https://www.fao.org/forest-resources-assessment/en/",
      publisher: "FAO, Global Forest Resources Assessment 2020",
      date: "2020",
    },
    {
      pays: "FAO",
      vision: "Déforestation FAO ≠ surface IGN métropolitaine",
      fait: "Référence de débat : la FRA mesure conversions mondiales. L'IGN publie une surface forestière française en hausse. Coller 10 Mha/an tropicaux sur « la forêt française disparaît » serait un autre raccourci — pas un transplant.",
      url: "https://doi.org/10.4060/ca9825en",
      publisher: "FAO FRA 2020 Main report",
      date: "2020",
    },
  ],
  "ecologie-religion-bobos": [
    {
      pays: "GIEC",
      vision: "Le constat climatique est une évaluation scientifique",
      fait: "Les rapports IPCC (AR6) compilent la littérature évaluée par les pairs sur forçage radiatif, bilans d'émissions et trajectoires. Ce n'est pas un catéchisme de « bobos » : c'est un processus d'évaluation intergouvernemental avec résumés pour décideurs.",
      url: "https://www.ipcc.ch/report/ar6/syr/",
      publisher: "GIEC / IPCC, AR6 Synthesis Report",
      date: "2023",
    },
    {
      pays: "GIEC",
      vision: "Science ≠ religion ; modes de vie ≠ forçage CO₂",
      fait: "Référence de débat : juger des préférences urbaines ou de classe n'efface pas les inventaires d'émissions. Transformer le SPM IPCC en « religion » est un verdict moral — pas une lecture du rapport. Ce n'est pas un transplant de style de vie.",
      url: "https://www.ipcc.ch/report/ar6/syr/",
      publisher: "IPCC",
      date: "2023",
    },
  ],

  // ——— Économie / logement / épargne ———
  "geler-tous-les-prix-regle-pouvoir-achat": [
    {
      pays: "FMI",
      vision: "Les contrôles de prix ne remplacent pas la politique macro",
      fait: "Working paper FMI (Calvo & Végh, 1992) sur les programmes de désinflation : les plafonds de prix peuvent faire chuter l'inflation immédiatement, mais seuls ils répriment plutôt qu'ils ne corrigent ; sans ajustement budgétaire et monétaire, l'inflation repart souvent à la levée des contrôles (ex. Argentine / Brésil années 1980).",
      url: "https://www.imf.org/en/publications/wp/issues/2016/12/30/credibility-effects-of-price-controls-in-disinflation-programs-833",
      publisher: "FMI, Working Paper (price controls)",
      date: "1992 / archive FMI",
    },
    {
      pays: "FMI",
      vision: "Leçon historique ≠ gel total français du panier",
      fait: "Référence de débat / carte de prudence : l'expérience de gels larges ne valide pas « geler tous les prix règle le pouvoir d'achat ». Ce n'est pas un transplant du Plan austral ou cruzado sur le bouclier tarifaire Insee / Cour des comptes.",
      url: "https://www.imf.org/en/publications/wp/issues/2016/12/30/credibility-effects-of-price-controls-in-disinflation-programs-833",
      publisher: "FMI",
      date: "Cadre historique",
    },
  ],
  "livret-a-perd-argent": [
    {
      pays: "OCDE",
      vision: "Le rendement réel = nominal − inflation",
      fait: "Cadre OCDE / banques centrales : le taux d'intérêt réel mesure le pouvoir d'achat du rendement. Quand l'inflation dépasse le taux nominal d'un placement monétaire, le rendement réel est négatif sur la période — logique universelle, pas un slogan « chaque seconde » éternel.",
      url: "https://www.oecd.org/en/data/indicators/long-term-interest-rates.html",
      publisher: "OCDE (cadre taux / inflation)",
      date: "Indicateurs taux d'intérêt",
    },
    {
      pays: "OCDE",
      vision: "Taux réel OCDE ≠ barème Livret A",
      fait: "Référence de débat : un taux réel négatif sur une période n'écrit pas que le Livret A « perd de l'argent chaque seconde » pour toujours. Produit réglementé français (plafond, fiscalité) — pas un transplant de courbe OCDE sur le taux servi Banque de France.",
      url: "https://www.oecd.org/en/data/indicators/inflation-cpi.html",
      publisher: "OCDE, inflation IPC",
      date: "Cadre",
    },
  ],
  "residence-principale-pire-investissement": [
    {
      pays: "OCDE",
      vision: "La propriété de la résidence est le tenure majoritaire",
      fait: "Society at a Glance 2024 / Affordable Housing Database : en moyenne OCDE ≈ 71 % des ménages sont propriétaires de leur logement (plein ou avec crédit) en 2022, contre ≈ 24 % locataires. « Pire investissement possible » contredit le tenure dominant publié — sans en faire un rendement optimal.",
      url: "https://www.oecd.org/en/publications/society-at-a-glance-2024_918d8db3-en/full-report/affordable-housing_1a2ec30f.html",
      publisher: "OCDE, Society at a Glance 2024",
      date: "2024 (données 2022)",
    },
    {
      pays: "OCDE",
      vision: "Taux de propriétaires ≠ TRI de la RP française",
      fait: "Référence de débat : 71 % OCDE (et une France un peu plus basse selon les fiches tenure) ne calcule ni frais de transaction, ni loyer implicite, ni entretien. Ce n'est pas un transplant de rendement boursier sur l'Insee 57 % propriétaires.",
      url: "https://www.oecd.org/content/dam/oecd/en/data/datasets/affordable-housing-database/hm1-3-housing-tenures.pdf",
      publisher: "OCDE, Affordable Housing Database HM1.3",
      date: "2024",
    },
  ],
  "construire-fait-baisser-loyers": [
    {
      pays: "OCDE",
      vision: "L'offre compte — mais l'élasticité française est faible",
      fait: "OCDE (2019) : l'élasticité-prix de l'offre de logements est significativement inférieure à 1 en France (comme Allemagne, Pays-Bas…). Une offre peu réactive fait monter les prix plus qu'elle ne déclenche la construction. « Forcément baisser les loyers » ignore cette inertie publiée.",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2019/12/how-responsive-are-housing-markets-in-the-oecd-national-level-estimates_da55ee7c/4777e29a-en.pdf",
      publisher: "OCDE, How responsive are housing markets…",
      date: "2019",
    },
    {
      pays: "OCDE",
      vision: "Élasticité OCDE ≠ série loyers Insee transplantée",
      fait: "Référence de débat : une offre plus abondante peut détendre un marché local ; une élasticité < 1 explique pourquoi ce n'est pas automatique partout. Ce n'est pas un transplant de coefficient suédois ou américain sur l'indice des loyers français.",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2019/12/how-responsive-are-housing-markets-in-the-oecd-national-level-estimates_da55ee7c/4777e29a-en.pdf",
      publisher: "OCDE",
      date: "2019",
    },
  ],
  "patrimoine-1-pourcent": [
    {
      pays: "OCDE",
      vision: "Le 1 % détient une part élevée — loin de 99 %",
      fait: "Wealth Distribution Database (OCDE, ~2015) : en France, le 1 % des ménages les plus riches détient ≈ 18,6 % du patrimoine net des ménages ; le top 10 % ≈ 50,6 %. Ordre de grandeur d'inégalité forte — incompatible avec « 99 % ».",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2018/06/inequalities-in-household-wealth-across-oecd-countries_a91f464f/7e1bf673-en.pdf",
      publisher: "OCDE, Wealth Distribution Database / WP 2018",
      date: "≈ 2015 / publié 2018",
    },
    {
      pays: "OCDE",
      vision: "Part OCDE nette ≠ patrimoine brut Insee 2024",
      fait: "Référence de débat : 18,6 % (net, ménages, vague WDD) n'est pas le 15,4 % brut Insee début 2024. Les deux contredisent « 99 % ». Ce n'est pas un transplant de définition OCDE sur le champ Insee.",
      url: "https://www.oecd.org/en/data/datasets/income-and-wealth-distribution-database.html",
      publisher: "OCDE, Income and wealth distribution databases",
      date: "Base WEALTH",
    },
  ],
  "boomers-tout-vole": [
    {
      pays: "OCDE",
      vision: "Des écarts d'âge se mesurent — pas un « vol »",
      fait: "Society at a Glance / Pensions at a Glance documentent revenus relatifs, propriété et transferts publics selon l'âge. Aucune série OCDE ne s'intitule « les baby-boomers ont tout pris ». Des écarts de logement ou de patrimoine par cohorte existent ; le « vol » est un verdict moral.",
      url: "https://www.oecd.org/en/publications/society-at-a-glance-2024_918d8db3-en.html",
      publisher: "OCDE, Society at a Glance 2024",
      date: "2024",
    },
    {
      pays: "OCDE",
      vision: "Comptes générationnels ≠ tribunal Insee",
      fait: "Référence de débat : comparer niveaux de vie ou propriété par âge n'établit pas un solde unique de spoliation. Ce n'est pas un transplant de courbe OCDE sur « les jeunes n'auront rien ».",
      url: "https://www.oecd.org/en/publications/pensions-at-a-glance_19991363.html",
      publisher: "OCDE, Pensions at a Glance",
      date: "Cadre",
    },
  ],
  "sortir-ue-plus-riches": [
    {
      pays: "Royaume-Uni (OBR)",
      vision: "Le watchdog budgétaire britannique ne voit pas un enrichissement certain",
      fait: "Office for Budget Responsibility : l'hypothèse de prévision retient que la relation commerciale post-Brexit (TCA) réduit la productivité de long terme d'environ 4 % par rapport à un maintien dans l'UE, avec échanges ≈ 15 % plus bas à long terme. Ce n'est pas « plus riches ».",
      url: "https://obr.uk/forecasts-in-depth/the-economy-forecast/brexit-analysis/",
      publisher: "Office for Budget Responsibility (UK)",
      date: "Hypothèses de prévision (mises à jour)",
    },
    {
      pays: "Royaume-Uni",
      vision: "Scénario OBR ≠ sortie française « forcément »",
      fait: "Référence de débat / carte de prudence : −4 % de productivité britannique de long terme n'est pas une preuve que « la France hors UE serait plus riche ». Contrefactuel, horizon et TCA propres au RU — pas un transplant sur Douanes / Insee.",
      url: "https://obr.uk/forecasts-in-depth/the-economy-forecast/brexit-analysis/",
      publisher: "OBR",
      date: "Cadre Brexit analysis",
    },
  ],

  // ——— Travail / éducation / sécurité ———
  "jeune-sur-quatre": [
    {
      pays: "OCDE",
      vision: "NEET ≠ « un jeune sur quatre au chômage »",
      fait: "Education at a Glance 2024 (note France) : part des 18–24 ans ni en emploi, ni en études, ni en formation (NEET) = 16,1 % en 2023 (19,8 % en 2016) ; moyenne OCDE 13,8 %. C'est une part de la classe d'âge — pas un taux de chômage BIT de 25 % sur tous les jeunes.",
      url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2024/09/education-at-a-glance-2024-country-notes_532eb29d/france_f7565e23/8c196d74-fr.pdf",
      publisher: "OCDE, Regards sur l'éducation 2024 (note France)",
      date: "2023 / publié 2024",
    },
    {
      pays: "OCDE",
      vision: "NEET OCDE ≠ 19,8 % des actifs 15–24 Insee",
      fait: "Référence de débat : 16,1 % NEET 18–24 n'est ni le taux de chômage des actifs, ni « un sur quatre ». Ce n'est pas un transplant de définition OCDE sur la moyenne 2025 Insee (8,5 % des 15–24 au sens BIT).",
      url: "https://www.oecd.org/en/data/indicators/youth-not-in-employment-education-or-training-neet.html",
      publisher: "OCDE, indicateur NEET",
      date: "Cadre",
    },
  ],
  "meritocratie-meme-depart": [
    {
      pays: "OCDE (PISA 2022)",
      vision: "Les départs ne sont pas égaux — l'école le mesure",
      fait: "Note France PISA 2022 : en maths, l'écart entre quartile ESCS supérieur et inférieur est de 113 points (moyenne OCDE 93). Le statut socio-économique explique ≈ 21 % de la variance des scores en France (15 % OCDE). Départs inégaux = fait PISA ; « méritocratie n'existe pas » = verdict plus large.",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/11/pisa-2022-results-volume-i-and-ii-country-notes_2fca04b9/france_d1a5bb8b/8008535b-en.pdf",
      publisher: "OCDE, note France PISA 2022",
      date: "2022 / publié 2023",
    },
    {
      pays: "OCDE",
      vision: "Gradient ESCS ≠ absence totale de mobilité",
      fait: "Référence de débat : ≈ 7 % des élèves défavorisés en France atteignent le quartile supérieur de perf. maths (résilience académique ; 10 % OCDE). Inégalité de départ ≠ « aucun mérite possible ». Ce n'est pas un transplant de score sur le diplôme Insee des sortants.",
      url: "https://www.oecd.org/en/publications/pisa-2022-results-volume-i_53f23881-en/full-report/equity-in-education-in-pisa-2022_4008c06e.html",
      publisher: "OCDE, PISA 2022 vol. I (equity)",
      date: "2023",
    },
  ],
  "delinquance-cachee": [
    {
      pays: "Union européenne",
      vision: "Eurostat publie des statistiques de criminalité",
      fait: "Statistics Explained Crime : Eurostat diffuse homicides et infractions enregistrées (collecte conjointe Eurostat–UNODC, ICCS). Les chiffres policiers ne sont pas un « secret » européen — ils sont publics, avec garde-fous de comparabilité.",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Crime_statistics",
      publisher: "Eurostat, Crime statistics",
      date: "Cadre ICCS",
    },
    {
      pays: "Union européenne",
      vision: "Perception EU-SILC ≠ faits cachés SSMSI",
      fait: "EU-SILC (ilc_mddw03) : en 2023, 10 % de la population UE déclare crime, violence ou vandalisme dans le quartier (13,6 % en 2014). Perception complémentaire, publique elle aussi. Ce n'est pas un transplant sur le bilan SSMSI, ni la preuve d'une dissimulation française.",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Quality_of_life_indicators_-_economic_security_and_physical_safety",
      publisher: "Eurostat, Quality of life / physical safety",
      date: "2023",
    },
  ],

  // ——— Santé / écrans / sommeil ———
  "ecrans-detruisent-cerveau": [
    {
      pays: "OMS",
      vision: "Limiter le temps d'écran récréatif — pas « cerveau détruit »",
      fait: "Guidelines 2020 activité physique et sédentarité : enfants/adolescents 5–17 ans doivent limiter le temps sédentaire, en particulier le temps d'écran récréatif (recommandation forte, certitude faible). Association avec adiposité, cardio-métabolisme, sommeil — pas un verdict de destruction cérébrale.",
      url: "https://www.who.int/publications/i/item/9789240014886",
      publisher: "Organisation mondiale de la Santé",
      date: "2020",
    },
    {
      pays: "OMS",
      vision: "Guideline OMS ≠ rapport Enfants et écrans transplanté",
      fait: "Référence de débat : l'OMS ne fixe pas un seuil unique d'heures pour les 5–17 ans faute de dose-réponse claire ; elle dit « limiter ». Ce n'est pas un transplant sur le consensus sommeil/vue du rapport français 2024, ni la preuve que « le cerveau est détruit ».",
      url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity",
      publisher: "OMS, fiche physical activity",
      date: "Fiche",
    },
  ],
  "dormir-moins-suffit-motivation": [
    {
      pays: "OMS",
      vision: "Le sommeil est une recommandation de santé, pas une option motivationnelle",
      fait: "Guidelines OMS activité / sédentarité / sommeil pour les moins de 5 ans : durées de sommeil de bonne qualité recommandées selon l'âge (ex. 10–13 h pour 3–4 ans, 11–14 h pour 1–2 ans). Le sommeil figure comme objet de santé publique — pas comme variable de « motivation ».",
      url: "https://www.who.int/publications/i/item/9789241550536",
      publisher: "OMS, Guidelines under-5 (activity, sedentary, sleep)",
      date: "2019",
    },
    {
      pays: "États-Unis (CDC)",
      vision: "Cadre adulte : ≥ 7 h — pas « moins de 6 suffit »",
      fait: "CDC : adultes 18–60 ans, 7 heures de sommeil ou plus par 24 h recommandées. Référence de débat sanitaire : la motivation n'apparaît pas comme substitut. Ce n'est pas un transplant de normogramme américain sur le dossier Inserm français.",
      url: "https://www.cdc.gov/sleep/about/",
      publisher: "Centers for Disease Control and Prevention",
      date: "Fiche About Sleep",
    },
  ],

  // ——— Déchets / énergie ———
  "dechets-enterres": [
    {
      pays: "AIEA",
      vision: "Le stockage géologique vise confinement et isolation",
      fait: "Normes de sûreté AIEA (SSR-5 Disposal of Radioactive Waste ; guide SSG-14) : un stockage géologique doit assurer confinement des radionucléides et isolation de la biosphère accessible, avec cas de sûreté et évaluation sur le très long terme. Objectif = protéger personnes et environnement — pas « irradier la planète ».",
      url: "https://www.iaea.org/publications/8420/geological-disposal-facilities-for-radioactive-waste",
      publisher: "AIEA, SSG-14 Geological Disposal Facilities",
      date: "Guide de sûreté",
    },
    {
      pays: "AIEA",
      vision: "Cadre AIEA ≠ dose Andra / Cigéo transplantée",
      fait: "Référence de débat : les exigences internationales de sûreté ne sont pas une mesure d'irradiation planétaire, ni le 0,25 mSv des centres Andra. Ce n'est pas un transplant de SSG-14 sur le dossier Cigéo français.",
      url: "https://www.iaea.org/topics/disposal",
      publisher: "AIEA, topic Disposal",
      date: "Cadre",
    },
  ],

  // ——— Immigration / frontières ———
  "frontieres-grandes-ouvertes": [
    {
      pays: "Frontex · Union européenne",
      vision: "Des franchissements irréguliers sont comptés — et ont baissé en 2024",
      fait: "Frontex : ≈ 239 000 détections de franchissements irréguliers aux frontières extérieures de l'UE en 2024 (−38 % vs 2023), plus bas niveau depuis 2021. Des flux existent ; « grandes ouvertes » comme absolu n'est pas le libellé de l'agence.",
      url: "https://www.frontex.europa.eu/media-centre/news/news-release/irregular-border-crossings-into-eu-drop-sharply-in-2024-oqpweX",
      publisher: "Frontex",
      date: "2024 (communiqué janv. 2025)",
    },
    {
      pays: "Eurostat",
      vision: "Asile en baisse 2024 ≠ frontières françaises « ouvertes »",
      fait: "Eurostat : ≈ 912 000 premières demandes d'asile dans l'UE en 2024 (−13 % vs 2023) ; la France ≈ 130 900. Détections et demandes sont des flux administrés. Référence de débat : ce n'est pas un transplant sur les éloignements DGEF, ni la preuve d'absence de contrôle.",
      url: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20250320-1",
      publisher: "Eurostat",
      date: "2024 / publié 2025",
    },
  ],
  "etrangers-rsa-travaillent-pas": [
    {
      pays: "OCDE / UE",
      vision: "Les immigrés travaillent — avec un écart d'emploi",
      fait: "Indicateurs d'intégration 2023 : en France, taux d'emploi des nés à l'étranger ≈ 61 % contre ≈ 70 % pour les nés dans le pays (2021) — écart d'environ 7–9 points selon le libellé. Majorité en emploi : incompatible avec « ne travaillent pas ».",
      url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2023/06/indicators-of-immigrant-integration-2023_70d202c4/d5253a21-fr.pdf",
      publisher: "OCDE / UE, Indicateurs de l'intégration des immigrés 2023",
      date: "2021 / publié 2023",
    },
    {
      pays: "OCDE",
      vision: "Écart d'emploi ≠ « tous au RSA » français",
      fait: "Référence de débat : un écart d'emploi documente une intégration inégale, pas l'absence de travail ni la capture du RSA. Champ « né à l'étranger » ≠ nationalité actuelle DREES. Ce n'est pas un transplant sur le cas-type Service-public.",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/06/indicators-of-immigrant-integration-2023_70d202c4/1d5020a6-en.pdf",
      publisher: "OCDE",
      date: "2023",
    },
  ],
  "aides-captees-immigres": [
    {
      pays: "OCDE / UE",
      vision: "Pauvreté plus élevée chez les immigrés — pas « capture principale »",
      fait: "Indicateurs d'intégration 2023 : dans l'UE, ≈ 26 % des nés à l'étranger vs ≈ 16 % des nés dans le pays vivent sous le seuil de pauvreté relative ; en France le rapport est encore plus marqué selon les tableaux pays. Pauvreté plus fréquente ≠ « les aides sont principalement captées par ».",
      url: "https://www.oecd.org/en/publications/2023/06/indicators-of-immigrant-integration-2023_70d202c4/full-report/component-9.html",
      publisher: "OCDE / UE, Living conditions of immigrants",
      date: "2023",
    },
    {
      pays: "OCDE",
      vision: "Accès limité aux prestations ≠ caisse « captée »",
      fait: "Référence de débat : le rapport note aussi que l'accès limité aux prestations peut contribuer à la pauvreté immigrée. Coller 26 % vs 16 % sur les 2 410 € vs 1 530 € Insee comme preuve de « principalement » serait un autre raccourci — pas un transplant.",
      url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2023/06/indicators-of-immigrant-integration-2023_70d202c4/d5253a21-fr.pdf",
      publisher: "OCDE / UE",
      date: "2023",
    },
  ],

  // ——— Numérique / désinformation ———
  "deepfake-plus-aucune-verite": [
    {
      pays: "Union européenne",
      vision: "L'UE traite deepfakes et désinformation comme risques régulés",
      fait: "Stratégie numérique / Digital Services Act : obligations de transparence et de modération des très grandes plateformes face aux contenus illicites et à la désinformation. L'existence d'un cadre de lutte contredit « on ne pourra plus jamais savoir » comme fatalité absolue.",
      url: "https://digital-strategy.ec.europa.eu/fr/policies/online-disinformation",
      publisher: "Commission européenne, Online disinformation",
      date: "Cadre UE",
    },
    {
      pays: "Union européenne",
      vision: "Cadre DSA ≠ preuve qu'aucune vérité n'existe",
      fait: "Référence de débat : réguler deepfakes et désinformation reconnaît le risque de tromperie — pas l'effacement de toute vérification (archives, témoins, chaînes de custody). Ce n'est pas un transplant de règlement européen sur chaque vidéo française.",
      url: "https://digital-strategy.ec.europa.eu/fr/policies/digital-services-act-package",
      publisher: "Commission européenne, Digital Services Act",
      date: "Cadre",
    },
  ],
  "internet-rend-plus-stupide": [
    {
      pays: "OCDE (PISA)",
      vision: "Pas de courbe officielle « Internet = QI mondial en chute »",
      fait: "PISA mesure des compétences à 15 ans (lecture, maths, sciences) selon pays et cohortes. Les mouvements de scores sont hétérogènes ; l'OCDE ne publie pas de libellé « Internet a rendu l'humanité plus stupide » comme résultat causal unique.",
      url: "https://www.oecd.org/en/about/programmes/pisa.html",
      publisher: "OCDE, programme PISA",
      date: "Cadre",
    },
    {
      pays: "OCDE · UE",
      vision: "Compétences numériques ≠ diagnostic de stupidité",
      fait: "Référence de débat : littératie numérique et désinformation sont des objets de politiques (OCDE, stratégie numérique UE). Attention / multitâche restent débattus. Ce n'est pas un transplant de rang PISA sur un QI mondial inventé.",
      url: "https://digital-strategy.ec.europa.eu/fr/policies/online-disinformation",
      publisher: "Commission européenne / cadre OCDE éducation",
      date: "Cadre",
    },
  ],

  // ——— Lot manquants 2026-12 (voisins / cadres officiels) ———

  "medias-tous-menteurs": [
    {
      pays: "Union européenne",
      vision: "La confiance dans les médias n'est pas nulle",
      fait: "Eurobaromètre standard 102 (automne 2024) : dans l'UE-27, 60 % tendent à faire confiance à la presse écrite, 69 % à la radio. En France : 59 % (presse) et 64 % (radio). Ce n'est pas « tous mentent » comme constat d'opinion publié.",
      url: "https://europa.eu/eurobarometer/surveys/detail/3215",
      publisher: "Commission européenne, Eurobaromètre standard 102",
      date: "Automne 2024",
    },
    {
      pays: "Union européenne",
      vision: "Confiance ≠ vérité de chaque titre",
      fait: "Référence de débat : une majorité relative de confiance dans certains supports contredit le slogan absolu. Elle ne prouve pas qu'aucun média ne trompe. Ce n'est pas un transplant d'opinion UE sur le pluralisme Arcom français.",
      url: "https://europa.eu/eurobarometer/surveys/detail/3215",
      publisher: "Commission européenne, Eurobaromètre",
      date: "2024",
    },
  ],

  "police-raciste-systemique": [
    {
      pays: "Angleterre et pays de Galles",
      vision: "Des écarts ethniques de contrôles sont publiés",
      fait: "Home Office / Ethnicity facts and figures : les taux de stop and search par groupe ethnique sont publiés chaque année. Des surreprésentations apparaissent selon les catégories britanniques. C'est un écart descriptif — pas un verdict de « racisme systémique » nommé dans la table.",
      url: "https://www.ethnicity-facts-figures.service.gov.uk/crime-justice-and-the-law/policing/stop-and-search/latest",
      publisher: "Ethnicity facts and figures / Home Office",
      date: "Série stop and search",
    },
    {
      pays: "Royaume-Uni",
      vision: "Écart de contrôles ≠ mobile d'État français",
      fait: "Référence de débat : publier un multiple par catégorie ethnique documente une inégalité d'exposition aux contrôles. Cela ne transporte ni l'article 12 de 1789, ni un diagnostic pour la police française. Ce n'est pas un transplant.",
      url: "https://www.gov.uk/government/collections/police-powers-and-procedures-england-and-wales",
      publisher: "Home Office, Police powers and procedures",
      date: "Série",
    },
  ],

  "controles-facies-racisme-etat": [
    {
      pays: "Angleterre et pays de Galles",
      vision: "Le voisin publie le stop and search par ethnicité",
      fait: "Les statistiques officielles britanniques croisent contrôles d'identité / fouilles et groupes ethniques autodéclarés. L'écart est un objet public. Il ne figure pas comme « preuve du racisme d'État » dans le titre de la publication.",
      url: "https://www.ethnicity-facts-figures.service.gov.uk/crime-justice-and-the-law/policing/stop-and-search/latest",
      publisher: "Ethnicity facts and figures",
      date: "Dernière livraison",
    },
    {
      pays: "Royaume-Uni",
      vision: "Multiple ≠ intention d'État",
      fait: "Référence de débat : un sur-risque de contrôle dit qui est arrêté plus souvent dans ce cadre. Il ne dit pas, à lui seul, le mobile de l'État. Coller un taux anglais sur l'article 225-1 français serait un autre raccourci — pas un transplant.",
      url: "https://www.gov.uk/government/statistics/police-powers-and-procedures-stop-and-search-and-arrests-england-and-wales-year-ending-31-march-2024",
      publisher: "Home Office",
      date: "Année se terminant mars 2024",
    },
  ],

  "violences-policieres-vrai-probleme": [
    {
      pays: "États-Unis (BJS)",
      vision: "L'usage de la force est un objet statistique — parmi d'autres",
      fait: "Bureau of Justice Statistics : enquêtes et rapports sur contacts police–public et usage de la force. Des décès et blessures liés à la police sont comptés. Aucune table BJS ne classe cet objet comme « le vrai problème » d'un pays au-dessus des homicides ou des agressions.",
      url: "https://bjs.ojp.gov/topics/law-enforcement",
      publisher: "U.S. Bureau of Justice Statistics",
      date: "Cadre Law Enforcement",
    },
    {
      pays: "États-Unis",
      vision: "Compter n'est pas ranger les priorités françaises",
      fait: "Référence de débat : documenter l'usage de la force n'écrit pas un rang national de « vrai problème ». Ce n'est pas un transplant de séries BJS sur l'article 12 ou le débat français des priorités.",
      url: "https://bjs.ojp.gov/",
      publisher: "BJS",
      date: "Cadre",
    },
  ],

  "desarmer-la-police": [
    {
      pays: "Union européenne",
      vision: "La force publique armée reste la norme dominante",
      fait: "Dans la quasi-totalité des États membres, les polices nationales ou fédérales portent une arme de service dans le cadre légal. Le débat britannique sur une police largement non armée en routine est l'exception historique documentée — pas le standard continental.",
      url: "https://home-affairs.ec.europa.eu/networks/european-network-law-enforcement-technology-services-enlets_en",
      publisher: "Commission européenne / cadre UE police",
      date: "Cadre",
    },
    {
      pays: "Royaume-Uni",
      vision: "Exception britannique ≠ prescription française",
      fait: "Référence de débat : une tradition de police de proximité largement non armée au quotidien n'efface ni les unités armées spécialisées, ni l'article 12 français. Ce n'est pas un transplant d'armement sur « supprimer le délit de faciès ».",
      url: "https://www.gov.uk/government/organisations/college-of-policing",
      publisher: "College of Policing / Home Office (cadre)",
      date: "Cadre",
    },
  ],

  "justice-laxiste-ou-severe": [
    {
      pays: "Union européenne",
      vision: "Peines et prisons sont comparées — sans le mot laxiste",
      fait: "Eurostat publie taux de détention, durée moyenne de détention et flux judiciaires. Les écarts entre États membres sont nets. Aucune colonne n'est intitulée « laxiste » ou « trop sévère avec les pauvres ».",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Prison_statistics",
      publisher: "Eurostat, Prison statistics",
      date: "Série",
    },
    {
      pays: "Eurostat",
      vision: "Comparaison de détention ≠ jugement moral français",
      fait: "Référence de débat : un taux de prisonniers pour 100 000 habitants ouvre une discussion de sévérité relative. Il ne tranche pas « trop doux / trop dur envers les pauvres ». Ce n'est pas un transplant sur le code pénal français.",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Crime_and_criminal_justice_statistics",
      publisher: "Eurostat",
      date: "Cadre",
    },
  ],

  "france-toujours-terre-immigration": [
    {
      pays: "ONU (DESA) / OCDE",
      vision: "La part de nés à l'étranger varie fortement selon les pays",
      fait: "Perspectives des migrations internationales et stocks ONU : certains pays (Luxembourg, Suisse, Australie, Canada) affichent des parts de population née à l'étranger nettement plus hautes que la France ; d'autres sont plus basses. « Toujours » et « donc normal » ne sont pas des libellés de ces tables.",
      url: "https://www.oecd.org/en/publications/international-migration-outlook_1999124x.html",
      publisher: "OCDE, International Migration Outlook",
      date: "Série annuelle",
    },
    {
      pays: "OCDE",
      vision: "Niveau de stock ≠ verdict de normalité",
      fait: "Référence de débat : situer la France dans un classement de stocks immigrés décrit une trajectoire démographique. Cela n'écrit pas que toute hausse est « normale », ni le contraire. Ce n'est pas un transplant sur la série Insee 5,0 % (1946) → 11,2 % (2024).",
      url: "https://www.un.org/development/desa/pd/content/international-migrant-stock",
      publisher: "ONU DESA, International Migrant Stock",
      date: "Cadre stock",
    },
  ],

  "assimilation-depassee-raciste": [
    {
      pays: "Pays-Bas · Danemark",
      vision: "L'intégration conditionnelle reste écrite dans le droit voisin",
      fait: "Pays-Bas : parcours d'intégration (inburgering) avec exigences de langue et de connaissance de la société pour certains titres. Danemark : contrats et tests d'intégration dans le droit des étrangers. Ces cadres nomment des conditions d'appartenance — pas le mot « raciste ».",
      url: "https://www.government.nl/topics/integration-in-the-netherlands",
      publisher: "Gouvernement néerlandais / cadre danois d'intégration",
      date: "Cadre en vigueur",
    },
    {
      pays: "Pays-Bas",
      vision: "Exigence d'intégration ≠ transplant du code civil français",
      fait: "Référence de débat : exiger langue et connaissance des institutions n'est pas une invention française isolée. Cela ne copie pas l'article 21-24 du code civil, ni ne tranche le débat moral sur le mot assimilation. Ce n'est pas un transplant.",
      url: "https://ind.nl/en/residence-permits/family/civic-integration",
      publisher: "IND (Pays-Bas)",
      date: "Cadre",
    },
  ],

  "oqtf-en-48h": [
    {
      pays: "Union européenne",
      vision: "Les retours exécutés sont une fraction des obligations de quitter",
      fait: "Eurostat 2024 : environ 453 000 obligations de quitter le territoire dans l'UE ; environ 110 000 retours vers un pays tiers (hausse d'environ 19 % vs 2023). Allemagne environ 15 200 retours, France environ 14 700, Suède environ 9 900. L'exécution n'est pas automatique en 48 heures dans ces séries.",
      url: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20250522-1",
      publisher: "Eurostat, Immigration law enforcement 2024",
      date: "2024 (publié mai 2025)",
    },
    {
      pays: "Eurostat",
      vision: "Taux de retour UE ≠ délai français de 48 h",
      fait: "Référence de débat : l'écart massif entre décisions et retours effectifs dans l'UE montre des freins (identification, recours, pays d'origine). Ce n'est pas un transplant sur les 156 180 mesures / 24 985 exécutions DGEF 2025.",
      url: "https://ec.europa.eu/eurostat/databrowser/view/migr_eirtn/default/table?lang=fr",
      publisher: "Eurostat, migr_eirtn",
      date: "2024",
    },
  ],

  "hlm-pour-immigres": [
    {
      pays: "OCDE / UE",
      vision: "Le logement social n'est pas réservé aux immigrés dans les cadres comparés",
      fait: "OCDE Affordable Housing et Eurostat SILC : le logement social / à loyer modéré vise des plafonds de ressources et des priorités locales. Les nés à l'étranger y sont souvent surreprésentés parmi les locataires à bas revenus — ce n'est pas « le parc est pour les immigrés ».",
      url: "https://www.oecd.org/en/topics/sub-issues/affordable-housing.html",
      publisher: "OCDE, Affordable housing",
      date: "Cadre",
    },
    {
      pays: "OCDE",
      vision: "Surreprésentation de pauvreté ≠ attribution ethnique",
      fait: "Référence de débat : un accès conditionné aux revenus explique une part plus élevée d'immigrés dans certains parcs sociaux. Coller cela sur 17,5 % d'étrangers parmi les locataires HLM Insee comme preuve de « pour les immigrés » serait un autre raccourci — pas un transplant.",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Housing_statistics",
      publisher: "Eurostat, Housing statistics",
      date: "Série",
    },
  ],

  "sans-papiers-aucun-droit": [
    {
      pays: "Union européenne / FRA",
      vision: "Des accès minimaux existent dans plusieurs États membres",
      fait: "Agence des droits fondamentaux de l'UE (FRA) : soins urgents, scolarisation des enfants, hébergement d'urgence figurent souvent parmi les accès ouverts aux personnes en séjour irrégulier, sous conditions. « Aucun droit » n'est pas le libellé de ces inventaires.",
      url: "https://fra.europa.eu/en/theme/asylum-migration-borders",
      publisher: "FRA (Agence des droits fondamentaux de l'UE)",
      date: "Cadre asile / migration",
    },
    {
      pays: "Union européenne",
      vision: "Accès minimal ≠ titre de séjour",
      fait: "Référence de débat : reconnaître des droits humanitaires minimaux n'équivaut pas à une régularisation. Ce n'est pas un transplant de l'AME ou du 115 français sur un autre État membre.",
      url: "https://fra.europa.eu/en/publication/2011/fundamental-rights-irregular-migrants-european-union",
      publisher: "FRA",
      date: "Cadre / publications",
    },
  ],

  "accueillir-misere-du-monde": [
    {
      pays: "HCR / ONU",
      vision: "L'asile est un droit individuel, pas une obligation d'accueillir « toute » la misère",
      fait: "Convention de 1951 et mandat HCR : protection des réfugiés selon des critères. Les stocks de déplacés mondiaux se comptent en dizaines de millions. Aucun traité n'oblige un État à accueillir l'ensemble de la pauvreté mondiale.",
      url: "https://www.unhcr.org/about-unhcr/who-we-are/1951-refugee-convention",
      publisher: "HCR / Convention de 1951",
      date: "Cadre",
    },
    {
      pays: "OCDE",
      vision: "Flux d'asile ≠ slogan d'obligation totale",
      fait: "Référence de débat : les Perspectives des migrations distinguent asile, famille, travail. Capacité d'accueil et procédures sont des objets politiques nationaux. Ce n'est pas un transplant sur la phrase de Rocard (1989).",
      url: "https://www.oecd.org/en/publications/international-migration-outlook_1999124x.html",
      publisher: "OCDE",
      date: "Série",
    },
  ],

  "dette-on-se-doit-a-nous-memes": [
    {
      pays: "Zone euro / Banque de France",
      vision: "Une part élevée de dette publique est détenue hors résidents",
      fait: "Banque de France, rapport balance des paiements 2025 : part de la dette des administrations publiques françaises détenue par des non-résidents environ 57,2 %. Eurostat / BCE publient aussi la dette détenue par le reste du monde. « On se la doit à nous-mêmes » n'est pas le constat de ces stocks.",
      url: "https://www.banque-france.fr/fr/publications-et-statistiques/publications/la-balance-des-paiements-et-la-position-exterieure-de-la-france-rapport-annuel-2025",
      publisher: "Banque de France",
      date: "2025",
    },
    {
      pays: "Eurostat / BCE",
      vision: "Non-résidents ≠ un seul créancier étranger",
      fait: "Référence de débat : une majorité hors résidents contredit le slogan « à nous-mêmes », sans transformer la dette en « problème » automatique. Aligné avec AFT 55,1 % sur la dette négociable — pas un transplant de définition Maastricht sur le stock AFT.",
      url: "https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_ggd/default/table?lang=fr",
      publisher: "Eurostat, gov_10dd_ggd",
      date: "Série",
    },
  ],

  "ruissellement-ne-marche-pas": [
    {
      pays: "FMI",
      vision: "Le FMI discute redistribution et inégalités — sans colonne « ruissellement »",
      fait: "Fiscal Monitor et travaux FMI sur inégalités : les effets des baisses d'impôts sur les hauts revenus et la croissance sont estimés pays par pays ; plusieurs livraisons insistent sur le rôle de la progressivité et des transferts. Aucune table n'est intitulée « le ruissellement marche / ne marche pas ».",
      url: "https://www.imf.org/en/Publications/FM",
      publisher: "FMI, Fiscal Monitor",
      date: "Série",
    },
    {
      pays: "OCDE",
      vision: "Concentration du patrimoine ≠ test unique du mécanisme",
      fait: "Référence de débat : Wealth Distribution Database et Fiscal Monitor documentent inégalités et outils fiscaux. Coller un verdict « ne marche pas » sur le 15,4 % du 1 % Insee serait un autre raccourci — pas un transplant.",
      url: "https://www.oecd.org/en/data/datasets/wealth-distribution-database.html",
      publisher: "OCDE, Wealth Distribution Database",
      date: "Cadre",
    },
  ],

  "licenciement-interdit": [
    {
      pays: "OCDE",
      vision: "La protection de l'emploi est mesurée — la France n'est pas « interdiction »",
      fait: "Indicateurs OCDE de protection de l'emploi (EPL) : la France se situe parmi les pays à protection relativement élevée pour les CDI, derrière ou au niveau de plusieurs voisins selon la sous-série. Un indice élevé décrit des procédures et des coûts — pas une interdiction de licencier.",
      url: "https://www.oecd.org/en/data/indicators/strictness-of-employment-protection-legislation.html",
      publisher: "OCDE, Employment Protection Legislation",
      date: "Série EPL",
    },
    {
      pays: "OCDE",
      vision: "Indice EPL ≠ code du travail français mot à mot",
      fait: "Référence de débat : comparer la « strictness » ouvre un débat de flexibilité. Cela ne remplace pas licenciement pour cause réelle et sérieuse / économique ni la rupture conventionnelle. Ce n'est pas un transplant.",
      url: "https://www.oecd.org/en/publications/oecd-employment-outlook_19991266.html",
      publisher: "OCDE, Employment Outlook",
      date: "Série",
    },
  ],

  "succession-60": [
    {
      pays: "OCDE",
      vision: "Les droits de succession existent ailleurs — rarement à 60 % dès le premier euro en ligne directe",
      fait: "OCDE, Inheritance Taxation : plusieurs pays exonèrent largement les transmissions en ligne directe ou appliquent des abattements élevés ; d'autres ont réduit ou supprimé l'impôt. Le taux marginal très élevé vise souvent des liens éloignés, pas l'enfant dès le premier euro.",
      url: "https://www.oecd.org/en/publications/inheritance-taxation-in-oecd-countries_e2879a7d-en.html",
      publisher: "OCDE, Inheritance Taxation in OECD Countries",
      date: "2021 (cadre)",
    },
    {
      pays: "OCDE",
      vision: "Comparaison ≠ barème français des 60 %",
      fait: "Référence de débat : situer la France dans la fiscalité successorale n'écrit pas « 60 % dès le premier euro » en ligne directe (abattement 100 000 €, plafond 45 %). Ce n'est pas un transplant de barème voisin.",
      url: "https://www.oecd.org/en/topics/sub-issues/tax-on-property.html",
      publisher: "OCDE",
      date: "Cadre",
    },
  ],

  "relever-smic-trappe-bas-salaires": [
    {
      pays: "OCDE",
      vision: "Minimums salariaux et interactions fiscales sont un objet d'Employment Outlook",
      fait: "OCDE Employment Outlook : les salaires minimums élevés relativement au médian, combinés à des prestations et cotisations, peuvent créer des zones où le gain net d'une hausse brute est faible (trappes). Le rapport discute dosage et interactions — pas un slogan unique.",
      url: "https://www.oecd.org/en/publications/oecd-employment-outlook_19991266.html",
      publisher: "OCDE, Employment Outlook",
      date: "Série",
    },
    {
      pays: "OCDE",
      vision: "Trappe documentée ≠ interdiction de relever le SMIC",
      fait: "Référence de débat : un taux marginal effectif élevé autour du minimum ouvre un débat de barème et d'allègements. Ce n'est pas un transplant sur les 75–80 % cités entre 1,2 et 2 SMIC en France.",
      url: "https://www.oecd.org/en/topics/sub-issues/minimum-wages.html",
      publisher: "OCDE, Minimum wages",
      date: "Cadre",
    },
  ],

  "relance-keynesienne-tout-regler": [
    {
      pays: "FMI",
      vision: "Les multiplicateurs budgétaires sont estimés — et bornés",
      fait: "Travaux FMI sur multiplicateurs de dépenses et d'impôts : l'effet sur le PIB dépend de l'ouverture commerciale, de l'espace budgétaire, du cycle et de la composition. Des multiplicateurs proches de 1 ou inférieurs sont fréquents en économie ouverte. « Tout régler » n'est pas un résultat de ces modèles.",
      url: "https://www.imf.org/en/Publications/FM",
      publisher: "FMI, Fiscal Monitor / working papers",
      date: "Cadre multiplicateurs",
    },
    {
      pays: "FMI",
      vision: "Multiplicateur ≠ promesse de solution complète française",
      fait: "Référence de débat : un stimulus peut soutenir la demande à court terme. Il ne dissout ni déficit structurel, ni contraintes d'offre. Ce n'est pas un transplant sur 1981–1983 ni sur le modèle fermé de manuel.",
      url: "https://www.imf.org/en/Publications/WP/Issues/2016/12/31/Fiscal-Multipliers-Size-Determinants-and-Use-in-Macroeconomic-Projections-40386",
      publisher: "FMI",
      date: "Cadre",
    },
  ],

  "en-finir-avec-la-croissance": [
    {
      pays: "Banque mondiale / OCDE",
      vision: "La croissance du PIB reste l'agrégat de référence — discuté, pas aboli",
      fait: "Banque mondiale et OCDE publient PIB et PIB/habitant comme cadres de comparaison des niveaux de vie et de la pauvreté monétaire. Des travaux complètent par bien-être, inégalités, carbone. « En finir avec la croissance » n'est pas le titre d'une recommandation unique de ces institutions.",
      url: "https://www.worldbank.org/en/topic/economy",
      publisher: "Banque mondiale / OCDE",
      date: "Cadre",
    },
    {
      pays: "OCDE",
      vision: "Compléter le PIB ≠ supprimer la croissance comme objet",
      fait: "Référence de débat : Better Life Index et comptes environnementaux élargissent la discussion. Ils ne remplacent pas la définition Insee du PIB ni n'imposent d'arrêter la croissance. Ce n'est pas un transplant.",
      url: "https://www.oecd.org/en/data/tools/oecd-better-life-index.html",
      publisher: "OCDE, Better Life Index",
      date: "Cadre",
    },
  ],

  "capitalisme-tous-les-maux": [
    {
      pays: "OCDE / Banque mondiale",
      vision: "Économies de marché : écarts de niveaux de vie, pas cause unique de tous les maux",
      fait: "Comparaisons OCDE et Banque mondiale : espérance de vie, pauvreté monétaire, accès à l'eau et scolarisation varient fortement entre économies. Aucune table n'attribue maladie, guerre et pauvreté à une seule étiquette « capitalisme » comme variable unique.",
      url: "https://data.worldbank.org/",
      publisher: "Banque mondiale / OCDE",
      date: "Cadre indicateurs",
    },
    {
      pays: "OCDE",
      vision: "Régime économique ≠ diagnostic moral total",
      fait: "Référence de débat : documenter inégalités ou externalités dans des économies de marché n'écrit pas « tous les maux ». Ce n'est pas un transplant sur la définition Insee du PIB.",
      url: "https://www.oecd.org/en/topics/economy.html",
      publisher: "OCDE",
      date: "Cadre",
    },
  ],

  "patrons-tous-exploiteurs": [
    {
      pays: "OCDE",
      vision: "Salaires minimums et qualité de l'emploi sont mesurés — pas le statut d'exploiteur",
      fait: "OCDE : salaires minimums, part des bas salaires, sécurité de l'emploi. Ces indicateurs décrivent des planchers et des écarts. Aucune colonne ne classe « tous les employeurs » comme exploiteurs.",
      url: "https://www.oecd.org/en/topics/sub-issues/minimum-wages.html",
      publisher: "OCDE",
      date: "Cadre",
    },
    {
      pays: "OCDE",
      vision: "Plancher salarial ≠ jugement moral",
      fait: "Référence de débat : un SMIC élevé au regard du médian (groupe d'experts FR / comparaisons OCDE) n'écrit pas l'éthique de chaque patron. Ce n'est pas un transplant sur 12,31 €/h.",
      url: "https://www.oecd.org/en/publications/oecd-employment-outlook_19991266.html",
      publisher: "OCDE, Employment Outlook",
      date: "Série",
    },
  ],

  "etat-forcement-pourri": [
    {
      pays: "OCDE",
      vision: "Government at a Glance compare des services — pas un verdict « tout pourri »",
      fait: "OCDE Government at a Glance : satisfaction à l'égard de l'éducation, de la santé, de la justice et confiance dans les institutions varient selon les pays et les services. Des administrations sont jugées efficaces sur certains indicateurs, faibles sur d'autres.",
      url: "https://www.oecd.org/en/publications/government-at-a-glance-2023_3d5c5d61-en.html",
      publisher: "OCDE, Government at a Glance",
      date: "2023 (cadre)",
    },
    {
      pays: "OCDE",
      vision: "Hétérogénéité des services ≠ slogan total",
      fait: "Référence de débat : auditer un ministère ou un coût reste légitime. Transformer « tout l'État » en inefficacité nécessaire contredit la variance publiée. Ce n'est pas un transplant sur la Cour des comptes française.",
      url: "https://www.oecd.org/en/topics/sub-issues/public-governance.html",
      publisher: "OCDE",
      date: "Cadre",
    },
  ],

  "democratie-arnaque-chef": [
    {
      pays: "IDEA / V-Dem",
      vision: "Les indices de démocratie classent encore les régimes électoraux — pas « arnaque + chef »",
      fait: "International IDEA (Global State of Democracy) et V-Dem mesurent élections compétitives, contraintes sur l'exécutif, libertés civiles. Les démocraties libérales restent un type distinct des autocraties. « Il faut un vrai chef » n'est pas un résultat de ces indices.",
      url: "https://www.idea.int/gsod",
      publisher: "International IDEA / V-Dem",
      date: "Série",
    },
    {
      pays: "IDEA",
      vision: "Critique d'un scrutin ≠ abolition du régime",
      fait: "Référence de débat : on peut documenter abstention, mode de scrutin, polarisation. Les indices ne valident pas le raccourci « démocratie = arnaque ». Ce n'est pas un transplant sur le Conseil constitutionnel français.",
      url: "https://v-dem.net/",
      publisher: "V-Dem / International IDEA",
      date: "Cadre",
    },
  ],

  "elections-truquees": [
    {
      pays: "OSCE / IDEA",
      vision: "Des missions d'observation classent la régularité — pays par pays",
      fait: "OSCE/BIDDH et IDEA publient des évaluations d'intégrité électorale. Des irrégularités sont signalées dans certains États ; d'autres scrutins sont jugés compétitifs. Aucun rapport n'écrit que « les élections » en général, partout, sont truquées.",
      url: "https://www.osce.org/odihr/elections",
      publisher: "OSCE/BIDDH",
      date: "Cadre observation",
    },
    {
      pays: "OSCE",
      vision: "Observation internationale ≠ annulation française",
      fait: "Référence de débat : l'existence de fraudes documentées ailleurs n'établit pas une fraude nationale française. Ce n'est pas un transplant sur l'article 58 et le Conseil constitutionnel.",
      url: "https://www.idea.int/data-tools/data/electoral-integrity",
      publisher: "IDEA / OSCE",
      date: "Cadre",
    },
  ],

  "france-dictature-sanitaire-numerique": [
    {
      pays: "V-Dem / IDEA",
      vision: "La France reste classée parmi les démocraties libérales",
      fait: "V-Dem et IDEA : la France figure dans le groupe des régimes démocratiques libéraux sur les dernières livraisons, avec des scores élevés de compétition électorale. Des critiques de lois (santé, numérique) existent dans ces écosystèmes — sans basculer le pays en « dictature ».",
      url: "https://v-dem.net/",
      publisher: "V-Dem / International IDEA",
      date: "Livraisons récentes",
    },
    {
      pays: "Union européenne",
      vision: "Restrictions de crise ≠ régime dictatoriale",
      fait: "Référence de débat : certificats numériques UE et états d'urgence sanitaires ont été des dispositifs temporaires encadrés. Les discuter n'équivaut pas au sens politique de dictature (parti unique, abolition des élections). Ce n'est pas un transplant.",
      url: "https://www.idea.int/gsod",
      publisher: "IDEA",
      date: "Cadre",
    },
  ],

  "patriarcat-toutes-inegalites": [
    {
      pays: "Eurostat / ONU Femmes",
      vision: "Des écarts femmes–hommes sont publiés domaine par domaine",
      fait: "Eurostat : écart de rémunération, taux d'emploi, diplômes, pauvreté. ONU Femmes et indicateurs ODS suivent aussi ces écarts. Chaque série a son périmètre. Aucune n'est intitulée « le patriarcat explique toutes les inégalités ».",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Gender_statistics",
      publisher: "Eurostat, Gender statistics",
      date: "Série",
    },
    {
      pays: "Eurostat",
      vision: "Écarts descriptifs ≠ cause unique nommée",
      fait: "Référence de débat : documenter un gender pay gap ou un écart d'emploi n'écrit pas qu'une seule variable explique tous les écarts (âge, secteur, temps partiel, diplômes…). Ce n'est pas un transplant sur l'article 1er.",
      url: "https://www.unwomen.org/en/what-we-do/economic-empowerment/facts-and-figures",
      publisher: "ONU Femmes / Eurostat",
      date: "Cadre",
    },
  ],

  "hommes-structurellement-dominants": [
    {
      pays: "Eurostat",
      vision: "Les écarts ne vont pas tous dans le même sens",
      fait: "Eurostat : les femmes ont souvent de meilleurs résultats scolaires moyens ; les hommes restent plus présents aux extrêmes de revenus et dans certains postes de direction ; l'espérance de vie féminine est plus élevée dans l'UE. Un rang unique de « domination structurelle » n'est pas le titre de ces tables.",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Gender_statistics",
      publisher: "Eurostat",
      date: "Série",
    },
    {
      pays: "Eurostat",
      vision: "Domaine par domaine ≠ verdict global",
      fait: "Référence de débat : additionner salaire, diplôme et mortalité sous un seul adjectif efface la variance. Ce n'est pas un transplant sur l'égalité devant la loi française.",
      url: "https://ec.europa.eu/eurostat/web/equality-and-non-discrimination",
      publisher: "Eurostat",
      date: "Cadre",
    },
  ],

  "culture-du-viol-generalisee": [
    {
      pays: "UE / FRA",
      vision: "Des prévalences de violences sexuelles sont publiées — sans le mot culture généralisée",
      fait: "Agence des droits fondamentaux (FRA) et Eurostat : enquêtes de victimation sur violences physiques et sexuelles. Des parts non nulles de femmes déclarent des agressions. Aucune livraison n'intitule le résultat « culture du viol généralisée ».",
      url: "https://fra.europa.eu/en/publication/2014/violence-against-women-eu-wide-survey-main-results-report",
      publisher: "FRA, Violence against women survey",
      date: "Enquête UE (cadre)",
    },
    {
      pays: "FRA / Eurostat",
      vision: "Prévalence ≠ norme sociale généralisée",
      fait: "Référence de débat : mesurer des faits de violence documente un problème réel. Transformer la prévalence en « culture généralisée » ajoute une étendue non titrée dans la table. Ce n'est pas un transplant sur l'article 222-23.",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Crime_statistics",
      publisher: "Eurostat / FRA",
      date: "Cadre",
    },
  ],

  "endometriose-medecine-sen-fout": [
    {
      pays: "OMS",
      vision: "L'OMS reconnaît l'endométriose comme maladie chronique fréquente",
      fait: "Fiche OMS : environ 10 % des femmes en âge de procréer dans le monde (environ 190 millions). Retards de diagnostic fréquents (souvent plusieurs années). Pas de guérison définitive connue ; traitements pour contrôler les symptômes. Ce n'est pas le libellé « la médecine s'en fout ».",
      url: "https://www.who.int/news-room/fact-sheets/detail/endometriosis",
      publisher: "Organisation mondiale de la Santé",
      date: "Fiche (maj. 2025)",
    },
    {
      pays: "OMS",
      vision: "Reconnaissance mondiale ≠ absence de retard français",
      fait: "Référence de débat : l'OMS documente sous-diagnostic et impact. Cela aligne le environ 10 % Inserm, sans effacer les retards. Ce n'est pas un transplant de stratégie nationale HAS.",
      url: "https://www.who.int/news-room/fact-sheets/detail/endometriosis",
      publisher: "OMS",
      date: "2025",
    },
  ],

  "otan-usa-seuls-guerres": [
    {
      pays: "SIPRI / OTAN",
      vision: "Dépenses et conflits ont des acteurs multiples",
      fait: "SIPRI (Yearbook) : dépenses militaires mondiales et conflits armés impliquent États-Unis, Chine, Russie, acteurs régionaux et groupes armés. Fiches OTAN : alliance défensive (art. 5), 32 membres. « Seuls responsables de toutes les guerres » n'est pas le constat de ces inventaires.",
      url: "https://www.sipri.org/yearbook",
      publisher: "SIPRI (institut de recherche) / OTAN",
      date: "Yearbook / factsheets",
    },
    {
      pays: "OTAN",
      vision: "Alliance ≠ monopole de la guerre mondiale",
      fait: "Référence de débat : documenter interventions ou ventes d'armes alliées reste légitime cas par cas. Effacer tous les autres acteurs sous « OTAN/USA seuls » contredit SIPRI et l'ONU. Ce n'est pas un transplant.",
      url: "https://www.nato.int/cps/fr/natohq/topics_52044.htm",
      publisher: "OTAN, fiches thématiques",
      date: "Cadre",
    },
  ],

  "bac-donne-a-tout-le-monde": [
    {
      pays: "OCDE (PISA / EAG)",
      vision: "L'accès au secondaire supérieur a massifié — sans atteindre 100 %",
      fait: "Education at a Glance : part des 25–34 ans diplômés du secondaire supérieur souvent supérieure à 80 % dans l'OCDE, avec des écarts. PISA mesure des compétences à 15 ans, pas un « diplôme donné ». Aucune table n'écrit un taux de réussite de 100 % pour tous.",
      url: "https://www.oecd.org/en/publications/education-at-a-glance_19991487.html",
      publisher: "OCDE, Education at a Glance",
      date: "Série",
    },
    {
      pays: "OCDE",
      vision: "Massification ≠ « donné » à tous",
      fait: "Référence de débat : hausse historique des taux de bac / équivalents ouvre un débat de signal. Elle n'écrit pas l'absence d'échec ni l'équivalence des mentions. Ce n'est pas un transplant sur la DEPP française.",
      url: "https://www.oecd.org/en/about/programmes/pisa.html",
      publisher: "OCDE, PISA",
      date: "Cadre",
    },
  ],

  "chatgpt-qi-doctorat": [
    {
      pays: "OCDE",
      vision: "L'OCDE traite l'IA comme outil à risques — pas comme doctorant",
      fait: "OECD Employment Outlook et travaux AI : gains de productivité potentiels, tâches automatisables, limites (biais, hallucinations, gouvernance). Aucun indicateur officiel n'équivaut un LLM à un « niveau doctorant » global ni ne déclare l'école terminée.",
      url: "https://www.oecd.org/en/topics/ai.htm",
      publisher: "OCDE, Artificial intelligence",
      date: "Cadre",
    },
    {
      pays: "OCDE",
      vision: "Compétence textuelle ≠ diplôme de recherche",
      fait: "Référence de débat : exceller à certains examens préparés n'équivaut pas validation expérimentale, terrain et thèse. Ce n'est pas un transplant sur le doctorat français.",
      url: "https://www.oecd.org/en/publications/oecd-employment-outlook-2023_08785bba-en.html",
      publisher: "OCDE, Employment Outlook 2023 (IA)",
      date: "2023",
    },
  ],

  "loyers-que-airbnb": [
    {
      pays: "OCDE / Eurostat",
      vision: "Locations courte durée : un facteur local parmi d'autres",
      fait: "Travaux OCDE tourisme / logement et statistiques européennes sur hébergement de courte durée : dans certains centres urbains, la conversion de logements vers la location touristique réduit l'offre résidentielle. Construction, taux d'intérêt, revenus et tension structurelle pèsent aussi. « Uniquement Airbnb » n'est pas le libellé.",
      url: "https://www.oecd.org/en/topics/sub-issues/housing.html",
      publisher: "OCDE (housing / tourism)",
      date: "Cadre",
    },
    {
      pays: "OCDE",
      vision: "Effet local ≠ monocause nationale",
      fait: "Référence de débat : réguler la courte durée peut détendre un marché de centre-ville. Cela ne résout pas à lui seul l'indice des loyers français. Ce n'est pas un transplant.",
      url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Housing_price_statistics_-_house_price_index",
      publisher: "Eurostat / OCDE",
      date: "Cadre",
    },
  ],

  "voile-interdit-discriminatoire": [
    {
      pays: "Belgique · Autriche · Québec",
      vision: "Des interdictions de signes religieux existent hors France",
      fait: "Belgique (interdiction du voile intégral en rue, 2011), Autriche (voile intégral), Québec (loi sur la laïcité de l'État pour certains agents). Cadres distincts, mais le débat n'est pas franco-français isolé. La CEDH a validé certaines restrictions proportionnées (ex. S.A.S. c. France).",
      url: "https://hudoc.echr.coe.int/eng?i=001-145466",
      publisher: "CEDH ; législations nationales",
      date: "S.A.S. c. France (2014) / cadres nationaux",
    },
    {
      pays: "CEDH",
      vision: "Validation européenne ≠ copie de la loi 2004",
      fait: "Référence de débat : la Cour admet des marges nationales sur signes religieux à l'école ou dans l'espace public sous conditions. Cela n'écrit pas « discriminatoire » comme verdict unique, ni ne transporte la loi du 15 mars 2004. Ce n'est pas un transplant.",
      url: "https://www.echr.coe.int/documents/d/echr/fs_religious_symbols_fra",
      publisher: "CEDH, fiche signes religieux",
      date: "Fiche",
    },
  ],

  "laicite-interdit-religieux-rue": [
    {
      pays: "Belgique · Québec",
      vision: "Neutralité de l'État ≠ effacement du religieux dans la rue",
      fait: "Au Québec, la laïcité de l'État cible surtout les agents en position d'autorité. En Belgique, l'interdiction du voile intégral est une mesure de visage découvert / sécurité, distincte d'une interdiction générale de tout signe religieux dans l'espace public. La liberté de culte reste le principe dans ces ordres juridiques.",
      url: "https://www.quebec.ca/gouvernement/systeme-politique/laicite-etat",
      publisher: "Gouvernement du Québec / cadre belge",
      date: "Cadre",
    },
    {
      pays: "CEDH / voisins",
      vision: "Comparer laïcités ≠ coller 1905 sur Bruxelles",
      fait: "Référence de débat : la laïcité française (neutralité des services publics, liberté de conscience) n'équivaut pas à « rien de religieux dans la rue ». Ce n'est pas un transplant sur laicite.gouv.fr.",
      url: "https://www.echr.coe.int/documents/d/echr/fs_religious_symbols_fra",
      publisher: "CEDH",
      date: "Fiche",
    },
  ],

  "liberte-blesse-minorite": [
    {
      pays: "CEDH",
      vision: "La liberté d'expression protège aussi les idées qui heurtent",
      fait: "Cour européenne des droits de l'homme : la liberté d'expression vaut non seulement pour les informations accueillies favorablement, mais aussi pour celles qui heurtent, choquent ou inquiètent (jurisprudence constante depuis Handyside). Les limites tiennent à la loi (incitation à la haine, diffamation…), pas au seul ressenti d'une minorité.",
      url: "https://www.echr.coe.int/documents/d/echr/fs_hate_speech_fra",
      publisher: "CEDH, fiches liberté d'expression / discours de haine",
      date: "Fiches",
    },
    {
      pays: "CEDH",
      vision: "Heurter ≠ abus automatique",
      fait: "Référence de débat : la Cour distingue critique, satire et appel à la violence. « S'arrête là où ça blesse » n'est pas le critère unique. Ce n'est pas un transplant sur la loi de 1881.",
      url: "https://www.echr.coe.int/documents/d/echr/fs_freedom_expression_fra",
      publisher: "CEDH",
      date: "Fiche",
    },
  ],

  "critiquer-islam-stigmatise": [
    {
      pays: "CEDH",
      vision: "Critique des religions et protection contre la haine coexistent",
      fait: "Jurisprudence CEDH : la critique des doctrines religieuses relève en principe de la liberté d'expression ; l'appel à la haine ou à la violence envers des personnes en raison de leur religion peut être sanctionné. Les deux objets ne sont pas fusionnés sous « stigmatiser ».",
      url: "https://www.echr.coe.int/documents/d/echr/fs_hate_speech_fra",
      publisher: "CEDH",
      date: "Fiches",
    },
    {
      pays: "CEDH",
      vision: "Doctrine ≠ personne",
      fait: "Référence de débat : distinguer critique d'un corpus religieux et attaque des fidèles est le cadre européen courant. Ce n'est pas un transplant sur l'article 11 de 1789 et la loi de 1881.",
      url: "https://www.echr.coe.int/documents/d/echr/fs_religious_symbols_fra",
      publisher: "CEDH",
      date: "Fiche",
    },
  ],

  "chimique-poison-naturel-safe": [
    {
      pays: "OMS / EFSA",
      vision: "Toxicité = dose, pas « chimique vs naturel »",
      fait: "OMS et Autorité européenne de sécurité des aliments : l'évaluation des risques porte sur substance, dose, voie et durée. Des substances naturelles (toxines végétales, métaux) sont réglementées ; des synthèses ont des doses journalières admissibles. « Naturel = safe » n'est pas le cadre.",
      url: "https://www.efsa.europa.eu/en/topics/topic/chemical-contaminants",
      publisher: "OMS / EFSA",
      date: "Cadre évaluation des risques",
    },
    {
      pays: "EFSA",
      vision: "Cadre dose–réponse ≠ slogan antitoxine",
      fait: "Référence de débat sanitaire : le mécanisme (dose) ne change pas de frontière. Ce n'est pas un blanc-seing à tout additif, ni un transplant sur les alertes Anses huiles essentielles.",
      url: "https://www.who.int/teams/environment-climate-change-and-health/chemical-safety-and-health",
      publisher: "OMS / EFSA",
      date: "Cadre",
    },
  ],

  "gluten-lait-detruisent-cerveau": [
    {
      pays: "OMS / NIH",
      vision: "Cœliaque et allergie au lait : pathologies réelles — pas destruction cérébrale générale",
      fait: "Cadres OMS / NIH : maladie cœliaque et allergies alimentaires sont diagnostiquées médicalement. Pour la population générale sans pathologie, aucune ligne directrice ne pose gluten et lait de vache comme destruction silencieuse du cerveau.",
      url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
      publisher: "OMS / NIH (cadre allergies / nutrition)",
      date: "Cadre",
    },
    {
      pays: "OMS",
      vision: "Exclusion médicale ≠ régime universel antiviral",
      fait: "Référence de débat sanitaire : exclure gluten ou lait sur indication n'écrit pas une loi générale de neurotoxicité. Ce n'est pas un transplant sur l'Anses.",
      url: "https://www.niaid.nih.gov/diseases-conditions/food-allergy",
      publisher: "NIH / OMS",
      date: "Cadre",
    },
  ],

  "eau-robinet-testosterone": [
    {
      pays: "OMS",
      vision: "L'OMS fixe des valeurs guides pour l'eau potable — pas une castration chimique",
      fait: "Guidelines for Drinking-water Quality : paramètres microbiologiques et chimiques, valeurs guides. Des micropolluants font l'objet de veille. Aucune fiche OMS n'écrit que l'eau du robinet des réseaux contrôlés « baisse la testostérone » comme loi générale.",
      url: "https://www.who.int/teams/environment-climate-change-and-health/water-sanitation-and-health/water-safety-and-quality/drinking-water-quality-guidelines",
      publisher: "OMS, Guidelines for Drinking-water Quality",
      date: "Cadre",
    },
    {
      pays: "OMS",
      vision: "Veille micropolluants ≠ slogan endocrinien total",
      fait: "Référence de débat sanitaire : traces et perturbateurs dans l'environnement sont des objets de recherche. Fusionner « traces possibles » et « pleine de » est un autre raccourci. Aligné Anses « aliment le plus contrôlé » — pas un transplant.",
      url: "https://www.who.int/publications/i/item/9789240045064",
      publisher: "OMS",
      date: "Cadre",
    },
  ],

  "therapies-alternatives-marchent-cachees": [
    {
      pays: "OMS / Cochrane",
      vision: "Médecines traditionnelles : cadre OMS — preuves au cas par cas",
      fait: "OMS Traditional Medicine : reconnaissance de pratiques, appel à évaluer sécurité et efficacité. Revues Cochrane : pour de nombreuses thérapies alternatives, preuves insuffisantes ou nulles hors indications précises. « Marchent mais boycottées » n'est pas le libellé.",
      url: "https://www.who.int/health-topics/traditional-complementary-and-integrative-medicine",
      publisher: "OMS / Cochrane",
      date: "Cadre",
    },
    {
      pays: "OMS",
      vision: "Évaluer ≠ complot Big Pharma",
      fait: "Référence de débat sanitaire : l'exigence d'essais et de pharmacovigilance explique des non-remboursements (ex. homéopathie HAS). Ce n'est pas un transplant sur le déremboursement français.",
      url: "https://www.cochranelibrary.com/",
      publisher: "Cochrane / OMS",
      date: "Cadre",
    },
  ],

  "grounding-pieds-nus-guerit": [
    {
      pays: "NIH",
      vision: "Pas de consensus clinique sur le « earthing » comme guérison",
      fait: "Bases NIH / NCCIH : les études « grounding / earthing » sont souvent de petite taille, parfois liées à des acteurs commerciaux. Aucune ligne directrice OMS ou NIH n'adopte la marche pieds nus comme traitement standard de l'inflammation.",
      url: "https://www.nccih.nih.gov/",
      publisher: "NIH NCCIH (médecines complémentaires)",
      date: "Cadre",
    },
    {
      pays: "NIH",
      vision: "Bien-être de la marche ≠ électrons guérisseurs",
      fait: "Référence de débat sanitaire : marcher dehors peut aider activité et humeur. Transformer cela en recharge électrique thérapeutique dépasse les preuves. Ce n'est pas un transplant.",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3265077/",
      publisher: "NIH/PMC (revue earthing) — cadre critique",
      date: "Littérature",
    },
  ],

  "medecins-big-pharma-clients": [
    {
      pays: "OMS / EMA",
      vision: "Protocoles de guérison / rémission existent — transparence des liens aussi",
      fait: "OMS et Agence européenne des médicaments : guidelines thérapeutiques pour infections, cancers, maladies chroniques avec objectifs de guérison ou de rémission. Les règles de déclaration des liens d'intérêts existent précisément parce que le risque de biais est reconnu — pas comme preuve d'un complot « clients à vie ».",
      url: "https://www.who.int/publications/guidelines",
      publisher: "OMS / EMA",
      date: "Cadre",
    },
    {
      pays: "EMA",
      vision: "Conflits d'intérêts ≠ intention de ne pas guérir",
      fait: "Référence de débat : marketing pharmaceutique et recherche-développement coexistent avec des taux de succès publiés. Ce n'est pas un transplant sur la HAS française.",
      url: "https://www.ema.europa.eu/en/about-us/how-we-work/transparency",
      publisher: "EMA / OMS",
      date: "Cadre transparence",
    },
  ],

  "vitamines-tous-les-jours-forme": [
    {
      pays: "États-Unis / NIH",
      vision: "Fiches ODS : carence ≠ « boost » quotidien",
      fait: "Les fact sheets NIH (vitamine C, A, thiamine…) décrivent rôles, apports et toxicités. Elles ne disent pas qu'un Américain bien nourri doit avaler une multivitamine chaque matin « pour la forme ».",
      url: "https://ods.od.nih.gov/factsheets/list-VitaminsMinerals/",
      publisher: "NIH ODS",
      date: "Fact sheets",
    },
    {
      pays: "OMS",
      vision: "Carences réelles ailleurs ≠ marketing occidental",
      fait: "L'OMS suit encore la carence en vitamine A comme enjeu de santé publique infantile dans plusieurs régions. Ce dossier mondial ne valide pas le slogan « gélule = forme » dans un supermarché français.",
      url: "https://www.who.int/data/nutrition/nlis/info/vitamin-a-deficiency",
      publisher: "OMS NLIS",
      date: "Indicateur VAD",
    },
  ],

  "vitamine-d-hiver-complement-soleil": [
    {
      pays: "Royaume-Uni / NHS",
      vision: "Dose hivernale encadrée, pas rituel « boost »",
      fait: "Le NHS conseille souvent 10 µg/j d'octobre à mars (UVB faible). Même sous latitude UK, ce n'est pas « file à la pharmacie renforcer ton organisme » : c'est une dose de sécurité, à côté des sources alimentaires (poissons gras, œufs, etc.).",
      url: "https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-d/",
      publisher: "NHS",
      date: "Vitamins and minerals",
    },
    {
      pays: "États-Unis / NIH ODS",
      vision: "Aliments listés avant la gélule marketing",
      fait: "Fact sheet ODS : poissons gras, huile de foie de morue, jaunes d'œuf, lait enrichi… + RDA / UL. Pas de slogan « tout le monde s'autoprescrit une gélule boost dès qu'il fait gris ».",
      url: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/",
      publisher: "NIH ODS",
      date: "Fact sheet",
    },
  ],

  "vitamine-c-boost-immunite-rhume": [
    {
      pays: "Cochrane / international",
      vision: "Même synthèse pour tous les pays : pas de prévention de masse",
      fait: "Hemilä & Chalker : en population générale, incidence du rhume quasi inchangée sous vitamine C. L'exception « stress physique extrême » (marathon, arctique) n'est pas un transplant sur le rhume de bureau.",
      url: "https://www.cochrane.org/evidence/CD000980_vitamin-c-preventing-and-treating-common-cold",
      publisher: "Cochrane",
      date: "Revue",
    },
    {
      pays: "États-Unis / NCI",
      vision: "Pauling ≠ preuve cancer",
      fait: "Le PDQ NCI sur la vitamine C en cancérologie cadre l'héritage Pauling : pas un substitut de traitement. Même molécule, autre slogan « miracle ».",
      url: "https://www.cancer.gov/about-cancer/treatment/cam/hp/vitamin-c-pdq",
      publisher: "NCI",
      date: "PDQ",
    },
  ],

  "jus-orange-matin-essentiel-forme": [
    {
      pays: "OMS",
      vision: "Jus = sucres libres, partout",
      fait: "La fiche OMS alimentation saine range les sucres des jus (même sans sucre ajouté) dans les sucres libres à limiter. Le « verre du matin = énergie C » n'est pas une recommandation mondiale.",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/healthy-diet",
      publisher: "OMS",
      date: "Fiche healthy diet",
    },
    {
      pays: "Australie / tables GI",
      vision: "Orange croquée vs jus : IG/CG",
      fait: "Tables Atkinson / Sydney : jus d'orange IG moyen ~50, CG souvent ~10–12 pour 250 ml ; orange entière IG bas. Le marketing « énergie durable grâce à la C » n'est pas ce que mesurent ces tables.",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2584181/",
      publisher: "Diabetes Care / Sydney GI",
      date: "2008",
    },
  ],

  "positivite-toxique-obligatoire": [
    {
      pays: "OMS",
      vision: "La clinique ne prescrit pas la positivité permanente",
      fait: "Fiche OMS dépression : tristesse, anhédonie, troubles du sommeil font partie du tableau clinique à prendre au sérieux. Les guides de santé mentale distinguent émotions ordinaires et troubles. « Être positif en permanence » n'est pas une recommandation OMS.",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/depression",
      publisher: "OMS",
      date: "Fiche dépression",
    },
    {
      pays: "OMS",
      vision: "Régulation émotionnelle ≠ censure du négatif",
      fait: "Référence de débat sanitaire : encourager des stratégies d'adaptation n'interdit pas la tristesse. Ce n'est pas un transplant sur la HAS.",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/mental-health-strengthening-our-response",
      publisher: "OMS",
      date: "Fiche",
    },
  ],

  "tout-est-mindset-si-tu-veux": [
    {
      pays: "OCDE",
      vision: "La mobilité sociale est mesurée — l'origine pèse encore",
      fait: "OCDE : A Broken Social Elevator / indicateurs de mobilité : le revenu et le diplôme des parents prédisent une part importante du destin des enfants dans la plupart des pays. La motivation compte ; elle n'annule pas ces corrélations publiées.",
      url: "https://www.oecd.org/en/publications/a-broken-social-elevator-how-to-promote-social-mobility_9789264301085-en.html",
      publisher: "OCDE",
      date: "2018 (cadre mobilité)",
    },
    {
      pays: "OCDE",
      vision: "Mindset ≠ variable unique de mobilité",
      fait: "Référence de débat : sentiment d'efficacité personnelle et effort sont des facteurs. « Juste le mindset » contredit les tables de persistance intergénérationnelle. Ce n'est pas un transplant sur l'Insee.",
      url: "https://www.oecd.org/en/topics/sub-issues/social-mobility.html",
      publisher: "OCDE",
      date: "Cadre",
    },
  ],

  "richesse-esclavage-seul": [
    {
      pays: "Banque mondiale / OCDE",
      vision: "Les niveaux de vie contemporains ont des déterminants multiples",
      fait: "Comptes nationaux et histoire économique comparative : productivité, institutions, capital humain, énergie et commerce expliquent l'essentiel des écarts de PIB/habitant contemporains. L'esclavage et la colonisation sont des faits historiques documentés ; « uniquement grâce à » n'est pas le libellé des comptes.",
      url: "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD",
      publisher: "Banque mondiale / OCDE",
      date: "Cadre PIB/habitant",
    },
    {
      pays: "Banque mondiale",
      vision: "Histoire coloniale ≠ monocause du PIB actuel",
      fait: "Référence de débat : documenter prédation coloniale et traite reste nécessaire. En faire la seule cause de la richesse française actuelle efface deux siècles de comptes. Aligné décret 1848 / PIB Insee — pas un transplant.",
      url: "https://www.oecd.org/en/topics/economy.html",
      publisher: "OCDE / Banque mondiale",
      date: "Cadre",
    },
  ],

  "medias-tous-de-droite": [
    {
      pays: "UE / Ofcom (Royaume-Uni)",
      vision: "Pluralisme et service public existent dans les cadres voisins",
      fait: "Eurobaromètre (confiance médias) et Ofcom (pluralité, impartialité du service public britannique) : les pays comparent radiodiffuseurs publics et privés. Aucune livraison ne classe « tous les médias » dans un camp politique unique.",
      url: "https://www.ofcom.org.uk/tv-radio-and-on-demand/broadcast-standards",
      publisher: "Ofcom / Eurobaromètre",
      date: "Cadre",
    },
    {
      pays: "Royaume-Uni / UE",
      vision: "Régulateur ≠ propriétaire unique de camp",
      fait: "Référence de débat : la coexistence public/privé et les règles d'impartialité contredisent « tous de droite / tous milliardaires ». Ce n'est pas un transplant sur l'Arcom.",
      url: "https://europa.eu/eurobarometer/surveys/detail/3215",
      publisher: "Commission européenne",
      date: "2024",
    },
  ],

  "service-public-entierement-gauche": [
    {
      pays: "Royaume-Uni (BBC / Ofcom)",
      vision: "Le service public est tenu à l'impartialité — avec des manquements sanctionnés",
      fait: "Charte BBC et Ofcom : obligation d'impartialité due. Des manquements donnent lieu à sanctions ou corrections. Le cadre ne conclut pas qu'une antenne publique est « entièrement » d'un camp.",
      url: "https://www.ofcom.org.uk/tv-radio-and-on-demand/broadcast-standards/broadcast-code",
      publisher: "Ofcom / BBC Charter",
      date: "Cadre",
    },
    {
      pays: "Royaume-Uni",
      vision: "Impartialité due ≠ neutralité magique",
      fait: "Référence de débat : exiger l'équilibre et constater des écarts (comme l'Arcom en France) n'écrit pas « entièrement de gauche ». Ce n'est pas un transplant.",
      url: "https://www.bbc.com/aboutthebbc/governance/charter",
      publisher: "BBC / Ofcom",
      date: "Cadre",
    },
  ],

  "medias-service-du-capital": [
    {
      pays: "Union européenne",
      vision: "Confiance et pluralisme sont mesurés — pas la « mission pour le capital »",
      fait: "Eurobaromètre : confiance envers presse, radio, TV. Le DSA et les régulateurs suivent pluralisme et transparence. Aucune question officielle ne mesure si les médias « servent le capital » comme fonction.",
      url: "https://europa.eu/eurobarometer/surveys/detail/3215",
      publisher: "Commission européenne, Eurobaromètre 102",
      date: "2024",
    },
    {
      pays: "UE",
      vision: "Propriété ≠ intention mesurée",
      fait: "Référence de débat : la structure de propriété est un objet légitime. La transformer en mission unique « au service du capital » ajoute une intention hors table. Ce n'est pas un transplant Arcom.",
      url: "https://digital-strategy.ec.europa.eu/fr/policies/media-freedom",
      publisher: "Commission européenne",
      date: "Cadre liberté des médias",
    },
  ],

  "fermer-cnews": [
    {
      pays: "Royaume-Uni (Ofcom)",
      vision: "Les régulateurs sanctionnent — le retrait de licence est l'ultime recours",
      fait: "Ofcom : amendes, corrections, et dans des cas extrêmes suspension ou retrait de licence pour manquements graves et répétés. La gradation des sanctions existe ailleurs aussi. « Il faut fermer » n'est pas le premier échelon du cadre.",
      url: "https://www.ofcom.org.uk/tv-radio-and-on-demand/broadcast-standards",
      publisher: "Ofcom",
      date: "Cadre sanctions",
    },
    {
      pays: "Royaume-Uni",
      vision: "Sanction ≠ effacement automatique d'une chaîne",
      fait: "Référence de débat : constater des manquements (comme l'Arcom) ouvre amendes et mises en demeure. Transformer cela en obligation de fermer saute des étapes du droit. Ce n'est pas un transplant.",
      url: "https://www.ofcom.org.uk/",
      publisher: "Ofcom",
      date: "Cadre",
    },
  ],

  "parler-immigration-jeu": [
    {
      pays: "OCDE / Eurostat",
      vision: "Les institutions publient elles-mêmes les chiffres d'immigration",
      fait: "OCDE International Migration Outlook et Eurostat asile / population née à l'étranger : des séries ouvertes, mises à jour, destinées au débat public. Publier et commenter ces comptes fait partie du travail statistique — pas d'un « jeu » partisan nommé dans les préfaces.",
      url: "https://ec.europa.eu/eurostat/web/migration-asylum",
      publisher: "Eurostat / OCDE",
      date: "Cadre",
    },
    {
      pays: "OCDE",
      vision: "Statistique ouverte ≠ intention de camp",
      fait: "Référence de débat : l'existence de tableaux officiels contredit l'idée que parler d'immigration serait en soi servir un camp. Ce n'est pas un transplant sur l'article 11 de 1789.",
      url: "https://www.oecd.org/en/publications/international-migration-outlook_1999124x.html",
      publisher: "OCDE",
      date: "Série",
    },
  ],

  "universalisme-leurre": [
    {
      pays: "ONU / PNUD",
      vision: "L'égalité en droit reste un principe des chartes — distinct de la pratique",
      fait: "Déclaration universelle des droits de l'homme et cadres PNUD : égalité en dignité et en droits sans distinction. Les rapports de développement humain documentent aussi des écarts de pratique. « Leurre » est un jugement ; le principe et les écarts sont deux objets.",
      url: "https://www.un.org/fr/about-us/universal-declaration-of-human-rights",
      publisher: "ONU / PNUD",
      date: "Cadre",
    },
    {
      pays: "ONU",
      vision: "Principe ≠ preuve de masque",
      fait: "Référence de débat : constater des discriminations (testing, écarts) n'annule pas l'énoncé constitutionnel d'égalité. Ce n'est pas un transplant sur l'article 1er français.",
      url: "https://hdr.undp.org/",
      publisher: "PNUD, Human Development Report",
      date: "Série",
    },
  ],

  "islamophobie-racisme-aujourdhui": [
    {
      pays: "FRA / ECRI",
      vision: "Hostilité religieuse et racisme sont des catégories juridiques distinctes — souvent conjointes",
      fait: "FRA et Commission européenne contre le racisme et l'intolérance (ECRI) : discours et crimes de haine peuvent viser religion, origine, « race ». Les rapports traitent antisémitisme, anti-musulmans, racisme anti-Noirs comme objets voisins, pas comme un seul « racisme d'aujourd'hui » remplaçant les autres.",
      url: "https://fra.europa.eu/en/theme/hate-crime",
      publisher: "FRA / ECRI (Conseil de l'Europe)",
      date: "Cadre",
    },
    {
      pays: "FRA",
      vision: "Catégories parallèles ≠ substitution",
      fait: "Référence de débat : documenter l'hostilité antimusulmane est légitime. L'identifier comme « le » racisme d'aujourd'hui efface les autres motifs listés. Aligné article 225-1 — pas un transplant.",
      url: "https://www.coe.int/en/web/european-commission-against-racism-and-intolerance",
      publisher: "ECRI",
      date: "Cadre",
    },
  ],

  "voile-pas-religieux": [
    {
      pays: "CEDH",
      vision: "Le voile est traité comme signe d'appartenance religieuse dans la jurisprudence",
      fait: "Arrêts CEDH (Leyla Şahin, S.A.S., etc.) : le foulard / voile islamique est analysé comme manifestation d'une conviction religieuse. Des États peuvent le restreindre sous conditions. « Pas religieux » contredit ce cadre de qualification.",
      url: "https://www.echr.coe.int/documents/d/echr/fs_religious_symbols_fra",
      publisher: "CEDH",
      date: "Fiche signes religieux",
    },
    {
      pays: "CEDH",
      vision: "Qualification religieuse ≠ jugement sur chaque porteuse",
      fait: "Référence de débat : la Cour parle d'appartenance religieuse ostensible, pas du for intérieur de chaque personne. Ce n'est pas un transplant sur la loi de 2004 / CE 2024.",
      url: "https://hudoc.echr.coe.int/eng?i=001-145466",
      publisher: "CEDH",
      date: "Jurisprudence",
    },
  ],

  "critiquer-mon-camp-mal": [
    {
      pays: "CEDH / ONU",
      vision: "Le désaccord public est protégé — pas l'appartenance comme critère de vérité",
      fait: "Cadre CEDH (art. 10) et article 19 du Pacte international relatif aux droits civils et politiques : la liberté d'expression protège la critique des politiques et des partis. Aucun instrument ne pose la loyauté de camp comme condition de parole légitime.",
      url: "https://www.ohchr.org/fr/instruments-mechanisms/instruments/international-covenant-civil-and-political-rights",
      publisher: "ONU / CEDH",
      date: "Cadre",
    },
    {
      pays: "ONU / CEDH",
      vision: "Critique interne ≠ trahison juridique",
      fait: "Référence de débat : exiger des critères (chiffres, textes) plutôt que l'appartenance est le fonctionnement ordinaire du débat public protégé. Ce n'est pas un transplant sur 1789.",
      url: "https://www.echr.coe.int/documents/d/echr/fs_freedom_expression_fra",
      publisher: "CEDH",
      date: "Fiche",
    },
  ],

  "riches-exproprier-vol": [
    {
      pays: "OCDE",
      vision: "Patrimoine et fiscalité sont mesurés — pas qualifiés de butin",
      fait: "OCDE Wealth Distribution Database et Revenue Statistics : distribution du patrimoine et impôts sur le capital. Ces tables décrivent parts et taux. Aucune n'intitule les grandes fortunes « vol ».",
      url: "https://www.oecd.org/en/data/datasets/wealth-distribution-database.html",
      publisher: "OCDE",
      date: "Cadre",
    },
    {
      pays: "OCDE",
      vision: "Débattre de l'impôt ≠ criminaliser le stock",
      fait: "Référence de débat : progressivité et IFI/ISF sont des objets fiscaux. Transformer le patrimoine Insee en « butin » ajoute un verdict pénal hors table. Ce n'est pas un transplant.",
      url: "https://www.oecd.org/en/publications/revenue-statistics_2522770x.html",
      publisher: "OCDE, Revenue Statistics",
      date: "Série",
    },
  ],

  "genre-construction-sociale": [
    {
      pays: "OMS",
      vision: "L'OMS distingue sexe (biologique) et genre (rôles sociaux)",
      fait: "Cadre OMS : le sexe renvoie à des caractéristiques biologiques ; le genre aux rôles, comportements et identités socialement construits. Les deux dimensions sont nommées. « Purement » construction sociale n'est pas le libellé — la biologie n'y est pas effacée.",
      url: "https://www.who.int/health-topics/gender",
      publisher: "OMS",
      date: "Cadre Gender",
    },
    {
      pays: "OMS",
      vision: "Distinction sexe/genre ≠ effacement du registre civil",
      fait: "Référence de débat : reconnaître des rôles sociaux n'écrit pas que la mention du sexe à l'état civil est seulement sociale. Ce n'est pas un transplant sur Service-public.fr.",
      url: "https://www.who.int/health-topics/gender#tab=tab_1",
      publisher: "OMS",
      date: "Cadre",
    },
  ],

  "manifestations-violence": [
    {
      pays: "ONU / OSCE",
      vision: "Le droit de réunion pacifique est le cadre — pas la nécessité de violence",
      fait: "Pacte civil et politique (art. 21) et engagements OSCE : droit de réunion pacifique. Les États peuvent encadrer pour l'ordre public. Aucun instrument ne pose la violence comme condition nécessaire d'une manifestation légitime.",
      url: "https://www.ohchr.org/fr/topic/freedom-peaceful-assembly-and-association",
      publisher: "ONU / OSCE",
      date: "Cadre",
    },
    {
      pays: "ONU",
      vision: "Réunion pacifique ≠ émeute",
      fait: "Référence de débat : documenter des débordements n'écrit pas que « les manifestations nécessitent la violence ». Ce n'est pas un transplant sur la déclaration préalable française.",
      url: "https://www.osce.org/odihr/freedom-of-assembly",
      publisher: "OSCE/BIDDH",
      date: "Cadre",
    },
  ],

  "musulmans-majorite-moderes": [
    {
      pays: "Pew Research Center",
      vision: "Des enquêtes mesurent pratiques et opinions — pas l'adjectif « modérés »",
      fait: "Pew (déjà utilisé dans le projet pour les stocks) publie des enquêtes sur pratiques religieuses et attitudes politiques des musulmans en Europe. Les réponses sont hétérogènes selon pays et questions. Aucune livraison n'intitule une majorité « modérée » comme catégorie unique.",
      url: "https://www.pewresearch.org/religion/2017/11/29/europes-growing-muslim-population/",
      publisher: "Pew Research Center",
      date: "2017 (cadre stocks / attitudes connexes)",
    },
    {
      pays: "Pew",
      vision: "Part et pratique ≠ étiquette morale unique",
      fait: "Référence de débat : hétérogénéité des pratiques contredit un bloc unique, sans valider non plus un adjectif « modérés » non défini. Ce n'est pas un transplant sur TeO2.",
      url: "https://www.pewresearch.org/religion/2017/11/29/europes-growing-muslim-population/",
      publisher: "Pew Research Center",
      date: "2017",
    },
  ],

  "ecriture-inclusive-progres": [
    {
      pays: "Canada / Québec",
      vision: "Des administrations encadrent la rédaction inclusive sans en faire un progrès mesuré",
      fait: "Guides officiels canadiens et québécois de rédaction épicène / inclusive existent pour l'administration. Ils visent clarté et représentation. Aucun de ces guides ne publie un indicateur prouvant que la graphie « est un progrès » social mesurable.",
      url: "https://www.noslangues-ourlanguages.gc.ca/fr/cles-de-la-redaction/ecriture-inclusive-apercu-guide-pratique",
      publisher: "Gouvernement du Canada / Québec (guides)",
      date: "Cadre rédaction",
    },
    {
      pays: "Canada",
      vision: "Guide de style ≠ verdict de progrès",
      fait: "Référence de débat : encadrer une graphie administrative n'écrit pas un progrès sociétal. Aligné circulaire JO française (clarté) — pas un transplant.",
      url: "https://www.noslangues-ourlanguages.gc.ca/fr/cles-de-la-redaction/ecriture-inclusive-apercu-guide-pratique",
      publisher: "Bureau de la traduction (Canada)",
      date: "Cadre",
    },
  ],


  // ——— Lot MISSING (sources institutionnelles, déc. 2026) ———
  "bollore-controle-tout": [
    {
      pays: "Royaume-Uni (Ofcom)",
      vision: "La pluralité médiatique est un objet de règles — pas un propriétaire unique",
      fait: "Ofcom, Media Ownership Rules 2024 : les règles de propriété visent à protéger la pluralité des points de vue (TV, radio, presse) et à limiter une influence indue d'un seul propriétaire. Le régulateur ne conclut pas qu'un actionnaire « contrôle tous les médias ».",
      url: "https://www.ofcom.org.uk/media-use-and-attitudes/media-plurality/report-to-the-secretary-of-state-on-the-media-ownership-rules-the-under-section-391-of-the-communications-act",
      publisher: "Ofcom",
      date: "2024",
    },
    {
      pays: "Union européenne",
      vision: "Liberté et pluralisme des médias : cadre, pas transplant Bolloré",
      fait: "Commission européenne (stratégie liberté des médias / EMFA) : pluralisme, transparence de la propriété, indépendance des régulateurs. Ces instruments traitent la concentration comme risque de pluralité — sans écrire qu'un nom français est « tous les médias ». Ce n'est pas un transplant Arcom.",
      url: "https://digital-strategy.ec.europa.eu/fr/policies/media-freedom",
      publisher: "Commission européenne",
      date: "Cadre liberté des médias",
    },
  ],

  "france-coloniale-page": [
    {
      pays: "ONU",
      vision: "La décolonisation a un calendrier institutionnel — pas une image de « page »",
      fait: "ONU (Département des affaires politiques / décolonisation) : chronologie des territoires non autonomes, résolutions et processus d'autodétermination depuis 1960. Des indépendances datées existent. « N'a jamais tourné la page » n'est pas une unité de ce calendrier.",
      url: "https://www.un.org/dppa/decolonization/fr",
      publisher: "Organisation des Nations Unies",
      date: "Cadre décolonisation",
    },
    {
      pays: "UNESCO",
      vision: "Histoire coloniale enseignée comme dossier — pas comme état permanent d'un pays",
      fait: "UNESCO (Histoire générale de l'Afrique / décolonisation des récits) : reconstruire des chronologies hors préjugés coloniaux, croiser sources. Documenter l'empire et ses suites ≠ conclure qu'un État européen d'aujourd'hui « est encore colonial » au sens juridique. Ce n'est pas un transplant Archives 1848.",
      url: "https://www.unesco.org/fr/articles/decoloniser-lenseignement-de-lhistoire-de-lafrique",
      publisher: "UNESCO",
      date: "Cadre historiographique",
    },
  ],

  "colonisation-que-le-mal-ou-que-le-bien": [
    {
      pays: "UNESCO",
      vision: "Les bilans coloniaux se travaillent dossier par dossier",
      fait: "UNESCO (Histoire générale de l'Afrique) : violence, traite, domination, et aussi complexité des sociétés et des héritages — pas un match « que le Mal » / « que le Bien ». La méthode refuse les slogans de camp au profit de chronologies et d'archives.",
      url: "https://www.unesco.org/fr/general-history-africa",
      publisher: "UNESCO",
      date: "Cadre GHA",
    },
    {
      pays: "Royaume-Uni / Belgique (commissions)",
      vision: "Des États ont ouvert des travaux historiques — sans verdict moral unique",
      fait: "Commissions et rapports publics (ex. travaux belges sur le Congo ; débats britanniques sur l'empire) documentent crimes, spoliations et héritages institutionnels. Aucun de ces cadres ne tranche « uniquement le Mal » ou « uniquement le Bien » comme bilan total. Ce n'est pas un transplant Vie publique FR.",
      url: "https://www.unesco.org/fr/articles/decoloniser-lenseignement-de-lhistoire-de-lafrique",
      publisher: "UNESCO (cadre) / commissions nationales",
      date: "Cadre qualitatif",
    },
  ],

  "musulmans-france-respect-republique": [
    {
      pays: "Pew Research Center",
      vision: "Des majorités déclarées préfèrent la démocratie — hétérogènes selon les pays",
      fait: "Pew, The World's Muslims (2013) : dans 31 pays sur 37 où la question est posée, au moins la moitié des musulmans interrogés préfèrent un gouvernement démocratique à un leader à poigne. Médianes régionales variables. Ce n'est ni « respect de la République » française, ni un bloc unique.",
      url: "https://www.pewresearch.org/religion/2013/04/30/the-worlds-muslims-religion-politics-society-overview/",
      publisher: "Pew Research Center",
      date: "2013 (enquête multi-pays)",
    },
    {
      pays: "Pew",
      vision: "Attitude déclarée ≠ verdict sur les musulmans de France",
      fait: "La même enquête montre des écarts nets (ex. Pakistan plus sceptique que Liban ou Tunisie sur la démocratie). Hétérogénéité mondiale ≠ preuve TeO2 du « respect » républicain. Ce n'est pas un transplant Insee.",
      url: "https://www.pewresearch.org/religion/2013/04/30/the-worlds-muslims-religion-politics-society-religion-and-politics/",
      publisher: "Pew Research Center",
      date: "2013",
    },
  ],

  "separatisme-invente-par-la-droite": [
    {
      pays: "Europol (UE)",
      vision: "Le séparatisme violent est une catégorie de menace suivie — pas une invention de parti",
      fait: "EU TE-SAT 2026 : Europol classe le terrorisme ethno-nationaliste et séparatiste (PKK, républicains dissidents, acteurs corses/basques, etc.) parmi les tendances UE. Des arrestations sont signalées. Ce suivi policier ne signe pas « inventé par la droite » française.",
      url: "https://www.europol.europa.eu/cms/sites/default/files/documents/EU-TE-SAT-2026.pdf",
      publisher: "Europol, EU TE-SAT",
      date: "2026 (faits 2025)",
    },
    {
      pays: "Commission européenne (RAN / prévention)",
      vision: "La radicalisation séparatiste est un objet de prévention UE",
      fait: "Radicalisation Awareness Network (puis EU Knowledge Hub) : pratiques de prévention face à plusieurs idéologies, dont nationalistes et séparatistes. Des États membres traitent le phénomène hors étiquette partisane française. Ce n'est pas un transplant Légifrance 2021.",
      url: "https://home-affairs.ec.europa.eu/networks/eu-knowledge-hub-prevention-radicalisation_en",
      publisher: "Commission européenne / EU Knowledge Hub (ex-RAN)",
      date: "Cadre prévention",
    },
  ],

  "oignon-chaussette-rhume": [
    {
      pays: "OMS",
      vision: "Le rhume se soigne en symptomatique — pas en rituel allium",
      fait: "Cadres OMS / IMCI : rhume et toux banals = souvent viral ; soins à domicile (repos, hydratation, remèdes apaisants sûrs type boisson chaude). Aucun protocole « oignon dans la chaussette » n'y figure.",
      url: "https://www.who.int/westernpacific/newsroom/feature-stories/item/six-steps-to-help-prevent-the-global-health-threat---antimicrobial-resistance-(amr)---in-cambodia",
      publisher: "Organisation mondiale de la Santé",
      date: "Cadre rhume / AMR (symptômes viraux)",
    },
    {
      pays: "OMS",
      vision: "Absence de protocole ≠ placebo magique",
      fait: "Les recommandations OMS sur les infections respiratoires banales listent ce qu'il faut faire et ce qu'il faut éviter (antibiotiques inutiles, certains sirops). Elles ne valident pas un oignon pédestre. Aligné Ameli — mécanisme viral universel, pas un transplant.",
      url: "https://iris.who.int/bitstream/handle/10665/66807/WHO_FCH_CAH_01.08.pdf",
      publisher: "OMS",
      date: "Synthèse remèdes toux/rhume (cadre)",
    },
  ],

  "inversion-poles-fin-du-monde": [
    {
      pays: "NASA",
      vision: "Les inversions sont fréquentes dans l'archive — sans apocalypse fossile",
      fait: "NASA (Earth Science) : le champ magnétique s'est inversé de nombreuses fois ; fossiles et sédiments des inversions passées ne montrent pas d'événement « fin du monde ». Variations du champ ≠ cause du climat actuel.",
      url: "https://science.nasa.gov/science-research/earth-science/flip-flop-why-variations-in-earths-magnetic-field-arent-causing-todays-climate-change/",
      publisher: "NASA",
      date: "2021",
    },
    {
      pays: "NASA / USGS",
      vision: "Phénomène géologique lent ≠ extinction flash",
      fait: "Même cadre NASA + FAQ USGS : pas de corrélation extinctions ↔ inversions. Le slogan « on va tous mourir » n'est pas le libellé institutionnel. Mécanisme géophysique universel — pas un transplant YouTube.",
      url: "https://science.nasa.gov/science-research/earth-science/flip-flop-why-variations-in-earths-magnetic-field-arent-causing-todays-climate-change/",
      publisher: "NASA",
      date: "2021",
    },
  ],

  "humain-que-cinq-sens": [
    {
      pays: "NIH (États-Unis)",
      vision: "La proprioception est déjà nommée « sixième sens » par le NIH",
      fait: "NIH Intramural Research Program : au-delà des cinq sens scolaires, la proprioception (position des membres dans l'espace) est présentée comme un « sixth sense » sous-estimé. « Que cinq, point final » contredit ce cadre physiologique.",
      url: "https://irp.nih.gov/scibites/the-bodys-sixth-sense",
      publisher: "National Institutes of Health",
      date: "2020",
    },
    {
      pays: "NIH / Inserm",
      vision: "Vestibulaire et proprioception : modalités distinctes",
      fait: "Le cadre NIH (proprioception) rejoint Inserm (système vestibulaire pour l'équilibre). Deux modalités au moins hors Aristote. Le nombre exact dépend du découpage — le monopole des cinq, non. Mécanisme universel.",
      url: "https://irp.nih.gov/scibites/the-bodys-sixth-sense",
      publisher: "NIH",
      date: "2020",
    },
  ],

  "rasage-densifie-poils": [
    {
      pays: "American Academy of Dermatology",
      vision: "Le rasage coupe à la surface — pas dans le follicule",
      fait: "AAD : le rasoir coupe les poils à la surface de la peau. C'est une coupe visible, pas une action sur la racine. La page ne décrit pas une densification biologique par le rasage.",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/hair/remove-unwanted-hair",
      publisher: "American Academy of Dermatology",
      date: "MAJ 2023",
    },
    {
      pays: "AAD",
      vision: "Autre technique, autre effet — le laser peut affiner, pas densifier au rasoir",
      fait: "AAD : le laser, lui, peut faire repousser le poil plus fin après séances — mécanisme différent du rasage de surface. Coller « plus dru grâce au Gillette » inverse ce que le cadre dermatologique décrit. Aligné SFD — pas un transplant.",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/hair/remove-unwanted-hair",
      publisher: "American Academy of Dermatology",
      date: "MAJ 2023",
    },
  ],

  "histoire-uniquement-vainqueurs": [
    {
      pays: "UNESCO",
      vision: "L'historiographie institutionnelle croise des voix — pas le monopole des vainqueurs",
      fait: "UNESCO (Histoire générale de l'Afrique) : projet lancé pour écrire une histoire hors préjugés coloniaux, avec des centaines de spécialistes, sources orales et archéologie. « Uniquement écrite par les vainqueurs » n'est pas le programme de cette historiographie.",
      url: "https://www.unesco.org/fr/general-history-africa",
      publisher: "UNESCO",
      date: "Cadre GHA",
    },
    {
      pays: "UNESCO",
      vision: "Récits officiels pèsent — monopole disciplinaire, non",
      fait: "Même cadre : valoriser des perspectives longtemps marginalisées suppose que l'histoire académique n'est pas réduite au bulletin du vainqueur. Biais d'archives réels ; « uniquement » faux. Ce n'est pas un transplant manuel scolaire FR.",
      url: "https://www.unesco.org/fr/articles/decoloniser-lenseignement-de-lhistoire-de-lafrique",
      publisher: "UNESCO",
      date: "Cadre",
    },
  ],

  "moyen-age-que-obscurantisme": [
    {
      pays: "British Library",
      vision: "Le Moyen Âge documenté n'est pas un bloc de ténèbres",
      fait: "British Library (collections manuscrits médiévaux anglais et français) : production savante, artistique, juridique et religieuse sur des siècles. Cataloguer ces corpus contredit le slogan « que obscurantisme ».",
      url: "https://www.bl.uk/medieval-english-french-manuscripts",
      publisher: "British Library",
      date: "Cadre collections",
    },
    {
      pays: "UNESCO / patrimoine",
      vision: "Universités, cathédrales, échanges : hors cliché Dark Ages",
      fait: "Listes du patrimoine mondial et synthèses UNESCO sur sites médiévaux (cathédrales, centres urbains, routes) documentent une période millénaire hétérogène. Violences et limites existent ; « que ténèbres » n'est pas le bilan. Ce n'est pas un transplant BnF.",
      url: "https://whc.unesco.org/fr/list/",
      publisher: "UNESCO, patrimoine mondial",
      date: "Cadre",
    },
  ],

  "penetration-non-enthousiaste": [
    {
      pays: "Suède",
      vision: "La loi suédoise du consentement parle de volontarité — pas d'« enthousiasme »",
      fait: "Depuis le 1er juillet 2018 (prop. 2017/18:177) : l'acte sexuel doit être volontaire (frivillighet) ; violence ou menace ne sont plus requises pour qualifier certains crimes. La campagne officielle Av fri vilja parle de volonté libre et de consentement clair — pas du mot « enthousiaste ».",
      url: "https://www.brottsoffermyndigheten.se/avfrivilja/other-languages/english-engelska/",
      publisher: "Brottsoffermyndigheten (Suède)",
      date: "Loi 2018 / campagne",
    },
    {
      pays: "Suède",
      vision: "Volontaire ≠ enthousiaste — et ce n'est pas le code français",
      fait: "Le critère suédois est la participation volontaire (mots ou langage corporel), révocable. « Non enthousiaste » n'y est pas la formule légale. Référence de débat pour le consentement — pas un transplant art. 222-23 Légifrance.",
      url: "https://www.regeringen.se/rattsliga-dokument/proposition/2018/03/prop.-201718177",
      publisher: "Regeringen (Suède)",
      date: "Prop. 2017/18:177",
    },
  ],

  "sciences-sociales-moins-de-valeur": [
    {
      pays: "Union européenne (Horizon Europe)",
      vision: "Les SSH sont intégrées au financement R&I — pas classées « moins de valeur »",
      fait: "Commission européenne : intégration des sciences sociales et humaines (SSH) dans Horizon Europe. 2021-2023, pilier II : ~40 % des topics « SSH-flagged », ~7,2 Md€ (~41 % du budget de ces topics). Aucun libellé officiel de « valeur réelle inférieure » à l'ingénierie.",
      url: "https://research-and-innovation.ec.europa.eu/research-area/social-sciences-and-humanities/ssh-integration_en",
      publisher: "Commission européenne",
      date: "Horizon Europe 2021-2023",
    },
    {
      pays: "UE / OCDE",
      vision: "Budget de recherche ≠ verdict de valeur des disciplines",
      fait: "Horizon Europe finance aussi STEM et innovation industrielle ; la part SSH flaggée mesure une priorité d'intégration, pas un classement moral des métiers. « Moins de valeur réelle » reste hors table. Ce n'est pas un transplant CEVIPOF.",
      url: "https://research-and-innovation.ec.europa.eu/research-area/social-sciences-and-humanities/ssh-integration_en",
      publisher: "Commission européenne",
      date: "Cadre SSH",
    },
  ],

  "aides-retraites-poste": [
    {
      pays: "OCDE",
      vision: "Les pensions sont une fonction de dépense sociale — pas une ligne « aides entreprises »",
      fait: "OCDE SOCX : la fonction « Old age » (vieillesse) regroupe pensions et services aux personnes âgées, en % du PIB, comparable entre pays. C'est une nomenclature de protection sociale — distincte des aides d'État à des entreprises concurrentielles.",
      url: "https://www.oecd.org/en/data/datasets/social-expenditure-database-socx.html",
      publisher: "OCDE, Social Expenditure Database",
      date: "SOCX",
    },
    {
      pays: "OCDE",
      vision: "Comparer SOCX et aides d'État mélange deux objets",
      fait: "Indicateur OCDE pension spending : cash vieillesse et survivants. L'écart de financement Poste/Orange notifié comme aide d'État en France est un autre objet (concurrence / article 107 TFUE). Coller SOCX sur l'annexe Trésor serait un transplant.",
      url: "https://www.oecd.org/en/data/indicators/pension-spending.html",
      publisher: "OCDE",
      date: "Indicateur pension spending",
    },
  ],

  "homeopathie-marche-mieux-placebo": [
    {
      pays: "Australie",
      vision: "Pas de condition avec preuves fiables",
      fait: "NHMRC 2015 : aucune condition de santé pour laquelle il existe des preuves fiables que l'homéopathie est efficace. Même sens que l'avis HAS français — mécanisme / essai, pas un code postal.",
      url: "https://www.nhmrc.gov.au/about-us/resources/homeopathy",
      publisher: "NHMRC",
      date: "2015",
    },
    {
      pays: "Royaume-Uni",
      vision: "Hors prescriptions de routine au NHS",
      fait: "NHS England : l'homéopathie figure parmi les items qui ne doivent pas être prescrits en routine en soins primaires. Ce n'est pas un transplant du calendrier français de déremboursement — c'est le même type de conclusion d'agence.",
      url: "https://www.england.nhs.uk/wp-content/uploads/2017/11/items-which-should-not-routinely-be-prescribed-in-primary-care-v2.pdf",
      publisher: "NHS England",
      date: "Guidance prescriptions",
    },
  ],

  "osteopathie-soigne-mieux-medecine": [
    {
      pays: "Royaume-Uni",
      vision: "Lombalgie : panier de soins, pas une couronne à l'ostéo",
      fait: "NICE NG59 : prise en charge multimodale de la lombalgie / sciatique. Les manipulations manuelles peuvent entrer dans un panier — ce n'est pas « mieux que toute la médecine classique ». Même logique que LC-OSTEO / Inserm côté essais.",
      url: "https://www.nice.org.uk/guidance/ng59",
      publisher: "NICE",
      date: "NG59",
    },
    {
      pays: "États-Unis / essai international",
      vision: "JAMA Intern Med : vs placebo de manipulation",
      fait: "LC-OSTEO publié dans JAMA Internal Medicine (2021) : 400 patients, ostéo vs manipulations factices — effet faible, non cliniquement pertinent. Le mécanisme de l'essai (aveugle / placebo manuel) n'est pas franco-français.",
      url: "https://www.aphp.fr/actualites/ap-hp-etude-de-leffet-des-manipulations-osteopathiques-chez-les-patients-souffrant-de",
      publisher: "JAMA Internal Medicine / AP-HP",
      date: "2021",
    },
  ],

  "tdah-gosses-capricieux": [
    {
      pays: "OMS / international",
      vision: "CIM-11 : trouble du neurodéveloppement",
      fait: "Dans la CIM-11 (OMS), le TDAH figure au code 6A05 parmi les troubles du neurodéveloppement — pas comme une catégorie de « mauvaise éducation ». Même famille que le cadre DSM-5-TR cité par la HAS.",
      url: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/821852937",
      publisher: "OMS (CIM-11)",
      date: "CIM-11 6A05",
    },
    {
      pays: "Royaume-Uni",
      vision: "NICE : diagnostic spécialisé, multi-milieux",
      fait: "NICE NG87 : le TDAH se diagnostique selon des critères DSM/CIM, avec retentissement au moins modéré dans au moins deux milieux importants. Ce n'est pas une étiquette morale sur l'éducation parentale — même logique que la recommandation HAS française.",
      url: "https://www.nice.org.uk/guidance/ng87",
      publisher: "NICE",
      date: "NG87",
    },
  ],

  "autodiag-reseaux-ca-me-suffit": [
    {
      pays: "Royaume-Uni / NICE",
      vision: "Diagnostic spécialisé, pas checklist",
      fait: "NG87 : évaluation clinique structurée, retentissement dans plusieurs milieux. Une vidéo « 10 signes de TDAH » n'est pas ce parcours.",
      url: "https://www.nice.org.uk/guidance/ng87",
      publisher: "NICE",
      date: "NG87",
    },
    {
      pays: "Canada / AMC",
      vision: "Internet pour comprendre, pas pour conclure",
      fait: "Association médicale canadienne : l'autodiag en ligne peut stresser, retarder un vrai soin et pousser à des traitements inadaptés — même logique que info.gouv.",
      url: "https://www.cma.ca/fr/ressources/tellement-sante/reponses/lheure-juste/utiliser-internet-securitairement-sante-mentale",
      publisher: "AMC",
      date: "Guide patient",
    },
  ],

  "maintenant-tous-hpi-tdah-autiste": [
    {
      pays: "Danemark",
      vision: "~60 % de la hausse TSA liée au reporting",
      fait: "Hansen et al. (JAMA Pediatrics 2015) : critères + inclusion des consultations externes ≈ 60 % de la hausse rapportée. Traduction : plus d'accès au diagnostic → plus de cas comptés. Même logique que le boom psy / PCO côté français.",
      url: "https://jamanetwork.com/journals/jamapediatrics/fullarticle/1919642",
      publisher: "JAMA Pediatrics",
      date: "2015",
    },
    {
      pays: "États-Unis",
      vision: "Taux d'identification très variables selon les sites",
      fait: "CDC ADDM : la prévalence estimée du TSA varie fortement selon les communautés ; les écarts reflètent surtout accès aux services et pratiques d'identification — le pendant US de « plus on teste, plus on trouve ».",
      url: "https://www.cdc.gov/autism/media/pdfs/2025/04/ADDM-Community-Report-SY2022.pdf",
      publisher: "CDC",
      date: "ADDM / rapport communautaire",
    },
  ],

  "chatgpt-conscient-comprend": [
    {
      pays: "International (rapport scientifique)",
      vision: "Pas de candidat conscient actuel",
      fait: "Butlin, Long et al. (2023) : en appliquant des indicateurs issus des théories neuroscientifiques de la conscience, aucun système d'IA actuel (LLM inclus) n'est un fort candidat. Même conclusion de fond que le Haut-commissariat FR — pas un transplant institutionnel.",
      url: "https://arxiv.org/abs/2308.08708",
      publisher: "Butlin / Long et al.",
      date: "2023",
    },
  ],

  "ia-ne-hallucine-plus": [
    {
      pays: "OCDE",
      vision: "Hallucinations toujours listées",
      fait: "Paper OCDE 2023 sur l'IA générative : les LLM « hallucinent » encore — sorties incorrectes mais convaincantes. Digital Economy Outlook 2024 : même famille de risques (pollution informationnelle). Cadre multilatéral, pas franco-français.",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/09/initial-policy-considerations-for-generative-artificial-intelligence_1a9ab450/fae2d1e6-en.pdf",
      publisher: "OCDE",
      date: "2023",
    },
  ],

  "ia-va-remplacer-humain": [
    {
      pays: "OIT (mondial)",
      vision: "Augmenter les tâches > supprimer les métiers",
      fait: "WP OIT generative AI & jobs : seule une fraction de l'emploi est en haute exposition à l'automatisation ; l'effet dominant attendu est l'augmentation du travail. Contredit « remplacer l'humain » comme slogan total.",
      url: "https://www.ilo.org/sites/default/files/2024-07/WP96_web.pdf",
      publisher: "OIT",
      date: "2023/24",
    },
    {
      pays: "OCDE",
      vision: "Redéfinition des tâches, pas extinction",
      fait: "Employment Outlook 2023 : jusqu'ici, les travailleurs rapportent surtout une transformation des tâches et de la qualité de l'emploi — aligné OIT, pas le slogan SF.",
      url: "https://www.oecd.org/fr/publications/perspectives-de-l-emploi-de-l-ocde-2023_aae5dba0-fr/full-report/component-8.html",
      publisher: "OCDE",
      date: "2023",
    },
  ],

  "gratuit-vous-etes-le-produit": [
    {
      pays: "Union européenne",
      vision: "Consentir ou payer encadré",
      fait: "Avis CEPD 2024 : les grandes plateformes ne peuvent pas se contenter d'un choix binaire consentement pub comportementale / paiement. Le débat UE part du même modèle attention/données que la formule CNIL — sans en faire une loi pour tout service gratuit.",
      url: "https://www.cnil.fr/fr/consentir-ou-payer-le-comite-europeen-de-la-protection-des-donnees-adopte-un-avis",
      publisher: "CEPD / CNIL",
      date: "2024",
    },
  ],

  "reseaux-rendent-tous-accro": [
    {
      pays: "OMS",
      vision: "Gaming disorder = minorité",
      fait: "Q&A OMS : trouble du jeu vidéo (CIM-11) pour une petite proportion des joueurs, avec critères stricts. Pas un tampon « tous accro aux réseaux ». Même logique anti-absolu que l'Anses côté usage problématique.",
      url: "https://www.who.int/fr/news-room/questions-and-answers/item/gaming-disorder",
      publisher: "OMS",
      date: "Q&A",
    },
  ],

  "plus-aucune-vie-privee-en-ligne": [
    {
      pays: "Union européenne",
      vision: "RGPD : droits, pas le néant",
      fait: "Le RGPD pose droits (accès, effacement, opposition…) et sanctions dans toute l'UE. « Plus aucune vie privée » ignore ce cadre — sans nier tracking et fuites que la CNIL documente aussi.",
      url: "https://www.cnil.fr/fr/reglement-europeen-protection-donnees",
      publisher: "CNIL / RGPD",
      date: "Cadre UE",
    },
  ],

  "ia-hallucine-pas-confiance": [
    {
      pays: "OCDE",
      vision: "Hallucinations + sur-confiance",
      fait: "Paper OCDE IA générative : les LLM inventent encore des faits convaincants ; le risque politique central est la sur-reliance. Même message que la CNIL — vérifier, pas jeter l'outil ni lui faire confiance aveugle.",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/09/initial-policy-considerations-for-generative-artificial-intelligence_1a9ab450/fae2d1e6-en.pdf",
      publisher: "OCDE",
      date: "2023",
    },
  ],

  "ia-consomme-enormement-eau": [
    {
      pays: "AIE (mondial)",
      vision: "~560 Md L — data centers, pas IA seule",
      fait: "Energy and AI : ~560 milliards de litres d'eau liés aux data centers en 2023 (cooling + électricité + part fab.). L'IA pèse une part croissante de l'électricité des DC (~15 % 2024) — coller 100 % de ce total à « ChatGPT » serait un transplant d'agrégat.",
      url: "https://www.iea.org/reports/energy-and-ai",
      publisher: "AIE",
      date: "2025",
    },
    {
      pays: "France (quotidien)",
      vision: "Chasse / douche calibrent le « lac »",
      fait: "ADEME : douche rapide ≈ 35 L. Une chasse ≈ 6–9 L. Contre un prompt en ml, ça tue le fantasme « une question = le lac » — sans nier l'agrégat des flottes.",
      url: "https://agirpourlatransition.ademe.fr/particuliers/economiser/eau/conseils-economie-eau-maison",
      publisher: "ADEME",
      date: "2026",
    },
  ],

  "ia-moins-eau-que-viande-vache": [
    {
      pays: "France (quotidien)",
      vision: "1 chasse / 1 douche ≫ 1 prompt",
      fait: "ADEME : douche rapide ≈ 35 L. INC / Agences : chasse souvent 6–9 L. Contre un prompt en ml, c'est la comparaison légitime pour tuer « ça pompe le lac » — eau potable du même imaginaire que le robinet.",
      url: "https://agirpourlatransition.ademe.fr/particuliers/economiser/eau/conseils-economie-eau-maison",
      publisher: "ADEME",
      date: "2026",
    },
    {
      pays: "Mondial (Water Footprint)",
      vision: "~15 400 L / kg de bœuf (meme)",
      fait: "Mekonnen & Hoekstra : ~15 400 L/kg bœuf, surtout eau verte. Arithmétique spectaculaire, moins propre que chasse/douche pour le débat « lac ».",
      url: "https://link.springer.com/article/10.1007/s10021-011-9517-8",
      publisher: "Mekonnen & Hoekstra",
      date: "2012",
    },
  ],

  "gras-sucres-bons-mauvais": [
    {
      pays: "OMS",
      vision: "Macronutriments encadrés, pas excommuniés",
      fait: "Fiche healthy diet : place des glucides et lipides + plafonds sucres libres. Cadre mondial anti-binaire TV.",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/healthy-diet",
      publisher: "OMS",
      date: "Fiche",
    },
  ],
  "super-aliments-miracles": [
    {
      pays: "OMS",
      vision: "Diversité > totem",
      fait: "L'OMS pousse une alimentation variée (≥400 g fruits/légumes, etc.), pas un superfood saisonnier.",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/healthy-diet",
      publisher: "OMS",
      date: "Fiche",
    },
  ],
  "cures-detox-nettoient-organisme": [
    {
      pays: "UE / EFSA",
      vision: "Allégations détox rejetées",
      fait: "Inserm rappelle le rejet EFSA des vertus « détoxifiantes » d'aliments populaires. Pas un transplant FR exclusif.",
      url: "https://presse.inserm.fr/canal-detox/une-cure-de-detox-pour-etre-au-top-apres-les-fetes-vraiment-2/",
      publisher: "Inserm / EFSA",
      date: "Canal Détox",
    },
  ],
  "cinq-fruits-legumes-slogan-seul": [
    {
      pays: "OMS",
      vision: "≥400 g — et le reste du régime",
      fait: "Seuil OMS fruits/légumes + sucres libres + céréales/légumineuses. Le « 5 » FR s'aligne mais n'épuise pas le message mondial.",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/healthy-diet",
      publisher: "OMS",
      date: "Fiche",
    },
  ],
  "minceur-sante-regimes-express": [
    {
      pays: "OMS",
      vision: "Obésité = maladie, pas look",
      fait: "Cadre OMS obésité chronique multifactorielle. Les challenges minceur TV ne sont pas des guidelines.",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/obesity-and-overweight",
      publisher: "OMS",
      date: "Fiche",
    },
  ],
  "sans-gluten-lactose-toujours-plus-sain": [
    {
      pays: "International / cœliaque",
      vision: "Sans gluten = indication, pas mode",
      fait: "Prévalence cœliaque ~0,5–1 % Occident. Hors diagnostic, le « free-from » n'est pas un standard OMS de santé.",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/healthy-diet",
      publisher: "OMS (contexte alimentation)",
      date: "Cadre",
    },
  ],
  "fait-maison-seul-vertueux": [
    {
      pays: "OMS",
      vision: "Surgelés / conserves OK",
      fait: "Fiche OMS : fruits/légumes surgelés ou en conserve acceptables si pas trop de sel/sucre — casse le clivage « usine = mal ».",
      url: "https://www.who.int/fr/news-room/fact-sheets/detail/healthy-diet",
      publisher: "OMS",
      date: "Fiche",
    },
  ],

  "mauvais-cholesterol-mais-plus-bon-ca-va": [
    {
      pays: "Europe / ESC",
      vision: "LDL = cible selon risque",
      fait: "Guidelines ESC/EAS : objectifs de LDL selon niveau de risque. Un HDL favorable n'efface pas un LDL hors cible.",
      url: "https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Dyslipidaemias-Management-of",
      publisher: "ESC/EAS",
      date: "2019+",
    },
  ],
  "vin-french-paradoxe-bon-coeur": [
    {
      pays: "OMS Europe",
      vision: "Pas de seuil sûr",
      fait: "Communication 2023 : alcool cancérigène dès faible dose ; bénéfices CV ne l'emportent pas sur le cancer.",
      url: "https://www.who.int/europe/fr/news/item/04-01-2023-no-level-of-alcohol-consumption-is-safe-for-our-health",
      publisher: "OMS Europe",
      date: "2023",
    },
  ],
  "alcool-digestif-fait-digerer": [
    {
      pays: "International / BMJ",
      vision: "Alcool ralentit la vidange",
      fait: "Essai croisé fondue : vin/schnaps vs thé/eau — digestion plus lente avec alcool.",
      url: "https://doi.org/10.1136/bmj.c6731",
      publisher: "BMJ",
      date: "2010",
    },
  ],
  "peu-de-cigarettes-sans-danger": [
    {
      pays: "France / HCL–TIS",
      vision: "Pas de petite dose sûre",
      fait: "1–4 cig./j ≈ ×3 mortalité infarctus — chiffre repris HCL et Tabac Info Service.",
      url: "https://www.chu-lyon.fr/tabagisme-demeler-le-vrai-du-faux",
      publisher: "HCL",
      date: "Fiche",
    },
  ],
  "cigarette-detend-concentre": [
    {
      pays: "France / HCL",
      vision: "Nicotine = manque, pas zen",
      fait: "HCL : nicotine entretient le syndrome de manque ; le « calme » est surtout la fin du craving.",
      url: "https://www.chu-lyon.fr/tabagisme-demeler-le-vrai-du-faux",
      publisher: "HCL",
      date: "Fiche",
    },
  ],
  "tabac-rouler-plus-naturel-moins-nocif": [
    {
      pays: "France / HCL",
      vision: "Roulé ≠ moins toxique",
      fait: "HCL : plus de goudrons/CO/nicotine souvent ; sans filtre ; aspiration plus profonde.",
      url: "https://www.chu-lyon.fr/tabagisme-demeler-le-vrai-du-faux",
      publisher: "HCL",
      date: "Fiche",
    },
  ],
  "sport-nettoie-poumons-tabac": [
    {
      pays: "France / TIS",
      vision: "Sport ≠ gomme à tabac",
      fait: "TIS : CO + nicotine aggravent le travail cardiaque à l'effort ; HCL : pas de compensation.",
      url: "https://www.tabac-info-service.fr/questions-reponses/04_questions-mises-en-ligne/le-sport2",
      publisher: "Tabac Info Service",
      date: "FAQ",
    },
  ],
  "nicotine-vape-meme-poison-combustion": [
    {
      pays: "France / HCL",
      vision: "Séparer nicotine et combustion",
      fait: "HCL : nicotine = dépendance ; goudrons/CO = toxiques majeurs. Vape = sevrage fumeurs, pas jouet.",
      url: "https://www.chu-lyon.fr/tabagisme-demeler-le-vrai-du-faux",
      publisher: "HCL",
      date: "Fiche",
    },
  ],
  "trop-tard-arreter-tabac": [
    {
      pays: "France / TIS",
      vision: "Bénéfices à tout âge",
      fait: "Tabac Info Service : dès 24 h baisse du risque infarctus ; gains cumulés quel que soit l'âge.",
      url: "https://www.tabac-info-service.fr/questions-reponses/04_questions-mises-en-ligne/bienfaits-de-l-arret-de-fumer2",
      publisher: "Tabac Info Service",
      date: "FAQ",
    },
  ],

  "arreter-tabac-avant-30-poumons-neufs": [
    {
      pays: "Royaume-Uni / Doll–Peto",
      vision: "Arrêt ~30 ≈ +10 ans",
      fait: "Étude des médecins britanniques : cessation vers 30 récupère environ 10 ans d'espérance de vie et évite presque tout l'excès de mortalité du tabac — base du chiffre repris par l'OMS.",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC437139/",
      publisher: "BMJ / Doll & Peto",
      date: "2004",
    },
    {
      pays: "OMS",
      vision: "Même ordre de grandeur mondial",
      fait: "Q&A OMS sevrage : arrêt vers 30 ans ≈ gain de près de 10 ans d'espérance de vie vs continuer.",
      url: "https://www.who.int/fr/news-room/questions-and-answers/item/tobacco-health-benefits-of-smoking-cessation",
      publisher: "OMS",
      date: "Q&A",
    },
  ],

};

import type { Poncif } from "@/lib/types";

/**
 * Lot immigration — 3 décembre 2026.
 * Sources primaires : DGEF / AGDREF, Insee enquête Emploi, OCDE.
 * Pas de think-tank comme source centrale.
 */
export const PONCIFS_SHORTS_IMMIG: Poncif[] = [
  {
    slug: "surtout-immigration-de-travail",
    title: "C'est surtout de l'immigration de travail, on a besoin de bras",
    themes: ["immigration", "travail"],
    tags: ["titres de séjour", "DGEF", "motif économique", "famille", "études"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Les premiers titres de séjour concernent les ressortissants de pays tiers. Les Européens de l'UE, en libre circulation, n'entrent pas dans ce compte DGEF.",
    ],
    argumentaireCourt:
      "Faux pour « surtout ». DGEF, premiers titres 2024 : 343 024. Études 110 633 (32 %), famille 90 697 (26 %), économique 58 374 (17 %), humanitaire 54 514 (16 %). Le motif travail n'est pas le premier.",
    reviewed: "2026-12-03",
    summary: [
      "« Surtout de l'immigration de travail » dit que le motif économique domine les flux administrés. Les primo-délivrances de titres de séjour le contredisent.",
      "En 2024, la DGEF compte 343 024 premiers titres pour les ressortissants de pays tiers. Le premier motif est étudiant (110 633). Le familial suit (90 697). L'économique est à 58 374.",
      "« On a besoin de bras » est un autre débat — politique et sectoriel. Cette fiche tranche seulement la part du motif travail dans les premiers titres.",
    ],
    figures: [
      {
        value: "32 %",
        label: "Motif étudiant",
        detail: "110 633 premiers titres en 2024. Premier motif.",
      },
      {
        value: "26 %",
        label: "Motif familial",
        detail: "90 697. Famille de Français, membre de famille, liens personnels et familiaux.",
      },
      {
        value: "17 %",
        label: "Motif économique",
        detail: "58 374. Salarié, scientifique, non salarié, saisonnier ou temporaire.",
      },
      {
        value: "16 %",
        label: "Motif humanitaire",
        detail: "54 514. Dont réfugiés, protection subsidiaire, étrangers malades.",
      },
    ],
    facts: [
      {
        heading: "Ce que compte la DGEF",
        paragraphs: [
          "Un premier titre de séjour est le titre délivré à un ressortissant de pays tiers majeur après une première demande. Les renouvellements ne sont pas recomptés comme premiers titres, même si le motif change ensuite.",
          "En 2024 (données provisoires publiées), le total est de 343 024. Répartition : étudiants 110 633, familial 90 697, économique 58 374, humanitaire 54 514, divers 28 806. Le motif économique représente environ un titre sur six, pas « surtout ».",
          "Dans le motif économique, les salariés sont 36 534, les saisonniers ou temporaires 12 559, les scientifiques 6 625. Même additionnés, ils restent loin derrière les étudiants et derrière le familial.",
        ],
      },
      {
        heading: "Ce que la phrase mélange",
        paragraphs: [
          "« On a besoin de bras » peut décrire des pénuries sectorielles (santé, BTP, hôtellerie). Ce n'est pas une mesure de la composition des premiers titres.",
          "Les Européens de l'UE ne passent pas par ce compte. Une part de l'emploi étranger en France n'y apparaît donc pas. Cela n'inverse pas le classement des motifs pour les pays tiers.",
        ],
      },
    ],
    limits: [
      "Premier titre ≠ stock d'immigrés, ni flux d'entrées irrégulières, ni renouvellements.",
      "Un étudiant ou un titre familial peut ensuite travailler. Le motif d'admission initial n'est pas le statut d'activité un an plus tard.",
      "2024 est provisoire dans la publication lue ; 2023 définitif donnait le même ordre de grandeur (économique 58 762 sur 340 019).",
      "« Besoin de bras » n'est pas tranché ici.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il prend un argument de pénurie de main-d'œuvre et le transforme en description des flux : « c'est surtout du travail ».",
          "Il évite le classement réel des motifs publié par la DGEF.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Pour les pays tiers, le premier motif de primo-délivrance en 2024 est étudiant, puis familial. L'économique est troisième.",
          "Le débat sur les métiers en tension reste ouvert — ce n'est pas ce tableau.",
        ],
      },
    ],
    chart: {
      title: "Premiers titres de séjour par motif, 2024",
      unit: "milliers",
      note: "DGEF / AGDREF, France, ressortissants de pays tiers. 2024 provisoire. Total 343 024.",
      data: [
        { label: "Études", value: 110.6 },
        { label: "Famille", value: 90.7 },
        { label: "Économique", value: 58.4 },
        { label: "Humanitaire", value: 54.5 },
        { label: "Divers", value: 28.8 },
      ],
    },
    sources: [
      {
        title: "Les titres de séjour en 2024",
        publisher: "DGEF, ministère de l'Intérieur",
        url: "https://www.immigration.interieur.gouv.fr/documentation/etudes-et-statistiques/titres-de-sejour-en-2024.html",
        date: "2024 (provisoire), publié 2025",
        note: "343 024 premiers titres. Études 110 633, familial 90 697, économique 58 374, humanitaire 54 514.",
      },
      {
        title: "Les étrangers en France — rapport au Parlement",
        publisher: "Ministère de l'Intérieur / Vie publique",
        url: "https://www.vie-publique.fr/files/rapport/pdf/303184.pdf",
        date: "2024",
        note: "Tableau des admissions au séjour par motif détaillé, même série.",
      },
    ],
    argumentaire:
      "« C'est surtout de l'immigration de travail » est faux au regard des premiers titres de séjour. DGEF, 2024 : 343 024 primo-délivrances pour les pays tiers. Études 32 %, famille 26 %, économique 17 %, humanitaire 16 %. Le motif travail n'est pas le premier. « On a besoin de bras » est un autre débat. Sources : DGEF.",
  },
  {
    slug: "immigres-meme-taux-emploi",
    title: "Les immigrés ont le même taux d'emploi que les autres",
    themes: ["immigration", "travail"],
    tags: ["emploi", "Insee", "Maghreb", "OCDE"],
    verdict: "faux",
    solidity: 1,
    international: [
      "OCDE, Indicateurs de l'intégration des immigrés 2023 : écart d'emploi d'environ 7 points en France entre nés à l'étranger et nés dans le pays. Même ordre de grandeur que l'Insee.",
    ],
    argumentaireCourt:
      "Faux. Insee / DGEF, 2024, 15-64 ans : immigrés 62,4 % en emploi, non-immigrés 69,8 %. Maghreb 58,1 %. Chômage des actifs immigrés 11,7 % contre 6,9 %.",
    reviewed: "2026-12-03",
    summary: [
      "« Le même taux d'emploi » dit l'égalité des niveaux. L'enquête Emploi publie un écart net.",
      "En 2024, parmi les 15-64 ans en logement ordinaire : 62,4 % des immigrés sont en emploi, contre 69,8 % des non-immigrés. Chez les immigrés nés au Maghreb : 58,1 %.",
      "Parmi les actifs, le taux de chômage des immigrés est de 11,7 %, contre 6,9 % pour les non-immigrés. L'écart n'est pas une absence totale d'emploi : la majorité des immigrés de ce champ travaille.",
    ],
    figures: [
      {
        value: "62,4 %",
        label: "Immigrés en emploi",
        detail: "15-64 ans, 2024. Enquête Emploi, reprise DGEF.",
      },
      {
        value: "69,8 %",
        label: "Non-immigrés en emploi",
        detail: "Même champ, même année.",
      },
      {
        value: "58,1 %",
        label: "Immigrés du Maghreb",
        detail: "En emploi. 32,8 % inactifs, 9,1 % au chômage dans la répartition publiée.",
      },
      {
        value: "11,7 %",
        label: "Chômage des actifs immigrés",
        detail: "Contre 6,9 % chez les non-immigrés, 2024.",
      },
    ],
    facts: [
      {
        heading: "L'écart publié, pas une égalité",
        paragraphs: [
          "La page DGEF « Activité, emploi et chômage des immigrés de 2014 à 2024 » reprend l'enquête Emploi de l'Insee. En 2024, 62,4 % des immigrés de 15 à 64 ans sont en emploi, 8,3 % au chômage, 29,4 % inactifs. Chez les non-immigrés : 69,8 %, 5,2 %, 25,0 %.",
          "L'origine géographique change encore le niveau. Immigrés UE27 : 68,5 % en emploi. Hors UE : 61,0 %. Maghreb : 58,1 %. Afrique hors Maghreb : 62,6 %. Asie : 61,8 %.",
          "Le portrait social Insee 2025 donne, sur un champ voisin, 62,4 % pour les immigrés et 71,4 % pour les personnes sans ascendance migratoire directe. Les deux publications vont dans le même sens : pas « le même » taux.",
        ],
      },
      {
        heading: "Ce que publie l'OCDE",
        paragraphs: [
          "OCDE / UE, Indicateurs de l'intégration des immigrés 2023 : en France, l'écart d'emploi entre personnes nées à l'étranger et nées dans le pays est d'environ 7 points — même sens que l'enquête Emploi (62,4 % vs 69,8 % pour immigrés / non-immigrés).",
          "Le champ OCDE (« né à l'étranger ») est proche, pas identique à « immigré » Insee. L'écart documente une inégalité de taux — pas une cause unique, ni un modèle d'emploi à coller tel quel.",
        ],
      },
      {
        heading: "Ce que l'égalité n'est pas",
        paragraphs: [
          "62,4 % en emploi, ce n'est pas « ils ne travaillent pas ». C'est un écart de plusieurs points, pas une absence.",
          "L'Insee rappelle que les descendants d'immigrés ont aussi un taux plus bas (58,1 % en 2024 dans le portrait social), en partie lié à une structure d'âge plus jeune. Âge, diplôme, sexe et discrimination restent des angles morts de cause — pas une preuve d'égalité des taux.",
        ],
      },
    ],
    limits: [
      "Taux d'emploi ≠ contribution budgétaire, ni délinquance, ni diplôme.",
      "Immigré ≠ étranger. Un immigré naturalisé reste immigré au sens Insee.",
      "Les écarts ne sont pas standardisés ici par âge et diplôme dans le tableau DGEF repris ; l'Insee publie ailleurs des écarts à caractéristiques comparables.",
      "OCDE 2023 parle souvent de personnes nées à l'étranger, champ proche mais pas identique à « immigré ».",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il traite l'intégration économique comme déjà close : mêmes taux, donc plus rien à discuter.",
          "Il efface Maghreb / UE / hors UE, pourtant découpés dans la même table.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Les taux d'emploi et de chômage diffèrent. La majorité des immigrés de 15-64 ans travaille. L'égalité des taux, non.",
          "Pourquoi l'écart : diplôme, âge, discrimination, secteurs — débat ouvert.",
        ],
      },
    ],
    chart: {
      title: "Part en emploi, 15-64 ans, 2024",
      unit: "%",
      note: "DGEF d'après Insee, enquête Emploi. France hors Mayotte, logement ordinaire.",
      data: [
        { label: "Non-immigrés", value: 69.8 },
        { label: "Immigrés UE", value: 68.5 },
        { label: "Afrique hors Maghreb", value: 62.6 },
        { label: "Ensemble immigrés", value: 62.4 },
        { label: "Maghreb", value: 58.1 },
      ],
    },
    sources: [
      {
        title: "Activité, emploi et chômage des immigrés de 2014 à 2024",
        publisher: "DGEF, ministère de l'Intérieur",
        url: "https://www.immigration.interieur.gouv.fr/documentation/etudes-et-statistiques/activite-emploi-et-chomage-des-immigres-de-2014-a-2024.html",
        date: "2024, publié octobre 2025",
        note: "62,4 % / 69,8 %. Maghreb 58,1 %. Chômage des actifs : 11,7 % / 6,9 %.",
      },
      {
        title: "Emploi — France, portrait social",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8612530?sommaire=8612596",
        date: "2024",
        note: "Immigrés 62,4 %, sans ascendance migratoire directe 71,4 %, descendants 58,1 %.",
      },
      {
        title: "Indicateurs de l'intégration des immigrés 2023",
        publisher: "OCDE / Union européenne",
        url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2023/06/indicators-of-immigrant-integration-2023_70d202c4/d5253a21-fr.pdf",
        date: "2023",
        note: "Écart d'emploi d'environ 7 points en France entre nés à l'étranger et nés dans le pays.",
      },
    ],
    argumentaire:
      "« Les immigrés ont le même taux d'emploi que les autres » est faux. Enquête Emploi 2024 : 62,4 % des immigrés de 15-64 ans sont en emploi, contre 69,8 % des non-immigrés ; 58,1 % pour le Maghreb. Chômage des actifs : 11,7 % contre 6,9 %. La majorité travaille ; les taux ne sont pas égaux. Sources : DGEF / Insee, OCDE.",
  },
  {
    slug: "rien-prouver-sans-stats-ethniques",
    title: "Sans stats ethniques, on ne peut rien conclure : c'est du présupposé",
    themes: ["immigration", "societe"],
    tags: ["Insee", "origine géographique", "Maghreb", "nationalité", "SSMSI", "présupposé", "amalgame"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Suède (Brå, 2021, période 2015–2018) : être enregistré comme suspect est 2,5 fois plus fréquent chez les nés à l'étranger, et 3,2 fois chez les nés en Suède de deux parents nés à l'étranger, que chez les nés en Suède de deux parents nés en Suède. Après âge, sexe, revenu, diplôme et type de commune, le sur-risque des nés à l'étranger tombe vers 1,8 — il ne disparaît pas.",
      "Danemark (ministère de la Justice / Danmarks Statistik, 2023) : index de criminalité corrigé de l'âge, hommes 15–79 ans, moyenne = 100. Descendants d'origine non occidentale : ≈ 262 pour le code pénal (×2,6), ≈ 293 pour les violences (×2,9).",
      "Pays-Bas (CBS, 2022) : suspects pour 10 000 habitants — origine néerlandaise 61 ; migration non occidentale 202 ; Maroc 295 ; Antilles 357.",
      "Allemagne (BKA, PKS 2024) : non-Allemands = 41,8 % des suspects ; hors infractions au droit des étrangers, TVBZ 5 091 contre 1 878 chez les Allemands. Le BKA souligne lui-même l'âge, le sexe et les facteurs de risque.",
    ],
    argumentaireCourt:
      "Faux. Pas de fichier de race, oui. Mais Insee/SSMSI et les voisins (Brå, DST, CBS, BKA) publient déjà des écarts — ce n'est pas du « présupposé », et lire un tableau n'est pas un amalgame. Angle silence imposé : fiche « Ils interdisent les stats ethniques pour qu'on se taise ».",
    reviewed: "2026-12-03",
    summary: [
      "Slogan du « pas d'amalgame » poussé jusqu'au bout : sans case ethnique, « on ne peut rien conclure », tout écart serait du présupposé. Faux — des séries d'origine existent déjà.",
      "L'Insee publie l'origine géographique (Afrique, Maghreb, Europe…). En 2024 : 48,1 % des immigrés nés en Afrique, dont 29,4 % au Maghreb.",
      "Les voisins qui croisent naissance et parents publient des surreprésentations parmi suspects ou condamnés. Citer ces tables ≠ essentialiser un groupe. L'autre fiche (« Ils interdisent… pour qu'on se taise ») tranche le silence imposé, pas cet angle.",
    ],
    figures: [
      {
        value: "×2,5 / ×3,2",
        label: "Suède, sur-risque Brå",
        detail: "Suspects 2015–2018 : nés à l'étranger ×2,5 ; nés en Suède de 2 parents nés à l'étranger ×3,2 vs 2 parents nés en Suède.",
      },
      {
        value: "×2,6 / ×2,9",
        label: "Danemark, index 2023",
        detail: "Hommes descendants non occidentaux, corrigé âge : code pénal ×2,6 ; violences ×2,9 (moyenne = 100).",
      },
      {
        value: "61 vs 202",
        label: "Pays-Bas, CBS 2022",
        detail: "Suspects / 10 000 : origine néerlandaise 61 ; migration non occidentale 202. Maroc 295, Antilles 357.",
      },
      {
        value: "41,8 %",
        label: "Allemagne, PKS 2024",
        detail: "Part des non-Allemands parmi les suspects. TVBZ hors droit des étrangers : 5 091 vs 1 878.",
      },
    ],
    facts: [
      {
        heading: "Ce qui n'existe pas — et ce qui existe en France",
        paragraphs: [
          "Il n'y a pas, en France, de variable « race » ou « ethnie » dans les fichiers administratifs de référence, au sens d'une case permanente type recensement américain. C'est l'encadrement rappelé par l'Insee (loi de 1978, décision du Conseil constitutionnel de 2007).",
          "Il existe en revanche des séries d'origine géographique et de nationalité. Immigrés par continent et sous-région. Descendants selon le pays de naissance du ou des parents immigrés. Étrangers parmi les mis en cause, découpés par grandes aires.",
          "Ces proxys ne sont pas une « race ». Ils suffisent à documenter des écarts d'emploi, de diplôme ou de parts de mis en cause. Les transformer en « rien n'est concluable / tout est présupposé / donc pas d'amalgame possible » est le raccourci faux.",
        ],
      },
      {
        heading: "Ce que publient les voisins qui croisent l'origine",
        paragraphs: [
          "Suède, Brå 2021 (données 2015–2018) : 3,2 % des nés en Suède de deux parents nés en Suède sont enregistrés comme suspects au moins une fois sur la période ; 8,0 % des nés à l'étranger ; 10,2 % des nés en Suède de deux parents nés à l'étranger. Sur-risques bruts : 2,5 et 3,2. Après contrôle d'âge, sexe, revenu, diplôme et type de commune, le sur-risque des nés à l'étranger reste d'environ 1,8.",
          "Danemark, ministère de la Justice (commandes Danmarks Statistik), 2023 : pour les hommes de 15 à 79 ans, l'index de criminalité corrigé de l'âge des descendants d'origine non occidentale est d'environ 262 pour les condamnations au code pénal (×2,6 vs la moyenne masculine = 100) et d'environ 293 pour les violences (×2,9). Le même document note que la part condamnée dans ce groupe a baissé dans le temps, alors que l'effectif a augmenté.",
          "Pays-Bas, CBS 2022 : 61 suspects pour 10 000 habitants d'origine néerlandaise, 202 pour une migration non occidentale, 295 pour le Maroc, 357 pour les Antilles. Allemagne, BKA PKS 2024 : 41,8 % des suspects sont non-allemands ; hors infractions au droit des étrangers, la charge pour 100 000 (TVBZ) est de 5 091 chez les non-Allemands contre 1 878 chez les Allemands. Le BKA écrit que la structure d'âge et de sexe, et des facteurs de risque sociaux, pèsent — sans annuler l'écart descriptif.",
        ],
      },
      {
        heading: "Des écarts déjà dans les tableaux français",
        paragraphs: [
          "Insee, immigrés 2024 : Afrique 3,7 millions (48,1 %), Europe 31,3 %, Asie 14,5 %. Descendants : Afrique 46,9 %, Europe 36,9 %.",
          "Emploi 2024 (DGEF / Insee) : non-immigrés 69,8 % en emploi ; immigrés 62,4 % ; Maghreb 58,1 % ; UE27 68,5 %.",
          "SSMSI, bilan 2024 : les étrangers sont 8 % de la population retenue par ce bilan, et bien plus parmi certains mis en cause (ex. 39 % pour les vols dans un véhicule). Voir aussi la fiche sur immigration et criminalité.",
        ],
      },
    ],
    limits: [
      "Pays de naissance / nationalité / « non-occidental » ≠ race. Les nomenclatures diffèrent d'un pays à l'autre : on ne moyenne pas Brå, DST, CBS et BKA en un seul taux européen.",
      "Suspect ou condamné ≠ cause. Les contrôles d'âge réduisent souvent l'écart sans l'effacer (Brå, Danemark).",
      "Les Français d'origine immigrée naturalisés sortent de la colonne « étrangers » en France.",
      "Vouloir une case ethnique plus fine reste un débat ouvert — cette fiche ne le ferme pas.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Le slogan : sans case ethnique, « on ne peut rien conclure », c'est du présupposé — souvent collé au « pas d'amalgame ». Il ferme le débat avant Insee, SSMSI, Brå ou CBS.",
          "Lire un écart publié n'est pas, en soi, un amalgame. Essentialiser un groupe non plus n'est pas « lire un tableau ». L'autre fiche (« Ils interdisent les stats ethniques pour qu'on se taise ») traite le silence imposé, pas cet angle.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Des écarts se documentent déjà par origine géographique et nationalité — en France et chez les voisins qui croisent naissance et parents.",
          "Le vrai débat ensuite : causes, âge, politique — pas l'existence des tables, ni le droit de les ouvrir.",
        ],
      },
    ],
    chart: {
      title: "Sur-risque / charge relative (publications nationales)",
      unit: "multiple vs référence locale",
      note: "Champs non identiques : ne pas additionner. Brå = suspects ; DK = index condamnation (moyenne=1) ; NL = ratio CBS /10k ; DE = ratio TVBZ hors droit des étrangers.",
      data: [
        { label: "SE nés étranger", value: 2.5 },
        { label: "SE 2 parents immigrés", value: 3.2 },
        { label: "DK descendants NV (viol.)", value: 2.9 },
        { label: "NL non-occ. / néerl.", value: 3.3 },
        { label: "DE TVBZ non-all. / all.", value: 2.7 },
      ],
    },
    sources: [
      {
        title: "Immigrés et descendants d'immigrés",
        publisher: "Insee, France portrait social",
        url: "https://www.insee.fr/fr/statistiques/8612512?sommaire=8612596",
        date: "2024",
        note: "48,1 % des immigrés nés en Afrique ; Maghreb 29,4 %. Descendants : Afrique 46,9 %.",
      },
      {
        title: "Misstänkta för brott bland personer med inrikes respektive utrikes bakgrund",
        publisher: "Brå (Suède)",
        url: "https://bra.se/rapporter/arkiv/2021-08-25-misstankta-for-brott-bland-personer-med-inrikes-respektive-utrikes-bakgrund",
        date: "2021 (données 2015–2018)",
        note: "Parts suspects 3,2 % / 8,0 % / 10,2 %. Sur-risques 2,5 et 3,2 ; ≈ 1,8 après contrôles.",
      },
      {
        title: "Kriminalitet og herkomst 2023",
        publisher: "Justitsministeriet (Danemark) / Danmarks Statistik",
        url: "https://www.justitsministeriet.dk/wp-content/uploads/2025/05/Kriminalitet-og-herkomst-2023-WT.pdf",
        date: "2023, publié 2025",
        note: "Index hommes descendants non occidentaux : ≈ 262 (code pénal), ≈ 293 (violences).",
      },
      {
        title: "Verdachten ; migratieachtergrond en generatie 1999-2022",
        publisher: "CBS (Pays-Bas)",
        url: "https://www.cbs.nl/nl-nl/cijfers/detail/81959NED",
        date: "2022",
        note: "Suspects / 10 000 : origine néerlandaise 61 ; non occidentale 202 ; Maroc 295 ; Antilles 357.",
      },
      {
        title: "Polizeiliche Kriminalstatistik 2024",
        publisher: "BKA (Allemagne)",
        url: "https://www.bka.de/DE/AktuelleInformationen/StatistikenLagebilder/PolizeilicheKriminalstatistik/PKS2024/Polizeiliche_Kriminalstatistik_2024/Polizeiliche_Kriminalstatistik_2024.html",
        date: "2024",
        note: "41,8 % de suspects non allemands. TVBZ hors droit des étrangers : 5 091 vs 1 878.",
      },
      {
        title: "Activité, emploi et chômage des immigrés de 2014 à 2024",
        publisher: "DGEF",
        url: "https://www.immigration.interieur.gouv.fr/documentation/etudes-et-statistiques/activite-emploi-et-chomage-des-immigres-de-2014-a-2024.html",
        date: "2024",
        note: "Emploi par origine : Maghreb 58,1 %, UE 68,5 %, non-immigrés 69,8 %.",
      },
      {
        title: "Statistiques ethniques",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/information/2108548",
        date: "Page de référence",
        note: "Cadre : pas de fichier de race ; enquêtes et origines géographiques autorisées.",
      },
      {
        title: "Insécurité et délinquance en 2024 : bilan statistique",
        publisher: "SSMSI",
        url: "https://statistiques.interieur.gouv.fr/ssmsi/files/ssmsi/2025-07/SSMSI-BA2024.pdf",
        date: "2024",
        note: "Mis en cause par nationalité et grandes aires géographiques.",
      },
    ],
    argumentaire:
      "« Sans stats ethniques, on ne peut rien conclure : c'est du présupposé » est faux. La France publie déjà origine géographique et nationalité. Les voisins aussi : Brå (×2,5 / ×3,2), Danemark (×2,6 / ×2,9), CBS (61 vs 202 /10 000), BKA (41,8 % ; TVBZ ≈ ×2,7). Écarts descriptifs — pas une cause unique, et pas un « amalgame » par le seul fait de citer la table. Sources : Insee, Brå, Justitsministeriet/DST, CBS, BKA, SSMSI.",
  },
  {
    slug: "aucun-lien-immigration-criminalite-racisme",
    title:
      "Il n'y a aucun lien entre immigration et criminalité. Affirmer le contraire, c'est du racisme",
    themes: ["immigration", "securite"],
    tags: ["SSMSI", "Justice", "mis en cause", "détenus", "étrangers"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "Suède, Brå 2021 (2015–2018) : sur-risque d'être suspect ×2,5 chez les nés à l'étranger, ×3,2 chez les nés en Suède de deux parents nés à l'étranger ; ≈ ×1,8 après âge, sexe, revenu, diplôme, commune.",
      "Danemark, Justice/DST 2023 : hommes descendants non occidentaux, index corrigé âge ≈ 262 (code pénal) et ≈ 293 (violences), moyenne = 100.",
      "Pays-Bas, CBS 2022 : 61 suspects /10 000 d'origine néerlandaise contre 202 (migration non occidentale), 295 (Maroc), 357 (Antilles).",
      "Allemagne, BKA PKS 2024 : 41,8 % des suspects non allemands ; TVBZ hors droit des étrangers 5 091 vs 1 878. Le BKA rappelle âge, sexe et facteurs de risque.",
    ],
    argumentaireCourt:
      "Trop catégorique. SSMSI 2024 : étrangers ≈ 8 % de la population du bilan, 15 à 39 % des mis en cause selon l'infraction. Justice, mai 2026 : 24 % des détenus. Même ordre descriptif chez Brå, DST, CBS, BKA. Citer ces tables ≠ racisme. ≠ cause unique.",
    reviewed: "2026-12-03",
    summary: [
      "Deux phrases. 1) « Aucun lien » : trop absolu face aux parts publiées. 2) « Affirmer le contraire = racisme » : un verdict moral qui ferme le débat avant les tableaux.",
      "SSMSI, bilan 2024 : les étrangers sont 8 % de la population retenue ; leur part parmi les mis en cause va, selon l'infraction, d'environ 11–13 % à 30–39 %. Justice, 1er mai 2026 : 24 % des détenus.",
      "Là où les voisins croisent naissance et origine des parents, des surreprésentations similaires sont publiées (Brå, Danemark, CBS, BKA). Mis en cause ≠ condamné. Aucune source n'écrit qu'une origine explique à elle seule la délinquance.",
    ],
    figures: [
      {
        value: "8 %",
        label: "Étrangers (bilan SSMSI)",
        detail: "Part dans la population retenue par le bilan 2024. Insee 2025 : 9,1 % (autre millésime).",
      },
      {
        value: "15–39 %",
        label: "Mis en cause étrangers",
        detail: "Selon l'infraction, bilan SSMSI 2024. Ex. violences hors famille ≈ 15 %, cambriolages 37 %, vols dans un véhicule 39 %.",
      },
      {
        value: "24 %",
        label: "Détenus étrangers",
        detail: "21 424 / 89 091 au 1er mai 2026. Réponse ministérielle Justice.",
      },
      {
        value: "≠ cause",
        label: "Ce que les tables ne disent pas",
        detail: "Pas de coefficient qui isole nationalité, âge, sexe, contrôle et situation économique.",
      },
    ],
    facts: [
      {
        heading: "Ce que publie le SSMSI",
        paragraphs: [
          "Le bilan « Insécurité et délinquance en 2024 » porte sur les infractions enregistrées et les personnes mises en cause lorsqu'un fait est élucidé. Une mise en cause n'est pas une condamnation.",
          "Sur ce champ, les étrangers sont plus fréquents parmi les mis en cause pour plusieurs atteintes aux biens que leur part dans la population (8 % dans ce bilan). Le texte donne notamment : 39 % pour les vols dans les véhicules (18 % en 2016), 37 % pour les cambriolages de logement (26 % en 2016), 30 % pour les vols violents sans arme (21 % en 2016). Parts plus basses pour les vols de véhicule (11 %) et l'usage de stupéfiants (13 %).",
          "Pour les atteintes aux personnes, les parts d'étrangers restent souvent autour de 13–16 % (violences sexuelles, violences physiques), toujours au-dessus de 8 %, sans atteindre les niveaux des vols dans les véhicules. Le service publie aussi des découpages par grandes aires de nationalité (Afrique, UE, Asie…). Voir la fiche « L'immigration n'a aucun lien avec l'insécurité » pour le détail long.",
        ],
      },
      {
        heading: "Ce que publie la Justice",
        paragraphs: [
          "Réponse à la question écrite n° 11522 : au 1er mai 2026, 89 091 personnes détenues, dont 21 424 de nationalité étrangère (24 %). Dont une part en détention provisoire. Le stock mélange peines, infractions et durées — ce n'est pas le nombre de faits de l'année.",
          "Les nationalités les plus représentées dans l'ensemble des détenus y sont notamment l'Algérie, le Maroc, la Tunisie, la Roumanie et le Portugal. Ce sont des parts dans le stock, pas des taux de criminalité de chaque nationalité.",
        ],
      },
      {
        heading: "Ce que publient les voisins qui croisent l'origine",
        paragraphs: [
          "Suède (Brå) : sur 2015–2018, être suspect est 2,5 fois plus fréquent chez les nés à l'étranger et 3,2 fois chez les nés en Suède de deux parents nés à l'étranger, que chez les nés en Suède de deux parents nés en Suède. Après âge, sexe, revenu, diplôme et type de commune, le sur-risque des nés à l'étranger reste d'environ 1,8.",
          "Danemark (Justice / Danmarks Statistik, 2023) : chez les hommes descendants d'origine non occidentale, l'index corrigé de l'âge est d'environ 2,6 fois la moyenne pour le code pénal et 2,9 fois pour les violences. Pays-Bas (CBS, 2022) : 61 suspects pour 10 000 d'origine néerlandaise, contre 202 (migration non occidentale), 295 (Maroc), 357 (Antilles).",
          "Allemagne (BKA, PKS 2024) : 41,8 % des suspects sont non-allemands ; hors infractions au droit des étrangers, la charge pour 100 000 habitants est de 5 091 contre 1 878 chez les Allemands. Le BKA écrit que la structure d'âge et de sexe pèse. Ces champs ne se moyenne pas avec le SSMSI : ils montrent le même type d'écart descriptif.",
        ],
      },
      {
        heading: "Ce que « racisme » ne remplace pas",
        paragraphs: [
          "Citer un écart publié par le SSMSI, la Justice, Brå, le CBS ou le BKA n'est pas, à soi seul, une injure raciale. Confondre la lecture d'un tableau avec une hiérarchie des personnes, oui, serait autre chose — et ce n'est pas ce que font ces publications.",
          "Inversement, « aucun lien » n'est pas une conclusion de ces bilans. Les deux absolutismes — silence moral d'un côté, cause unique de l'immigration de l'autre — dépassent les tables.",
        ],
      },
    ],
    limits: [
      "Étranger ≠ immigré. Un immigré naturalisé est français dans ces colonnes ; un né en France sans nationalité française est étranger.",
      "Mis en cause ≠ condamné. Détenu ≠ taux de criminalité de l'année.",
      "Les parts françaises ne sont pas standardisées par âge et sexe. Brå et le Danemark montrent que le contrôle d'âge réduit l'écart sans l'effacer.",
      "Les nomenclatures (nationalité, naissance, « non-occidental », migrationachtergrond) diffèrent : pas de taux unique européen.",
      "Le stock carcéral inclut des infractions au séjour. Aucun document cité n'écrit : « l'immigration explique la criminalité » comme loi.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il pose un zéro de lien, puis criminalise moralement quiconque cite les écarts : « racisme ».",
          "Il empêche d'ouvrir le débat sur âge, contrôle, ségrégation, politique pénale — là où les causes se discutent.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "Des surreprésentations descriptives existent en France parmi les mis en cause et les détenus de nationalité étrangère — et dans plusieurs pays voisins qui croisent l'origine.",
          "Elles autorisent à parler des chiffres. Elles n'autorisent ni le silence total, ni le raccourci « immigration = crime ».",
        ],
      },
    ],
    chart: {
      title: "Part d'étrangers parmi les mis en cause, 2024",
      unit: "%",
      note: "SSMSI, bilan 2024. Population du bilan : 8 %. Mis en cause ≠ condamnés.",
      data: [
        { label: "Population", value: 8 },
        { label: "Vol de véhicule", value: 11 },
        { label: "Usage de stup.", value: 13 },
        { label: "Violences hors fam.", value: 15 },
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
        note: "8 % d'étrangers dans la population du bilan ; parts de mis en cause par infraction (11 % à 39 % selon les faits cités).",
      },
      {
        title: "Réponse à la question écrite n° 11522",
        publisher: "Ministère de la Justice, Assemblée nationale",
        url: "https://questions.assemblee-nationale.fr/q17/17-11522QE.htm",
        date: "Situation au 1er mai 2026",
        note: "89 091 détenus, 21 424 de nationalité étrangère (24 %).",
      },
      {
        title: "Misstänkta för brott bland personer med inrikes respektive utrikes bakgrund",
        publisher: "Brå (Suède)",
        url: "https://bra.se/rapporter/arkiv/2021-08-25-misstankta-for-brott-bland-personer-med-inrikes-respektive-utrikes-bakgrund",
        date: "2021 (données 2015–2018)",
        note: "Sur-risques suspects ×2,5 et ×3,2 ; ≈ ×1,8 après contrôles.",
      },
      {
        title: "Kriminalitet og herkomst 2023",
        publisher: "Justitsministeriet / Danmarks Statistik",
        url: "https://www.justitsministeriet.dk/wp-content/uploads/2025/05/Kriminalitet-og-herkomst-2023-WT.pdf",
        date: "2023",
        note: "Index hommes descendants non occidentaux ≈ 262 (code pénal) et ≈ 293 (violences).",
      },
      {
        title: "Verdachten ; migratieachtergrond en generatie 1999-2022",
        publisher: "CBS (Pays-Bas)",
        url: "https://www.cbs.nl/nl-nl/cijfers/detail/81959NED",
        date: "2022",
        note: "61 / 202 / 295 / 357 suspects pour 10 000 selon l'origine.",
      },
      {
        title: "Polizeiliche Kriminalstatistik 2024",
        publisher: "BKA (Allemagne)",
        url: "https://www.bka.de/DE/AktuelleInformationen/StatistikenLagebilder/PolizeilicheKriminalstatistik/PKS2024/Polizeiliche_Kriminalstatistik_2024/Polizeiliche_Kriminalstatistik_2024.html",
        date: "2024",
        note: "41,8 % de suspects non allemands ; TVBZ 5 091 vs 1 878 hors droit des étrangers.",
      },
      {
        title: "L'essentiel sur les immigrés et les étrangers",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/3633212",
        date: "Estimations 2025",
        note: "9,1 % d'étrangers (provisoire) — dénominateur voisin, pas celui du bilan SSMSI 2024.",
      },
    ],
    argumentaire:
      "« Aucun lien ; affirmer le contraire, c'est du racisme » est trop catégorique. SSMSI 2024 : jusqu'à 30–39 % des mis en cause étrangers pour plusieurs vols, pour ≈ 8 % de la population du bilan. Justice 2026 : 24 % des détenus. Brå, Danemark, CBS et BKA publient des surreprésentations du même ordre descriptif. Citer ces tables ≠ racisme. ≠ preuve qu'une origine cause le crime. Sources : SSMSI, Justice, Brå, Justitsministeriet/DST, CBS, BKA.",
  },
];

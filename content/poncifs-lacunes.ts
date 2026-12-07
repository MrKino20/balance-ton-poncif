import type { Poncif } from "@/lib/types";

/** Suite des phrases manquantes. Jugement : non établi, niveau 5. Autre badge seulement si une série ouverte tranche. */
export const PONCIFS_LACUNES: Poncif[] = [
  {
    slug: "police-raciste-systemique",
    title: "La police est raciste et systémiquement violente",
    themes: ["securite"],
    tags: ["police", "IGPN"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Royaume-Uni : Home Office / Ethnicity facts and figures publient le stop and search par groupe ethnique. Écart descriptif d'exposition aux contrôles — pas un libellé de « racisme systémique » d'État, et pas un taux français.",
    ],
    argumentaireCourt:
      "« Systémiquement » est un jugement. L'article 12 dit qu'une force publique est nécessaire pour garantir les droits. Il ne mesure ni le racisme ni la violence de la police.",
    reviewed: "2026-11-15",
    summary: [
      "« Raciste » et « systémiquement violente » qualifient une institution entière. Aucun taux d'usage de la force, ni de contrôles, n'est ouvert dans cette fiche.",
      "L'article 12 de la Déclaration de 1789 dit qu'une force publique est nécessaire pour garantir les droits. Il ne dit pas de quoi cette force est faite, ni à qui elle nuit.",
    ],
    figures: [
      { value: "Article 12", label: "Une force publique", detail: "Nécessaire à la garantie des droits. Pas un bilan d'usage." },
      { value: "Pas ouvert", label: "Le taux", detail: "Aucun rapport d'inspection n'est chiffré ici. Le jugement ne le remplace pas." },
    ],
    facts: [
      {
        heading: "Un principe, pas un bilan",
        paragraphs: [
          "L'article 12 pose la nécessité d'une force publique. Il ne compte pas les tirs, les plaintes, ni l'origine des personnes contrôlées.",
          "Dire que cette force est raciste dans son système, ou qu'elle ne l'est pas, sont deux jugements. Les pages ouvertes ne les départagent pas.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas que les violences n'existent pas. Elle dit qu'elles ne sont pas mesurées ici.",
      "Un rapport de l'inspection, avec son périmètre, serait une autre fiche.",
      "Les contrôles et les homicides sont d'autres phrases.",
    ],
    lectures: [
      {
        label: "La lecture du système",
        paragraphs: [
          "Elle prend des affaires, des vidéos ou des écarts de contrôle, et elle en fait une propriété de l'institution. Aucun de ces écarts n'est chiffré dans cette fiche.",
          "L'article 12 ne confirme pas cette lecture.",
        ],
      },
      {
        label: "La lecture des cas",
        paragraphs: [
          "Elle traite les violences comme des fautes de personnes, jugées une par une, et non comme une règle de l'institution. L'article 12 ne confirme pas cette lecture non plus.",
          "Il dit seulement qu'une force publique est nécessaire.",
        ],
      },
    ],
    sources: [
      {
        title: "Stop and search — Ethnicity facts and figures",
        publisher: "Home Office / gouvernement britannique",
        url: "https://www.ethnicity-facts-figures.service.gov.uk/crime-justice-and-the-law/policing/stop-and-search/latest",
        date: "Série",
      },
      {
        title: "Déclaration de 1789",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789",
        date: "26 août 1789",
        note: "Article 12 : la garantie des droits a besoin d'une force publique.",
      },
    ],
    argumentaire:
      "« La police est raciste et systémiquement violente » est un jugement. L'article 12 dit qu'une force publique est nécessaire. Il ne mesure pas le racisme ni la violence. Les deux lectures restent ouvertes. Source : Conseil constitutionnel.",
  },
  {
    slug: "violences-policieres-vrai-probleme",
    title: "Les violences policières sont le vrai problème de la France",
    themes: ["securite"],
    tags: ["police", "priorité"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "BJS (États-Unis) : l'usage de la force et les contacts police–public sont des objets statistiques. Aucune livraison ne les range comme « le vrai problème » national au-dessus des autres atteintes.",
    ],
    argumentaireCourt:
      "« Le vrai problème » classe des sujets. Aucune série ouverte ne range les violences policières au-dessus des homicides, des atteintes ou d'autre chose.",
    reviewed: "2026-11-15",
    summary: [
      "« Le vrai » est un rang. Il suppose une liste de problèmes et une unité commune. Cette unité n'est pas publiée.",
      "Des séries existent à côté : attaques, atteintes racistes, délinquance. Elles ne disent pas laquelle est le problème principal.",
    ],
    figures: [
      { value: "Un rang", label: "« Le vrai problème »", detail: "Un choix de priorité. Pas une ligne de tableau." },
      { value: "À côté", label: "D'autres comptes", detail: "Ils existent dans d'autres fiches. Ils ne se classent pas entre eux ici." },
    ],
    facts: [
      {
        heading: "Une priorité, pas une mesure",
        paragraphs: [
          "Mettre les violences policières en tête, ou mettre autre chose en tête, sont deux choix. Aucune page ouverte ne fournit le classement.",
          "Cette fiche ne nie pas des faits. Elle dit que « le vrai problème » n'est pas leur nom statistique.",
        ],
      },
    ],
    limits: [
      "Les bilans d'attaques et d'atteintes sont d'autres fiches. Ils ne sont pas additionnés ici.",
      "Un mort du fait de la police et un homicide n'ont pas le même périmètre. Cette fiche ne les compare pas.",
    ],
    lectures: [
      {
        label: "La lecture qui met la police en tête",
        paragraphs: [
          "Elle juge que la violence d'État pèse plus que les autres violences, parce qu'elle vient de ceux qui doivent protéger. Ce rang n'est pas une série.",
        ],
      },
      {
        label: "La lecture qui met d'autres faits en tête",
        paragraphs: [
          "Elle juge que les homicides, les attaques ou les atteintes entre personnes pèsent davantage. Ce rang n'est pas une série non plus.",
        ],
      },
    ],
    sources: [
      {
        title: "Law Enforcement — Bureau of Justice Statistics",
        publisher: "U.S. Bureau of Justice Statistics",
        url: "https://bjs.ojp.gov/topics/law-enforcement",
        date: "Cadre",
      },
      {
        title: "Déclaration de 1789",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789",
        date: "26 août 1789",
        note: "Article 12 : une force publique est nécessaire. Pas un classement des problèmes.",
      },
    ],
    argumentaire:
      "« Les violences policières sont le vrai problème de la France » est un jugement de priorité. L'article 12 pose une force publique. Il ne range pas les problèmes. Les deux lectures restent ouvertes. Source : Conseil constitutionnel.",
  },
  {
    slug: "controles-facies-racisme-etat",
    title: "Les contrôles au faciès prouvent le racisme d'État",
    themes: ["securite", "societe"],
    tags: ["contrôles", "faciès"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Home Office : stop and search croisé avec l'ethnicité autodéclarée. Un écart d'exposition n'est pas, à lui seul, la preuve d'un mobile d'État — et ce n'est pas une enquête française de contrôles au faciès.",
    ],
    argumentaireCourt:
      "« Prouvent le racisme d'État » ajoute un mobile. Aucune enquête de contrôles n'est ouverte ici. L'article 225-1 définit une discrimination. Il ne dit pas qui contrôle qui.",
    reviewed: "2026-11-15",
    summary: [
      "Un écart de contrôles, s'il est publié, dit qui est arrêté plus souvent. Il ne dit pas, à lui seul, le mobile de l'État.",
      "Cette fiche n'a pas ouvert cette enquête. Elle ne recopie pas un multiple lu ailleurs.",
      "L'article 225-1 définit la discrimination entre personnes. Il ne décrit pas la pratique des contrôles.",
    ],
    figures: [
      { value: "Pas ouvert", label: "L'enquête de contrôles", detail: "Aucun multiple n'est repris. Le citer sans la page inventerait la preuve." },
      { value: "Un mobile", label: "« Racisme d'État »", detail: "Une intention collective. Elle n'est pas une colonne." },
    ],
    facts: [
      {
        heading: "La preuve annoncée n'est pas dans la page",
        paragraphs: [
          "La phrase dit que les contrôles prouvent un racisme d'État. Prouver suppose une mesure et un lien. La mesure n'est pas ouverte ici. Le lien, qui passe d'un écart à une intention de l'État, n'est pas une ligne d'un tableau.",
          "L'article 225-1 peut qualifier une distinction. Il ne dit pas que chaque contrôle en est une, ni que l'État en a fait une politique.",
        ],
      },
    ],
    limits: [
      "Ne pas ouvrir l'enquête ne veut pas dire que l'écart est nul.",
      "Un contrôle illégal et une politique d'État ne sont pas le même objet.",
      "« Délit de faciès » n'est pas le titre d'une infraction dans les articles lus.",
    ],
    lectures: [
      {
        label: "La lecture qui voit une politique",
        paragraphs: [
          "Elle traite la répétition des contrôles comme la preuve d'une règle d'État. Cette fiche n'a pas le chiffre qui porterait cette lecture.",
        ],
      },
      {
        label: "La lecture qui s'arrête à l'écart",
        paragraphs: [
          "Elle peut admettre un écart de contrôles sans en faire le mobile de l'État. L'écart, ici, n'est pas non plus chiffré.",
        ],
      },
    ],
    sources: [
      {
        title: "Police powers and procedures — stop and search",
        publisher: "Home Office",
        url: "https://www.gov.uk/government/statistics/police-powers-and-procedures-stop-and-search-and-arrests-england-and-wales-year-ending-31-march-2024",
        date: "Année se terminant mars 2024",
      },
      {
        title: "Article 225-1 du code pénal",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045391831",
        date: "En vigueur depuis le 1er septembre 2022",
        note: "Définit une discrimination. Ne décrit pas les contrôles d'identité.",
      },
    ],
    argumentaire:
      "« Les contrôles au faciès prouvent le racisme d'État » n'est pas établi par les pages ouvertes. Aucune enquête de contrôles n'y est chiffrée. L'article 225-1 définit une discrimination. Il ne dit pas le mobile de l'État. Source : Légifrance.",
  },
  {
    slug: "justice-laxiste-ou-severe",
    title: "La justice est laxiste, ou trop sévère avec les pauvres",
    themes: ["securite"],
    tags: ["peines", "justice"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Eurostat : statistiques de prison et de justice pénale comparables entre États membres. Des écarts de détention existent ; aucune colonne n'est intitulée « laxiste » ou « trop sévère avec les pauvres ».",
    ],
    argumentaireCourt:
      "« Laxiste » et « trop sévère avec les pauvres » sont deux jugements opposés. Aucune série de peines, ni par revenu, n'est ouverte dans cette fiche.",
    reviewed: "2026-11-15",
    summary: [
      "La même institution est dite trop douce, ou trop dure envers les pauvres. Les deux phrases jugent. Elles ne mesurent pas.",
      "Un taux de réponse pénale, une durée de peine, ou une peine selon le revenu seraient d'autres objets. Ils ne sont pas ouverts ici.",
    ],
    figures: [
      { value: "Deux mots", label: "Laxiste, ou sévère", detail: "Deux jugements. Pas deux colonnes d'un même tableau." },
      { value: "Pas ouvert", label: "Le quantum", detail: "Ni les peines prononcées, ni le revenu des condamnés." },
    ],
    facts: [
      {
        heading: "Le mot dépasse le compte absent",
        paragraphs: [
          "« Laxiste » suppose un seuil de sévérité que la loi n'écrit pas. « Trop sévère avec les pauvres » suppose une comparaison des peines selon le revenu. Cette fiche n'a ouvert ni le seuil, ni la comparaison.",
          "Les deux lectures peuvent citer des affaires. Une affaire n'est pas la série.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne choisit pas entre les deux formules.",
      "Elle ne dit pas que les peines sont égales. Elle dit qu'elles ne sont pas lues ici.",
    ],
    lectures: [
      {
        label: "La lecture du laxisme",
        paragraphs: [
          "Elle retient des classements, des aménagements ou des récidives, et elle en fait une justice trop douce. Aucun de ces taux n'est dans cette fiche.",
        ],
      },
      {
        label: "La lecture de la sévérité selon le revenu",
        paragraphs: [
          "Elle retient la comparution immédiate ou l'incarcération des plus pauvres, et elle en fait une justice de classe. Le revenu des condamnés n'est pas ouvert ici.",
        ],
      },
    ],
    sources: [
      {
        title: "Prison statistics",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Prison_statistics",
        date: "Série",
      },
      {
        title: "Article 225-1 du code pénal",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045391831",
        date: "En vigueur depuis le 1er septembre 2022",
        note: "Interdit une distinction selon la situation économique dans les cas qu'il vise. Ne publie pas les peines prononcées.",
      },
    ],
    argumentaire:
      "« La justice est laxiste, ou trop sévère avec les pauvres » sont deux jugements. Aucune série de peines n'est ouverte ici. L'article 225-1 peut viser la situation économique. Il ne donne pas le quantum. Les deux lectures restent ouvertes. Source : Légifrance.",
  },
  {
    slug: "desarmer-la-police",
    title: "Il faut désarmer la police et supprimer le délit de faciès",
    themes: ["securite"],
    tags: ["arme", "faciès"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Dans l'UE continentale, la police de service armée est la norme ; le Royaume-Uni documente une tradition largement non armée en routine, avec unités spécialisées. Cadre de débat — pas une prescription pour la France.",
    ],
    argumentaireCourt:
      "« Il faut » est un choix. L'article 12 dit qu'une force publique est nécessaire. Il ne dit pas si elle est armée. « Délit de faciès » n'est pas le titre d'une infraction dans les articles lus.",
    reviewed: "2026-11-15",
    summary: [
      "« Il faut désarmer » choisit une politique. L'article 12 pose une force publique pour garantir les droits. Il ne décrit pas son armement.",
      "« Supprimer le délit de faciès » suppose une infraction qui porterait ce nom. Les articles ouverts ne l'intitulent pas ainsi.",
    ],
    figures: [
      { value: "Un choix", label: "« Il faut »", detail: "Désarmer n'est pas un résultat de mesure." },
      { value: "Pas ce titre", label: "« Délit de faciès »", detail: "L'expression n'est pas le nom d'un article lu ici." },
    ],
    facts: [
      {
        heading: "Deux choix, deux textes qui ne les prennent pas",
        paragraphs: [
          "L'article 12 dit la force publique nécessaire. Il ne dit pas qu'elle doit être armée, ni qu'elle doit être désarmée.",
          "L'article 225-1 définit des discriminations. Il ne crée pas une infraction intitulée « délit de faciès ». Supprimer ce nom, ou créer une infraction nouvelle, sont des choix de loi. Ils ne sont pas tranchés par les articles lus.",
        ],
      },
    ],
    limits: [
      "Cette fiche n'ouvre pas le régime des armes de la police.",
      "Elle n'ouvre pas la procédure des contrôles d'identité.",
      "Elle ne dit pas que les contrôles sont égaux.",
    ],
    lectures: [
      {
        label: "La lecture qui veut désarmer",
        paragraphs: [
          "Elle juge que l'arme crée la violence, et que le contrôle au faciès devrait être une infraction nommée. L'article 12 ne dit ni l'un ni l'autre.",
        ],
      },
      {
        label: "La lecture qui maintient l'arme",
        paragraphs: [
          "Elle juge que la force publique ne garantit les droits que si elle peut répondre à une violence armée. L'article 12 ne dit pas cela non plus. Il dit la nécessité, pas l'équipement.",
        ],
      },
    ],
    sources: [
      {
        title: "College of Policing / cadre police UE",
        publisher: "Home Office / Commission européenne",
        url: "https://www.gov.uk/government/organisations/college-of-policing",
        date: "Cadre",
      },
      {
        title: "Déclaration de 1789",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789",
        date: "26 août 1789",
        note: "Article 12 : une force publique est nécessaire à la garantie des droits.",
      },
      {
        title: "Article 225-1 du code pénal",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045391831",
        date: "En vigueur depuis le 1er septembre 2022",
        note: "Discrimination. Pas une infraction intitulée délit de faciès.",
      },
    ],
    argumentaire:
      "« Il faut désarmer la police et supprimer le délit de faciès » est un choix. L'article 12 pose une force publique sans dire son armement. L'article 225-1 ne titre pas un délit de faciès. Les deux lectures restent ouvertes. Sources : Conseil constitutionnel, Légifrance.",
  },
  {
    slug: "immigration-enrichit-forcement",
    title: "L'immigration enrichit forcément la France",
    themes: ["immigration", "fiscalite"],
    tags: ["OCDE", "coût fiscal", "aucun coût"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "OCDE, France, personnes nées à l'étranger, moyenne 2006-2018. « Aucun coût fiscal net » est la même table, pas une autre population.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). « Forcément » et « aucun coût » changent avec la colonne. OCDE, nés à l'étranger, 2006-2018 : +1,02 % du PIB, puis +0,25 %, puis −0,85 %. Le signe n'est pas unique.",
    reviewed: "2026-11-15",
    summary: [
      "« Enrichit forcément » et « n'a aucun coût fiscal net » disent un signe unique. Le tableau 4.1 de l'OCDE en publie trois.",
      "France, personnes nées à l'étranger, moyenne 2006-2018 : +1,02 % du PIB sur les postes individualisés, +0,25 % avec les biens congestionnables, −0,85 % si la défense et la dette sont aussi réparties par tête.",
      "Né à l'étranger n'est pas la définition Insee de l'immigré. La moyenne n'est pas le budget d'une année récente.",
    ],
    figures: [
      { value: "+1,02 %", label: "Postes individualisés", detail: "Impôts et cotisations moins santé, éducation et protection sociale." },
      { value: "+0,25 %", label: "Biens congestionnables", detail: "Police, transports et autres dépenses qui croissent avec la population." },
      { value: "−0,85 %", label: "Budget complet par tête", detail: "Défense et dette aussi imputées. Les nés en France sont à −3,25 % dans cette convention." },
    ],
    facts: [
      {
        heading: "Le signe dépend de la colonne",
        paragraphs: [
          "L'OCDE additionne, pour les nés à l'étranger, les prélèvements et les dépenses qu'elle leur attribue. Le signe est positif dans les deux premières conventions, négatif dans la troisième. « Forcément » et « aucun coût » supposent un seul signe.",
          "Les personnes nées en France sont à −3,25 % du PIB dans la convention la plus large, le budget étant en déficit. Un solde négatif, dans cette convention, impute des dépenses qui existeraient aussi sans le groupe.",
        ],
      },
    ],
    limits: [
      "Cette fiche reprend le tableau déjà tenu dans « ils rapportent plus qu'ils ne coûtent ». Elle ne le recalcule pas.",
      "Rattacher les enfants nés en France fait passer le solde large à −1,41 %, sans leurs impôts d'adultes. L'OCDE le signale.",
      "Le solde ne dit rien de l'école, du travail ou de la délinquance.",
    ],
    lectures: [
      {
        label: "La lecture du solde étroit",
        paragraphs: [
          "Elle retient +1,02 % et +0,25 %. Pour elle, sur les dépenses qui suivent les personnes, le groupe verse plus qu'il ne reçoit.",
          "Elle n'a pas « forcément » : la troisième colonne change le signe.",
        ],
      },
      {
        label: "La lecture du budget entier",
        paragraphs: [
          "Elle retient −0,85 %. Pour elle, il y a un coût. Cette convention répartit aussi la défense et la dette, dans un budget en déficit.",
          "Elle ne peut pas dire que le groupe « coûte la défense ». L'OCDE présente la convention, elle ne la déclare pas seule juste.",
        ],
      },
    ],
    sources: [
      {
        title: "Perspectives des migrations internationales 2021",
        publisher: "OCDE",
        url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2021/10/international-migration-outlook-2021_ea4f9277/da2bbd99-fr.pdf",
        date: "2021, chapitre 4, tableau 4.1",
        note: "France, nés à l'étranger, 2006-2018 : +1,02 / +0,25 / −0,85 % du PIB.",
      },
    ],
    argumentaire:
      "« L'immigration enrichit forcément la France », comme « aucun coût fiscal net », est partiellement vrai (trop absolu). OCDE, nés à l'étranger, 2006-2018 : +1,02 % du PIB, +0,25 %, puis −0,85 % selon la colonne. Le signe n'est pas unique. Né à l'étranger n'est pas l'immigré de l'Insee. Source : OCDE, 2021.",
  },
  {
    slug: "sans-immigration-plus-de-medecins",
    title: "Sans immigration, il n'y a plus de médecins, de soignants ni d'ouvriers",
    themes: ["immigration", "travail"],
    tags: ["DREES", "médecins", "diplôme"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: ["DREES, médecins en activité en France. Le diplôme étranger n'est pas la définition de l'immigré, ni celle de l'ouvrier."],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). « Plus de médecins » dépasse le fichier. DREES, 1er janvier 2025 : 237 200 médecins en activité. Le diplôme étranger y est repris à 11 %, ou 10,8 %. Ce n'est pas une naissance à l'étranger, et ce n'est pas zéro.",
    reviewed: "2026-11-15",
    summary: [
      "La page de la DREES titre 237 200 médecins en activité au 1er janvier 2025.",
      "Les reprises de son fichier placent la part à diplôme étranger à 11 % à cette date, ou à 10,8 % dans un calcul de la Mutualité sur le même fichier. Cette fiche ne moyenne pas les deux.",
      "Un diplôme passé à l'étranger comprend des personnes de nationalité française. Ce n'est pas « sans immigration, plus aucun médecin ». Les soignants et les ouvriers ne sont pas ce fichier.",
    ],
    figures: [
      { value: "237 200", label: "Médecins en activité", detail: "DREES, 1er janvier 2025. France." },
      { value: "11 %", label: "Diplôme étranger, une reprise", detail: "Attribuée au fichier DREES au 1er janvier 2025. Pas une naissance à l'étranger." },
      { value: "10,8 %", label: "Autre calcul, même fichier", detail: "Mutualité, au 1er janvier 2025. Non moyenné avec 11 %." },
    ],
    facts: [
      {
        heading: "Une minorité de diplômes, pas une disparition",
        paragraphs: [
          "La DREES compte les médecins en activité. Le titre de sa page donne 237 200 au 1er janvier 2025. Les reprises de cette page disent 11 % de diplômes étrangers. La Mutualité, sur le même fichier, calcule 10,8 %. Cette fiche ne moyenne pas les deux. L'ordre de grandeur contredit « plus aucun ».",
          "Le diplôme étranger n'est pas l'immigration. Des Français étudient hors de France. Les infirmiers et les ouvriers ont d'autres fichiers, non ouverts ici. Étendre la phrase à « plus de soignants ni d'ouvriers » dépasse la page des médecins.",
        ],
      },
    ],
    limits: [
      "11 % et 10,8 % ne sont pas moyennés. Les deux restent loin de 100 %.",
      "Cette fiche ne dit pas la part des médecins nés à l'étranger. La DREES, ici, parle du lieu du diplôme.",
      "Elle ne dit pas ce que deviendrait l'offre si les flux s'arrêtaient. Elle dit ce que le stock publié n'est pas.",
    ],
    lectures: [
      {
        label: "La lecture du stock",
        paragraphs: [
          "Elle retient 237 200 médecins, et 11 % ou 10,8 % de diplômes étrangers, sans moyenne. Pour elle, « plus de médecins » est faux pour le stock actuel.",
          "Elle ne transforme pas le diplôme étranger en une définition de l'immigré.",
        ],
      },
      {
        label: "La lecture des flux",
        paragraphs: [
          "Elle dit que la hausse récente du nombre de médecins est tirée en partie par les diplômes étrangers, et que couper le flux pèserait sur l'offre. Le stock publié ne dit pas « plus aucun ».",
          "Elle n'a pas, dans cette fiche, le chiffre des ouvriers ni des infirmiers.",
        ],
      },
    ],
    sources: [
      {
        title: "Démographie des médecins au 1er janvier 2025",
        publisher: "DREES",
        url: "https://www.drees.solidarites-sante.gouv.fr/jeux-de-donnees/250728-DATA-demographie-des-medecins",
        date: "28 juillet 2025",
        note: "237 200 médecins en activité. Les reprises de cette page disent 11 % de diplômes étrangers, après 7 % en 2012.",
      },
      {
        title: "Des médecins de plus en plus souvent formés à l'étranger",
        publisher: "Mutualité Française",
        url: "https://www.mutualite.fr/actualites/des-medecins-de-plus-en-plus-souvent-formes-a-letranger/",
        date: "27 mars 2026",
        note: "10,8 % au 1er janvier 2025. Calcul Mutualité sur le RPPS-DREES. Non moyenné avec les 11 %.",
      },
    ],
    argumentaire:
      "« Sans immigration, plus de médecins, de soignants ni d'ouvriers » est partiellement vrai (trop absolu). La DREES compte 237 200 médecins au 1er janvier 2025. Diplôme étranger : 11 % dans les reprises de cette page, 10,8 % chez la Mutualité, sans moyenne. Ce n'est pas une naissance à l'étranger, et les autres métiers ne sont pas ce fichier. Sources : DREES, Mutualité Française.",
  },
  {
    slug: "assimilation-depassee-raciste",
    title: "L'assimilation est une notion dépassée et raciste",
    themes: ["immigration"],
    tags: ["naturalisation", "code civil"],
    verdict: "partiellement-faux",
    solidity: 2,
    international: [
      "Pays-Bas (inburgering) et Danemark : exigences de langue et de connaissance de la société pour certains titres de séjour. L'intégration conditionnelle existe hors France — sans le libellé « raciste » dans ces pages officielles.",
    ],
    argumentaireCourt:
      "« Dépassée » se heurte au code. L'article 21-24, en vigueur, exige l'assimilation à la communauté française pour être naturalisé. « Raciste » n'est pas le mot de l'article.",
    reviewed: "2026-11-15",
    summary: [
      "L'article 21-24 du code civil, modifié par la loi du 26 janvier 2024 et en vigueur, dit que nul ne peut être naturalisé s'il ne justifie de son assimilation à la communauté française.",
      "Le texte vise la langue, l'histoire, la culture, la société, les droits et devoirs, et l'adhésion aux principes de la République. Il se termine par la signature d'une charte.",
      "« Dépassée » contredit un article en vigueur. « Raciste » est un jugement que l'article n'écrit pas.",
    ],
    figures: [
      { value: "En vigueur", label: "Article 21-24", detail: "Condition de naturalisation. Assimilation à la communauté française." },
      { value: "26 janv. 2024", label: "Dernière loi citée", detail: "Loi n° 2024-42, article 20. Entrée en vigueur au plus tard le 1er janvier 2026." },
      { value: "Pas ce mot", label: "« Raciste »", detail: "Absent de l'article. Le jugement n'est pas la condition légale." },
    ],
    facts: [
      {
        heading: "Le mot est encore la condition",
        paragraphs: [
          "L'article 21-24 commence ainsi : nul ne peut être naturalisé s'il ne justifie de son assimilation à la communauté française. La suite détaille la langue, l'histoire, la culture, la société, les droits et devoirs, et l'adhésion aux principes et valeurs essentiels de la République.",
          "Appeler la notion dépassée contredit le fait qu'elle est une condition en vigueur. Appeler la notion raciste ajoute un jugement moral que la phrase de l'article ne porte pas.",
        ],
      },
    ],
    limits: [
      "L'article vise la naturalisation, pas toute personne déjà française, ni tout résident.",
      "L'article 21-24-1 écarte seulement la langue, pour les réfugiés et les apatrides de plus de soixante-dix ans qui résident en France depuis quinze ans au moins. Il ne retire pas le mot assimilation de l'article 21-24.",
      "Cette fiche ne dit pas si la condition est souhaitable.",
    ],
    lectures: [
      {
        label: "La lecture du texte en vigueur",
        paragraphs: [
          "Elle retient qu'on ne peut pas être naturalisé sans justifier de cette assimilation. Pour elle, « dépassée » est faux.",
          "Elle ne trouve pas le mot « raciste » dans l'article. Elle ne l'y ajoute pas.",
        ],
      },
      {
        label: "La lecture du jugement moral",
        paragraphs: [
          "Elle juge que demander une assimilation est une assignation raciale ou culturelle. L'article parle de langue, d'histoire, de culture, de société et des principes de la République. Il ne parle pas de race.",
          "Ce jugement n'efface pas la condition écrite.",
        ],
      },
    ],
    sources: [
      {
        title: "Integration in the Netherlands / civic integration",
        publisher: "Gouvernement néerlandais / IND",
        url: "https://www.government.nl/topics/integration-in-the-netherlands",
        date: "Cadre",
      },
      {
        title: "Article 21-24 du code civil",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070721/LEGISCTA000006117612",
        date: "En vigueur, modifié par la loi du 26 janvier 2024",
        note: "Nul ne peut être naturalisé sans justifier de son assimilation à la communauté française.",
      },
    ],
    argumentaire:
      "« L'assimilation est une notion dépassée et raciste » est en partie fausse. L'article 21-24 exige encore cette assimilation pour la naturalisation : langue, histoire, culture, société, principes de la République. « Dépassée » contredit un article en vigueur. « Raciste » n'y est pas écrit. Source : Légifrance.",
  },
  {
    slug: "enfants-immigres-reussissent",
    title: "Les enfants d'immigrés réussissent aussi bien que les autres",
    themes: ["immigration", "education"],
    tags: ["descendants", "diplôme", "chômage"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: ["Insee, France, 2021. Deux objets : le diplôme des 30-64 ans, puis l'emploi à la sortie des études. Pas une moyenne des pays."],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). « Aussi bien » dépend de l'objet. Insee, 2021 : 38 % des descendants de 30 à 64 ans ont un diplôme du supérieur, contre 41 %. À la sortie des études, le chômage est de 17 % contre 11 %.",
    reviewed: "2026-11-15",
    summary: [
      "Pour les 30-64 ans en 2021, 38 % des descendants d'immigrés ont un diplôme du supérieur, contre 41 % des personnes sans ascendance migratoire.",
      "À la sortie des études, le taux de chômage des descendants est de 17 %, contre 11 %. L'écart reste à diplôme donné, et il est plus fort chez les plus diplômés : 12 % contre 6 %.",
      "L'origine des parents change le résultat. « Aussi bien » efface ces écarts.",
    ],
    figures: [
      { value: "38 %", label: "Diplôme du supérieur", detail: "Descendants, 30-64 ans, 2021. 41 % sans ascendance migratoire." },
      { value: "17 %", label: "Chômage à la sortie", detail: "Descendants sortis depuis un à dix ans. 11 % sans ascendance migratoire." },
      { value: "12 % contre 6 %", label: "Chez les bac+2 ou plus", detail: "Même sortie d'études. Le diplôme ne ferme pas l'écart de chômage." },
    ],
    facts: [
      {
        heading: "Proche sur le diplôme, écarté sur l'emploi",
        paragraphs: [
          "L'Insee écrit que les niveaux de diplôme des descendants sont très proches de ceux des personnes sans ascendance migratoire : 38 % contre 41 % pour le supérieur, entre 30 et 64 ans. Les descendants d'immigrés de Turquie, du Moyen-Orient ou du Maghreb sont moins souvent diplômés du supérieur. D'autres origines le sont davantage.",
          "Sur l'emploi, le même millésime donne 17 % de chômage chez les sortants descendants, contre 11 %. Parmi les bac+2 ou plus, 12 % contre 6 %. « Aussi bien » tient mieux pour une moyenne de diplômes que pour l'accès à l'emploi, et il ne tient pas pour chaque origine.",
        ],
      },
    ],
    limits: [
      "30-64 ans n'est pas la génération qui sort aujourd'hui de l'école. Les sortants sont un autre champ.",
      "Descendant d'immigrés n'est pas étranger, ni musulman.",
      "Un écart de chômage n'est pas, à lui seul, une cause.",
    ],
    lectures: [
      {
        label: "La lecture du diplôme moyen",
        paragraphs: [
          "Elle retient 38 % contre 41 %. Pour elle, dire « aussi bien » est proche, sur ce seul objet et en moyenne.",
          "Elle ne peut pas étendre cette proximité à chaque origine, ni au chômage.",
        ],
      },
      {
        label: "La lecture de l'emploi et de l'origine",
        paragraphs: [
          "Elle retient 17 % contre 11 %, et 12 % contre 6 % chez les plus diplômés. Pour elle, « aussi bien » est trop large.",
          "Elle ne peut pas transformer l'écart en une seule cause.",
        ],
      },
    ],
    sources: [
      {
        title: "Niveau de diplôme des immigrés et descendants d'immigrés",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/6793262",
        date: "2021",
        note: "30-64 ans : 38 % de diplômés du supérieur chez les descendants, 41 % sans ascendance migratoire.",
      },
      {
        title: "Insertion professionnelle des descendants d'immigrés",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/6793264?sommaire=6793391",
        date: "2021",
        note: "Chômage des sortants : 17 % contre 11 %. Bac+2 ou plus : 12 % contre 6 %.",
      },
      {
        title: "PISA 2022 — note France (élèves immigrés)",
        publisher: "OCDE",
        url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/11/pisa-2022-results-volume-i-and-ii-country-notes_2fca04b9/france_d1a5bb8b/8008535b-en.pdf",
        date: "2022 / publié 2023",
        note: "Écart maths −51 pts / lecture −52 pts (immigrés vs non) ; ≈ −17 / −16 après ESCS.",
      },
      {
        title: "PISA 2022 vol. I — immigrant background",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/pisa-2022-results-volume-i_53f23881-en/full-report/immigrant-background-and-student-performance_f469d45e.html",
        date: "2023",
        note: "Cadre comparatif ; ≠ diplôme 30–64 ans Insee.",
      },
    ],
    argumentaire:
      "« Les enfants d'immigrés réussissent aussi bien que les autres » est partiellement vrai (trop absolu). Insee, 2021 : 38 % des descendants de 30 à 64 ans ont un diplôme du supérieur, contre 41 %. À la sortie des études, le chômage est de 17 % contre 11 %, et de 12 % contre 6 % chez les plus diplômés. L'origine change encore le résultat. Sources : Insee.",
  },
  {
    slug: "france-toujours-terre-immigration",
    title: "La France a toujours été une terre d'immigration, donc c'est normal",
    themes: ["immigration"],
    tags: ["immigrés", "histoire"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "OCDE / ONU DESA : la part de population née à l'étranger varie fortement selon les pays. Un niveau de stock décrit une trajectoire — pas un verdict de « normalité » permanente pour la France.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). « Toujours » dépasse la série. Insee : 5,0 % d'immigrés en 1946, 11,2 % en 2024, série publiée depuis 1911. « Donc c'est normal » est un choix, pas un résultat du compte.",
    reviewed: "2026-11-15",
    summary: [
      "L'Insee publie une part d'immigrés qui part de 1911 dans la série citée. En 1946 elle est de 5,0 %. En 2024, provisoire, hors Mayotte, elle est de 11,2 %.",
      "« Toujours » dit une permanence plus longue que cette série, et une stabilité que la hausse contredit.",
      "« Donc c'est normal » tire un devoir d'un compte. Le compte ne le dit pas.",
    ],
    figures: [
      { value: "1911", label: "Début de la série citée", detail: "L'Insee fait partir la courbe publiée de cette date. Pas de l'an mil." },
      { value: "5,0 %", label: "1946", detail: "Part d'immigrés. Le point bas de l'après-guerre dans cette série." },
      { value: "11,2 %", label: "2024", detail: "Provisoire, hors Mayotte. Plus du double de 1946." },
    ],
    facts: [
      {
        heading: "Une série longue, pas une éternité",
        paragraphs: [
          "La page « Immigrés et descendants d'immigrés » donne 11,2 % d'immigrés en 2024 et fait voir une série depuis 1911, avec 5,0 % en 1946. La part a varié. Elle a monté. « Toujours » et « la même chose » ne décrivent pas ces deux points.",
          "« Donc c'est normal » ajoute un jugement. Une part peut être ancienne sans dicter ce qu'il faut en faire.",
        ],
      },
    ],
    limits: [
      "Immigré n'est pas étranger, ni descendant. Les descendants sont un autre champ : 12 % en logement ordinaire, dans la même publication.",
      "Le champ change en 1990, de la métropole à la France hors Mayotte. Les points viennent de la série publiée, avec cette note.",
      "11,2 % est 2024, hors Mayotte. L'autre page de l'Insee donne 11,6 % en 2025, France, Mayotte comprise. Ce n'est pas le même champ, et ce n'est pas une moyenne.",
      "Cette fiche ne dit pas si la part de 2024 est souhaitable.",
    ],
    lectures: [
      {
        label: "La lecture de la présence ancienne",
        paragraphs: [
          "Elle retient qu'une part d'immigrés est mesurée depuis plus d'un siècle. Pour elle, l'immigration n'est pas un fait apparu hier.",
          "Elle ne peut pas transformer 1911 en « toujours », ni 5 % en 11 %.",
        ],
      },
      {
        label: "La lecture du niveau et du choix",
        paragraphs: [
          "Elle retient le passage de 5,0 % à 11,2 %, et le fait que « normal » n'est pas une ligne du tableau. Pour elle, l'ancienneté ne ferme pas le débat sur le niveau.",
          "Elle ne peut pas dire que la série commence en 1946. Le point de 1946 est dans une série plus longue.",
        ],
      },
    ],
    sources: [
      {
        title: "International Migration Outlook / International Migrant Stock",
        publisher: "OCDE / ONU DESA",
        url: "https://www.oecd.org/en/publications/international-migration-outlook_1999124x.html",
        date: "Série",
      },
      {
        title: "Immigrés et descendants d'immigrés",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8612512",
        date: "Paru le 18 novembre 2025",
        note: "11,2 % d'immigrés en 2024, provisoire, hors Mayotte. 5,0 % en 1946. Série depuis 1911.",
      },
    ],
    argumentaire:
      "« La France a toujours été une terre d'immigration, donc c'est normal » est partiellement vrai (trop absolu). L'Insee compte 5,0 % d'immigrés en 1946 et 11,2 % en 2024, dans une série publiée depuis 1911. « Toujours » dépasse cette série. « Normal » est un choix. Source : Insee.",
  },
  {
    slug: "parler-immigration-jeu",
    title: "Parler d'immigration, c'est faire le jeu d'un camp",
    themes: ["immigration", "societe"],
    tags: ["débat", "Insee"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Eurostat / OCDE publient des séries ouvertes sur asile et migration. Commenter ces comptes fait partie du débat statistique public — pas d'un « jeu » de camp nommé dans les préfaces.",
    ],
    argumentaireCourt:
      "« Faire le jeu » est une intention. L'article 11 protège la libre communication. L'Insee publie la part d'immigrés. Ni l'un ni l'autre ne dit à qui profite le fait d'en parler.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase dit qu'énoncer le sujet sert un camp. Aucune page ouverte ne mesure cet effet.",
      "L'article 11 protège la communication des opinions, hors les abus que la loi détermine.",
      "L'Insee publie lui-même la série des immigrés. Parler du compte est aussi ce que fait la statistique publique.",
    ],
    figures: [
      { value: "Article 11", label: "Parler", detail: "Libre communication. L'abus est renvoyé à la loi." },
      { value: "11,2 %", label: "Un compte public", detail: "Part d'immigrés en 2024. L'Insee la publie. Ce n'est pas un mot d'ordre." },
    ],
    facts: [
      {
        heading: "Un effet qui n'est pas dans les textes",
        paragraphs: [
          "Dire que parler d'un sujet sert un camp suppose de mesurer un profit électoral ou moral. Ni la Déclaration, ni la page de l'Insee ne le mesurent.",
          "L'Insee compte 11,2 % d'immigrés en 2024. Citer ce nombre n'est pas, dans la page, un soutien à un parti. Taire le nombre n'est pas non plus une obligation écrite.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas que tout propos sur l'immigration est licite. La loi de 1881 vise des provocations et des injures.",
      "Elle ne nomme pas le camp de la phrase, et elle ne dit pas qui gagne une élection.",
      "11,2 % est un stock. Il ne dit pas s'il faut en parler.",
    ],
    lectures: [
      {
        label: "La lecture de l'effet politique",
        paragraphs: [
          "Elle juge que le sujet, une fois dit, renforce le camp nommé dans la phrase. Aucune page ouverte ne compte cet effet.",
        ],
      },
      {
        label: "La lecture du compte public",
        paragraphs: [
          "Elle retient que l'Insee publie la série et que l'article 11 protège d'en parler. Pour elle, citer un compte officiel n'est pas un ralliement.",
          "Elle ne peut pas dire que chaque propos est mesuré, ni qu'aucun propos n'est illicite.",
        ],
      },
    ],
    sources: [
      {
        title: "Migration and asylum / International Migration Outlook",
        publisher: "Eurostat / OCDE",
        url: "https://ec.europa.eu/eurostat/web/migration-asylum",
        date: "Cadre",
      },
      {
        title: "Déclaration de 1789",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789",
        date: "26 août 1789",
        note: "Article 11 : libre communication, abus dans les cas déterminés par la loi.",
      },
      {
        title: "Immigrés et descendants d'immigrés",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8612512",
        date: "Paru le 18 novembre 2025",
        note: "11,2 % d'immigrés en 2024. Série publiée par la statistique publique.",
      },
    ],
    argumentaire:
      "« Parler d'immigration, c'est faire le jeu d'un camp » est un jugement. L'article 11 protège la libre communication. L'Insee publie 11,2 % d'immigrés en 2024. Ni l'un ni l'autre ne mesure à qui profite le fait d'en parler. Sources : Conseil constitutionnel, Insee.",
  },
  {
    slug: "medias-tous-de-droite",
    title: "Tous les médias sont de droite et appartiennent à des milliardaires",
    themes: ["societe"],
    tags: ["médias", "Arcom", "service public"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "Ofcom / Eurobaromètre : coexistence public/privé et confiance média mesurée. Aucune livraison ne classe « tous les médias » dans un camp politique unique.",
    ],
    argumentaireCourt:
      "« Tous » dépasse le paysage. L'Arcom suit le service public et des éditeurs privés, avec des règles de pluralisme. Elle ne classe pas les propriétaires dans un camp.",
    reviewed: "2026-11-15",
    summary: [
      "L'Arcom veille au pluralisme de radios et de télévisions, publiques et privées. Son rapport 2025 cite France Télévisions, Radio France, et aussi des groupes privés.",
      "« Tous » et « de droite » ne sont pas des catégories de ces relevés. Le service public n'est pas un titre détenu par un actionnaire.",
    ],
    figures: [
      { value: "Public et privé", label: "Les éditeurs suivis", detail: "Le rapport 2025 nomme le service public et des groupes privés. Pas un seul propriétaire." },
      { value: "Pas une étiquette", label: "Le camp du propriétaire", detail: "L'Arcom mesure des temps de parole. Elle ne classe pas le capital." },
    ],
    facts: [
      {
        heading: "Un paysage, pas un seul propriétaire",
        paragraphs: [
          "Le rapport d'activité 2025 de l'Arcom dit qu'elle a auditionné, pour le pluralisme, le groupe Canal+, Europe 1, France Télévisions, M6 et RTL, Radio France, RMC-BFM et TF1. La liste elle-même contredit « tous appartiennent à un seul type de propriétaire ».",
          "Les temps de parole sont publiés. Ils ne portent pas l'étiquette politique du détenteur du capital. « De droite » et « d'un camp » sont des classements que ces relevés ne font pas.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas qui possède chaque titre de presse écrite. Ce n'est pas le rapport audiovisuel.",
      "Elle ne dit pas que la concentration est nulle.",
      "Une chaîne sanctionnée est une autre fiche. Une amende n'est pas la carte des propriétaires.",
    ],
    lectures: [
      {
        label: "La lecture de la concentration",
        paragraphs: [
          "Elle retient que plusieurs chaînes privées ont des actionnaires identifiés, et elle en fait un camp unique. La liste de l'Arcom montre aussi le service public et plusieurs groupes.",
          "Elle n'a pas, dans ce rapport, l'étiquette politique de chaque détenteur.",
        ],
      },
      {
        label: "La lecture de la liste",
        paragraphs: [
          "Elle retient que l'Arcom suit des éditeurs publics et privés distincts. Pour elle, « tous » est trop large, et le camp du propriétaire n'est pas la colonne publiée.",
          "Elle ne peut pas dire qu'aucun groupe privé n'est concentré.",
        ],
      },
    ],
    sources: [
      {
        title: "Broadcast standards / Eurobaromètre 102",
        publisher: "Ofcom / Commission européenne",
        url: "https://www.ofcom.org.uk/tv-radio-and-on-demand/broadcast-standards",
        date: "Cadre",
      },
      {
        title: "Rapport d'activité 2025",
        publisher: "Arcom",
        url: "https://www.arcom.fr/sites/default/files/2026-07/Arcom-rapport-annuel-2025.pdf_0.pdf",
        date: "2025",
        note: "Éditeurs auditionnés sur le pluralisme : Canal+, Europe 1, France Télévisions, M6, RTL, Radio France, RMC-BFM, TF1.",
      },
    ],
    argumentaire:
      "« Tous les médias sont de droite et appartiennent à des milliardaires » est trop catégorique. L'Arcom, en 2025, suit ensemble le service public et plusieurs groupes privés. Elle publie des temps de parole. Elle ne classe pas les propriétaires dans un camp. Source : Arcom.",
  },
  {
    slug: "bollore-controle-tout",
    title: "Bolloré contrôle tous les médias et impose sa propagande",
    themes: ["societe"],
    tags: ["médias", "CNews"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Ofcom (Royaume-Uni) et Commission européenne : pluralité / liberté des médias et règles de propriété. Cadre de concentration — pas « un actionnaire = tous les médias », et pas un transplant Arcom.",
    ],
    argumentaireCourt:
      "« Tous les médias » et « propagande » ne sont pas mesurés ici. L'Arcom suit plusieurs groupes, pas un seul. Une chaîne sanctionnée n'est pas l'ensemble du paysage.",
    reviewed: "2026-11-15",
    summary: [
      "« Contrôle tout » est une part. Aucune part d'audience de l'ensemble des médias n'est ouverte dans cette fiche.",
      "Le rapport 2025 de l'Arcom nomme plusieurs éditeurs. Une autre fiche tient les sanctions visant une chaîne. Une amende n'est pas le mot propagande, et une chaîne n'est pas tous les médias.",
    ],
    figures: [
      { value: "Plusieurs", label: "Éditeurs suivis", detail: "Service public et groupes privés. Pas un seul nom dans la liste." },
      { value: "Pas ouvert", label: "La part d'audience", detail: "« Tout » supposerait 100 %. Ce 100 % n'est pas ici." },
    ],
    facts: [
      {
        heading: "Un nom, pas la carte",
        paragraphs: [
          "La phrase attribue l'ensemble des médias à une personne et qualifie le contenu de propagande. Le rapport de l'Arcom liste des éditeurs distincts. Il ne calcule pas la part d'un actionnaire dans toute l'audience.",
          "Des décisions visent des séquences d'une chaîne. Elles constatent des manquements. Elles ne disent pas que cette chaîne est tous les médias, ni que le mot propagande est leur qualification.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas qui détient quelle société. Elle dit que « tout » n'est pas le rapport ouvert.",
      "Elle ne reprend pas l'amende d'une autre fiche comme une preuve sur l'ensemble des titres.",
      "« Propagande » n'est pas une catégorie de l'Arcom dans les pages lues.",
    ],
    lectures: [
      {
        label: "La lecture du groupe",
        paragraphs: [
          "Elle retient que des chaînes et des radios sont rattachées à un même actionnaire, et elle étend ce rattachement à l'ensemble. L'extension n'est pas dans la liste de l'Arcom.",
        ],
      },
      {
        label: "La lecture de la liste",
        paragraphs: [
          "Elle retient plusieurs éditeurs, publics et privés. Pour elle, « tous » et « propagande » dépassent ce qui est publié.",
          "Elle ne nie pas qu'un actionnaire détienne plusieurs titres. Elle refuse le tout.",
        ],
      },
    ],
    sources: [
      {
        title: "Review of the Media Ownership Rules 2024",
        publisher: "Ofcom",
        url: "https://www.ofcom.org.uk/media-use-and-attitudes/media-plurality/report-to-the-secretary-of-state-on-the-media-ownership-rules-the-under-section-391-of-the-communications-act",
        date: "2024",
        note: "Pluralité et règles de propriété. Pas « un seul = tous les médias ».",
      },

      {
        title: "Rapport d'activité 2025",
        publisher: "Arcom",
        url: "https://www.arcom.fr/sites/default/files/2026-07/Arcom-rapport-annuel-2025.pdf_0.pdf",
        date: "2025",
        note: "Plusieurs éditeurs sont suivis. Pas une part d'audience d'un seul actionnaire.",
      },
    ],
    argumentaire:
      "« Bolloré contrôle tous les médias et impose sa propagande » n'est pas établi ici. L'Arcom suit plusieurs éditeurs, publics et privés. Elle ne publie pas une part de 100 %, ni le mot propagande. Source : Arcom.",
  },
  {
    slug: "service-public-entierement-gauche",
    title: "Le service public est entièrement de gauche et n'est pas neutre",
    themes: ["societe"],
    tags: ["Arcom", "France Télévisions", "Radio France"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "BBC Charter / Ofcom : impartialité due pour le service public, avec sanctions possibles. Le cadre ne conclut pas qu'une antenne est « entièrement » d'un camp — même logique que les relevés Arcom.",
    ],
    argumentaireCourt:
      "« Entièrement » dépasse les relevés. En 2025, l'Arcom met en garde France Culture, France 2 et France 5 pour des déséquilibres. Elle ne conclut pas qu'une antenne est entièrement d'un camp.",
    reviewed: "2026-11-15",
    summary: [
      "L'Arcom publie les temps de parole et peut adresser des observations quand l'équilibre manque.",
      "Son rapport 2025 dit être intervenue auprès de France Culture à trois reprises, de France 2 et de France 5, et aussi de Sud Radio. Radio France s'est engagé à corriger des déséquilibres.",
      "Ces mises en garde constatent des écarts. Elles n'écrivent pas « entièrement de gauche ».",
    ],
    figures: [
      { value: "3 fois", label: "France Culture, 2025", detail: "Mises en garde de l'Arcom pour des manquements à l'équité. Pas une étiquette unique." },
      { value: "France 2 et 5", label: "Même exercice", detail: "Citée avec Sud Radio. Le rapport demande des ajustements." },
      { value: "Pas le mot", label: "« Entièrement »", detail: "Un déséquilibre corrigé n'est pas une antenne d'un seul camp." },
    ],
    facts: [
      {
        heading: "Des déséquilibres, pas une identité",
        paragraphs: [
          "Le rapport 2025 écrit que, hors élection, l'Arcom examine les temps de parole selon la délibération du 22 novembre 2017. Quand un déséquilibre peut contrevenir à l'équité, elle demande des ajustements. En 2025, elle est intervenue six fois : France Culture trois fois, Sud Radio, France 2 et France 5.",
          "Radio France a été entendu et s'est engagé à corriger. Corriger un déséquilibre suppose qu'il a été vu. Cela ne donne pas la part de chaque camp, et cela n'écrit pas que le service public est entièrement de l'un d'eux, ni qu'il est neutre au sens d'une absence de tout écart.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne recopie pas les minutes de chaque parti. Elles sont sur le site de l'Arcom, mois par mois. Les citer sans le tableau inventerait la part.",
      "« De gauche » n'est pas la catégorie écrite dans le passage lu.",
      "Une mise en garde n'est pas une preuve que chaque émission penche du même côté.",
    ],
    lectures: [
      {
        label: "La lecture des mises en garde",
        paragraphs: [
          "Elle retient que France Culture, France 2 et France 5 ont été rappelés à l'équité. Pour elle, le service public n'est pas un miroir sans écart.",
          "Elle ne peut pas traduire ces rappels en « entièrement de gauche ». Le rapport ne donne pas cette traduction.",
        ],
      },
      {
        label: "La lecture du correctif",
        paragraphs: [
          "Elle retient que les écarts sont relevés, publiés, et que Radio France s'engage à les corriger. Pour elle, le dispositif contredit « entièrement » et « n'est pas neutre » comme état permanent.",
          "Elle ne peut pas dire qu'aucun déséquilibre n'a été vu en 2025.",
        ],
      },
    ],
    sources: [
      {
        title: "Broadcast Code / BBC Charter",
        publisher: "Ofcom / BBC",
        url: "https://www.ofcom.org.uk/tv-radio-and-on-demand/broadcast-standards/broadcast-code",
        date: "Cadre",
      },
      {
        title: "Rapport d'activité 2025",
        publisher: "Arcom",
        url: "https://www.arcom.fr/sites/default/files/2026-07/Arcom-rapport-annuel-2025.pdf_0.pdf",
        date: "2025",
        note: "Mises en garde : France Culture trois fois, Sud Radio, France 2, France 5. Radio France s'engage à corriger.",
      },
    ],
    argumentaire:
      "« Le service public est entièrement de gauche et n'est pas neutre » est trop catégorique. En 2025, l'Arcom met en garde France Culture, France 2 et France 5 pour des déséquilibres de temps de parole. Elle ne conclut pas qu'une antenne est entièrement d'un camp. Source : Arcom.",
  },
  {
    slug: "medias-service-du-capital",
    title: "Les médias dominants sont au service du capital",
    themes: ["societe", "economie"],
    tags: ["médias", "intention"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Eurobaromètre / stratégie numérique UE : confiance et pluralisme sont des objets mesurés ou régulés. « Au service du capital » comme fonction n'est pas une question officielle.",
    ],
    argumentaireCourt:
      "« Au service du capital » est une intention. L'Arcom publie des temps de parole et une liste d'éditeurs. Elle ne dit pas pour qui ces éditeurs travaillent.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase dit une fonction : les médias dominants serviraient le capital. Aucune page ouverte ne mesure cette fonction.",
      "L'Arcom liste des éditeurs publics et privés et suit leur pluralisme. La propriété n'y est pas transformée en mission.",
    ],
    figures: [
      { value: "Une intention", label: "« Au service de »", detail: "Pas une colonne du rapport de l'Arcom." },
      { value: "Une liste", label: "Les éditeurs", detail: "Publics et privés. La liste ne dit pas leur mission." },
    ],
    facts: [
      {
        heading: "La mission n'est pas dans le relevé",
        paragraphs: [
          "Dire qu'un média sert le capital suppose un but. Le rapport de l'Arcom constate des équilibres ou des déséquilibres de parole. Il ne dit pas au service de qui le programme est fait.",
          "Qu'un éditeur ait des actionnaires est une autre phrase, tenue à côté. Elle ne devient pas, seule, la preuve d'une mission.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dresse pas la carte des actionnaires.",
      "Elle ne dit pas que les rédactions sont sans contrainte.",
      "« Dominants » n'a pas de seuil dans les pages lues.",
    ],
    lectures: [
      {
        label: "La lecture de la propriété",
        paragraphs: [
          "Elle passe de l'actionnaire au contenu, et elle appelle cela un service rendu au capital. Le rapport ne fait pas ce passage.",
        ],
      },
      {
        label: "La lecture du relevé",
        paragraphs: [
          "Elle s'arrête aux temps de parole et à la liste des éditeurs. Pour elle, la mission prêtée aux médias n'est pas publiée.",
          "Elle ne nie pas que des titres ont des propriétaires.",
        ],
      },
    ],
    sources: [
      {
        title: "Eurobaromètre 102 / Media freedom",
        publisher: "Commission européenne",
        url: "https://europa.eu/eurobarometer/surveys/detail/3215",
        date: "2024",
      },
      {
        title: "Rapport d'activité 2025",
        publisher: "Arcom",
        url: "https://www.arcom.fr/sites/default/files/2026-07/Arcom-rapport-annuel-2025.pdf_0.pdf",
        date: "2025",
        note: "Pluralisme et temps de parole. Pas une mission attribuée au capital.",
      },
    ],
    argumentaire:
      "« Les médias dominants sont au service du capital » est un jugement. L'Arcom liste des éditeurs et suit leurs temps de parole. Elle ne dit pas pour qui ils travaillent. Les deux lectures restent ouvertes. Source : Arcom.",
  },
  {
    slug: "patriarcat-toutes-inegalites",
    title: "Le patriarcat explique toutes les inégalités",
    themes: ["societe", "travail"],
    tags: ["inégalités", "cause"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Eurostat / ONU Femmes : écarts femmes–hommes publiés domaine par domaine (salaires, emploi, diplômes). Aucune série n'intitule « le patriarcat explique toutes les inégalités ».",
    ],
    argumentaireCourt:
      "« Toutes » et « explique » font d'un mot la cause unique. Aucune série ouverte ne nomme le patriarcat comme la variable qui rend compte de chaque écart.",
    reviewed: "2026-11-15",
    summary: [
      "Des écarts entre femmes et hommes sont publiés ailleurs : salaires, diplômes, emploi. Chacun a son périmètre.",
      "Aucun de ces comptes n'est intitulé patriarcat, et aucun ne dit qu'une seule cause explique tous les écarts, dans tous les domaines.",
    ],
    figures: [
      { value: "Toutes", label: "Le quantificateur", detail: "Un seul mot pour chaque écart. Aucune page ne le vérifie." },
      { value: "Une cause", label: "« Explique »", detail: "Un lien. Les écarts publiés ne portent pas ce nom de cause." },
    ],
    facts: [
      {
        heading: "Des écarts, pas une cause unique",
        paragraphs: [
          "Une inégalité peut être un écart de salaire, de diplôme, de temps de travail, d'espérance de vie. Ces objets ne vont pas tous dans le même sens. Cette fiche ne les additionne pas en une cause.",
          "Appeler patriarcat la cause de toutes suppose que le mot soit la variable d'un modèle. Les pages ouvertes ne font pas ce modèle.",
        ],
      },
    ],
    limits: [
      "Les fiches sur l'écart de salaire restent à part. Leurs chiffres ne sont pas recopiés ici.",
      "Cette fiche ne dit pas que les écarts sont nuls.",
      "Elle ne dit pas qu'aucune norme sociale n'existe.",
    ],
    lectures: [
      {
        label: "La lecture de la cause unique",
        paragraphs: [
          "Elle range chaque écart entre femmes et hommes sous un même régime. Aucune série ouverte ne fait cette addition.",
        ],
      },
      {
        label: "La lecture domaine par domaine",
        paragraphs: [
          "Elle demande l'objet, l'année et le sens de l'écart. Pour elle, « toutes » et « explique » dépassent ces objets.",
          "Elle ne nie pas les écarts publiés ailleurs.",
        ],
      },
    ],
    sources: [
      {
        title: "Gender statistics",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Gender_statistics",
        date: "Série",
      },
      {
        title: "Constitution du 4 octobre 1958",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
        date: "Texte en vigueur",
        note: "Égalité devant la loi, sans que l'article nomme une cause unique des écarts observés.",
      },
    ],
    argumentaire:
      "« Le patriarcat explique toutes les inégalités » est un jugement. Des écarts existent dans d'autres fiches. Aucune série ouverte ne nomme ce mot comme la cause de chacun d'eux. Les deux lectures restent ouvertes. Source : Conseil constitutionnel.",
  },
  {
    slug: "genre-construction-sociale",
    title: "Le genre est purement une construction sociale",
    themes: ["societe"],
    tags: ["état civil", "sexe"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "OMS : distingue sexe (caractéristiques biologiques) et genre (rôles sociaux). « Purement » construction sociale n'est pas le libellé — la biologie n'est pas effacée.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). « Purement » dépasse l'état civil. Le sexe y est une mention. Une personne majeure peut en demander le changement, sans opération. Le registre ne dit pas que la mention est seulement sociale, ni seulement biologique.",
    reviewed: "2026-11-15",
    summary: [
      "Service-public décrit la modification de la mention du sexe : il faut démontrer, par une réunion suffisante de faits, que la mention ne correspond pas au sexe dans lequel la personne se présente et est connue.",
      "La demande est ouverte aux majeurs et aux mineurs émancipés. L'absence de traitement médical, d'opération ou de stérilisation ne peut pas motiver le rejet.",
      "« Purement une construction sociale » efface la mention inscrite, et « purement biologique » effacerait la procédure qui permet de la changer. Le texte tient les deux bords sans choisir l'adverbe.",
    ],
    figures: [
      { value: "Une mention", label: "Le sexe à l'état civil", detail: "Il est inscrit. La procédure sert à le modifier, pas à dire qu'il n'existe pas." },
      { value: "Majeur", label: "Qui peut demander", detail: "Ou mineur émancipé. Pas l'enfant au titre de cette page." },
      { value: "Sans opération", label: "Ce qui n'est pas exigé", detail: "Ni traitement, ni chirurgie, ni stérilisation comme condition du changement de mention." },
    ],
    facts: [
      {
        heading: "Une mention, et une voie pour la changer",
        paragraphs: [
          "La page officielle explique comment faire modifier la mention du sexe quand elle ne correspond pas à celui dans lequel la personne se présente et est connue. La preuve est une réunion de faits : se présenter ainsi, être connu ainsi, avoir changé de prénom. Le registre part donc d'une mention, et il prévoit de la modifier sur des faits de présentation.",
          "« Purement » sociale dirait que la mention de départ n'a pas d'autre consistance. « Purement » biologique dirait que la présentation ne peut pas la changer. La page ne choisit aucun des deux adverbes.",
        ],
      },
    ],
    limits: [
      "Cette page vise la mention à l'état civil. Elle n'est pas un traité de biologie.",
      "Le mineur non émancipé n'est pas le demandeur de cette procédure. Une autre fiche tient l'avis médical sur les enfants.",
      "Cette fiche ne dit pas ce qu'est le genre dans une discipline.",
    ],
    lectures: [
      {
        label: "La lecture de la présentation",
        paragraphs: [
          "Elle retient que le changement repose sur la façon de se présenter et d'être connu, sans opération. Pour elle, la mention suit une vie sociale.",
          "Elle ne peut pas ajouter « purement » : la mention existe avant la demande.",
        ],
      },
      {
        label: "La lecture de la mention inscrite",
        paragraphs: [
          "Elle retient qu'un sexe est inscrit, et que le changer est une procédure, pas une absence de mention. Pour elle, « purement social » dépasse la page.",
          "Elle ne peut pas dire que l'opération est exigée. La page dit le contraire.",
        ],
      },
    ],
    sources: [
      {
        title: "Gender — health topic",
        publisher: "OMS",
        url: "https://www.who.int/health-topics/gender",
        date: "Cadre",
      },
      {
        title: "Modification de la mention du sexe à l'état civil",
        publisher: "Service-public",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34826",
        date: "Page consultée en 2026",
        note: "Réunion de faits. Majeur ou mineur émancipé. Pas d'exigence d'opération ou de stérilisation.",
      },
    ],
    argumentaire:
      "« Le genre est purement une construction sociale » est partiellement vrai (trop absolu). L'état civil inscrit un sexe. Une personne majeure peut en demander le changement en montrant comment elle se présente et est connue, sans opération. La page ne dit ni « purement social », ni « purement biologique ». Source : service-public.",
  },
  {
    slug: "enfants-trans-sans-reserve",
    title: "Un enfant trans doit être suivi sans réserve",
    themes: ["societe"],
    tags: ["transidentité", "mineurs"],
    verdict: "trop-categorique",
    solidity: 3,
    international: ["Avis français du 25 février 2022. La décision d'un hôpital suédois, citée par l'avis, est étrangère et n'est pas une règle française."],
    argumentaireCourt:
      "« Sans réserve » dépasse l'avis. Le 25 février 2022, l'Académie demande une grande prudence, un suivi long, puis une décision prudente. Vote : 59 pour, 20 contre, 13 abstentions.",
    reviewed: "2026-11-15",
    summary: [
      "« On doit » est un choix. « Sans réserve » est une absence de condition.",
      "Le communiqué du 25 février 2022, adopté par 59 voix pour, 20 contre et 13 abstentions, appelle une grande prudence médicale chez l'enfant et l'adolescent.",
      "Il recommande un accompagnement psychologique aussi long que possible, puis, si la demande persiste, une décision prudente sur les bloqueurs ou les hormones, en réunion pluridisciplinaire. Il écrit qu'aucun test ne distingue une dysphorie durable d'une dysphorie passagère.",
    ],
    figures: [
      { value: "59 / 20 / 13", label: "Le vote", detail: "Pour, contre, abstentions, le 25 février 2022. L'avis lui-même n'est pas unanime." },
      { value: "Prudence", label: "Le mot de l'avis", detail: "Grande prudence chez l'enfant et l'adolescent. Pas « sans réserve »." },
      { value: "Pas de test", label: "Ce que l'avis écrit", detail: "Aucun test ne sépare, selon lui, une dysphorie durable d'une dysphorie d'adolescence." },
    ],
    facts: [
      {
        heading: "Des réserves écrites",
        paragraphs: [
          "L'Académie écrit qu'une grande prudence s'impose, à cause de la vulnérabilité des enfants et des adolescents et des effets indésirables de certaines thérapeutiques. Elle cite des effets sur la croissance, l'os, la fertilité, les émotions et l'intellect. Elle rappelle le caractère irréversible de certaines chirurgies.",
          "Ses recommandations commencent par un accompagnement psychologique aussi long que possible, de l'enfant et des parents. La décision médicale, si la demande persiste, doit être prudente. « Sans réserve » est le contraire de ces phrases. « On doit » reste un choix que l'avis ne transforme pas en obligation légale.",
        ],
      },
    ],
    limits: [
      "L'avis n'est pas une loi, ni une interdiction des soins. Il est une recommandation votée, avec des voix contre.",
      "L'hôpital Karolinska, cité dans l'avis, est une décision suédoise. Elle n'est pas la règle française.",
      "La modification de la mention du sexe à l'état civil, pour les majeurs, est une autre fiche.",
    ],
    lectures: [
      {
        label: "La lecture de l'accompagnement",
        paragraphs: [
          "Elle retient que l'avis demande de prendre au sérieux la détresse et d'accompagner. Pour elle, laisser sans soin n'est pas le texte.",
          "Elle ne peut pas effacer les mots prudence, durée et effets indésirables.",
        ],
      },
      {
        label: "La lecture des réserves",
        paragraphs: [
          "Elle retient la prudence, l'absence de test, le vote divisé et les effets écrits. Pour elle, « sans réserve » contredit le communiqué.",
          "Elle ne peut pas transformer l'avis en une interdiction.",
        ],
      },
    ],
    sources: [
      {
        title: "La médecine face à la transidentité de genre chez les enfants et les adolescents",
        publisher: "Académie nationale de médecine",
        url: "https://www.academie-medecine.fr/la-medecine-face-a-la-transidentite-de-genre-chez-les-enfants-et-les-adolescents/",
        date: "25 février 2022",
        note: "59 pour, 20 contre, 13 abstentions. Grande prudence. Suivi psychologique long. Décision médicale prudente.",
      },
    ],
    argumentaire:
      "« Un enfant trans doit être suivi sans réserve » est trop catégorique. Le 25 février 2022, l'Académie de médecine vote un avis de grande prudence : suivi psychologique long, puis décision prudente. Le vote est de 59 pour, 20 contre et 13 abstentions. « Sans réserve » n'est pas ce texte. « On doit » reste un choix. Source : Académie nationale de médecine.",
  },
  {
    slug: "ecriture-inclusive-progres",
    title: "L'écriture inclusive est un progrès",
    themes: ["education", "societe"],
    tags: ["écriture", "Journal officiel"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Canada / Québec : guides officiels de rédaction épicène ou inclusive pour l'administration. Cadre de style — pas un indicateur prouvant un « progrès » sociétal mesurable.",
    ],
    argumentaireCourt:
      "« Progrès » est un jugement. La circulaire du 21 novembre 2017 demande de ne pas utiliser l'écriture inclusive dans les textes du Journal officiel, pour la clarté de la norme. Elle demande en même temps de féminiser les fonctions.",
    reviewed: "2026-11-15",
    summary: [
      "« Est un progrès » classe une graphie. Aucun indicateur ouvert ne mesure ce progrès.",
      "La circulaire du 21 novembre 2017 invite à ne pas faire usage de l'écriture dite inclusive dans les textes destinés au Journal officiel. Elle la définit comme une graphie qui fait ressortir une forme féminine à la place du masculin générique.",
      "La même circulaire demande de féminiser l'intitulé quand une femme tient la fonction, et d'écrire « le candidat ou la candidate » dans les recrutements. Refuser la graphie n'est pas refuser la féminisation.",
    ],
    figures: [
      { value: "21 nov. 2017", label: "La circulaire", detail: "Textes du Journal officiel. Pas toute la langue parlée." },
      { value: "Deux demandes", label: "Féminiser, et ne pas inclure", detail: "Fonctions au féminin. Pas la graphie inclusive, au nom de la clarté." },
      { value: "Un jugement", label: "« Progrès »", detail: "La circulaire ne classe pas la graphie sur une échelle de progrès." },
    ],
    facts: [
      {
        heading: "Une règle de rédaction, pas une échelle",
        paragraphs: [
          "La circulaire dit que, dans les textes réglementaires, le masculin est une forme neutre pour les termes qui s'appliquent aux femmes et aux hommes. Elle demande d'accorder au genre de la personne qui signe ou qui est nommée. Elle demande « le candidat ou la candidate ».",
          "Elle invite, pour le Journal officiel, à ne pas utiliser l'écriture inclusive, afin de respecter les règles grammaticales et de garder la norme intelligible. Elle ne dit pas que cette graphie est un recul, ni un progrès. Elle fixe une règle de publication.",
        ],
      },
    ],
    limits: [
      "La circulaire vise les administrations et les textes du Journal officiel. Elle n'interdit pas, dans ce texte, un usage privé.",
      "Cette fiche ne dit pas si la graphie aide ou gêne la lecture. Elle dit que « progrès » n'est pas le mot de la circulaire.",
      "Féminiser « la ministre » n'est pas, dans la circulaire, la même chose que la graphie inclusive.",
    ],
    lectures: [
      {
        label: "La lecture du progrès",
        paragraphs: [
          "Elle juge que faire voir le féminin dans la graphie avance l'égalité. La circulaire ne mesure pas cet avancement. Elle demande une autre façon d'écrire dans les textes officiels.",
        ],
      },
      {
        label: "La lecture de la clarté",
        paragraphs: [
          "Elle retient que la circulaire écarte cette graphie pour l'intelligibilité de la norme, tout en demandant la féminisation des fonctions. Pour elle, « progrès » n'est pas le critère écrit.",
          "Elle ne peut pas étendre la circulaire à toute phrase privée.",
        ],
      },
    ],
    sources: [
      {
        title: "Écriture inclusive — guide pratique",
        publisher: "Gouvernement du Canada",
        url: "https://www.noslangues-ourlanguages.gc.ca/fr/cles-de-la-redaction/ecriture-inclusive-apercu-guide-pratique",
        date: "Cadre",
      },
      {
        title: "Circulaire du 21 novembre 2017",
        publisher: "Journal officiel, Légifrance",
        url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000036068906",
        date: "21 novembre 2017",
        note: "Pas d'écriture inclusive dans les textes du Journal officiel. Féminisation des fonctions. « Le candidat ou la candidate ».",
      },
    ],
    argumentaire:
      "« L'écriture inclusive est un progrès » est un jugement. La circulaire du 21 novembre 2017 demande de ne pas l'utiliser dans les textes du Journal officiel, pour la clarté de la norme, et demande en même temps de féminiser les fonctions. « Progrès » n'est pas son échelle. Source : Légifrance.",
  },
  {
    slug: "culture-du-viol-generalisee",
    title: "La culture du viol est généralisée",
    themes: ["societe"],
    tags: ["viol", "prévalence"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "FRA / Eurostat : enquêtes de victimation sur violences sexuelles dans l'UE. Prévalences non nulles documentées ; le libellé « culture du viol généralisée » n'est pas celui des publications.",
    ],
    argumentaireCourt:
      "« Généralisée » est une étendue. L'article 222-23 définit le viol. Il ne dit pas quelle part de la population le subit, ni qu'une culture le rend ordinaire.",
    reviewed: "2026-11-15",
    summary: [
      "L'article 222-23 définit une infraction. Une définition n'est pas une fréquence.",
      "« Culture » et « généralisée » ajoutent une norme sociale et une étendue. Aucune enquête de victimation n'est ouverte dans cette fiche.",
    ],
    figures: [
      { value: "Une définition", label: "Article 222-23", detail: "Le viol y est défini. Le taux n'y est pas." },
      { value: "Pas ouvert", label: "La prévalence", detail: "Aucune part de personnes déclarant un fait n'est citée ici." },
    ],
    facts: [
      {
        heading: "Le crime n'est pas le taux",
        paragraphs: [
          "Définir le viol dit quels actes et quelles conditions entrent dans l'infraction. Cela ne dit pas combien de personnes sont concernées, ni si une culture le rend banal.",
          "« Généralisée » serait une part. La citer sans l'enquête inventerait le chiffre. Cette fiche ne le fait pas.",
        ],
      },
    ],
    limits: [
      "Ne pas ouvrir l'enquête ne veut pas dire que les faits sont rares.",
      "Une autre fiche compare la phrase « toute pénétration non enthousiaste » à la définition légale. Elle ne donne pas non plus une prévalence.",
      "Les faits enregistrés et les faits déclarés ne sont pas le même objet.",
    ],
    lectures: [
      {
        label: "La lecture de la norme",
        paragraphs: [
          "Elle juge que des propos, des excuses ou des récits rendent le viol ordinaire. Cette étendue n'est pas dans l'article 222-23.",
        ],
      },
      {
        label: "La lecture du taux absent",
        paragraphs: [
          "Elle refuse « généralisée » tant qu'une enquête, avec son champ et son année, n'a pas donné une part. L'article définit. Il ne compte pas.",
        ],
      },
    ],
    sources: [
      {
        title: "Violence against women — EU-wide survey",
        publisher: "FRA",
        url: "https://fra.europa.eu/en/publication/2014/violence-against-women-eu-wide-survey-main-results-report",
        date: "Enquête UE",
      },
      {
        title: "Article 222-23 du code pénal",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043409305",
        date: "Texte en vigueur",
        note: "Définition du viol. Pas une prévalence.",
      },
    ],
    argumentaire:
      "« La culture du viol est généralisée » n'est pas établi par l'article ouvert. L'article 222-23 définit le viol. Il ne donne pas une part, ni une culture. Les deux lectures restent ouvertes. Source : Légifrance.",
  },
  {
    slug: "hommes-structurellement-dominants",
    title: "Les hommes sont structurellement dominants",
    themes: ["societe", "travail"],
    tags: ["inégalités", "domaine"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Eurostat : selon le domaine (école, revenus, espérance de vie), les écarts femmes–hommes ne vont pas tous dans le même sens. Pas d'indice unique de « domination structurelle ».",
    ],
    argumentaireCourt:
      "« Structurellement » et « dominants » font un seul rang. Aucun indice ouvert ne classe les hommes au-dessus dans tous les domaines. L'égalité devant la loi ne dit pas non plus que les écarts sont nuls.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase dit une domination d'ensemble. Elle suppose que les écarts vont dans le même sens.",
      "Des fiches séparées tiennent des écarts de salaire. D'autres objets, le diplôme ou l'espérance de vie, ne sont pas ouverts ici et ne se déduisent pas du salaire.",
      "L'article 1er pose l'égalité devant la loi. Il ne mesure pas une domination.",
    ],
    figures: [
      { value: "Un seul rang", label: "« Structurellement »", detail: "Tous domaines confondus. Pas une série unique." },
      { value: "Autres fiches", label: "Le salaire", detail: "Des écarts y sont publiés. Ils ne deviennent pas tous les domaines." },
    ],
    facts: [
      {
        heading: "Le mot couvre des objets différents",
        paragraphs: [
          "Dominer peut viser le revenu, les mandats, les diplômes, les morts au travail ou l'espérance de vie. Ces objets ne sont pas interchangeables. Cette fiche n'en ouvre pas un nouveau.",
          "« Structurellement » ajoute que l'écart serait une règle, pas une moyenne. Aucune page ouverte ne porte ce mot comme variable.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne contredit pas les écarts de salaire tenus ailleurs.",
      "Elle ne dit pas que les hommes sont dominés. Elle dit que le mot unique n'est pas mesuré.",
      "L'égalité juridique n'est pas l'égalité des résultats.",
    ],
    lectures: [
      {
        label: "La lecture du régime",
        paragraphs: [
          "Elle rassemble les écarts qui vont dans un sens et elle les appelle une domination structurelle. L'addition n'est pas une série ouverte.",
        ],
      },
      {
        label: "La lecture par domaine",
        paragraphs: [
          "Elle demande le domaine, l'année et le sens. Pour elle, un écart de salaire ne prouve pas un rang dans tous les domaines.",
          "Elle ne nie pas l'écart de salaire publié ailleurs.",
        ],
      },
    ],
    sources: [
      {
        title: "Gender statistics / Equality",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Gender_statistics",
        date: "Série",
      },
      {
        title: "Constitution du 4 octobre 1958",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
        date: "Texte en vigueur",
        note: "Égalité devant la loi. Pas un indice de domination.",
      },
    ],
    argumentaire:
      "« Les hommes sont structurellement dominants » est un jugement. L'égalité devant la loi ne mesure pas un rang. Les écarts de salaire sont d'autres fiches. Aucun indice ouvert ne couvre tous les domaines. Sources : Conseil constitutionnel.",
  },
  {
    slug: "capitalisme-tous-les-maux",
    title: "Le capitalisme est la cause de tous les maux",
    themes: ["economie"],
    tags: ["PIB", "cause"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Banque mondiale / OCDE : indicateurs de niveau de vie et de pauvreté monétaire. Aucune table n'attribue tous les maux à une variable unique « capitalisme ».",
    ],
    argumentaireCourt:
      "« Tous les maux » est un jugement. L'Insee définit le PIB comme la valeur ajoutée des unités résidentes. Ce compte ne nomme pas une cause unique.",
    reviewed: "2026-11-15",
    summary: [
      "« Le capitalisme » nomme un régime. « Tous les maux » lui attribue chaque souffrance.",
      "L'Insee définit le produit intérieur brut comme les richesses nouvelles de l'année. Il ne dit pas de quoi viennent la pauvreté, la maladie ou la guerre.",
    ],
    figures: [
      { value: "PIB", label: "Ce qui est défini", detail: "Valeur ajoutée des unités résidentes. Pas une liste de maux." },
      { value: "Tous", label: "Le quantificateur", detail: "Aucune page ne vérifie qu'une seule cause les couvre." },
    ],
    facts: [
      {
        heading: "Un compte, pas une cause universelle",
        paragraphs: [
          "Le PIB mesure des richesses nouvelles. Il peut monter ou baisser. Il ne dit pas que le régime qui l'encadre cause chaque mal, ni qu'il n'en cause aucun.",
          "Les deux lectures jugent le régime. Le compte ne les départage pas.",
        ],
      },
    ],
    limits: [
      "Cette fiche n'ouvre pas un taux de pauvreté ni une espérance de vie.",
      "Elle ne dit pas que le régime est sans effet.",
      "« Il faut en finir avec la croissance » est une autre fiche.",
    ],
    lectures: [
      {
        label: "La lecture de la cause",
        paragraphs: [
          "Elle attribue la pauvreté, les guerres ou l'épuisement des ressources au régime. Le PIB ne fait pas cette attribution.",
        ],
      },
      {
        label: "La lecture du compte",
        paragraphs: [
          "Elle retient que le compte mesure une valeur ajoutée, pas une liste de maux. Pour elle, « tous » n'est pas une ligne.",
          "Elle ne peut pas en conclure que le régime est innocent.",
        ],
      },
    ],
    sources: [
      {
        title: "World Bank Open Data / OCDE Economy",
        publisher: "Banque mondiale / OCDE",
        url: "https://data.worldbank.org/",
        date: "Cadre",
      },
      {
        title: "Produit intérieur brut et grands agrégats en 2025",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8988797?sommaire=8988934",
        date: "Paru le 28 août 2026",
        note: "Le PIB est la valeur ajoutée des unités résidentes.",
      },
    ],
    argumentaire:
      "« Le capitalisme est la cause de tous les maux » est un jugement. L'Insee définit le PIB comme la valeur ajoutée des unités résidentes. Ce compte ne nomme pas une cause unique. Les deux lectures restent ouvertes. Source : Insee.",
  },
  {
    slug: "patrons-tous-exploiteurs",
    title: "Les patrons sont tous des exploiteurs",
    themes: ["travail", "economie"],
    tags: ["SMIC", "emploi"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "OCDE : salaires minimums et indicateurs d'emploi. Des planchers et des écarts sont publiés ; aucune colonne ne porte le statut moral « exploiteur » pour tous les employeurs.",
    ],
    argumentaireCourt:
      "« Tous » et « exploiteurs » sont un jugement. Le SMIC est un plancher de salaire, 12,31 € brut de l'heure au 1er juin 2026. Il ne classe pas les employeurs.",
    reviewed: "2026-11-15",
    summary: [
      "« Tous » vise chaque employeur. « Exploiteur » est un jugement moral. Aucune statistique ne porte ce statut.",
      "Au 1er juin 2026, le SMIC brut est de 12,31 € de l'heure hors Mayotte. C'est un minimum légal. Ce n'est pas une note morale.",
    ],
    figures: [
      { value: "12,31 €", label: "SMIC horaire brut", detail: "Depuis le 1er juin 2026, hors Mayotte. Un plancher, pas un classement." },
      { value: "Tous", label: "Le quantificateur", detail: "Aucun fichier ne range chaque employeur sous ce mot." },
    ],
    facts: [
      {
        heading: "Un plancher, pas une étiquette",
        paragraphs: [
          "Le service qui publie le SMIC donne un montant. Payer au moins ce montant est une règle. La règle ne dit pas que celui qui emploie exploite, ni que celui qui paie davantage n'exploite pas.",
          "« Tous » serait vrai seulement si chaque employeur entrait dans la catégorie. La catégorie n'existe pas dans la page du salaire minimum.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas que chaque contrat est respecté.",
      "Elle ne dit pas qu'un salaire au SMIC est un bon salaire. « Bon » serait un autre jugement.",
      "9,56 € est le montant à Mayotte. Il n'est pas mêlé à 12,31 €.",
    ],
    lectures: [
      {
        label: "La lecture du rapport salarial",
        paragraphs: [
          "Elle juge que le fait d'employer est déjà une exploitation. La page du SMIC ne dit pas cela. Elle fixe un minimum.",
        ],
      },
      {
        label: "La lecture du minimum légal",
        paragraphs: [
          "Elle retient un plancher obligatoire. Pour elle, « tous les exploiteurs » n'est pas le nom des employeurs dans cette page.",
          "Elle ne peut pas dire qu'aucun salaire n'est inférieur au plancher.",
        ],
      },
    ],
    sources: [
      {
        title: "Minimum wages",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/topics/sub-issues/minimum-wages.html",
        date: "Cadre",
      },
      {
        title: "Montant du SMIC",
        publisher: "Urssaf",
        url: "https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/montant-smic.html",
        date: "1er juin 2026",
        note: "12,31 € brut de l'heure hors Mayotte. 9,56 € à Mayotte.",
      },
    ],
    argumentaire:
      "« Les patrons sont tous des exploiteurs » est un jugement. Le SMIC est un plancher : 12,31 € brut de l'heure au 1er juin 2026 hors Mayotte. Cette page ne classe pas les employeurs. Les deux lectures restent ouvertes. Source : Urssaf.",
  },
  {
    slug: "dette-on-se-doit-a-nous-memes",
    title: "La dette publique n'est pas un vrai problème, on se la doit à nous-mêmes",
    themes: ["economie", "fiscalite"],
    tags: ["AFT", "non-résidents"],
    verdict: "partiellement-faux",
    solidity: 2,
    international: [
      "Banque de France 2025 : environ 57,2 % de la dette des administrations publiques détenue par des non-résidents. Même sens que les 55,1 % AFT sur la dette négociable — « à nous-mêmes » ne décrit pas la majorité du stock.",
    ],
    argumentaireCourt:
      "« À nous-mêmes » est faux pour la majorité du stock. Agence France Trésor, 31 décembre 2025 : les non-résidents détiennent 55,1 % de la dette négociable. « Pas un vrai problème » reste un choix.",
    reviewed: "2026-11-15",
    summary: [
      "Le rapport d'activité de l'Agence France Trésor indique qu'au 31 décembre 2025 la dette négociable de l'État est détenue à 55,1 % par des non-résidents, et à 45,1 % par des investisseurs français. Valeurs de marché.",
      "« On se la doit à nous-mêmes » ne décrit pas cette majorité.",
      "« Pas un vrai problème » est un jugement. La détention ne dit pas si la dette est supportable.",
    ],
    figures: [
      { value: "55,1 %", label: "Non-résidents", detail: "Dette négociable de l'État, 31 décembre 2025, valeur de marché." },
      { value: "45,1 %", label: "Investisseurs français", detail: "Le complément. Pas la totalité." },
      { value: "Un choix", label: "« Pas un vrai problème »", detail: "La répartition ne dit pas le poids supportable." },
    ],
    facts: [
      {
        heading: "La majorité du stock est hors de France",
        paragraphs: [
          "L'Agence écrit que la dette d'État est détenue par des investisseurs français à hauteur de 45,1 % au 31 décembre 2025, et par des non-résidents à hauteur de 55,1 %, dont une partie dans la zone euro. Les porteurs sont des banques centrales, des fonds, des banques, des assureurs, des fonds de pension.",
          "Une partie est bien détenue en France. « À nous-mêmes » pour l'ensemble contredit les 55,1 %. Dire que la dette n'est pas un problème ajoute un jugement que la répartition ne tranche pas.",
        ],
      },
    ],
    limits: [
      "La dette négociable de l'État n'est pas toute la dette publique. Les administrations de sécurité sociale et les collectivités sont un autre périmètre.",
      "Non-résident n'est pas « ennemi ». Une partie est dans la zone euro. L'Agence ne la détaille pas dans la phrase citée.",
      "Un autre trimestre donnerait un autre pourcentage. Cette fiche fige le 31 décembre 2025. Elle ne le moyenne pas avec un trimestre suivant.",
    ],
    lectures: [
      {
        label: "La lecture des 45,1 %",
        paragraphs: [
          "Elle retient la part française et les porteurs de la zone euro. Pour elle, une grande part reste dans un circuit proche.",
          "Elle ne peut pas dire « à nous-mêmes » pour les 55,1 %.",
        ],
      },
      {
        label: "La lecture des 55,1 %",
        paragraphs: [
          "Elle retient que la majorité du stock négociable est détenue hors de France. Pour elle, la phrase sur « nous-mêmes » est fausse pour cet ensemble.",
          "Elle ne peut pas transformer cette détention en la preuve que la dette est insoutenable. Ce jugement n'est pas dans le rapport.",
        ],
      },
    ],
    sources: [
      {
        title: "Balance des paiements — part de dette détenue par non-résidents",
        publisher: "Banque de France",
        url: "https://www.banque-france.fr/fr/publications-et-statistiques/publications/la-balance-des-paiements-et-la-position-exterieure-de-la-france-rapport-annuel-2025",
        date: "2025",
      },
      {
        title: "Rapport d'activité 2025",
        publisher: "Agence France Trésor, vie-publique",
        url: "https://www.vie-publique.fr/files/rapport/pdf/304185.pdf",
        date: "31 décembre 2025",
        note: "55,1 % de la dette négociable détenus par des non-résidents, 45,1 % par des investisseurs français. Valeur de marché.",
      },
    ],
    argumentaire:
      "« On se doit la dette à nous-mêmes » est faux pour la majorité du stock négociable. Au 31 décembre 2025, les non-résidents en détiennent 55,1 %, les investisseurs français 45,1 %. « Pas un vrai problème » reste un choix : la répartition ne le tranche pas. Source : Agence France Trésor.",
  },
  {
    slug: "impots-riches-rapportent",
    title: "Augmenter les impôts des riches rapporte énormément",
    themes: ["fiscalite"],
    tags: ["IFI", "impôt sur le revenu"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: ["Produit français de l'IFI et de l'impôt sur le revenu. Pas une recette simulée d'une hausse future."],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). « Énormément » n'a pas de seuil. DGFiP, 2025 : l'IFI rapporte 2,3 milliards d'euros. L'impôt net sur le revenu, autre impôt, est de 92,6 milliards. Le produit actuel n'est pas celui d'une hausse non votée.",
    reviewed: "2026-11-15",
    summary: [
      "En 2025, la DGFiP compte 2,3 milliards d'euros d'impôt sur la fortune immobilière, pour environ 193 600 foyers. C'est 8 % de plus qu'en 2024.",
      "Le même organisme compte 92,6 milliards d'euros d'impôt net sur le revenu en 2025, après 91,7 milliards au titre des revenus 2024. Donnée encore provisoire, troisième émission.",
      "Ces deux produits ne sont pas le rendement d'une hausse supplémentaire. « Énormément » n'est pas une ligne de ces notes.",
    ],
    figures: [
      { value: "2,3 Md€", label: "IFI, 2025", detail: "DGFiP. Environ 193 600 foyers. Patrimoine immobilier, pas toute la fortune." },
      { value: "92,6 Md€", label: "Impôt net sur le revenu, 2025", detail: "Autre impôt. Provisoire. Non additionné à l'IFI." },
      { value: "Pas simulé", label: "Une hausse future", detail: "Le produit actuel ne dit pas ce que rapporterait un taux nouveau." },
    ],
    facts: [
      {
        heading: "Deux produits actuels, pas une hausse",
        paragraphs: [
          "L'IFI de 2025 est un impôt sur le patrimoine immobilier net au-dessus d'un seuil. Son produit est de 2,3 milliards. L'impôt sur le revenu est un autre impôt, sur les revenus, à 92,6 milliards dans la note provisoire. Les mettre côte à côte montre un ordre de grandeur. Les additionner n'aurait pas de sens.",
          "La phrase parle d'augmenter. Aucune des deux notes ne simule un barème plus haut, ni les départs ou les changements d'assiette qu'une hausse pourrait produire. « Énormément » reste sans seuil.",
        ],
      },
    ],
    limits: [
      "L'Insee, dans les comptes nationaux, inscrit un montant d'IFI différent, 2,7 milliards en 2025. Autre périmètre. Il n'est pas moyenné avec 2,3.",
      "L'IFI n'est pas l'ancien impôt sur toute la fortune. Le patrimoine financier n'est pas dans cette assiette.",
      "Cette fiche ne dit pas s'il faut augmenter un taux.",
    ],
    lectures: [
      {
        label: "La lecture du produit actuel",
        paragraphs: [
          "Elle retient 2,3 milliards à côté de 92,6. Pour elle, le mot « énormément » dépasse le produit de l'impôt sur la fortune immobilière.",
          "Elle ne peut pas en déduire le produit d'un taux qui n'existe pas.",
        ],
      },
      {
        label: "La lecture d'une hausse non chiffrée",
        paragraphs: [
          "Elle dit qu'un barème plus haut rapporterait davantage, et que le produit actuel n'est pas cette hausse. La note de la DGFiP ne publie pas cette simulation.",
          "Elle ne peut pas appeler « énormément » un chiffre qui n'est pas dans la page.",
        ],
      },
    ],
    sources: [
      {
        title: "L'impôt sur la fortune immobilière en 2025",
        publisher: "DGFiP",
        url: "https://www.impots.gouv.fr/sites/default/files/media/9_statistiques/0_etudes_et_stats/0_publications/dgfip_statistiques/2026/num45_04/dgfip_stat_45_ifi_2025.pdf",
        date: "2025",
        note: "2,3 milliards d'euros. Environ 193 600 foyers. +8 % par rapport à 2024.",
      },
      {
        title: "L'impôt sur le revenu 2025",
        publisher: "DGFiP",
        url: "https://www.impots.gouv.fr/etudes-et-statistiques",
        date: "2025, troisième émission, provisoire",
        note: "92,6 milliards d'euros d'impôt net, après 91,7 milliards au titre des revenus 2024.",
      },
      {
        title: "Revenue Statistics 2025",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/revenue-statistics-2025_c86b7db9-en.html",
        date: "2025 / année 2024 provisoire",
        note: "France ≈ 43,5 % du PIB. Niveau global ≠ rendement d'une hausse IFI.",
      },
    ],
    argumentaire:
      "« Augmenter les impôts des riches rapporte énormément » est partiellement vrai (trop absolu). En 2025, l'IFI rapporte 2,3 milliards d'euros et l'impôt net sur le revenu 92,6 milliards, provisoire. Ce sont des produits actuels, pas le rendement d'une hausse non votée. « Énormément » n'a pas de seuil. Le compte national de 2,7 milliards n'est pas moyenné. Sources : DGFiP.",
  },
  {
    slug: "ruissellement-ne-marche-pas",
    title: "Le ruissellement ne marche pas",
    themes: ["economie"],
    tags: ["patrimoine", "mécanisme"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "FMI Fiscal Monitor / OCDE Wealth Distribution : inégalités et outils fiscaux sont documentés. Aucune table officielle n'intitule une colonne « ruissellement » ni ne tranche le slogan par un test unique.",
    ],
    argumentaireCourt:
      "« Ne marche pas » juge un mécanisme. L'Insee, début 2024, donne la répartition du patrimoine : le 1 % en détient 15,4 %. Cette part n'est pas un test du ruissellement.",
    reviewed: "2026-11-15",
    summary: [
      "Aucune publication ouverte n'intitule une colonne « ruissellement ».",
      "L'Insee mesure, début 2024, que le 1 % le plus fortuné détient 15,4 % du patrimoine brut, et les 10 % en détiennent 47,9 %.",
      "Une concentration n'est pas, à elle seule, la preuve qu'un mécanisme de retombée fonctionne ou échoue.",
    ],
    figures: [
      { value: "15,4 %", label: "Part du 1 %", detail: "Patrimoine brut, début 2024. Insee." },
      { value: "47,9 %", label: "Part des 10 %", detail: "Même date, même patrimoine. Pas un test de mécanisme." },
      { value: "Pas ce titre", label: "« Ruissellement »", detail: "Le mot n'est pas le nom du tableau." },
    ],
    facts: [
      {
        heading: "Une répartition, pas un essai",
        paragraphs: [
          "L'Insee publie qui détient quelle part du patrimoine. Le 1 % en a 15,4 %. C'est une photo. Elle ne dit pas si l'enrichissement du haut a accru, ou non, le revenu du bas.",
          "Juger que le ruissellement marche, ou qu'il ne marche pas, ajoute un mécanisme que la photo ne nomme pas.",
        ],
      },
    ],
    limits: [
      "Une autre fiche dit que « les 1 % détiennent 99 % » est faux au regard de ces 15,4 %. Les deux chiffres ne se contredisent pas : 15,4 n'est pas 99.",
      "Le patrimoine brut n'est pas le revenu de l'année.",
      "Cette fiche ne dit pas qu'une baisse d'impôt enrichit les autres.",
    ],
    lectures: [
      {
        label: "La lecture de l'échec",
        paragraphs: [
          "Elle prend la concentration, 15,4 % pour le 1 %, comme la preuve que rien ne ruisselle. La part est réelle. Le mot preuve ne l'est pas dans le tableau.",
        ],
      },
      {
        label: "La lecture du mécanisme absent",
        paragraphs: [
          "Elle retient que l'Insee publie une répartition, pas un essai du mécanisme. Pour elle, « ne marche pas » n'est pas la conclusion écrite.",
          "Elle ne peut pas transformer 15,4 % en un succès du mécanisme.",
        ],
      },
    ],
    sources: [
      {
        title: "Fiscal Monitor",
        publisher: "FMI",
        url: "https://www.imf.org/en/Publications/FM",
        date: "Série",
      },
      {
        title: "Patrimoine des ménages",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2502915",
        date: "Début 2024",
        note: "1 % : 15,4 % du patrimoine brut. 10 % : 47,9 %.",
      },
    ],
    argumentaire:
      "« Le ruissellement ne marche pas » est un jugement. L'Insee mesure, début 2024, que le 1 % détient 15,4 % du patrimoine brut. Cette part n'est pas un test du mécanisme, et le tableau ne porte pas ce nom. Source : Insee.",
  },
  {
    slug: "privilege-blanc",
    title: "Il y a un privilège blanc",
    themes: ["societe", "travail"],
    tags: ["testing", "embauche"],
    verdict: "trop-categorique",
    solidity: 3,
    international: ["Testing Dares en France métropolitaine, décembre 2019-avril 2021. Pas un indice nommé privilège blanc."],
    argumentaireCourt:
      "Le testing mesure un écart de rappels, pas un privilège général. Dares, 2019-2021 : 33,3 % de rappels pour une consonance française, 22,8 % pour une consonance maghrébine. Même dossier. Ce n'est pas tous les domaines.",
    reviewed: "2026-11-15",
    summary: [
      "La Dares a envoyé 9 600 candidatures sur 2 400 offres, entre décembre 2019 et avril 2021. À dossier rendu comparable, le taux de rappel est de 33,3 % pour une identité à consonance française et de 22,8 % pour une identité à consonance maghrébine.",
      "L'Insee résume : 32 % de rappels en moins. L'écart vaut pour les femmes et pour les hommes. Il diminue avec certaines caractéristiques du poste. Il n'est pas annulé.",
      "« Privilège blanc » nomme un avantage général. Le testing mesure des rappels à l'embauche, pour deux consonances. Il ne mesure pas tous les domaines, et il n'utilise pas ce nom.",
    ],
    figures: [
      { value: "33,3 %", label: "Rappels, consonance française", detail: "9 600 candidatures. France métropolitaine. Intérêt manifeste du recruteur." },
      { value: "22,8 %", label: "Rappels, consonance maghrébine", detail: "Même protocole. L'Insee dit 32 % de rappels en moins." },
      { value: "Un objet", label: "L'embauche", detail: "Pas le logement, pas l'école, pas un indice unique." },
    ],
    facts: [
      {
        heading: "Un écart de rappels, pas un régime nommé",
        paragraphs: [
          "Le testing rend les dossiers comparables et fait varier la consonance du nom. L'écart de rappel est publié. Il dit que, sur ces offres, le nom change la chance d'être rappelé.",
          "La phrase parle d'un privilège blanc, comme d'une règle qui couvrirait la vie sociale. Le testing ne dit pas cela. Il ne dit pas non plus que l'écart est nul.",
        ],
      },
    ],
    limits: [
      "Consonance française n'est pas « blanc », et consonance maghrébine n'est pas une religion. Le testing ne fait pas ces traductions.",
      "2 400 offres ne sont pas toutes les embauches de France.",
      "Un écart de rappel n'est pas, à lui seul, la cause.",
    ],
    lectures: [
      {
        label: "La lecture de l'écart",
        paragraphs: [
          "Elle retient 33,3 % contre 22,8 %. Pour elle, un avantage lié au nom est mesuré sur ces embauches.",
          "Elle ne peut pas étendre cet écart à tous les domaines, ni lui donner le nom de la phrase.",
        ],
      },
      {
        label: "La lecture du périmètre",
        paragraphs: [
          "Elle retient que l'objet est le rappel à une offre, pas un privilège général, et que le mot de la phrase n'est pas celui de la Dares. L'écart, lui, reste publié.",
          "Elle ne peut pas dire que les taux sont égaux.",
        ],
      },
    ],
    sources: [
      {
        title: "Discrimination à l'embauche des personnes d'origine supposée maghrébine",
        publisher: "Dares Analyses",
        url: "https://dares.travail-emploi.gouv.fr/sites/default/files/fc5a96e5fc19ccdcf46fd9d55339591b/Dares%20Analyses_testing_discrimination_embauche.pdf",
        date: "Décembre 2019 – avril 2021",
        note: "33,3 % contre 22,8 %. 2 400 offres, 9 600 candidatures.",
      },
      {
        title: "Les discriminations sur le marché du travail subies par les personnes d'origine maghrébine",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/fichier/6793310/IMMFRA23-D3.pdf",
        date: "Immigrés et descendants d'immigrés en France",
        note: "Reprise du testing : 32 % de rappels en moins. 29 % pour les femmes, 34 % pour les hommes.",
      },
    ],
    argumentaire:
      "« Il y a un privilège blanc » est trop catégorique comme formule générale. La Dares mesure autre chose : 33,3 % de rappels pour une consonance française, 22,8 % pour une consonance maghrébine, à dossier comparable, en 2019-2021. L'Insee résume : 32 % de rappels en moins. C'est un écart d'embauche. Ce n'est pas tous les domaines, et ce n'est pas le nom de la phrase. Sources : Dares, Insee.",
  },
  {
    slug: "universalisme-leurre",
    title: "L'universalisme républicain est un leurre",
    themes: ["societe"],
    tags: ["Constitution", "égalité"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "ONU / PNUD : égalité en droit dans les chartes ; rapports de développement humain documentent aussi des écarts de pratique. Principe et écarts sont deux objets — « leurre » est un jugement.",
    ],
    argumentaireCourt:
      "« Leurre » est un jugement. L'article 1er pose l'égalité devant la loi sans distinction d'origine, de race ou de religion. Il ne dit pas si la pratique rejoint le principe.",
    reviewed: "2026-11-15",
    summary: [
      "L'article 1er dit que la France est une République indivisible, laïque, démocratique et sociale, et qu'elle assure l'égalité devant la loi sans distinction d'origine, de race ou de religion.",
      "« Leurre » dit que ce principe masque autre chose. L'article énonce le principe. Il ne mesure pas l'écart entre le principe et les pratiques.",
    ],
    figures: [
      { value: "Article 1er", label: "L'égalité écrite", detail: "Sans distinction d'origine, de race ou de religion." },
      { value: "Un jugement", label: "« Leurre »", detail: "Pas une ligne de l'article." },
    ],
    facts: [
      {
        heading: "Un principe, pas un bilan des pratiques",
        paragraphs: [
          "L'article pose une règle. Un testing d'embauche, tenu dans une autre fiche, montre un écart de rappels. Cet écart ne réécrit pas l'article, et l'article ne l'annule pas.",
          "Appeler le principe un leurre, ou le tenir pour la règle malgré les écarts, sont deux jugements. L'article ne choisit pas.",
        ],
      },
    ],
    limits: [
      "Le testing d'embauche n'est pas recopié comme la preuve du leurre. Il a son périmètre.",
      "Cette fiche ne dit pas que les pratiques sont conformes au principe.",
      "Elle ne propose pas un autre principe.",
    ],
    lectures: [
      {
        label: "La lecture du masque",
        paragraphs: [
          "Elle juge que l'égalité écrite cache des écarts réels, et elle appelle cela un leurre. L'article ne dit pas qu'il masque.",
        ],
      },
      {
        label: "La lecture de la règle",
        paragraphs: [
          "Elle retient le texte : l'égalité devant la loi est la règle, même quand une pratique s'en écarte. L'écart, s'il est mesuré, reste une pratique. Il ne change pas la phrase de l'article.",
          "Elle ne peut pas dire que les pratiques sont toutes conformes.",
        ],
      },
    ],
    sources: [
      {
        title: "Déclaration universelle des droits de l'homme / HDR",
        publisher: "ONU / PNUD",
        url: "https://www.un.org/fr/about-us/universal-declaration-of-human-rights",
        date: "Cadre",
      },
      {
        title: "Constitution du 4 octobre 1958",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
        date: "Texte en vigueur",
        note: "Article 1er : égalité devant la loi sans distinction d'origine, de race ou de religion.",
      },
    ],
    argumentaire:
      "« L'universalisme républicain est un leurre » est un jugement. L'article 1er pose l'égalité devant la loi sans distinction d'origine, de race ou de religion. Il ne mesure pas l'écart entre le principe et les pratiques. Les deux lectures restent ouvertes. Source : Conseil constitutionnel.",
  },
  {
    slug: "france-coloniale-page",
    title: "La France est un pays colonial qui n'a jamais tourné la page",
    themes: ["societe"],
    tags: ["colonisation", "1848"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "ONU (décolonisation) et UNESCO (Histoire générale de l'Afrique) : calendriers d'indépendance et historiographie. « Page tournée » n'est pas une unité de ces cadres.",
    ],
    argumentaireCourt:
      "« N'a jamais tourné la page » est un jugement. Les Archives nationales écrivent que le décret du 27 avril 1848 abolit l'esclavage et ne marque pas une rupture dans l'histoire de la colonisation. Elles ne mesurent pas une page.",
    reviewed: "2026-11-15",
    summary: [
      "Le décret du 27 avril 1848 abolit l'esclavage dans les colonies. Les Archives nationales écrivent qu'il ne marque pas une rupture dans l'histoire de la colonisation.",
      "« Pays colonial » au présent, et « jamais tourné la page », ajoutent un état actuel. Le décret date un acte. Il ne dit pas si la page est tournée.",
    ],
    figures: [
      { value: "27 avril 1848", label: "Le décret", detail: "Abolit l'esclavage. Les Archives disent : pas une rupture de la colonisation." },
      { value: "Une image", label: "« La page »", detail: "Pas une unité de mesure." },
    ],
    facts: [
      {
        heading: "Un acte daté, pas un état permanent",
        paragraphs: [
          "Les Archives présentent le décret et préviennent qu'il n'interrompt pas l'histoire de la colonisation. Cette phrase dit ce que 1848 n'a pas clos. Elle ne dit pas que rien n'a été clos depuis, ni que la France d'aujourd'hui est un empire.",
          "« N'a jamais tourné la page » est une image. Deux lectures peuvent la tenir ou la refuser. Le décret ne les départage pas.",
        ],
      },
    ],
    limits: [
      "Les indépendances ont des dates. Cette fiche ne les recense pas une par une.",
      "Une autre fiche dit que la richesse actuelle n'est pas « seulement » celle de l'esclavage et de la colonisation. Elle ne répond pas à « la page ».",
      "Cette fiche ne dit pas que la colonisation n'a pas existé.",
    ],
    lectures: [
      {
        label: "La lecture de la continuité",
        paragraphs: [
          "Elle retient que 1848 n'a pas rompu la colonisation, et elle étend cette continuité jusqu'à aujourd'hui. L'extension n'est pas dans la notice des Archives.",
        ],
      },
      {
        label: "La lecture de l'acte daté",
        paragraphs: [
          "Elle retient un décret d'abolition et une notice qui refuse d'en faire la fin de la colonisation. Pour elle, « jamais » et « au présent » dépassent cette notice.",
          "Elle ne peut pas dater la fin de la colonisation avec le seul décret de 1848.",
        ],
      },
    ],
    sources: [
      {
        title: "Décolonisation",
        publisher: "ONU",
        url: "https://www.un.org/dppa/decolonization/fr",
        date: "Cadre",
        note: "Calendrier et territoires non autonomes. Pas une mesure de « page ».",
      },

      {
        title: "Exposition du décret d'abolition de l'esclavage de 1848",
        publisher: "Archives nationales",
        url: "https://www.archives-nationales.culture.gouv.fr/evenements/exposition-du-decret-dabolition-de-lesclavage-de-1848",
        date: "Décret du 27 avril 1848",
        note: "Abolit l'esclavage. Ne marque pas, écrivent les Archives, une rupture dans l'histoire de la colonisation.",
      },
    ],
    argumentaire:
      "« La France est un pays colonial qui n'a jamais tourné la page » est un jugement. Les Archives nationales présentent le décret du 27 avril 1848, qui abolit l'esclavage, et écrivent qu'il ne rompt pas l'histoire de la colonisation. Elles ne mesurent pas une page tournée. Source : Archives nationales.",
  },
  {
    slug: "francais-souche-discrimines",
    title: "Les Français de souche sont discriminés",
    themes: ["societe"],
    tags: ["discrimination", "Insee"],
    verdict: "non-etabli",
    solidity: 5,
    international: ["L'Insee ne publie pas la catégorie « Français de souche ». L'article 225-1 ne la nomme pas."],
    argumentaireCourt:
      "« Français de souche » n'est pas une catégorie de l'Insee, ni de l'article 225-1. L'article vise l'appartenance et la non-appartenance. Il ne dit pas quel groupe est le plus discriminé.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase nomme un groupe et dit qu'il est discriminé. L'Insee ne découpe pas la population sous ce nom.",
      "L'article 225-1 définit la discrimination par une liste, dont l'appartenance ou la non-appartenance à une ethnie, une nation, une prétendue race ou une religion. Il ne compte pas les victimes par groupe.",
    ],
    figures: [
      { value: "Pas cette case", label: "L'Insee", detail: "Immigré et descendant sont définis. « De souche » ne l'est pas." },
      { value: "Pas un effectif", label: "Article 225-1", detail: "Une définition. Pas un tableau de qui est visé." },
    ],
    facts: [
      {
        heading: "Un nom absent des nomenclatures ouvertes",
        paragraphs: [
          "Sans la catégorie, on ne peut pas dire, à partir de l'Insee, si ce groupe est plus ou moins discriminé. Une autre fiche dit déjà qu'il n'y a pas « presque plus de Français de souche » dans les villes au sens des catégories publiées. Ce n'est pas la même phrase.",
          "L'article 225-1 n'exclut personne du critère. Il ne dit pas non plus que le groupe de la phrase est le plus touché. Le dire sans un tableau inventerait le rang.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas que personne de ce groupe n'est jamais discriminé. L'article ne retire le délit à personne.",
      "Le fichier des atteintes racistes ne sépare pas « la couleur » depuis 2017. Il n'est pas rejoué ici.",
      "« On est chez nous » est un autre slogan. Il n'est pas un taux.",
    ],
    lectures: [
      {
        label: "La lecture du tort subi",
        paragraphs: [
          "Elle juge que le groupe nommé par la phrase subit des distinctions. L'article ouvre cette possibilité juridique. Il ne la compte pas.",
        ],
      },
      {
        label: "La lecture de la catégorie absente",
        paragraphs: [
          "Elle retient que l'Insee ne publie pas ce groupe, et que l'article ne donne pas son rang. Pour elle, la phrase n'est pas établie par ces pages.",
          "Elle ne peut pas en conclure que le délit exclut ce groupe.",
        ],
      },
    ],
    sources: [
      {
        title: "Article 225-1 du code pénal",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045391831",
        date: "En vigueur depuis le 1er septembre 2022",
        note: "Appartenance ou non-appartenance. Pas un effectif par groupe.",
      },
      {
        title: "Immigrés et descendants d'immigrés",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8612512",
        date: "Paru le 18 novembre 2025",
        note: "Catégories publiées : immigré, descendant. Pas « Français de souche ».",
      },
    ],
    argumentaire:
      "« Les Français de souche sont discriminés » n'est pas établi par les pages ouvertes. L'Insee ne publie pas cette catégorie. L'article 225-1 définit une discrimination sans compter les victimes par groupe, et sans exclure personne. Source : Légifrance, Insee.",
  },
  {
    slug: "climat-justifie-decroissance",
    title: "L'urgence climatique justifie la décroissance",
    themes: ["environnement", "economie"],
    verdict: "non-etabli",
    solidity: 5,
    tags: ["climat", "PIB"],
    international: ["« Justifie » est un choix. Le PIB français n'est pas un devoir climatique international."],
    argumentaireCourt:
      "« Justifie » est un choix. L'Insee définit le PIB comme la valeur ajoutée de l'année. Une autre fiche tient l'écart de température. Ni l'un ni l'autre n'écrit qu'il faut arrêter la croissance.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase lie un constat climatique à un devoir économique. Le devoir n'est pas une ligne des comptes.",
      "L'Insee définit la croissance comme le mouvement du PIB, la valeur ajoutée des unités résidentes. Il ne dit pas s'il faut l'arrêter.",
      "L'écart de température est une autre fiche. Le recopier ici sans sa page mélangerait les objets.",
    ],
    figures: [
      { value: "PIB", label: "Ce qui est défini", detail: "Valeur ajoutée. Pas un devoir d'arrêt." },
      { value: "Un choix", label: "« Justifie »", detail: "Passer du climat à la décroissance n'est pas un résultat de mesure." },
    ],
    facts: [
      {
        heading: "Un lien qui n'est pas un compte",
        paragraphs: [
          "Une température peut être mesurée. Une valeur ajoutée peut l'être aussi. Dire que la première justifie d'arrêter la seconde est un jugement. Les deux séries ne portent pas ce mot.",
          "Une autre fiche dit déjà que « il faut en finir avec la croissance » est un choix. Celle-ci ajoute le climat comme raison. La raison reste un choix.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne reprend pas le degré de réchauffement. Il est dans sa fiche, avec son périmètre.",
      "Elle ne dit pas que le climat est sans mesure.",
      "Elle ne dit pas quel taux de croissance viser.",
    ],
    lectures: [
      {
        label: "La lecture qui lie les deux",
        paragraphs: [
          "Elle juge que l'écart de température oblige à réduire la production. Le compte du PIB ne dit pas cette obligation.",
        ],
      },
      {
        label: "La lecture qui sépare les deux",
        paragraphs: [
          "Elle retient que la température et la valeur ajoutée sont deux objets, et que passer de l'un à l'arrêt de l'autre est un choix. Elle ne nie pas la mesure de température tenue ailleurs.",
        ],
      },
    ],
    sources: [
      {
        title: "Produit intérieur brut et grands agrégats en 2025",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8988797?sommaire=8988934",
        date: "Paru le 28 août 2026",
        note: "Le PIB est la valeur ajoutée des unités résidentes. Pas un devoir de décroissance.",
      },
      {
        title: "Climate Change 2022 — Mitigation of Climate Change (Summary Volume)",
        publisher: "GIEC / IPCC AR6 WG III",
        url: "https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_SummaryVolume.pdf",
        date: "2022",
        note: "C.12.2 : PIB mondial au moins doublé 2020–2050 dans les scénarios évalués ; atténuation ≠ décroissance obligatoire.",
      },
    ],
    argumentaire:
      "« L'urgence climatique justifie la décroissance » est un jugement. L'Insee définit le PIB comme une valeur ajoutée. Il ne dit pas qu'il faut l'arrêter. L'écart de température est une autre fiche. « Justifie » reste un choix. Source : Insee.",
  },
  {
    slug: "riches-polluent-100-fois",
    title: "Les riches polluent 100 fois plus",
    themes: ["environnement"],
    tags: ["carbone", "déciles"],
    verdict: "tres-exagere",
    solidity: 2,
    international: ["Empreinte des ménages en France. Un rapport mondial, s'il existe, n'est pas cette fiche."],
    argumentaireCourt:
      "« 100 fois » dépasse les rapports publiés. Insee, émissions indirectes : les 10 % les plus aisés sont à 3,8 fois les 10 % les plus modestes, 19,8 contre 5,2 tonnes. France Stratégie est autour de 3 fois. Pas une moyenne.",
    reviewed: "2026-11-15",
    summary: [
      "Le blog de l'Insee, à partir des postes de dépense, estime que les émissions indirectes des 10 % les plus aisés sont 3,8 fois celles des 10 % les plus modestes : 19,8 tonnes contre 5,2.",
      "France Stratégie retient un autre objet, par ménage, et un rapport d'environ 3 entre le dernier et le premier décile, autour de 45 tonnes contre 15.",
      "Les deux rapports ne sont pas moyennés. Aucun n'est 100.",
    ],
    figures: [
      { value: "3,8 fois", label: "Émissions indirectes", detail: "Insee. 19,8 tonnes contre 5,2. Les 10 % du haut et du bas." },
      { value: "Environ 3", label: "Autre étude, autre objet", detail: "France Stratégie, par ménage. Environ 45 tonnes contre 15. Non moyenné." },
      { value: "100", label: "Le chiffre de la phrase", detail: "Aucun des deux rapports ne le donne." },
    ],
    facts: [
      {
        heading: "Un écart réel, pas ce multiple",
        paragraphs: [
          "Les deux publications disent que l'empreinte monte avec le revenu ou le niveau de vie. Elles ne disent pas que les plus aisés émettent 100 fois plus. Le rapport de l'Insee porte sur les émissions indirectes des personnes. Celui de France Stratégie porte sur des ménages et un total plus large. Les mélanger ferait un troisième chiffre, qui n'est publié nulle part.",
          "100 fois serait un autre ordre. Il n'est pas dans ces pages.",
        ],
      },
    ],
    limits: [
      "3,8 n'est pas le rapport de l'empreinte totale : les émissions directes, dans le même billet, montent moins vite.",
      "Le dernier décile n'est pas « les riches » au sens d'une personne précise. C'est un dixième de la distribution.",
      "Un rapport mondial sur 1 % contre 50 % serait une autre population. Il n'est pas ouvert ici.",
    ],
    lectures: [
      {
        label: "La lecture de l'écart",
        paragraphs: [
          "Elle retient que l'empreinte monte avec le niveau de vie, de l'ordre de 3 à 4 selon l'objet. L'écart est publié.",
          "Elle ne peut pas l'écrire 100.",
        ],
      },
      {
        label: "La lecture du multiple de la phrase",
        paragraphs: [
          "Elle cherche 100 dans ces pages. Il n'y est pas. Le plus grand rapport cité ici est 3,8, sur les seules émissions indirectes.",
          "Elle ne peut pas en conclure que les empreintes sont égales.",
        ],
      },
    ],
    sources: [
      {
        title: "Dis-moi ce que tu consommes, je te donnerai ton empreinte carbone",
        publisher: "Blog de l'Insee",
        url: "https://blog.insee.fr/consommation-vs-empreinte-carbone-calcul-piegeux/",
        date: "Billet, données de dépense 2017 et empreinte",
        note: "Émissions indirectes : 19,8 tonnes contre 5,2, soit 3,8 fois, entre les 10 % du haut et du bas.",
      },
      {
        title: "Enjeux distributifs de l'action pour le climat",
        publisher: "France Stratégie",
        url: "https://www.strategie-plan.gouv.fr/files/files/Publications/Rapport/fs-2023-les_incidences_economiques_de_laction_pour_le_climat-thematique-enjeux_distributifs.pdf",
        date: "2023",
        note: "Rapport d'environ 3 entre déciles extrêmes, par ménage, autour de 45 tonnes contre 15. Non moyenné avec 3,8.",
      },
      {
        title: "Emissions Gap Report 2023",
        publisher: "PNUE / UNEP",
        url: "https://www.unep.org/resources/emissions-gap-report-2023",
        date: "2023",
        note: "Top 10 % revenu ≈ 48 % des émissions de consommation mondiales ; bottom 50 % ≈ 12 %. Pas un ×100.",
      },
    ],
    argumentaire:
      "« Les riches polluent 100 fois plus » est très exagéré au regard des rapports ouverts. L'Insee donne 3,8 fois pour les émissions indirectes, 19,8 tonnes contre 5,2. France Stratégie est autour de 3 fois, par ménage. Les deux ne sont pas moyennés. Aucun n'est 100. Sources : Insee, France Stratégie.",
  },
  {
    slug: "nucleaire-dangereux-depasse",
    title: "Le nucléaire est dangereux et dépassé",
    themes: ["energie"],
    tags: ["RTE", "électricité"],
    verdict: "partiellement-faux",
    solidity: 3,
    international: ["68,1 % est la part dans l'électricité française de 2025. Pas un taux de danger comparé aux autres pays."],
    argumentaireCourt:
      "Partiellement faux. « Dépassé » ne décrit pas la première filière. RTE, 2025 : le nucléaire produit 68,1 % de l'électricité métropolitaine. « Dangereux » n'est pas ce tableau. Une autre fiche tient l'explosion comparée à une bombe.",
    reviewed: "2026-11-15",
    summary: [
      "En 2025, RTE compte 373,0 TWh nucléaires, soit 68,1 % des 547,5 TWh produits en métropole.",
      "« Dépassé » dirait une filière marginale ou sortie d'usage. 68,1 % de l'électricité n'est pas cela.",
      "« Dangereux » est un jugement de risque. Le bilan de production ne le mesure pas. Il ne dit pas non plus que le risque est nul.",
    ],
    figures: [
      { value: "68,1 %", label: "De l'électricité, 2025", detail: "373,0 TWh. France métropolitaine. RTE." },
      { value: "Pas ce mot", label: "« Dangereux »", detail: "Le bilan compte des térawattheures. Pas un indice de danger." },
    ],
    facts: [
      {
        heading: "Une part, pas un jugement de risque",
        paragraphs: [
          "RTE place le nucléaire en tête de la production électrique de 2025. Une filière qui fournit plus des deux tiers de l'électricité de l'année n'est pas dépassée au sens d'un reste marginal. Une autre fiche dit déjà que « marginal » est faux pour cette part.",
          "Le même tableau ne dit pas si la filière est dangereuse. Le danger serait des accidents, des doses, des déchets. Ces objets sont d'autres fiches, ou ne sont pas ouverts ici. Les confondre avec 68,1 % changerait l'unité.",
        ],
      },
    ],
    limits: [
      "68,1 % de l'électricité n'est pas 68,1 % de toute l'énergie.",
      "Cette fiche ne dit pas qu'un accident est impossible. Une autre fiche dit qu'une centrale ne fonctionne pas comme une bombe.",
      "Les déchets ont leurs fiches. Ils ne sont pas relus ici.",
    ],
    lectures: [
      {
        label: "La lecture de la part",
        paragraphs: [
          "Elle retient 68,1 %. Pour elle, « dépassé » ne décrit pas la première source d'électricité de 2025.",
          "Elle ne peut pas en conclure que le risque est nul.",
        ],
      },
      {
        label: "La lecture du risque",
        paragraphs: [
          "Elle juge la filière dangereuse à cause des accidents possibles ou des déchets. Le bilan de production ne confirme ni n'infirme ce jugement.",
          "Elle ne peut pas appeler marginale une part de 68,1 %.",
        ],
      },
    ],
    sources: [
      {
        title: "Bilan électrique 2025 — production",
        publisher: "RTE",
        url: "https://analysesetdonnees.rte-france.com/bilan-electrique-2025/production",
        date: "Année 2025",
        note: "373,0 TWh nucléaires, 68,1 % de la production métropolitaine.",
      },
    ],
    argumentaire:
      "« Le nucléaire est dangereux et dépassé » est partiellement faux sur « dépassé ». RTE, 2025 : 68,1 % de l'électricité métropolitaine, 373 TWh. « Dangereux » n'est pas ce tableau. Ce n'est pas non plus 68,1 % de toute l'énergie. Source : RTE.",
  },
  {
    slug: "macron-extreme-droite",
    title: "Macron est un président d'extrême droite, ou mondialiste",
    themes: ["societe"],
    tags: ["présidence", "étiquette"],
    verdict: "non-etabli",
    solidity: 5,
    international: ["Articles 5 et 88-1 de la Constitution française. Pas un indice de classement des chefs d'État."],
    argumentaireCourt:
      "Les deux étiquettes sont des jugements. L'article 5 dit que le président veille au respect de la Constitution. L'article 88-1 dit que la République participe à l'Union européenne. Aucun ne classe le titulaire.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase colle deux qualificatifs à un président. Aucune nomenclature officielle ouverte ne classe ainsi la fonction.",
      "L'article 5 décrit une fonction : veiller à la Constitution, assurer le fonctionnement des pouvoirs et la continuité de l'État.",
      "L'article 88-1 dit que la République participe à l'Union européenne. Participer n'est pas le second qualificatif de la phrase.",
    ],
    figures: [
      { value: "Article 5", label: "La fonction", detail: "Veiller à la Constitution. Pas une étiquette de camp." },
      { value: "Article 88-1", label: "L'Union", detail: "La République y participe. Le texte ne dit pas le mot de la phrase." },
    ],
    facts: [
      {
        heading: "Une fonction, pas une étiquette",
        paragraphs: [
          "Les articles décrivent ce que le président et la République font au titre de la Constitution. Ils ne disent pas de quel camp est le titulaire, ni s'il est l'un ou l'autre des mots de la phrase.",
          "Coller ces mots, ou les refuser, sont deux jugements. La Constitution ne les tranche pas.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne recense pas les lois votées sous ce mandat.",
      "Elle ne dit pas que participer à l'Union est le second mot de la phrase.",
      "Une autre fiche tient le mot fasciste, avec les dictionnaires. Ce n'est pas le même mot.",
    ],
    lectures: [
      {
        label: "La lecture des étiquettes",
        paragraphs: [
          "Elle applique à la fonction les qualificatifs de la phrase, à partir de lois ou de phrases publiques. La Constitution ne porte pas ces qualificatifs.",
        ],
      },
      {
        label: "La lecture des articles",
        paragraphs: [
          "Elle s'arrête à la fonction et à la participation à l'Union, telles qu'écrites. Pour elle, les étiquettes ne sont pas le texte.",
          "Elle ne peut pas dire que chaque loi du mandat est neutre. Les lois ne sont pas ouvertes ici.",
        ],
      },
    ],
    sources: [
      {
        title: "Constitution du 4 octobre 1958",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
        date: "Texte en vigueur",
        note: "Article 5 : la fonction présidentielle. Article 88-1 : participation à l'Union européenne.",
      },
    ],
    argumentaire:
      "« Macron est un président d'extrême droite, ou mondialiste » est un jugement. L'article 5 décrit la fonction. L'article 88-1 dit que la République participe à l'Union. Aucun ne classe le titulaire. Les deux lectures restent ouvertes. Source : Conseil constitutionnel.",
  },
  {
    slug: "elections-truquees",
    title: "Les élections sont truquées",
    themes: ["societe"],
    tags: ["vote", "Conseil constitutionnel"],
    verdict: "non-etabli",
    solidity: 4,
    international: [
      "OSCE/BIDDH et IDEA : observation et indices d'intégrité électorale pays par pays. Des irrégularités existent ailleurs ; cela n'établit pas que les élections françaises sont « truquées ».",
    ],
    argumentaireCourt:
      "« Truquées » n'est pas établi par les pages ouvertes. La Constitution charge le Conseil constitutionnel de veiller à l'élection présidentielle et de proclamer les résultats. Elle ne publie pas une fraude, ni son absence chiffrée.",
    reviewed: "2026-11-15",
    summary: [
      "L'article 58 charge le Conseil constitutionnel de veiller à la régularité de l'élection du président et de proclamer les résultats.",
      "Proclamer n'est pas mesurer une fraude nationale. Ne pas avoir ouvert une annulation générale n'est pas non plus un taux de bulletins faux.",
      "La phrase dit que les élections sont truquées. Aucune décision ouverte ici ne le constate pour l'ensemble du scrutin.",
    ],
    figures: [
      { value: "Article 58", label: "Le contrôle", detail: "Régularité de l'élection présidentielle. Proclamation des résultats." },
      { value: "Pas un taux", label: "La fraude", detail: "Aucune part de bulletins irréguliers n'est ouverte dans cette fiche." },
    ],
    facts: [
      {
        heading: "Un contrôle, pas un constat de trucage",
        paragraphs: [
          "L'article 58 organise un contrôle et une proclamation. Il ne dit pas que le scrutin est truqué. Il ne donne pas non plus le nombre de fraudes constatées.",
          "Une fraude locale, si elle était jugée, serait un cas. La phrase dit « les élections », au sens d'un ensemble. Cet ensemble n'est pas établi par l'article.",
        ],
      },
    ],
    limits: [
      "Cette fiche n'a pas ouvert le contentieux d'un scrutin précis.",
      "L'absence d'une annulation générale dans les pages lues n'est pas un certificat chiffré.",
      "Les élections locales ont d'autres juges. Elles ne sont pas toutes dans l'article 58.",
    ],
    lectures: [
      {
        label: "La lecture du trucage",
        paragraphs: [
          "Elle juge que le résultat ne traduit pas les bulletins. L'article 58 ne constate pas ce décalage. Aucun taux n'est ouvert ici.",
        ],
      },
      {
        label: "La lecture de la proclamation",
        paragraphs: [
          "Elle retient qu'un contrôle est prévu et que les résultats sont proclamés. Pour elle, la phrase d'un trucage général n'est pas le texte.",
          "Elle ne peut pas transformer la proclamation en une preuve que chaque bureau est sans incident.",
        ],
      },
    ],
    sources: [
      {
        title: "ODIHR Elections / Electoral integrity",
        publisher: "OSCE/BIDDH / IDEA",
        url: "https://www.osce.org/odihr/elections",
        date: "Cadre",
      },
      {
        title: "Constitution du 4 octobre 1958",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
        date: "Texte en vigueur",
        note: "Article 58 : régularité de l'élection présidentielle et proclamation des résultats.",
      },
    ],
    argumentaire:
      "« Les élections sont truquées » n'est pas établi par les pages ouvertes. L'article 58 charge le Conseil constitutionnel de veiller à l'élection présidentielle et de proclamer les résultats. Il ne publie pas une fraude d'ensemble, ni un taux de bulletins faux. Les deux lectures restent ouvertes. Source : Conseil constitutionnel.",
  },
  {
    slug: "ue-detruit-les-nations",
    title: "L'Union européenne détruit volontairement les nations",
    themes: ["societe"],
    tags: ["traité", "identité nationale"],
    verdict: "trop-categorique",
    solidity: 3,
    international: ["Article 4 du traité sur l'Union européenne. Le texte vise les États membres, pas une nation hors de l'Union."],
    argumentaireCourt:
      "« Volontairement détruit » n'est pas le traité. L'article 4 dit que l'Union respecte l'identité nationale des États, inhérente à leurs structures fondamentales, et que la sécurité nationale reste la leur.",
    reviewed: "2026-11-15",
    summary: [
      "L'article 4, paragraphe 2, dit que l'Union respecte l'égalité des États membres et leur identité nationale, inhérente à leurs structures fondamentales politiques et constitutionnelles.",
      "Il ajoute que l'Union respecte les fonctions essentielles de l'État, dont l'intégrité territoriale, l'ordre public et la sécurité nationale, laquelle reste de la seule responsabilité de chaque État.",
      "« Détruit volontairement » est une intention. L'article écrit un respect. Il ne mesure pas l'effet réel des politiques sur les nations.",
    ],
    figures: [
      { value: "Article 4", label: "L'identité nationale", detail: "L'Union la respecte, dit le traité. Structures politiques et constitutionnelles." },
      { value: "Sécurité", label: "Reste à l'État", detail: "Le texte le dit expressément. Il ne dit pas une volonté de détruire." },
      { value: "Pas mesuré", label: "L'effet réel", detail: "Le traité écrit un devoir. Il ne publie pas un bilan de disparition des nations." },
    ],
    facts: [
      {
        heading: "Un devoir écrit, pas une intention contraire",
        paragraphs: [
          "L'article 4 pose d'abord que les compétences non attribuées à l'Union restent aux États. Il pose ensuite le respect de l'identité nationale et des fonctions essentielles de l'État. Il pose aussi une coopération loyale : les États exécutent les obligations des traités.",
          "La phrase dit une destruction volontaire. Le verbe du paragraphe 2 est respecter. L'effet des politiques peut être jugé à part. Il n'est pas ce paragraphe, et il n'est pas chiffré ici.",
        ],
      },
    ],
    limits: [
      "Respecter, dans un traité, ne prouve pas que chaque politique laisse les États inchangés.",
      "Cette fiche n'ouvre pas un domaine précis, agriculture, commerce ou monnaie.",
      "L'article 88-1 de la Constitution dit que la République participe à l'Union. Il ne dit pas qu'elle y disparaît.",
    ],
    lectures: [
      {
        label: "La lecture du texte",
        paragraphs: [
          "Elle retient que le traité écrit le respect de l'identité nationale et réserve la sécurité nationale aux États. Pour elle, « détruit volontairement » n'est pas la phrase signée.",
          "Elle ne peut pas en conclure que les politiques n'ont aucun effet sur les États.",
        ],
      },
      {
        label: "La lecture de l'effet",
        paragraphs: [
          "Elle juge que des compétences mises en commun réduisent les nations, et elle appelle cela une destruction. L'article écrit un respect et une coopération. Il ne mesure pas cette destruction.",
          "Elle ne peut pas remplacer le verbe du traité par une intention qu'il n'écrit pas.",
        ],
      },
    ],
    sources: [
      {
        title: "Article 4 du traité sur l'Union européenne",
        publisher: "EUR-Lex",
        url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A12016M004",
        date: "Version consolidée, 2016",
        note: "Respect de l'identité nationale. Sécurité nationale réservée à chaque État. Compétences non attribuées restent aux États.",
      },
    ],
    argumentaire:
      "« L'Union européenne détruit volontairement les nations » est trop catégorique. L'article 4 dit que l'Union respecte l'identité nationale des États et que la sécurité nationale reste la leur. C'est un devoir écrit, pas une intention de détruire, et pas un bilan des effets. Source : EUR-Lex.",
  },
];


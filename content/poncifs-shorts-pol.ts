import type { Poncif } from "@/lib/types";

/**
 * Lot Shorts « Politique / Géopol / Médias » — novembre 2026.
 */
export const PONCIFS_SHORTS_POL: Poncif[] = [
  {
    slug: "france-dictature-sanitaire-numerique",
    title: "La France est devenue une dictature sanitaire et numérique",
    themes: ["numerique", "societe"],
    tags: ["démocratie", "libertés", "jugement"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "V-Dem / IDEA : la France reste classée parmi les démocraties libérales. Critiquer des lois sanitaires ou numériques n'équivaut pas au sens politique de « dictature ».",
    ],
    argumentaireCourt:
      "Non établi / jugement. On peut critiquer des mesures sanitaires ou numériques. « Dictature » désigne un régime sans alternance libre. La France vote, conteste en justice, publie le JO — le mot ne tient pas comme fait.",
    reviewed: "2026-11-26",
    summary: [
      "Des restrictions (crise sanitaire, contenus en ligne) ont existé et se discutent.",
      "Une dictature, au sens politique courant, n'a pas d'élections compétitives ni de séparation des pouvoirs effective.",
      "Sans critère vérifiable partagé, « dictature sanitaire et numérique » reste un verdict moral.",
    ],
    figures: [
      { value: "Jugement", label: "« Dictature »", detail: "Pas une catégorie Insee / JO." },
      { value: "Élections", label: "Cadre", detail: "Alternance et contentieux possibles." },
    ],
    facts: [
      {
        heading: "Mot vs mesures",
        paragraphs: [
          "On peut documenter une loi, un décret, une amende, une censure de plateforme. On ne peut pas transformer chaque contrainte en « dictature » sans vider le mot.",
          "Les tribunaux, le Parlement, la presse critique et les élections continuent de fonctionner — y compris pour contester des mesures sanitaires ou numériques.",
        ],
      },
    ],
    limits: ["Des classements internationaux de démocratie sont discutables ; aucun ne pose la France en dictature au sens usuel."],
    lectures: [
      {
        label: "Poncif",
        paragraphs: ["Absolu qui empêche de discuter une loi précise."],
      },
      {
        label: "Débat",
        paragraphs: ["Quelle proportionnalité, quels recours — texte par texte."],
      },
    ],
    sources: [
      {
        title: "V-Dem / Global State of Democracy",
        publisher: "V-Dem / International IDEA",
        url: "https://v-dem.net/",
        date: "Livraisons récentes",
      },
      {
        title: "Constitution / élections",
        publisher: "Conseil constitutionnel / service-public",
        url: "https://www.conseil-constitutionnel.fr/",
        date: "Cadre",
        note: "Recours et contrôle de constitutionnalité existent.",
      },
    ],
    argumentaire:
      "« La France est une dictature sanitaire et numérique » est non établi. Critiquer des mesures : légitime. « Dictature » au sens de régime : ne tient pas face aux élections et recours. Jugement de valeur.",
  },
  {
    slug: "brics-detruisent-dollar-annee",
    title: "Les BRICS vont détruire le dollar et la domination occidentale dès l'année prochaine",
    themes: ["economie", "societe"],
    tags: ["dollar", "brics", "fmi", "réserves"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "FMI COFER : le dollar reste ~58 % des réserves de change déclarées (2024) — en baisse lente depuis des décennies, pas un effondrement « l'an prochain ». Yuan ~2 %.",
    ],
    argumentaireCourt:
      "Très exagéré. Diversification progressive des réserves : réelle. « Détruire dès l'année prochaine » : aucune série FMI ne le dit. Dollar encore dominant ; yuan marginal dans les réserves.",
    reviewed: "2026-11-26",
    summary: [
      "La part du dollar dans les réserves a reculé sur 20 ans — vers d'autres devises, pas seulement le yuan.",
      "Les BRICS pèsent dans le commerce et les réserves, mais n'ont pas d'alternative liquide comparable au dollar.",
      "« Dès l'année prochaine » est une date de punchline, pas une projection COFER.",
    ],
    figures: [
      { value: "~58 %", label: "Part USD réserves", detail: "COFER / FMI, S1 2024 — vs ~72 % fin années 1990." },
      { value: "~2 %", label: "Part yuan", detail: "Même cadre — faible, stagnante récemment." },
      { value: "Lent", label: "Recul USD", detail: "FMI : pas d'accélération claire type « destruction »." },
    ],
    facts: [
      {
        heading: "Ce que dit le FMI",
        paragraphs: [
          "Les données COFER montrent une baisse progressive de la part du dollar dans les réserves déclarées, compensée surtout par des devises « non traditionnelles » (AUD, CAD, KRW, CNY, etc.), pas par un remplacement brutal.",
          "Les tests évoqués par le FMI ne montrent pas d'accélération nette attribuable aux seules sanctions. « Détruire l'an prochain » n'est pas une lecture de ce tableau.",
        ],
      },
    ],
    limits: ["Pays non déclarants COFER : marge d'incertitude. Commerce en devises locales ≠ mort du dollar de réserve."],
    lectures: [
      {
        label: "Poncif",
        paragraphs: ["Vend l'effondrement imminent pour du contenu géopol."],
      },
      {
        label: "Débat",
        paragraphs: ["Diversification réelle, lente — horizons décennaux, pas « l'an prochain »."],
      },
    ],
    sources: [
      {
        title: "Dollar dominance in the international reserve system: an update",
        publisher: "FMI",
        url: "https://www.imf.org/en/blogs/articles/2024/06/11/dollar-dominance-in-the-international-reserve-system-an-update",
        date: "2024",
        note: "Part USD en baisse progressive ; pas destruction immédiate.",
      },
    ],
    argumentaire:
      "« Les BRICS détruisent le dollar dès l'année prochaine » est très exagéré. FMI : USD ~58 % des réserves, recul lent ; yuan ~2 %. Diversification ≠ annihilation datée. Source : FMI COFER.",
  },
  {
    slug: "otan-usa-seuls-guerres",
    title: "L'OTAN et les États-Unis sont les seuls responsables de toutes les guerres actuelles",
    themes: ["societe"],
    tags: ["otan", "conflits", "jugement"],
    verdict: "trop-categorique",
    solidity: 4,
    international: [
      "SIPRI Yearbook / fiches OTAN : acteurs militaires multiples (États-Unis, Chine, Russie, acteurs régionaux). « Seuls responsables de toutes les guerres » n'est pas le constat de ces inventaires.",
    ],
    argumentaireCourt:
      "Trop catégorique. Les USA/OTAN sont acteurs dans plusieurs théâtres. « Seuls » et « toutes les guerres » excluent d'autres États et groupes. Un débat sur la responsabilité américaine est possible ; l'absolu unique non.",
    reviewed: "2026-11-26",
    summary: [
      "Attribuer toute guerre contemporaine à un seul camp est une lecture propagandiste miroir.",
      "On peut documenter interventions, ventes d'armes, alliances — cas par cas.",
      "Le slogan ferme l'enquête avant d'ouvrir les faits.",
    ],
    figures: [
      { value: "Absolu", label: "« Seuls » / « toutes »", detail: "Deux mots qui cassent la phrase." },
      { value: "Cas par cas", label: "Méthode", detail: "Chaque conflit a un dossier." },
    ],
    facts: [
      {
        heading: "Absolu vs dossiers",
        paragraphs: [
          "Une fiche de faits peut relater une résolution ONU, un traité, un bilan de victimes, une intervention. Elle ne peut pas valider « toutes les guerres » + « seuls responsables » sans inventaire exhaustif — que le slogan refuse.",
          "D'autres États et organisations armées déclenchent, entretiennent ou aggravent des conflits. Le reconnaître n'excuse personne ; nier l'absolu non plus.",
        ],
      },
    ],
    limits: ["Cette fiche ne tranche aucun conflit particulier."],
    lectures: [
      {
        label: "Poncif",
        paragraphs: ["Un coupable unique pour tout le globe."],
      },
      {
        label: "Débat",
        paragraphs: ["Responsabilités croisées, dossiers ouverts — pas le « seuls »."],
      },
    ],
    sources: [
      {
        title: "SIPRI Yearbook / OTAN factsheets",
        publisher: "SIPRI / OTAN",
        url: "https://www.sipri.org/yearbook",
        date: "Série",
      },
      {
        title: "Nations Unies — paix et sécurité",
        publisher: "ONU",
        url: "https://www.un.org/fr/global-issues/peace-and-security",
        date: "Portail",
        note: "Cadre multilatéral des conflits — pluralité d'acteurs.",
      },
    ],
    argumentaire:
      "« L'OTAN et les USA sont les seuls responsables de toutes les guerres » est trop catégorique. Responsabilités américaines/alliées : débatables dossier par dossier. « Seuls » + « toutes » : absurde factuel.",
  },
  {
    slug: "associations-subventionnees-mafias",
    title: "Les associations subventionnées sont des mafias qui vivent sur le dos du contribuable",
    themes: ["economie", "societe"],
    tags: ["associations", "subventions", "jugement"],
    verdict: "trop-categorique",
    solidity: 4,
    international: [
      "Le secteur associatif subventionné existe dans toute l'OCDE (culture, social, sport). Fraudes et contrôles existent ; « toutes = mafias » n'est pas une statistique.",
    ],
    argumentaireCourt:
      "Trop catégorique. Des associations reçoivent des subventions publiques contrôlées ; des fraudes sont poursuivies. « Mafias » pour tout le secteur : jugement absolu, pas une série.",
    reviewed: "2026-11-26",
    summary: [
      "Subvention ≠ mafia. La mafia est une organisation criminelle.",
      "Des contrôles, des Cours des comptes locales, des remboursements existent précisément parce que l'argent public se vérifie.",
      "Pointer un scandale précis est légitime ; généraliser à « les associations » non.",
    ],
    figures: [
      { value: "Trop absolu", label: "« Les » + « mafias »", detail: "Tout le secteur." },
      { value: "Cas", label: "Fraudes", detail: "Existent — ne définissent pas le tout." },
    ],
    facts: [
      {
        heading: "Cadre",
        paragraphs: [
          "Les collectivités et l'État publient des subventions ; les associations loi 1901 ont des obligations comptables selon seuils. Des chambres régionales des comptes examinent des organismes.",
          "Des détournements ont été jugés. En déduire que le secteur entier est une mafia est le même sophisme que « un médecin véreux ⇒ toute la médecine ».",
        ],
      },
    ],
    limits: ["Pas de chiffre unique « part mafieuse » — le slogan n'en fournit pas non plus."],
    lectures: [
      {
        label: "Poncif",
        paragraphs: ["Diabolise le tissu associatif d'un coup."],
      },
      {
        label: "Débat",
        paragraphs: ["Critères d'attribution, évaluation d'impact, sanctions — dossier par dossier."],
      },
    ],
    sources: [
      {
        title: "Associations — obligations",
        publisher: "service-public.fr",
        url: "https://www.service-public.fr/associations",
        date: "Portail",
        note: "Cadre légal et comptable.",
      },
    ],
    argumentaire:
      "« Les associations subventionnées sont des mafias » est trop catégorique. Subventions contrôlées ; fraudes ponctuelles ≠ essence du secteur. Jugement absolu.",
  },
];

import type { Poncif } from "@/lib/types";

/**
 * Lot e-penser — nov. 2026.
 * Pistes vulgarisation (sources dans les descriptions YouTube) ;
 * preuves = organismes / essais / académie. Pas la vidéo comme preuve.
 */
export const PONCIFS_SHORTS_EPENSER: Poncif[] = [
  {
    slug: "chloroquine-guerit-covid-raoult",
    title: "La chloroquine guérit le COVID, Raoult avait raison et on l'a censuré",
    themes: ["sante"],
    tags: ["covid", "hydroxychloroquine", "recovery", "hcsp"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Essai RECOVERY (UK, NEJM) : hydroxychloroquine sans bénéfice de mortalité à 28 jours chez les hospitalisés. HCSP FR : ne pas prescrire. Vulgarisation : e-penser « La chloroquine, en fait… ça MARCHE !!! » — sources en description.",
    ],
    argumentaireCourt:
      "Faux comme « guérit ». Les grands essais (RECOVERY) n'ont pas montré de baisse de mortalité. HCSP : ne pas prescrire. La controverse médiatique ≠ preuve clinique.",
    reviewed: "2026-11-26",
    summary: [
      "L'hydroxychloroquine / chloroquine a été proposée tôt en 2020 sur des études petites ou non randomisées.",
      "RECOVERY (NEJM) : pas de mortalité à 28 jours plus basse chez les hospitalisés sous HCQ vs soins standards.",
      "HCSP : ne pas prescrire (ambulatoire, hôpital, prophylaxie). Ce n'est pas une « censure » de la physique — c'est l'absence de bénéfice dans les essais.",
    ],
    figures: [
      { value: "27 % vs 25 %", label: "Mortalité J28", detail: "RECOVERY : HCQ vs soins usuels — pas de bénéfice (RR 1,09)." },
      { value: "Ne pas", label: "HCSP", detail: "Avis : ne pas prescrire HCQ/chloroquine pour le COVID." },
      { value: "Arrêt", label: "Bras essai", detail: "Inclusions HCQ stoppées faute d'efficacité." },
    ],
    facts: [
      {
        heading: "Ce que mesurent les essais",
        paragraphs: [
          "RECOVERY (Royaume-Uni) : essai randomisé ouvert. Mortalité à 28 jours : 27,0 % sous hydroxychloroquine contre 25,0 % sous soins standards (rate ratio 1,09 ; IC 95 % 0,97–1,23). Pas de bénéfice clinique démontré chez les hospitalisés.",
          "Les inclusions dans le bras HCQ ont été fermées après analyse intermédiaire faute d'efficacité. D'autres bras de la même plateforme ont pu montrer des bénéfices pour d'autres molécules — le design n'était pas « anti-Raoult » par construction.",
        ],
      },
      {
        heading: "France : recommandation, pas complot",
        paragraphs: [
          "Le Haut Conseil de la santé publique a recommandé de ne pas prescrire chloroquine / hydroxychloroquine (seule ou avec azithromycine) pour le COVID, quelle que soit la situation clinique examinée dans l'avis.",
          "« On l'a censuré » confond un débat scientifique + régulation sanitaire avec une preuve que le médicament marche. L'absence de preuve d'efficacité dans les grands essais n'est pas une preuve de complot.",
        ],
      },
    ],
    limits: [
      "Les essais hospitaliers ne tranchent pas chaque protocole ambulatoire précoce jamais testé correctement. Ils tranchent la phrase « guérit le COVID » telle qu'elle a circulé.",
      "L'HCQ reste un médicament utile pour d'autres indications (lupus, etc.) — hors COVID.",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Un génie a trouvé le remède ; l'establishment l'a étouffé."] },
      { label: "Débat", paragraphs: ["Essais randomisés d'abord. Médiatisation ≠ efficacité."] },
    ],
    sources: [
      {
        title: "Effect of Hydroxychloroquine in Hospitalized Patients with Covid-19",
        publisher: "RECOVERY / NEJM",
        url: "https://www.nejm.org/doi/full/10.1056/nejmoa2022926",
        date: "2020",
        note: "Pas de baisse de mortalité à J28.",
      },
      {
        title: "Hydroxychloroquine results",
        publisher: "RECOVERY Trial",
        url: "https://www.recoverytrial.net/results/hydroxychloroquine-results",
        date: "2020",
        note: "Synthèse officielle de l'essai.",
      },
      {
        title: "Coronavirus SARS-CoV-2 : recommandations thérapeutiques",
        publisher: "HCSP",
        url: "https://www.hcsp.fr/Explore.cgi/AvisRapportsDomaine?clefr=954",
        date: "25 novembre 2020",
        note: "Ne pas prescrire chloroquine / HCQ.",
      },
    ],
    argumentaire:
      "« La chloroquine guérit le COVID » est faux au sens des grands essais. RECOVERY/NEJM : pas de bénéfice de mortalité chez les hospitalisés. HCSP : ne pas prescrire. Controverse ≠ preuve. Sources : NEJM, RECOVERY, HCSP.",
  },
  {
    slug: "taux-bovis-energie-vitale",
    title: "Le taux Bovis mesure ton énergie vitale, les médecins le cachent",
    themes: ["sante"],
    tags: ["bovis", "radiesthésie", "pseudo-science", "afis"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Aucun organisme de métrologie / santé ne valide le « bovis » comme unité physique. AFIS : échelle radiesthésique sans protocole reproductible. Vulgarisation : e-penser « Le Bovis… ».",
    ],
    argumentaireCourt:
      "Non établi. Le « bovis » n'est pas une unité scientifique. Pendule + ressenti ≠ mesure. « Les médecins cachent » est un jugement sans série.",
    reviewed: "2026-11-26",
    summary: [
      "Le « taux Bovis » vient de la radiesthésie (biomètre d'Alfred Bovis) : une graduation associée à un pendule.",
      "Aucune définition physique stable, aucun protocole reproductible en double aveugle pour une « énergie vitale ».",
      "Les tests sourciers / pendule en conditions contrôlées ne dépassent en général pas le hasard (effet idéomoteur).",
    ],
    figures: [
      { value: "0", label: "Unité SI", detail: "Pas dans le Système international d'unités." },
      { value: "Pendule", label: "Instrument", detail: "Réponse liée à l'opérateur, pas à un capteur calibré." },
      { value: "Hasard", label: "Tests contrôlés", detail: "Expériences sourciers (Munich, etc.) ≈ chance." },
    ],
    facts: [
      {
        heading: "Une échelle, pas une physique",
        paragraphs: [
          "AFIS (Jacques Bolard) : le bovis est présenté comme « taux vibratoire » ou « énergie cosmo-tellurique » — notion mal définie, qui varie selon les auteurs. On a même assimilé le bovis à l'ångström puis changé les graduations de la réglette : le pendule « s'adapte ».",
          "Sans grandeur définie, sans instrument calibré indépendant de l'opérateur, ce n'est pas une mesure au sens scientifique.",
        ],
      },
      {
        heading: "Radiesthésie et idéomoteur",
        paragraphs: [
          "Les mouvements de baguette / pendule s'expliquent largement par l'effet idéomoteur (mouvements inconscients). Les grandes expériences en double aveugle sur la sourcellerie n'ont pas montré d'efficacité au-delà du hasard.",
          "« Les médecins le cachent » suppose une réalité mesurée qu'on refuserait. Or la littérature médicale n'utilise pas le bovis comme biomarqueur : ce n'est pas une dissimulation, c'est une absence d'objet.",
        ],
      },
    ],
    limits: [
      "Pointer le vide n'interdit pas le bien-être subjectif. Ça interdit de vendre le bovis comme diagnostic médical.",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Une unité secrète prouve ton aura ; la médecine officielle refuse."] },
      { label: "Débat", paragraphs: ["Mesure = protocole reproductible. Ici : ressenti."] },
    ],
    sources: [
      {
        title: "1 bovis = 1 angström ?",
        publisher: "AFIS / Science et pseudo-sciences",
        url: "https://www.afis.org/1-bovis-1-angstrom",
        date: "2016",
        note: "Critique de l'unité et de la réglette.",
      },
      {
        title: "Radiesthésie",
        publisher: "Wikipédia (synthèse + refs expériences)",
        url: "https://fr.wikipedia.org/wiki/Radiesth%C3%A9sie",
        date: "page",
        note: "Cadre historique ; pointer les expériences Munich / idéomoteur via les refs.",
      },
    ],
    argumentaire:
      "« Le taux Bovis mesure ton énergie vitale » est non établi. Pas d'unité SI, pas de protocole reproductible (AFIS). Pendule = idéomoteur. « Les médecins cachent » n'a pas de série. Source : AFIS.",
  },
  {
    slug: "inversion-poles-fin-du-monde",
    title: "L'inversion des pôles magnétiques va tous nous tuer",
    themes: ["environnement"],
    tags: ["pôles", "usgs", "nasa", "géomagnétisme"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "USGS : pas de corrélation extinctions ↔ inversions. NASA : archive fossile sans apocalypse. Champ ne disparaît pas d'un coup.",
    ],
    argumentaireCourt:
      "Très exagéré. Les inversions existent (lente, fréquente géologiquement). USGS/NASA : pas d'extinctions de masse liées. Ce n'est pas une extinction flash.",
    reviewed: "2026-11-26",
    summary: [
      "Le champ magnétique s'est inversé des centaines de fois (dernière inversion majeure ~780 000 ans).",
      "Le processus dure des siècles à des millénaires ; le champ s'affaiblit et se complexifie, il ne s'éteint pas d'un coup.",
      "USGS : aucune preuve de corrélation avec les extinctions de masse.",
    ],
    figures: [
      { value: "~780 ka", label: "Dernière inversion", detail: "Ordre de grandeur USGS / NASA." },
      { value: "183", label: "Inversions / 83 Ma", detail: "NASA : enregistrement paléomagnétique." },
      { value: "Non", label: "Extinctions liées", detail: "USGS FAQ : pas de corrélation." },
    ],
    facts: [
      {
        heading: "Ce qu'est une inversion",
        paragraphs: [
          "Les pôles magnétiques (pas les pôles géographiques) échangent leurs rôles. NASA : ~183 fois en 83 millions d'années ; moyenne ~300 000 ans entre inversions ; dernière il y a ~780 000 ans.",
          "Ce n'est pas instantané : centaines à milliers d'années. Pendant la transition, le champ s'affaiblit et peut devenir multipolaire — l'atmosphère + magnétosphère continuent de protéger largement.",
        ],
      },
      {
        heading: "Apocalypse Shorts vs archives",
        paragraphs: [
          "USGS : « No. There is no evidence of a correlation between mass extinctions and magnetic pole reversals. »",
          "NASA : fossiles et sédiments des inversions passées ne montrent pas d'événements « doomsday ». Des effets possibles (réseaux électriques, navigation animale) ≠ extinction de l'humanité.",
          "USGS : la baisse actuelle d'intensité (~10 % depuis le XIXe) n'implique pas qu'une inversion soit imminente.",
        ],
      },
    ],
    limits: [
      "Des études discutent d'effets climatiques régionaux lors d'excursions (ex. Laschamp). Ce n'est pas le slogan « on va tous mourir ».",
      "Une inversion pourrait compliquer satellites / réseaux — débat d'ingénierie, pas d'extinction flash.",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Boussole à l'envers = fin du monde demain."] },
      { label: "Débat", paragraphs: ["Phénomène géologique lent ; surveiller infrastructures, pas YouTube apocalypse."] },
    ],
    sources: [
      {
        title: "Do any mass extinctions correlate with magnetic reversals?",
        publisher: "USGS",
        url: "https://www.usgs.gov/faqs/do-any-mass-extinctions-correlate-magnetic-reversals",
        date: "FAQ",
        note: "Pas de corrélation extinctions.",
      },
      {
        title: "Are we about to have a magnetic reversal?",
        publisher: "USGS",
        url: "https://www.usgs.gov/faqs/are-we-about-have-a-magnetic-reversal",
        date: "FAQ",
        note: "Presque certainement non comme événement imminent.",
      },
      {
        title: "Flip Flop: Why Variations in Earth's Magnetic Field Aren't Causing Today's Climate Change",
        publisher: "NASA",
        url: "https://science.nasa.gov/science-research/earth-science/flip-flop-why-variations-in-earths-magnetic-field-arent-causing-todays-climate-change/",
        date: "2021",
        note: "Inversions fréquentes ; pas d'apocalypse fossile.",
      },
    ],
    argumentaire:
      "« L'inversion des pôles va tous nous tuer » est très exagéré. USGS/NASA : inversions réelles, lentes ; pas de lien avec extinctions de masse. Sources : USGS, NASA.",
  },
  {
    slug: "rhume-antibiotiques-automatiques",
    title: "Dès que tu tousses, faut des antibiotiques",
    themes: ["sante"],
    tags: ["rhume", "antibiotiques", "ameli", "has"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Consensus infectiologie : antibiotiques = bactéries. Rhume/rhinopharyngite = viral. Ameli / HAS FR. Vulgarisation : e-penser « Pourquoi la science capitule face au rhume ? ».",
    ],
    argumentaireCourt:
      "Faux pour le rhume / rhinopharyngite non compliquée. Viral → antibiotiques inutiles. Ameli/HAS : pas d'antibiotique. Antibiorésistance réelle.",
    reviewed: "2026-11-26",
    summary: [
      "Le rhume (rhinopharyngite aiguë) est presque toujours viral.",
      "HAS : pas d'antibiotique chez l'adulte avec rhinopharyngite aiguë.",
      "Ameli : les antibiotiques n'accélèrent pas la guérison virale et favorisent les résistances.",
    ],
    figures: [
      { value: "Viral", label: "Rhume", detail: "Ameli : origine virale → antibiotiques non justifiés." },
      { value: "0", label: "ATB recommandés", detail: "HAS fiche mémo rhinopharyngite adulte." },
      { value: "Résistance", label: "Coût collectif", detail: "Usage inutile → bactéries plus dures à traiter." },
    ],
    facts: [
      {
        heading: "Ce que disent Ameli et HAS",
        paragraphs: [
          "Ameli : la rhinopharyngite guérit spontanément ; traitement symptomatique (lavage nasal, antalgiques). Pas d'antibiotiques chez l'adulte comme chez l'enfant tant qu'il n'y a pas de complication bactérienne documentée.",
          "HAS (fiche mémo) : « Pas d'antibiotique chez un adulte ayant une rhinopharyngite aiguë. »",
          "Ameli rappelle aussi que « dès que ça dure, ATB » est faux : la durée seule ne décide pas.",
        ],
      },
    ],
    limits: [
      "Otite, sinusite bactérienne, angine streptococcique : autre débat, avec tests / critères cliniques. La fiche vise le slogan « dès que tu tousses ».",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Antibiotique = remède universel de l'hiver."] },
      { label: "Débat", paragraphs: ["Réserver les ATB aux bactéries. Campagne Ameli historique."] },
    ],
    sources: [
      {
        title: "Rhinopharyngite de l'adulte : quel traitement ?",
        publisher: "Ameli",
        url: "https://www.ameli.fr/assure/sante/themes/rhinopharyngite-adulte/traitement-medical",
        date: "page",
        note: "Pas d'antibiotiques ; viral.",
      },
      {
        title: "Choix et durées d'antibiothérapies : rhinopharyngite aiguë de l'adulte",
        publisher: "HAS",
        url: "https://www.has-sante.fr/upload/docs/application/pdf/2021-08/fiche_memo_rhinopharyngite_angine_adulte_durees_antibiotherapies.pdf",
        date: "MAJ 2024",
        note: "Pas d'antibiotique.",
      },
      {
        title: "Antibiotiques : démêler le vrai du faux",
        publisher: "Ameli",
        url: "https://www.ameli.fr/assure/sante/medicaments/utiliser-recycler-medicaments/bien-utiliser-les-antibiotiques/antibiotiques-demeler-le-vrai-du-faux",
        date: "page",
        note: "Rhume / grippe : ATB inefficaces.",
      },
      {
        title: "Antimicrobial resistance",
        publisher: "OMS",
        url: "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance",
        date: "Fiche",
        note: "Mésusage / surusage des antibiotiques = moteur de résistance ; inutiles sur infections virales.",
      },
    ],
    argumentaire:
      "« Dès que tu tousses, faut des antibiotiques » est faux pour le rhume. Ameli/HAS : rhinopharyngite virale, pas d'ATB. Sources : Ameli, HAS.",
  },
  {
    slug: "crispr-bebes-sur-mesure-fin-humanite",
    title: "Avec CRISPR on va créer des bébés sur mesure et détruire l'humanité",
    themes: ["sante", "environnement"],
    tags: ["crispr", "ntg", "anses", "édition génomique"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "CRISPR = outil (ciseaux moléculaires). Anses : NTG / plantes → évaluation cas par cas. Germline humaine : encadrée / interdite dans de nombreux cadres. Vulgarisation : e-penser CRISPR.",
    ],
    argumentaireCourt:
      "Trop catégorique. CRISPR existe et accélère l'édition. « Bébé sur mesure + fin de l'humanité » saute de la technique à la dystopie. Anses : risques à évaluer, pas essence apocalyptique.",
    reviewed: "2026-11-26",
    summary: [
      "CRISPR-Cas9 permet de couper / éditer l'ADN de façon plus ciblée que les anciennes méthodes.",
      "Anses : pour les plantes NTG, évaluation sanitaire et environnementale adaptée, cas par cas.",
      "Modifier la lignée germinale humaine n'est pas « le marché ouvert » : cadre éthique et légal strict dans l'UE ; le scandale He Jiankui n'est pas la norme.",
    ],
    figures: [
      { value: "Outil", label: "CRISPR", detail: "Méthode ; le trait et l'usage comptent." },
      { value: "Cas par cas", label: "Anses NTG", detail: "Plantes : évaluation des risques, pas blanc-seing." },
      { value: "Encadré", label: "Lignée germinale", detail: "Pas « libre-service bébés designer » en UE." },
    ],
    facts: [
      {
        heading: "Ce que l'outil fait — et ne fait pas",
        paragraphs: [
          "CRISPR-Cas9 agit comme des ciseaux moléculaires guidés. Ça accélère et précise certaines modifications. Ça n'efface pas les questions de hors-cible, d'écologie, ni d'éthique.",
          "Anses (NTG / CRISPR sur plantes) : appelle à une réglementation et une évaluation adaptées — y compris allègement possible si la mutation est déjà connue sans risque identifié. Ce n'est ni « sans risque par essence » ni « destruction assurée ».",
        ],
      },
      {
        heading: "Bébés sur mesure",
        paragraphs: [
          "Modifier le génome d'embryons destinés à naître (lignée germinale) est un autre sujet que soigner des cellules somatiques ou éditer une plante. En Europe, ce n'est pas une pratique clinique ouverte.",
          "Le cas chinois de 2018 (bébés CRISPR) a été condamné internationalement — preuve qu'il y a eu dérive individuelle, pas que « on » a décidé de détruire l'humanité.",
        ],
      },
    ],
    limits: [
      "Le débat dual (biosécurité) existe (rapports CNCB / SGDSN). Il justifie la vigilance, pas le slogan d'extinction.",
      "Prolonge la fiche OGM : même logique « outil ≠ essence ».",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Ciseaux = eugénisme de masse dès demain."] },
      { label: "Débat", paragraphs: ["Usage, gouvernance, cas par cas — comme pour les OGM."] },
    ],
    sources: [
      {
        title: "Nouvelles techniques génomiques : l'Anses appelle à une réglementation adaptée",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/actualite/nouvelles-techniques-genomiques-lanses-appelle-reglementation-adaptee",
        date: "2024",
        note: "CRISPR / NTG plantes : évaluation cas par cas.",
      },
      {
        title: "Les biotechnologies",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/article/biotechnologies",
        date: "page",
        note: "Missions d'évaluation post-HCB.",
      },
      {
        title: "Statement on governance and oversight of human genome editing",
        publisher: "OMS",
        url: "https://www.who.int/news/item/26-07-2019-statement-on-governance-and-oversight-of-human-genome-editing",
        date: "26 juillet 2019",
        note: "Applications cliniques de l'édition germinale jugées irresponsables pour l'instant.",
      },
      {
        title: "Human genome editing: a framework for governance",
        publisher: "OMS",
        url: "https://www.who.int/publications/i/item/9789240030060",
        date: "2021",
        note: "Cadre de gouvernance ; ≠ dystopie « fin de l'humanité ».",
      },
    ],
    argumentaire:
      "« CRISPR = bébés sur mesure et fin de l'humanité » est trop catégorique. Outil réel ; Anses évalue les NTG cas par cas. Germline humaine encadrée. Sources : Anses.",
  },
  {
    slug: "humain-que-cinq-sens",
    title: "L'humain n'a que cinq sens, point final",
    themes: ["sante"],
    tags: ["sens", "proprioception", "perception"],
    verdict: "faux",
    solidity: 2,
    international: [
      "NIH : proprioception comme « sixth sense ». Inserm : vestibulaire. Plus que les cinq sens scolaires.",
    ],
    argumentaireCourt:
      "Faux. La liste d'Aristote est pédagogique, pas exhaustive. Proprioception, système vestibulaire, etc. sont des sens au sens physiologique.",
    reviewed: "2026-11-26",
    summary: [
      "Les « cinq sens » scolaires omettent des modalités sensorielles bien décrites.",
      "Proprioception (position des membres), sens vestibulaire (équilibre / accélération), thermoception, nociception…",
      "« Point final » est une phrase de cours, pas une anatomie complète.",
    ],
    figures: [
      { value: ">5", label: "Modalités", detail: "Selon le découpage physiologique." },
      { value: "Vestibulaire", label: "Équilibre", detail: "Oreille interne : accélération / orientation." },
      { value: "Proprioception", label: "Position", detail: "Savoir où est ton bras les yeux fermés." },
    ],
    facts: [
      {
        heading: "Cinq, c'est un résumé",
        paragraphs: [
          "La classification en cinq sens (vue, ouïe, odorat, goût, toucher) vient d'une tradition scolaire. La physiologie moderne découpe autrement : récepteurs et voies dédiés pour la température, la douleur, la position articulaire, l'accélération de la tête, etc.",
          "Tu peux toucher ton nez yeux fermés : ce n'est ni la vue ni le « toucher » cutané seul — c'est notamment la proprioception.",
        ],
      },
    ],
    limits: [
      "Le nombre exact dépend du découpage (certains comptent 9, 10, 20+). La fiche réfute « que cinq, point final », pas un chiffre magique alternatif.",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Aristote a tout dit."] },
      { label: "Débat", paragraphs: ["Comptez les modalités, pas le manuel de CE2."] },
    ],
    sources: [
      {
        title: "The Body's Sixth Sense (NIH)",
        publisher: "NIH",
        url: "https://irp.nih.gov/scibites/the-bodys-sixth-sense",
        date: "2020",
        note: "Proprioception au-delà des cinq sens scolaires.",
      },

      {
        title: "Debout ! C'est quoi le système vestibulaire",
        publisher: "Inserm",
        url: "https://www.inserm.fr/c-est-quoi/debout-cest-quoi-le-systeme-vestibulaire/",
        date: "vulgarisation",
        note: "Vestibulaire + proprioception + vision pour l'équilibre — au-delà des « 5 sens ».",
      },
    ],
    argumentaire:
      "« L'humain n'a que cinq sens » est faux. Inserm : vestibulaire et proprioception, entre autres. La liste de cinq est pédagogique. Source : Inserm.",
  },
  {
    slug: "endometriose-medecine-sen-fout",
    title: "Une femme sur dix souffre en silence, la médecine s'en fout",
    themes: ["sante"],
    tags: ["endométriose", "inserm", "has", "santé femmes"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "OMS : environ 10 % des femmes en âge de procréer dans le monde ; retards de diagnostic fréquents. Cadre de maladie reconnue — pas le slogan « la médecine s'en fout ».",
    ],
    argumentaireCourt:
      "Partiellement vrai. ~1/10 : ordre de grandeur Inserm. Errance diagnostique réelle. « La médecine s'en fout » est trop absolu : recommandations HAS, stratégie nationale existent — le déficit de prise en charge n'est pas un nihilisme officiel.",
    reviewed: "2026-11-26",
    summary: [
      "Inserm : environ 10 % des femmes en âge de procréer ; 1,5 à 2,5 millions en France selon les synthèses.",
      "Douleurs, infertilité possible ; maladie longtemps sous-reconnue — retards de diagnostic fréquents.",
      "HAS / stratégie nationale : parcours, recommandations — le slogan « s'en fout » dépasse le constat d'insuffisance historique.",
    ],
    figures: [
      { value: "~10 %", label: "Prévalence", detail: "Femmes en âge de procréer (Inserm / HAS)." },
      { value: "1,5–2,5 M", label: "France", detail: "Ordre de grandeur cité Inserm / stratégie nationale." },
      { value: "Retard", label: "Diagnostic", detail: "Errance documentée ; motif des reco HAS." },
    ],
    facts: [
      {
        heading: "Le chiffre « une sur dix »",
        paragraphs: [
          "Inserm : l'endométriose concerne environ une femme sur dix en âge de procréer. HAS : près de 10 % de la puberté à la ménopause. Ce n'est pas un slogan inventé — c'est l'ordre de grandeur retenu par les institutions.",
          "La maladie peut être asymptomatique ou très douloureuse ; environ un tiers des cas associés à une infertilité (Inserm).",
        ],
      },
      {
        heading: "Silence / médecine — nuance",
        paragraphs: [
          "Le retard diagnostique et l'errance sont reconnus (HAS/CNGOF : améliorer le parcours). Ce n'est pas « tout va bien ».",
          "« La médecine s'en fout » transforme un déficit historique de formation / coordination en intention collective. Depuis 2022, une stratégie nationale existe ; la HAS publie des recommandations et suit des innovations diagnostiques (ex. avis conditionnel Endotest). Insuffisance ≠ nihilisme.",
        ],
      },
    ],
    limits: [
      "Les estimations de prévalence varient selon méthodes (imagerie, chirurgie, population). ~10 % reste l'ordre cité.",
      "Le vécu individuel d'être mal écoutée est réel ; la fiche refuse seulement l'absolu « s'en fout » comme fait.",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Chiffre vrai + accusation totale du corps médical."] },
      { label: "Débat", paragraphs: ["Chiffre vrai + errance réelle + politiques en cours — exigez le parcours, pas le procès d'intention."] },
    ],
    sources: [
      {
        title: "Endometriosis — fact sheet",
        publisher: "OMS",
        url: "https://www.who.int/news-room/fact-sheets/detail/endometriosis",
        date: "2025",
      },
      {
        title: "Endométriose",
        publisher: "Inserm",
        url: "https://www.inserm.fr/dossier/endometriose/",
        date: "MAJ 2024",
        note: "~1 femme sur 10 ; douleurs / infertilité.",
      },
      {
        title: "La HAS mobilisée pour la santé des femmes",
        publisher: "HAS",
        url: "https://www.has-sante.fr/upload/docs/application/pdf/2025-05/dossier_de_presse_sante_des_femmes.pdf",
        date: "2025",
        note: "~10 % ; retard diagnostic ; reco.",
      },
      {
        title: "Stratégie nationale contre l'endométriose",
        publisher: "Ministère de la Santé",
        url: "https://sante.gouv.fr/IMG/pdf/10_01_2022_strategie_nationale_finale_chrysoula_zacharopoulou_vf.pdf",
        date: "2022",
        note: "1,5–2,5 M ; reconnaissance politique.",
      },
    ],
    argumentaire:
      "« Une sur dix souffre en silence » est partiellement vrai (Inserm ~10 %, errance réelle). « La médecine s'en fout » est trop absolu : HAS + stratégie nationale existent. Sources : Inserm, HAS, ministère.",
  },
];

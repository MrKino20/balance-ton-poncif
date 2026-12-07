import type { Poncif } from "@/lib/types";

/**
 * Lot SciLabus (Viviane Lalande) — nov. 2026.
 * Pistes vulgarisation (sources souvent en description YouTube) ;
 * preuves = HAS / Inserm / Anses / Ameli / USDA… Pas la vidéo comme preuve.
 */
export const PONCIFS_SHORTS_SCILABUS: Poncif[] = [
  {
    slug: "obesite-manque-volonte",
    title: "Il suffit de le vouloir pour maigrir, l'obésité c'est juste un manque de volonté",
    themes: ["sante"],
    tags: ["obésité", "imc", "has", "inserm", "stigmatisation"],
    verdict: "faux",
    solidity: 2,
    international: [
      "OMS : obésité = maladie chronique multifactorielle. HAS 2024 : parcours pluriprofessionnel, pas un slogans « motivation seule ». Inserm / NutriNet : préjugé « manque de volonté » répandu et toxique. Vulgarisation : SciLabus « Il suffit de le vouloir… » / IMC.",
    ],
    argumentaireCourt:
      "Faux comme slogan. L'obésité est une maladie chronique (génétique, environnement, comportement, sommeil, médicaments…). La motivation compte dans un parcours ; elle ne « suffit » pas. HAS : évaluation multidimensionnelle, pas la morale.",
    reviewed: "2026-11-26",
    summary: [
      "Inserm : obésité = maladie hétérogène ; prise en charge globale et durable, pas un effort de volonté isolé.",
      "HAS (guide 2024) : dépistage IMC + tour de taille, projet de soins personnalisé, repérage de la stigmatisation.",
      "Le préjugé « ils n'ont qu'à vouloir » est mesuré en population (NutriNet) et aggrave évitement des soins / prise de poids.",
    ],
    figures: [
      { value: "Maladie", label: "Statut", detail: "Inserm / OMS : chronique, multifactorielle — pas un vice." },
      { value: "HAS 2024", label: "Parcours", detail: "Guide surpoids/obésité adulte : pluripro, pas « juste vouloir »." },
      { value: "Préjugé", label: "Volonté", detail: "NutriNet-Santé : idée « manque de volonté » encore répandue." },
    ],
    facts: [
      {
        heading: "Ce que mesurent Inserm et HAS",
        paragraphs: [
          "L'Inserm décrit l'obésité comme une maladie chronique complexe : biologie (génétique, hormones, microbiote…), environnement (offre alimentaire, urbanisme), comportements, stress, sommeil. La perte de poids durable est le défi principal — d'où un accompagnement sur des années, pas un challenge Instagram.",
          "Le guide HAS du parcours de soins (adulte) demande un dépistage (IMC, tour de taille), une évaluation multidimensionnelle, l'éducation thérapeutique, et de reconnaître / prévenir la stigmatisation. Message clé : co-construire un projet personnalisé — pas « motive-toi ».",
        ],
      },
      {
        heading: "Le préjugé « volonté » n'est pas neutre",
        paragraphs: [
          "Une étude NutriNet-Santé (Inserm et partenaires) montre que l'adhésion à l'idée « surpoids = manque de volonté » fait partie des préjugés liés au poids. Ces préjugés sont associés à moins de recours aux soins, plus de symptômes anxieux / dépressifs, évitement de l'activité physique.",
          "L'IMC reste un outil de dépistage utile mais imparfait (masse musculaire, répartition graisseuse) : la HAS le couple au tour de taille et au retentissement clinique. « IMC normal = santé parfaite » est un autre raccourci.",
        ],
      },
    ],
    limits: [
      "Les changements d'habitudes restent centraux dans la prise en charge — la fiche refuse le slogans « volonté seule », pas l'intérêt d'agir.",
      "Médicaments (GLP-1…) et chirurgie : cadres HAS spécifiques, hors slogan Shorts.",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Si tu es gros, c'est que tu es faible. Point."] },
      { label: "Débat", paragraphs: ["Maladie + environnement + parcours. Motivation = levier, pas cause unique."] },
    ],
    sources: [
      {
        title: "Obésité",
        publisher: "Inserm",
        url: "https://www.inserm.fr/dossier/obesite/",
        date: "Dossier",
        note: "Maladie chronique complexe ; prise en charge globale.",
      },
      {
        title: "Guide du parcours de soins : surpoids et obésité de l'adulte",
        publisher: "HAS",
        url: "https://www.has-sante.fr/jcms/p_3408871/fr/guide-du-parcours-de-soins-surpoids-et-obesite-de-l-adulte",
        date: "2024",
        note: "Parcours pluripro ; anti-stigmatisation.",
      },
      {
        title: "Étude sur les préjugés liés à l'obésité",
        publisher: "Inserm (presse)",
        url: "https://presse.inserm.fr/etude-sur-les-prejuges-lies-a-lobesite-quel-regard-ont-les-francais/66776/",
        date: "2023",
        note: "Préjugé « manque de volonté » documenté (NutriNet).",
      },
    ],
    argumentaire:
      "« Il suffit de le vouloir » est faux. Obésité = maladie multifactorielle (Inserm). HAS : parcours personnalisé, pas la morale. Le préjugé volonté aggrave. Sources : Inserm, HAS.",
  },
  {
    slug: "grounding-pieds-nus-guerit",
    title: "Marcher pieds nus / le grounding recharge ton corps et guérit l'inflammation",
    themes: ["sante"],
    tags: ["earthing", "grounding", "wellness", "pseudo-science"],
    verdict: "non-etabli",
    solidity: 4,
    international: [
      "NIH NCCIH : pas de ligne directrice adoptant le « grounding » comme traitement standard de l'inflammation. Marcher dehors peut aider ; la recharge électrique thérapeutique dépasse les preuves.",
    ],
    argumentaireCourt:
      "Non établi comme thérapie. Le contact avec le sol n'a pas de protocole validé « anti-inflammation / recharge électrique ». Petites études biaisées ≠ preuve. Marcher / nature : bénéfices possibles ailleurs.",
    reviewed: "2026-11-26",
    summary: [
      "Le grounding prétend que des électrons du sol « neutralisent » les radicaux libres et soignent sommeil, douleur, inflammation.",
      "La littérature disponible est mince : petits effectifs, contrôles faibles, auteurs parfois liés au marketing des tapis.",
      "Aucun organisme de santé ne recommande l'earthing comme traitement. Risques pieds nus (plaies, neuropathie) selon profil.",
    ],
    figures: [
      { value: "Petits n", label: "Essais", detail: "Souvent <20–40 ; peu d'indépendants." },
      { value: "0", label: "Reco clinique", detail: "Pas de guideline HAS/OMS « grounding »." },
      { value: "Mécano", label: "Pieds nus", detail: "Muscles / proprioception ≠ électrons magiques." },
    ],
    facts: [
      {
        heading: "Ce que la science tient (et ne tient pas)",
        paragraphs: [
          "Des revues narratives et des fact-checks (Africa Check, presse scientifique) soulignent : résultats mixtes, échantillons minuscules, financement / auteurs proches de l'industrie du grounding. Une étude « classique » PMC sur l'earthing n'établit pas un standard thérapeutique.",
          "Le courant mesuré via draps conducteurs est minuscule face aux courants du quotidien. L'idée que des électrons « éteignent » le stress oxydatif dans tout le corps reste vague et non démontrée comme mécanisme clinique.",
        ],
      },
      {
        heading: "Ce qui peut quand même aider",
        paragraphs: [
          "Marcher, sortir, sentir le sol : activité physique, lumière du jour, réduction du stress — bénéfices possibles sans théorie électrique. L'entraînement pieds nus / minimaliste peut renforcer la musculature du pied (autre question).",
          "Pour diabète / neuropathie : pieds nus outdoor = risque de plaies non ressenties. Le wellness tapis « earthing » n'est pas un substitut médical.",
        ],
      },
    ],
    limits: [
      "Absence de preuve forte ≠ preuve d'absence totale d'effet. Ça justifie des essais indépendants, pas un slogan « ça guérit ».",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Tes chaussures te coupent de la Terre ; reconnecte-toi et tu guériras."] },
      { label: "Débat", paragraphs: ["Sortir / bouger : oui. Théorie électrons + inflammation : non établi."] },
    ],
    sources: [
      {
        title: "NCCIH — complementary health",
        publisher: "NIH",
        url: "https://www.nccih.nih.gov/",
        date: "Cadre",
      },
      {
        title: "Earthing: Health Implications of Reconnecting the Human Body…",
        publisher: "PMC / J Environ Public Health",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3265077/",
        date: "2012",
        note: "Article promoteur souvent cité — pas une preuve conclusive.",
      },
      {
        title: "What Is Earthing and Is It Beneficial?",
        publisher: "Cleveland Clinic",
        url: "https://health.clevelandclinic.org/earthing",
        date: "page",
        note: "Preuves faibles / préliminaires.",
      },
      {
        title: "Earthing not all it's cracked up to be",
        publisher: "Africa Check",
        url: "https://africacheck.org/fact-checks/meta-programme-fact-checks/earthing-not-all-its-cracked-be-more-independent-research",
        date: "2023",
        note: "Petits n, conflits d'intérêts, réplications mixtes.",
      },
    ],
    argumentaire:
      "« Le grounding guérit » est non établi. Études petites / biaisées ; pas de reco clinique. Marcher dehors peut aider autrement. Sources : Cleveland Clinic, Africa Check, PMC (contexte).",
  },
  {
    slug: "regime-alcalin-ph-corps",
    title: "Le régime alcalin rééquilibre ton pH et guérit (cancer, fatigue…)",
    themes: ["sante"],
    tags: ["alcalin", "ph", "afis", "cancer", "nutrition"],
    verdict: "faux",
    solidity: 2,
    international: [
      "pH sanguin régulé ~7,35–7,45 (poumons, reins, tampons). AFIS / Société canadienne du cancer : régime alcalin ne change pas ce pH ni ne « soigne le cancer ». Vulgarisation : SciLabus « Ce qu'on dit sur le pH est FAUX ».",
    ],
    argumentaireCourt:
      "Faux sur le mécanisme vendu. Tu ne « alcalinises » pas ton sang avec l'assiette. Acidose médicale ≠ « corps trop acide » wellness. Fruits/légumes : utiles pour d'autres raisons.",
    reviewed: "2026-11-26",
    summary: [
      "Le pH du sang est maintenu dans une fenêtre étroite ; s'il bascule vraiment, c'est une urgence médicale, pas un smoothie.",
      "Le pH urinaire / salivaire varie avec l'alimentation — ce n'est pas le pH du « corps ».",
      "Revue BMJ Open : pas de preuve que le régime alcalin prévient ou traite le cancer.",
    ],
    figures: [
      { value: "7,35–7,45", label: "pH sang", detail: "Homéostasie — pas pilotée par le citron." },
      { value: "Urine", label: "Ce qui bouge", detail: "Le rein excrète les acides → pH urinaire variable." },
      { value: "0", label: "Preuve cancer", detail: "Revue systématique : quasi vide utile." },
    ],
    facts: [
      {
        heading: "Acidose réelle vs marketing",
        paragraphs: [
          "AFIS : l'acidose médicale est un symptôme grave (gaz du sang). Les naturopathes recyclent le mot pour un « déséquilibre acido-basique » flou soigné par régimes / cures — sans équivalent physiologique.",
          "Cerin / physiologie : alimentation acidifiante ou alcalinisante ne fait pas varier le pH sanguin chez le sujet sain ; le rein ajuste l'excrétion. Les bandelettes urine ne prouvent pas que « ton corps est acide ».",
        ],
      },
      {
        heading: "Cancer et demi-vérités",
        paragraphs: [
          "Société canadienne du cancer : aucune preuve que le régime alcalin prévient ou traite le cancer. L'invocation d'Otto Warburg est souvent déformée.",
          "Fenton et al. (BMJ Open) : revue systématique — quasi aucune étude utilisable ; pas de soutien à l'hypothèse « charge acide alimentaire → cancer ».",
          "Manger plus de fruits et légumes peut être bénéfique — sans la théorie pH.",
        ],
      },
    ],
    limits: [
      "Certaines pathologies rénales / métaboliques ont une prise en charge acidobasique médicale réelle — hors slogans Instagram.",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Tu es trop acide ; alcalinise et tu guériras."] },
      { label: "Débat", paragraphs: ["Homéostasie du pH. Nutrition utile sans mythe."] },
    ],
    sources: [
      {
        title: "Acidose et « déséquilibre acido-basique » : un nouveau fléau ?",
        publisher: "AFIS",
        url: "https://www.afis.org/Acidose-et-desequilibre-acido-basique-un-nouveau-fleau",
        date: "2023",
        note: "Acidose médicale vs discours wellness.",
      },
      {
        title: "Un régime alcalin est-il meilleur pour ma santé ?",
        publisher: "Société canadienne du cancer",
        url: "https://cancer.ca/fr/cancer-information/reduce-your-risk/myths-and-controversies/is-an-alkaline-diet-better-for-me",
        date: "page",
        note: "Pas de preuve des allégations.",
      },
      {
        title: "Alkaline diet and cancer systematic review",
        publisher: "BMJ Open (Fenton et al.)",
        url: "https://bmjopen.bmj.com/content/6/6/e010438",
        date: "2016",
        note: "Pas de soutien prévention/traitement cancer.",
      },
    ],
    argumentaire:
      "« Le régime alcalin rééquilibre ton pH / guérit » est faux. pH sanguin régulé ; urine ≠ corps. Pas de preuve cancer. Sources : AFIS, SCC, BMJ Open.",
  },
  {
    slug: "chimique-poison-naturel-safe",
    title: "Chimique = poison, naturel = sans danger",
    themes: ["sante", "environnement"],
    tags: ["chimie", "anses", "dose", "naturel"],
    verdict: "faux",
    solidity: 1,
    international: [
      "OMS / EFSA : toxicité = substance + dose + voie + durée. Des produits naturels sont réglementés comme dangereux à certaines doses ; « chimique = poison / naturel = safe » n'est pas le cadre.",
    ],
    argumentaireCourt:
      "Faux. « Chimique » n'est pas un jugement de danger. L'eau est un produit chimique. Le naturel peut tuer (amanite, nicotine, HE concentrées). La dose et l'exposition décident.",
    reviewed: "2026-11-26",
    summary: [
      "« Produit chimique » désigne des substances (naturelles ou de synthèse), pas un poison automatique.",
      "Anses alerte régulièrement sur des compléments / HE « naturels » à risque (foie, neuro…).",
      "Les seuils réglementaires existent parce que le danger dépend de la dose et du contexte.",
    ],
    figures: [
      { value: "Dose", label: "Clé", detail: "Paracelse : le poison est dans la dose." },
      { value: "Naturel", label: "≠ safe", detail: "Anses : HE, coumarine, curcuma… risques documentés." },
      { value: "Synthèse", label: "≠ poison", detail: "Médicaments / additifs évalués ; risque cas par cas." },
    ],
    facts: [
      {
        heading: "Chimie ≠ moralité",
        paragraphs: [
          "Éduscol (idées reçues physique-chimie) : dangerosité = toxicité intrinsèque + voie (inhalation, ingestion, peau) + mode (aigu / chronique) + quantité. Les pouvoirs publics fixent des seuils — pas une diabolisation du mot « chimique ».",
          "L'eau, le sel, l'oxygène sont des substances chimiques. Diaboliser le label « chimique » sur un étiquetage, c'est confondre marketing et toxicologie.",
        ],
      },
      {
        heading: "Le naturel peut être dangereux",
        paragraphs: [
          "Anses : huiles essentielles (Melaleuca…), coumarine dans plantes / compléments, formulations de curcuma — effets indésirables et recommandations de doses / interdictions selon publics.",
          "À l'inverse, des molécules de synthèse bien dosées soignent. Le vrai débat : évaluation du risque, cocktails d'exposition, transparence — pas le slogan binaire.",
        ],
      },
    ],
    limits: [
      "Des substances de synthèse (ou naturelles) sont réellement problématiques à certaines doses. La fiche refuse l'équivalence « chimique = poison », pas la vigilance toxico.",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Si c'est écrit chimique, fuis. Si c'est naturel, c'est bon."] },
      { label: "Débat", paragraphs: ["Dose, exposition, évaluation. Naturel ≠ innocent."] },
    ],
    sources: [
      {
        title: "Chemical contaminants / chemical safety",
        publisher: "EFSA / OMS",
        url: "https://www.efsa.europa.eu/en/topics/topic/chemical-contaminants",
        date: "Cadre",
      },
      {
        title: "Idées reçues : produit chimique = nocif / naturel = meilleur",
        publisher: "Éduscol",
        url: "https://eduscol.education.gouv.fr/sites/default/files/document/ra23lyceep21phychiideesrecuesproduitchimique-supportpdf-100725.pdf",
        date: "support",
        note: "Danger = toxicité × dose × voie × durée.",
      },
      {
        title: "Huiles essentielles : risques et précautions",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/article/huiles-essentielles-risques-precautions",
        date: "page",
        note: "Naturel ≠ sans risque.",
      },
      {
        title: "Compléments / HE Melaleuca — risques",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/actualite/complements-alimentaires-contenant-huiles-essentielles-darbre-niaouli-cajeput-leur",
        date: "avis",
        note: "Exemple concret de « naturel » à risque.",
      },
    ],
    argumentaire:
      "« Chimique = poison, naturel = safe » est faux. Toxicité = dose + exposition. Anses : naturel peut nuire. Sources : Éduscol, Anses.",
  },
  {
    slug: "alcool-evapore-cuisson",
    title: "L'alcool s'évapore entièrement à la cuisson, il n'en reste rien",
    themes: ["sante"],
    tags: ["alcool", "cuisine", "usda", "rétention"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Augustin et al. (J Am Diet Assoc 1992) + tables USDA de rétention : selon méthode, ~5 % à 85 % d'alcool restant. Flamber ≠ zéro. Vulgarisation : SciLabus cuisson / pain / cantine.",
    ],
    argumentaireCourt:
      "Faux. Une partie s'évapore, pas tout. Temps, surface, couvercle, flambage : la rétention varie. Important pour abstinence, grossesse, religion, enfants.",
    reviewed: "2026-11-26",
    summary: [
      "Point d'ébullition de l'éthanol plus bas que l'eau ≠ disparition totale en cuisine.",
      "USDA / étude 1992 : rétention typique de 5 % (long mijoté) à 85 % (ajout dans liquide chaud puis retrait).",
      "Flamber laisse encore ~75 % dans les protocoles tabulés.",
    ],
    figures: [
      { value: "85 %", label: "Ajout chaud", detail: "Mélangé à liquide chaud puis retiré — USDA." },
      { value: "40 %", label: "~15 min", detail: "Mijoté / cuit 15 min avec mélange." },
      { value: "5 %", label: "~2,5 h", detail: "Longue cuisson — encore un résidu." },
    ],
    facts: [
      {
        heading: "Ce que mesurent les tables",
        paragraphs: [
          "Augustin et al. (1992) : selon recettes, 4 % à 85 % d'alcool restant. Facteurs : durée au-dessus du point d'ébullition de l'alcool, surface de la casserole, remuage, croûte / couvercle qui freine l'évaporation.",
          "Tables USDA de facteurs de rétention : flambé ≈ 75 % restant ; 15 min ≈ 40 % ; 1 h ≈ 25 % ; 2,5 h ≈ 5 %. « Ça a mijoté donc zéro » est faux.",
        ],
      },
      {
        heading: "Pourquoi ça compte",
        paragraphs: [
          "Quantités souvent faibles en portion — mais le slogans « il n'en reste rien » trompe abstinence, grossesse, interdits religieux, allergies éthanol rares, enfants.",
          "Travaux plus récents (gastronomie / GC-MS) confirment des résidus variables selon boisson et protocole — même direction : pas zéro automatique.",
        ],
      },
    ],
    limits: [
      "Une sauce longuement réduite peut n'avoir qu'un résidu minime — « entièrement » reste le mot faux.",
      "Pain / fermentation : autre ordre de grandeur, hors slogan « flamber = 0 ».",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Dès que ça chauffe, l'alcool part. Relax."] },
      { label: "Débat", paragraphs: ["Rétention mesurée. Choisir selon contrainte éthique / médicale."] },
    ],
    sources: [
      {
        title: "Alcohol retention in food preparation",
        publisher: "J Am Diet Assoc (Augustin et al.)",
        url: "https://doi.org/10.1016/s0002-8223(21)00661-1",
        date: "1992",
        note: "4–85 % restants selon recettes.",
      },
      {
        title: "USDA Table of Nutrient Retention Factors (Release 6) — alcool",
        publisher: "USDA / synthèse",
        url: "https://www.ars.usda.gov/ARSUserFiles/80400525/Data/retn/retn06.pdf",
        date: "2007",
        note: "Facteurs de rétention par méthode.",
      },
      {
        title: "Cooking with alcoholic beverages — loss of ethanol",
        publisher: "Int J Gastronomy Food Sci",
        url: "https://doi.org/10.1016/j.ijgfs.2019.100136",
        date: "2019",
        note: "Modélisation / validation pertes.",
      },
    ],
    argumentaire:
      "« L'alcool s'évapore entièrement » est faux. USDA / Augustin : rétention 5–85 % selon cuisson. Sources : JADA 1992, USDA, IJGFS.",
  },
  {
    slug: "rasage-densifie-poils",
    title: "Le rasage densifie les poils, ils repoussent plus drus et plus foncés",
    themes: ["sante"],
    tags: ["rasage", "poils", "dermatologie", "sfd"],
    verdict: "faux",
    solidity: 1,
    international: [
      "AAD : rasage = coupe à la surface. Consensus dermatologie : pas de densification du follicule. Illusion de bout plat.",
    ],
    argumentaireCourt:
      "Faux. Rasage ≠ densification. Le follicule (couleur, diamètre, rythme) n'est pas modifié. L'illusion visuelle / tactile explique le mythe.",
    reviewed: "2026-11-26",
    summary: [
      "Le rasoir sectionne le poil au ras de la peau ; la racine reste intacte.",
      "Un poil coupé a une extrémité plate et courte → paraît plus épais et plus sombre que la pointe naturelle usée.",
      "Études anciennes (Lynfield & Macwilliams 1970) : pas d'accélération / épaississement de croissance par le rasage.",
    ],
    figures: [
      { value: "Surface", label: "Coupe", detail: "Dermato-info SFD : jamais la racine." },
      { value: "Illusion", label: "Repousse", detail: "Bout plat + poil court = « plus dru »." },
      { value: "Génétique", label: "Densité réelle", detail: "Hormones / gènes — pas le Gillette." },
    ],
    facts: [
      {
        heading: "Ce que dit la dermatologie",
        paragraphs: [
          "Société Française de Dermatologie (Dermato-info) : le rasage ne modifie ni épaisseur, ni couleur, ni vitesse de pousse. Tout se joue au follicule, intact sous la lame.",
          "Impression contraire : pointe fine éclaircie coupée → base plus large et pigmentée visible ; poil court plus raide au toucher. Ce n'est pas une densification biologique.",
        ],
      },
      {
        heading: "Mesures et mythes voisins",
        paragraphs: [
          "Lynfield & Macwilliams (J Invest Dermatol, 1970) : rasage sans effet sur la croissance telle que mesurée. Scientific American et synthèses grand public convergent.",
          "L'épilation à la cire retire le poil plus profondément → repousse plus lente à apparaître, d'où la confusion « rasage = plus de poils » en comparant les agendas de repousse.",
        ],
      },
    ],
    limits: [
      "Poils incarnés, irritation, folliculite : vrais effets du rasage selon peau / technique — hors densification.",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Si tu te rases, ça va empire : plus drus, plus noirs."] },
      { label: "Débat", paragraphs: ["Illusion optique. Choisir rasage vs épilation sur confort / peau."] },
    ],
    sources: [
      {
        title: "6 ways to remove unwanted hair",
        publisher: "American Academy of Dermatology",
        url: "https://www.aad.org/public/everyday-care/skin-care-basics/hair/remove-unwanted-hair",
        date: "MAJ 2023",
        note: "Rasage = coupe en surface ; pas densification décrite.",
      },

      {
        title: "Les différentes techniques d'épilation",
        publisher: "Dermato-info (SFD)",
        url: "https://dermato-info.fr/les-conseils-et-tutos-peau/les-petits-tracas-du-quotidien-en-dermatologie/les-differentes",
        date: "page",
        note: "Rasage : pas d'effet sur épaisseur / couleur / vitesse.",
      },
      {
        title: "Shaving and hair growth",
        publisher: "J Invest Dermatol (Lynfield & Macwilliams)",
        url: "https://doi.org/10.1111/1523-1747.ep12280667",
        date: "1970",
        note: "Pas d'effet mesuré sur la croissance.",
      },
      {
        title: "Fact or Fiction?: If you shave or wax, hair will come back thicker",
        publisher: "Scientific American",
        url: "https://www.scientificamerican.com/article/fact-or-fiction-if-you-shave-or-wax-your-hair-will-come-back-thicker/",
        date: "article",
        note: "Synthèse grand public du mythe.",
      },
    ],
    argumentaire:
      "« Le rasage densifie les poils » est faux. Follicule intact ; illusion de coupe. Sources : SFD Dermato-info, JID 1970, SciAm.",
  },
  {
    slug: "therapies-alternatives-marchent-cachees",
    title: "Les thérapies alternatives marchent, la médecine les boycotte parce que Big Pharma",
    themes: ["sante"],
    tags: ["homéopathie", "has", "inserm", "placebo", "mac"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "OMS Traditional Medicine / Cochrane : évaluer sécurité et efficacité au cas par cas. Preuves souvent insuffisantes hors niches — pas le libellé « marchent mais boycottées par Big Pharma ».",
    ],
    argumentaireCourt:
      "Trop catégorique. Certaines pratiques ont des données pour des indications précises ; beaucoup n'en ont pas. « Ça marche et on cache » mélange placebo, marketing et absences de preuve. HAS/Inserm évaluent cas par cas.",
    reviewed: "2026-11-26",
    summary: [
      "Homéopathie : HAS — efficacité insuffisante pour justifier un remboursement.",
      "Acupuncture / hypnose : Inserm — intérêt possible dans des niches, pas panacée.",
      "Retarder un soin efficace pour une alternative non prouvée = risque réel.",
    ],
    figures: [
      { value: "HAS", label: "Homéopathie", detail: "Efficacité insuffisante → hors remboursement." },
      { value: "Cas par cas", label: "Autres MAC", detail: "Inserm : pas un bloc « tout marche / rien ne marche »." },
      { value: "Placebo", label: "Ressenti", detail: "Amélioration possible ≠ preuve du mécanisme vendu." },
    ],
    facts: [
      {
        heading: "Évaluations françaises",
        paragraphs: [
          "HAS (commission de la transparence) : pour les affections examinées, les médicaments homéopathiques n'ont pas démontré une efficacité suffisante ; ne pas retarder les soins nécessaires.",
          "Inserm (rapports) : acupuncture — supérieure à l'absence de soin pour certaines douleurs / nausées, mais difficile de dépasser un placebo d'aiguille ; hypnose — intérêt potentiel (anesthésie, colopathie), données insuffisantes ailleurs.",
        ],
      },
      {
        heading: "Boycott ou méthode ?",
        paragraphs: [
          "Le cadre EBM demande mieux que l'anecdote. L'effet placebo et l'écoute soignante sont réels — ils n'équivalent pas à valider n'importe quel mécanisme (dilutions infinitésimales, énergies…).",
          "« Big Pharma boycotte » ignore que des MAC sont étudiées, parfois intégrées, parfois écartées faute de preuve. Le vrai débat : transparence des essais, sécurité, ne pas remplacer un traitement efficace.",
        ],
      },
    ],
    limits: [
      "« Thérapies alternatives » est un fourre-tout : yoga / activité physique ≠ homéopathie. La fiche vise le slogans global « elles marchent et on cache ».",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Si ça ne rapporte pas, on dit que ça ne marche pas."] },
      { label: "Débat", paragraphs: ["Preuves par indication. Placebo ≠ complot."] },
    ],
    sources: [
      {
        title: "Traditional, complementary and integrative medicine",
        publisher: "OMS",
        url: "https://www.who.int/health-topics/traditional-complementary-and-integrative-medicine",
        date: "Cadre",
      },
      {
        title: "Médicaments homéopathiques : efficacité insuffisante",
        publisher: "HAS",
        url: "https://www.has-sante.fr/jcms/p_3066934/fr/medicaments-homeopathiques-une-efficacite-insuffisante-pour-etre-proposes-au-remboursement",
        date: "2019",
        note: "Évaluation commission transparence.",
      },
      {
        title: "Évaluation acupuncture",
        publisher: "Inserm",
        url: "https://www.inserm.fr/rapport/evaluation-de-lefficacite-et-de-la-securite-de-lacupuncture-2014/",
        date: "2014",
        note: "Efficacité selon indications ; placebo difficile.",
      },
      {
        title: "Évaluation hypnose",
        publisher: "Inserm",
        url: "https://www.inserm.fr/rapport/evaluation-de-lefficacite-de-la-pratique-de-lhypnose-2015/",
        date: "2015",
        note: "Intérêt potentiel ciblé.",
      },
    ],
    argumentaire:
      "« Les alternatives marchent et on les cache » est trop catégorique. HAS/Inserm : cas par cas ; homéopathie insuffisante. Placebo ≠ preuve du mécanisme. Sources : HAS, Inserm.",
  },
  {
    slug: "oignon-chaussette-rhume",
    title: "L'oignon dans la chaussette soigne le rhume",
    themes: ["sante"],
    tags: ["rhume", "remède grand-mère", "ameli", "placebo"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "OMS : rhume viral → soins symptomatiques ; pas de protocole oignon en chaussette dans les cadres ouverts.",
    ],
    argumentaireCourt:
      "Non établi. Zéro mécanisme crédible ni essai. Le rhume passe souvent seul ; l'oignon sent fort. Consulter si ça s'aggrave — l'oignon ne remplace pas un médecin.",
    reviewed: "2026-11-26",
    summary: [
      "Remède viral sur les réseaux : oignon coupé dans les chaussettes « tire » le mal.",
      "Aucune publication clinique sérieuse ne valide cette pratique.",
      "Ameli : rhinopharyngite = viral ; repos, lavage nasal, antalgiques — pas de protocole oignon.",
    ],
    figures: [
      { value: "0", label: "Essai solide", detail: "Pas de RCT « oignon chaussette vs placebo »." },
      { value: "Viral", label: "Rhume", detail: "Ameli : guérison spontanée fréquente." },
      { value: "Sympto", label: "Soins", detail: "Lavage nasal / paracétamol — pas allium pédestre." },
    ],
    facts: [
      {
        heading: "Ce qu'on sait du rhume",
        paragraphs: [
          "Ameli : rhinopharyngite aiguë d'origine virale ; guérit en général en quelques jours. Traitement = soulager les symptômes. Pas d'antibiotiques sans complication bactérienne.",
          "L'oignon contient des composés soufrés volatils — d'où l'odeur. Aucune démonstration qu'en les collant sous le pied on « draine » une infection des voies aériennes.",
        ],
      },
      {
        heading: "Pourquoi le mythe tient",
        paragraphs: [
          "Régression vers la moyenne : tu mets l'oignon le soir où c'est le pire, tu vas mieux le lendemain comme souvent sans oignon. Anecdotes + viralité TikTok ≠ preuve.",
          "SciLabus le dit aussi en description : un oignon ne remplace pas un médecin. Fièvre élevée, détresse respiratoire, terrain fragile : avis médical.",
        ],
      },
    ],
    limits: [
      "Autres usages culinaires / traditionnels de l'oignon : hors chaussette anti-rhume.",
    ],
    lectures: [
      { label: "Poncif", paragraphs: ["Grand-mère savait : oignon aux pieds = guéri."] },
      { label: "Débat", paragraphs: ["Soins symptomatiques prouvés. Rituel = confort éventuellement, pas traitement."] },
    ],
    sources: [
      {
        title: "Cadre soins rhume / infections virales (symptômes)",
        publisher: "OMS",
        url: "https://www.who.int/westernpacific/newsroom/feature-stories/item/six-steps-to-help-prevent-the-global-health-threat---antimicrobial-resistance-(amr)---in-cambodia",
        date: "2024",
        note: "Symptômes viraux → soins à domicile ; pas oignon chaussette.",
      },

      {
        title: "Rhinopharyngite de l'adulte : quel traitement ?",
        publisher: "Ameli",
        url: "https://www.ameli.fr/assure/sante/themes/rhinopharyngite-adulte/traitement-medical",
        date: "page",
        note: "Symptomatique ; pas de protocole oignon.",
      },
      {
        title: "Choix et durées d'antibiothérapies : rhinopharyngite aiguë",
        publisher: "HAS",
        url: "https://www.has-sante.fr/upload/docs/application/pdf/2021-08/fiche_memo_rhinopharyngite_angine_adulte_durees_antibiotherapies.pdf",
        date: "MAJ 2024",
        note: "Cadre soins — hors remèdes viraux.",
      },
    ],
    argumentaire:
      "« L'oignon dans la chaussette soigne le rhume » est non établi. Pas d'essai ; Ameli = soins symptomatiques. Sources : Ameli, HAS.",
  },
];

import type { Poncif } from "@/lib/types";

/**
 * Lot mythes nutrition TV / magazines / marketing — déc. 2026.
 * Preuves = Anses, OMS, Inserm, Ameli, EFSA. SciLabus = vulgarisation liée (obésité, etc.), pas preuve.
 */
export const PONCIFS_SHORTS_NUTRITION_MYTHES: Poncif[] = [
  {
    slug: "gras-sucres-bons-mauvais",
    title: "Les gras et les sucres, c'est soit bon soit mauvais — point barre",
    themes: ["sante"],
    tags: ["lipides", "glucides", "oms", "anses", "binaire"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "OMS : glucides (surtout non raffinés) ~45–75 % de l'énergie ; sucres libres à limiter. Lipides indispensables (dont oméga-3). Le binaire « gras = mal / sucre = poison » n'est pas le cadre OMS.",
    ],
    argumentaireCourt:
      "Trop catégorique. Le corps a besoin de lipides et de glucides de qualité. On juge doses, types (sucres libres vs fibres ; acides gras) et contexte — pas une équipe de foot bons vs méchants.",
    reviewed: "2026-12-04",
    summary: [
      "Émissions / magazines : liste noire (beurre, sucre) vs liste blanche (souvent incomplète).",
      "OMS/Anses : besoins en macronutriments + plafonds (sucres libres, sel, certains gras) — pas d'excommunication totale.",
      "Qualité et quantité > slogan binaire.",
    ],
    figures: [
      { value: "45–75 %", label: "Glucides (OMS)", detail: "Surtout céréales complètes, légumes, fruits, légumineuses." },
      { value: "<10 %", label: "Sucres libres", detail: "Plafond OMS (idéalement <5 %) — ≠ « zéro glucide »." },
      { value: "ALA", label: "Lipides utiles", detail: "Anses : huiles colza/noix (oméga-3) à favoriser." },
    ],
    facts: [
      {
        heading: "Pas d'équipe « mauvais nutriment »",
        paragraphs: [
          "Les glucides alimentent le cerveau et les muscles ; les lipides portent les vitamines liposolubles, les membranes, les hormones. Diaboliser « le gras » ou « le sucre » comme substances absolues mélange table de confiture, soda, huile de colza et pain complet.",
          "OMS : limiter sucres libres et certains profils lipidiques, pas supprimer lipides/glucides. Anses (repères) : varier, privilégier huiles riches en ALA, céréales peu raffinées — nuance, pas binaire TV.",
        ],
      },
    ],
    limits: [
      "Excès de sucres libres / fritures / acides gras trans industriels : vrais dossiers — hors du « tout gras = mal ».",
      "Pathologies (diabète, dyslipidémies) : cadres cliniques spécifiques.",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Si c'est gras ou sucré, c'est le mal. Sinon, le bien."] },
      { label: "Ce que tiennent les séries", paragraphs: ["OMS/Anses : qualité + doses. Macronutriments utiles ≠ listes noires absolues."] },
    ],
    sources: [
      {
        title: "Alimentation saine",
        publisher: "OMS",
        url: "https://www.who.int/fr/news-room/fact-sheets/detail/healthy-diet",
        date: "Fiche",
        note: "Glucides, sucres libres, lipides — pas de diabolisation binaire.",
      },
      {
        title: "Actualisation des repères de consommations alimentaires",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/actualite/lanses-actualise-reperes-consommations-alimentaires-population-francaise",
        date: "2017+",
        note: "Huiles ALA, céréales peu raffinées, légumineuses.",
      },
    ],
    argumentaire:
      "« Gras et sucres = bons ou mauvais » est trop catégorique. OMS/Anses : besoins + plafonds, pas excommunication. Sources : OMS, Anses.",
  },
  {
    slug: "super-aliments-miracles",
    title: "Les super-aliments (goji, spiruline, curcuma…) préviennent toutes les maladies",
    themes: ["sante"],
    tags: ["superfood", "goji", "spiruline", "curcuma", "marketing"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "Pas de catégorie réglementaire « super-aliment ». EFSA / nutrition clinique : un aliment isolé ne remplace pas une alimentation diversifiée. Doses d'études souvent hors assiette réelle.",
    ],
    argumentaireCourt:
      "Très exagéré. Goji, spiruline, avocat, curcuma peuvent être intéressants dans une assiette — aucun n'est un vaccin anti-maladies. Un ingrédient miracle par saison = marketing, pas PNNS.",
    reviewed: "2026-12-04",
    summary: [
      "Chaque saison un héros (baies, algues, épice).",
      "Études souvent sur extraits concentrés ≠ pincée dans le smoothie.",
      "Anses/OMS : variété et groupes d'aliments, pas un totem.",
    ],
    figures: [
      { value: "0", label: "Catégorie officielle", detail: "Pas de statut « superfood » Anses/OMS." },
      { value: "Extrait ≠ assiette", label: "Doses études", detail: "Concentrations labo rarement atteintes au rayon bio." },
    ],
    facts: [
      {
        heading: "Miracle saisonnier vs repères",
        paragraphs: [
          "Un aliment peut apporter fibres, micronutriments, polyphénols. Ça n'autorise pas « prévient toutes les maladies ». Test-Achats / synthèses grand public : preuves spécifiques souvent absentes ou hors doses alimentaires.",
          "Compenser une assiette déséquilibrée avec de la spiruline ou du curcuma : non. PNNS : fruits/légumes, légumineuses, céréales, huiles — portfolio, pas star unique.",
        ],
      },
    ],
    limits: [
      "Certains usages médicaux (ex. curcumine en recherche) ≠ gélule wellness.",
      "Compléments : interactions / surdosages possibles (Anses).",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Achete le super-aliment du moment et tu es couvert."] },
      { label: "Ce que tiennent les séries", paragraphs: ["Variété > totem. Aucun aliment isolé = assurance santé."] },
    ],
    sources: [
      {
        title: "Alimentation saine",
        publisher: "OMS",
        url: "https://www.who.int/fr/news-room/fact-sheets/detail/healthy-diet",
        date: "Fiche",
        note: "Diversité alimentaire — pas un aliment miracle.",
      },
      {
        title: "Les compléments alimentaires, nécessité d'une consommation éclairée",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/article/complements-alimentaires-necessite-dune-consommation-eclairee",
        date: "2025",
        note: "Assiette d'abord ; méfiance allégations concentrés.",
      },
    ],
    argumentaire:
      "« Super-aliments = prévention totale » est très exagéré. Pas de catégorie officielle ; variété PNNS/OMS. Sources : OMS, Anses.",
  },
  {
    slug: "cures-detox-nettoient-organisme",
    title: "Les cures détox (jus, bouillons…) nettoient l'organisme après les fêtes",
    themes: ["sante"],
    tags: ["détox", "inserm", "efsa", "foie", "reins"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Inserm Canal Détox ; EFSA a rejeté des dizaines d'allégations « détoxifiantes » d'aliments. Foie + reins = détoxication réelle — pas le jus post-réveillon.",
    ],
    argumentaireCourt:
      "Faux comme promesse. L'organisme s'épure déjà (foie, reins, poumons, peau). Jus/bouillons « détox » : pas de preuve de nettoyage global ; régimes restrictifs peuvent fatiguer. « Toxines » wellness ≠ toxines médicales.",
    reviewed: "2026-12-04",
    summary: [
      "Magazines post-fêtes : cure miracle.",
      "Inserm : organes déjà équipés ; aucun remède ne « nettoie tout ».",
      "EFSA : allégations détox alimentaires largement rejetées.",
    ],
    figures: [
      { value: "Foie/reins", label: "Usines réelles", detail: "Détoxication / élimination physiologiques." },
      { value: "EFSA", label: "Allégations", detail: "Dizaines d'aliments « détox » examinés et rejetés (2012+)." },
      { value: "0 RCT", label: "Cures commerciales", detail: "Revues : pas d'essai convaincant homme pour « éliminer toxines »." },
    ],
    facts: [
      {
        heading: "Ce que dit Inserm",
        paragraphs: [
          "Canal Détox Inserm : foie et reins gèrent déchets et nombreuses substances ; peau/poumons aussi. Renforcer ça avec aliments « détox » ne repose sur aucune donnée solide. Jeûnes / régimes chou très restrictifs peuvent fatiguer et créer des carences.",
          "EFSA : prétendues vertus détoxifiantes d'une soixantaine d'aliments populaires rejetées. Aucune allégation de santé autorisée ne dit « détox » / « chasse les toxines » au sens magazine.",
        ],
      },
    ],
    limits: [
      "Intoxications médicales / chélation : autre dossier, encadré.",
      "Manger plus de légumes après les fêtes : OK — ce n'est pas une « cure nettoyante ».",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Après les excès, un jus et tu es « propre ». "] },
      { label: "Ce que tiennent les séries", paragraphs: ["Inserm/EFSA : pas de nettoyage global par cure. Foie/reins déjà au travail."] },
    ],
    sources: [
      {
        title: "Une cure de détox pour être au top après les fêtes, vraiment ?",
        publisher: "Inserm Canal Détox",
        url: "https://presse.inserm.fr/canal-detox/une-cure-de-detox-pour-etre-au-top-apres-les-fetes-vraiment-2/",
        date: "Canal Détox",
        note: "Foie/reins ; EFSA ; danger extraits non contrôlés.",
      },
      {
        title: "Détox : info ou intox ?",
        publisher: "AFIS",
        url: "https://www.afis.org/Detox-info-ou-intox",
        date: "Synthèse",
        note: "Allégations floues ; registre EFSA.",
      },
    ],
    argumentaire:
      "« Les cures détox nettoient l'organisme » est faux. Inserm : foie/reins déjà efficaces ; EFSA rejette les allégations. Sources : Inserm, AFIS/EFSA.",
  },
  {
    slug: "cinq-fruits-legumes-slogan-seul",
    title: "« 5 fruits et légumes par jour » suffit comme unique message nutrition",
    themes: ["sante"],
    tags: ["pnns", "fruits", "légumes", "portions", "légumineuses"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "OMS : ≥400 g fruits/légumes/j (>10 ans). Ameli/PNNS : 5 portions de 80–100 g ; frais, surgelés ou conserve OK ; jus ≠ portion ; légumineuses à part (≥2×/semaine).",
    ],
    argumentaireCourt:
      "Partiellement vrai. Les 5 portions sont un vrai levier santé — mais le slogan automatique occulte portion (80–100 g), frais/surgelé/conserve, jus exclus, et le reste du PNNS (légumineuses, céréales, etc.).",
    reviewed: "2026-12-04",
    summary: [
      "Oui : viser ≥5 portions fruits/légumes aide.",
      "Non : ce n'est ni magique seul, ni « 5 jus », ni sans taille de portion.",
      "Légumineuses et féculents complets : autres piliers souvent oubliés du slogan TV.",
    ],
    figures: [
      { value: "80–100 g", label: "1 portion", detail: "Ameli : pomme, bol de soupe, petite assiette de légumes…" },
      { value: "≥400 g", label: "OMS (>10 ans)", detail: "Fruits + légumes / jour." },
      { value: "≥2×/sem.", label: "Légumineuses", detail: "PNNS/Ameli — hors du slogan « 5 »." },
      { value: "≠ jus", label: "Portion fruit", detail: "Jus ne compte pas (Ameli)." },
    ],
    facts: [
      {
        heading: "Ce que le slogan oublie",
        paragraphs: [
          "Ameli précise portion, variété, et que surgelés/conserves (sans trop de sel/sucre) comptent. Pomme de terre = féculent, pas légume « 5 ». Jus ≠ portion.",
          "Anses/PNNS insistent aussi sur légumineuses, céréales peu raffinées, huiles ALA. Répéter seulement « 5 fruits et légumes » comme unique mantra nutritionnel appauvrit le message.",
        ],
      },
    ],
    limits: [
      "Le slogan reste utile en santé publique — la fiche critique l'usage télévisuel simpliste, pas l'objectif.",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Dis « 5 fruits et légumes » et le dossier nutrition est clos."] },
      { label: "Ce que tiennent les séries", paragraphs: ["Portions + formes + légumineuses + reste PNNS. Les 5 sont un pilier, pas toute la maison."] },
    ],
    sources: [
      {
        title: "Fruits et légumes — recommandations",
        publisher: "Ameli",
        url: "https://www.ameli.fr/assure/sante/themes/alimentation/fruits-et-legumes/fruits-legumes-consommation",
        date: "2026",
        note: "Portions 80–100 g ; surgelés/conserves ; jus exclus.",
      },
      {
        title: "Alimentation saine",
        publisher: "OMS",
        url: "https://www.who.int/fr/news-room/fact-sheets/detail/healthy-diet",
        date: "Fiche",
        note: "≥400 g ; sucres des jus = libres.",
      },
      {
        title: "Repères Anses / légumineuses",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/actualite/lanses-actualise-reperes-consommations-alimentaires-population-francaise",
        date: "2017+",
        note: "Légumineuses renforcées — oubliées du slogan « 5 ».",
      },
    ],
    argumentaire:
      "« 5 fruits et légumes » comme unique message est partiellement vrai. Objectif utile (Ameli/OMS) mais portions, formes, jus exclus et légumineuses comptent. Sources : Ameli, OMS, Anses.",
  },
  {
    slug: "minceur-sante-regimes-express",
    title: "Minceur = bonne santé, et les régimes express ça marche",
    themes: ["sante"],
    tags: ["régimes", "anses", "imc", "stigmatisation", "scilabus"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "Anses 2010–2011 : régimes amaigrissants populaires → déséquilibres, reprise de poids. OMS/HAS : obésité multifactorielle ; minceur ≠ santé automatique. SciLabus vulgarise le dossier obésité / préjugés.",
    ],
    argumentaireCourt:
      "Très exagéré. Magazines / télé-réalité collent minceur et santé, vendent la perte rapide. Anses : régimes express déséquilibrés et souvent contre-productifs. IMC bas ≠ carte santé ; stigmatisation aggrave (Inserm/HAS).",
    reviewed: "2026-12-04",
    summary: [
      "Assimiler tour de taille média et santé : raccourci.",
      "Anses : 15 régimes types → carences, sodium, reprise.",
      "Voir aussi fiche « obésité = manque de volonté » (SciLabus / HAS).",
    ],
    figures: [
      { value: "15", label: "Régimes Anses", detail: "Évalués : déséquilibres fréquents, restriction." },
      { value: "Reprise", label: "Long terme", detail: "Anses : pratique souvent non durable / yo-yo." },
      { value: "≠", label: "Minceur / santé", detail: "Métabolisme, muscles, carences possibles à IMC bas." },
    ],
    facts: [
      {
        heading: "Régimes express : l'illusion Anses",
        paragraphs: [
          "Avis Anses sur les pratiques d'amaigrissement : contrôle calorique extrême, apports protéiques/sodium/fibres souvent hors clous, risque de perte musculaire et de reprise. Message public : ces régimes ne sont pas anodins.",
          "Télé-réalité « transformation » valorise la vitesse. Clinique : perte durable = parcours (HAS), pas un challenge 3 semaines.",
        ],
      },
      {
        heading: "Minceur ≠ sésame santé",
        paragraphs: [
          "Un IMC « normal » n'efface pas tabac, sédentarité, hypertension. À l'inverse, stigmatiser le poids pousse à l'évitement des soins (NutriNet / Inserm). SciLabus « Ce que personne ne comprend sur l'obésité » : tissu adipeux = organe endocrine — pas juste « poids mort moral ».",
        ],
      },
    ],
    limits: [
      "Perte de poids médicalement indiquée : encadrée, autre objet.",
      "Chevauche `obesite-manque-volonte` (volonté) — ici : minceur médiatique + régimes express.",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Si tu es mince tu es sain ; si tu maigris vite tu as gagné."] },
      { label: "Ce que tiennent les séries", paragraphs: ["Anses : régimes express risqués. HAS/OMS : santé ≠ look magazine."] },
    ],
    sources: [
      {
        title: "L'illusion perdue des régimes amaigrissants",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/actualite/lillusion-perdue-regimes-amaigrissants",
        date: "2010–2011",
        note: "15 régimes ; risques et reprise.",
      },
      {
        title: "Guide parcours surpoids et obésité de l'adulte",
        publisher: "HAS",
        url: "https://www.has-sante.fr/jcms/p_3408871/fr/guide-du-parcours-de-soins-surpoids-et-obesite-de-l-adulte",
        date: "2024",
        note: "Parcours, anti-stigmatisation.",
      },
      {
        title: "Ce que personne ne comprend sur l'obésité",
        publisher: "SciLabus (YouTube)",
        url: "https://www.youtube.com/watch?v=WS8I2yGluJw",
        date: "Vulgarisation",
        note: "Appui pédagogique ; preuves = Anses/HAS/Inserm.",
      },
    ],
    argumentaire:
      "« Minceur = santé + régimes express » est très exagéré. Anses : régimes risqués/reprise. Santé ≠ look. Sources : Anses, HAS, SciLabus (vulgarisation).",
  },
  {
    slug: "sans-gluten-lactose-toujours-plus-sain",
    title: "Sans gluten, sans lactose, sans sucre ajouté = forcément plus sain",
    themes: ["sante"],
    tags: ["gluten", "lactose", "allégations", "ultra-transformé"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "Sans gluten : nécessaire maladie cœliaque (~0,5–1 %) ; pas de bénéfice démontré en population générale — risque de moins de fibres / plus d'ultra-transformés. « Sans sucre ajouté » ≠ sans sucres (jus, etc.).",
    ],
    argumentaireCourt:
      "Trop catégorique. « Sans » est utile si intolérance/allergie/indication. Sinon ce n'est pas un sésame santé : produits sans gluten du rayon souvent riches en sucres/lipides ; sans lactose ≠ magique ; sans sucre ajouté peut encore être sucré.",
    reviewed: "2026-12-04",
    summary: [
      "Marketing du rayon « free-from ».",
      "Indication médicale ≠ mode wellness.",
      "Lire la composition : le « sans » ne dit pas « équilibré ».",
    ],
    figures: [
      { value: "~1 %", label: "Cœliaque", detail: "Ordre de grandeur ; seul vrai besoin strict sans gluten." },
      { value: "≠", label: "Sans = sain", detail: "Biscuits sans gluten peuvent être ultra-transformés." },
      { value: "Libres", label: "Sucres", detail: "« Sans sucre ajouté » n'efface pas les sucres des jus (OMS)." },
    ],
    facts: [
      {
        heading: "Sans gluten / lactose : pour qui ?",
        paragraphs: [
          "Maladie cœliaque, allergie blé, intolérance lactose diagnostiquée : le « sans » a un sens. En population générale : pas de bénéfice santé démontré à supprimer le gluten ; baisse des céréales complètes = moins de fibres (réponse gouvernementale / littérature).",
          "Beaucoup de produits « sans gluten » du commerce sont ultra-formulés. Anses sur les AUT : associations épidémio à approfondir — en tout cas le logo « sans » ne blanchit pas Nutri-Score / composition.",
        ],
      },
      {
        heading: "Sans sucre ajouté",
        paragraphs: [
          "Allégation réglementée utile pour comparer. Elle n'implique pas « healthy » : un jus 100 % peut être sans sucre ajouté et plein de sucres libres (OMS). Toujours lire glucides / portion.",
        ],
      },
    ],
    limits: [
      "Hypersensibilité au gluten non cœliaque : débat clinique ouvert — pas un blanc-seing marketing pour tous.",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Si c'est « sans », c'est forcément mieux pour ta santé."] },
      { label: "Ce que tiennent les séries", paragraphs: ["Indication médicale ou lecture d'étiquette. Logo ≠ équilibre."] },
    ],
    sources: [
      {
        title: "Risques potentiels des aliments sans gluten (QE Assemblée)",
        publisher: "Gouvernement / AN",
        url: "https://questions.assemblee-nationale.fr/q15/15-11184QE.htm",
        date: "2018",
        note: "Pas de bénéfice pop. générale ; fibres ; ultra-transformés.",
      },
      {
        title: "Aliments dits ultratransformés",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/actualite/aliments-dits-ultratransformes-mieux-comprendre-leurs-effets-potentiels-sante",
        date: "2025",
        note: "Logo « sans » ≠ verdict nutritionnel.",
      },
      {
        title: "Alimentation saine — sucres libres",
        publisher: "OMS",
        url: "https://www.who.int/fr/news-room/fact-sheets/detail/healthy-diet",
        date: "Fiche",
        note: "Jus / concentrés = sucres libres même sans sucre ajouté.",
      },
    ],
    argumentaire:
      "« Sans = forcément plus sain » est trop catégorique. Utile si indication ; sinon pas un sésame. Sources : AN/Anses, OMS.",
  },
  {
    slug: "fait-maison-seul-vertueux",
    title: "Seul le fait maison est sain — l'industriel c'est forcément mauvais",
    themes: ["sante"],
    tags: ["fait maison", "industriel", "nova", "anses", "conserve"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "Anses (AUT/NOVA) : signaux sur ultra-transformés, mais classification ≠ outil d'éducation binaire. Ameli : surgelés/conserves de légumes OK. PNNS : « plats faits maison quand c'est possible » — pas « usine = poison ».",
    ],
    argumentaireCourt:
      "Trop catégorique. Fait maison aide souvent (sel, sucre, portions) — un gâteau maison n'est pas « healthy » par magie. Industriel brut/peu transformé (légumes surgelés, poisson en conserve, yaourt nature) peut être excellent. Le clivage TV ignore le degré de transformation.",
    reviewed: "2026-12-04",
    summary: [
      "Télé : cuisine maison = vertu ; usine = vice.",
      "Réalité : continuum (brut → culinaire → transformé → ultra).",
      "Juger composition et usage, pas le seul logo « maison ».",
    ],
    figures: [
      { value: "NOVA", label: "Nuance", detail: "4 classes — pas « industriel = NOVA 4 »." },
      { value: "OK", label: "Surgelé / conserve", detail: "Ameli : légumes sans trop de sel/sucre comptent." },
      { value: "Maison", label: "Pas magique", detail: "Beurre + sucre maison restent beurre + sucre." },
    ],
    facts: [
      {
        heading: "Ce que le clivage oublie",
        paragraphs: [
          "Légumes surgelés, légumineuses en bocal, riz, œufs, huile, poisson au naturel : industriels utiles. Anses : pas de définition consensuelle unique des AUT ; NOVA trop grossier pour une morale alimentaire simple.",
          "À l'inverse, fait maison ultra-salé / ultra-sucré reste déséquilibré. PNNS encourage le fait maison « quand c'est possible » comme levier — pas comme seule voie vertueuse absolue.",
        ],
      },
    ],
    limits: [
      "Limiter les produits ultra-formulés appétissants reste un débat légitime (Anses : associations à approfondir).",
      "Fiche informative.",
    ],
    lectures: [
      { label: "Ce que fait dire le poncif", paragraphs: ["Si ce n'est pas maison, c'est suspect."] },
      { label: "Ce que tiennent les séries", paragraphs: ["Degré de transformation + composition. Surgelés/bruts ≠ chips « wellness »."] },
    ],
    sources: [
      {
        title: "Aliments dits ultratransformés",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/actualite/aliments-dits-ultratransformes-mieux-comprendre-leurs-effets-potentiels-sante",
        date: "2025",
        note: "NOVA insuffisant comme outil binaire d'éducation.",
      },
      {
        title: "Fruits et légumes — surgelés / conserves",
        publisher: "Ameli",
        url: "https://www.ameli.fr/assure/sante/themes/alimentation/fruits-et-legumes/fruits-legumes-consommation",
        date: "Repères",
        note: "Formes industrielles acceptées dans les 5.",
      },
      {
        title: "Alimentation saine",
        publisher: "OMS",
        url: "https://www.who.int/fr/news-room/fact-sheets/detail/healthy-diet",
        date: "Fiche",
        note: "Surgelés/conserves OK si pas trop de sel/sucre.",
      },
    ],
    argumentaire:
      "« Seul le fait maison est sain » est trop catégorique. Ameli/OMS : surgelés/conserves utiles. Anses : pas de binaire industriel=AUT. Sources : Anses, Ameli, OMS.",
  },
];

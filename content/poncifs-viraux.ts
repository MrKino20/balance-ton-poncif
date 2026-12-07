import type { Poncif } from "@/lib/types";

/**
 * Lot « réseaux » — 26 novembre 2026.
 * Slogans ultra-viraux (X / TikTok / WhatsApp), formulations crédibles à l'oral.
 * Sources primaires ou démentis d'organismes (Cnaf, Cour des comptes, Légifrance, UE).
 */
export const PONCIFS_VIRAUX: Poncif[] = [
  {
    slug: "caf-42-etrangers",
    title: "42 % des allocataires de la CAF sont des étrangers",
    themes: ["immigration", "societe"],
    tags: ["caf", "cnaf", "prestations", "foyers"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Aucune série OCDE/Eurostat standard ne pose « 42 % des allocataires CAF ». Les parts d'étrangers dans la protection sociale varient selon le dispositif — le 42 % reste une confusion foyers/individus française.",
    ],
    argumentaireCourt:
      "Faux. La Cnaf : fin 2022, 11 % des 13,5 millions de foyers allocataires sont de nationalité étrangère. Le « 42 % » compare des individus nés à l'étranger à des foyers — mauvais dénominateur.",
    reviewed: "2026-11-26",
    summary: [
      "Un « allocataire » CAF, c'est un foyer, pas une tête. Mélanger individus et foyers gonfle artificiellement un pourcentage.",
      "Chiffre officiel Cnaf (fin 2022, toutes prestations) : environ 11 % de foyers de nationalité étrangère. Environ 16 % si l'on regarde les personnes nées à l'étranger parmi les individus couverts — loin de 42 %.",
      "Le slogan circule depuis des années (débats TV, réseaux). La Cnaf y a consacré un démenti public.",
    ],
    figures: [
      { value: "11 %", label: "Foyers étrangers", detail: "Fin 2022, 13,5 M de foyers allocataires. Cnaf." },
      { value: "~16 %", label: "Nés à l'étranger (individus)", detail: "Parmi les personnes couvertes — toujours loin de 42 %." },
      { value: "42 %", label: "Calcul viral", detail: "Individus / foyers : dénominateurs incompatibles." },
      { value: "Foyer ≠ tête", label: "Définition", detail: "Lexique CAF : allocataire = foyer." },
    ],
    facts: [
      {
        heading: "Ce que dit la Cnaf",
        paragraphs: [
          "La Caisse nationale des allocations familiales publie un démenti : les « 42 % » résultent d'une confusion entre individus nés à l'étranger et foyers allocataires.",
          "Fin 2022, toutes prestations confondues : 11 % des 13,5 millions de foyers sont de nationalité étrangère. Parmi les individus couverts, la part née à l'étranger tourne autour de 16 %.",
        ],
      },
      {
        heading: "D'où vient le 42 %",
        paragraphs: [
          "Le chiffre a circulé en rapprochant un stock d'individus (nés à l'étranger, parfois via des réponses JO / NIR) du nombre de foyers allocataires. Ce ratio n'a pas de sens statistique : un foyer peut couvrir plusieurs personnes.",
          "« Étranger » (nationalité) et « né à l'étranger » (lieu de naissance, y compris Français nés hors de France) ne sont pas la même catégorie.",
        ],
      },
    ],
    limits: [
      "11 % et 16 % ne disent pas la part des montants versés (euros), seulement des foyers / têtes.",
      "La répartition par prestation (RSA, APL, AF…) n'est pas le même tableau.",
      "Le débat utile : conditions d'accès et montants — pas ce pourcentage fantôme.",
    ],
    sources: [
      {
        title: "Non, les « étrangers » ne représentent pas 42 % des allocataires",
        publisher: "Caf / Cnaf",
        url: "https://www.caf.fr/allocataires/actualites/actualites-nationales/non-les-etrangers-ne-representent-pas-42-des-allocataires-de-la-caisse-d-allocations-familiales",
        date: "19 décembre 2025",
        note: "11 % de foyers ; ~16 % nés à l'étranger parmi les couverts.",
      },
      {
        title: "Non, les « étrangers » ne représentent pas « 42 % » des allocataires de la CAF",
        publisher: "AFP Factuel",
        url: "https://factuel.afp.com/doc.afp.com.833N2NQ",
        date: "6 novembre 2025",
        note: "Mécanisme du mauvais calcul ; citation Cnaf.",
      },
      {
        title: "L'essentiel sur les immigrés et les étrangers",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/3633212",
        date: "définitions",
        note: "Immigré ≠ étranger ≠ né à l'étranger.",
      },
    ],
    argumentaire:
      "« 42 % des allocataires CAF sont étrangers » est faux. Allocataire = foyer. Cnaf fin 2022 : 11 % de foyers de nationalité étrangère ; ~16 % nés à l'étranger parmi les individus couverts. Le 42 % mélange têtes et foyers.",
  },
  {
    slug: "ame-coute-fortune",
    title: "L'AME coûte une fortune et attire les migrants",
    themes: ["immigration", "fiscalite"],
    tags: ["ame", "santé", "cour des comptes"],
    verdict: "tres-exagere",
    solidity: 3,
    international: [
      "Des accès aux soins pour personnes sans couverture complète existent sous d'autres noms ailleurs (urgences / NHS entitlements). Le coût AME (~1,5 Md€) se discute en partage du budget — pas comme fortune + aimant magique.",
    ],
    argumentaireCourt:
      "Très exagéré. Coût réel AME ~1,47 Md€ en 2025 (Sénat / Cour des comptes) — réel, pas « une fortune » sans échelle. « Attire les migrants » : aucune série ne prouve que l'AME est le motif principal de venue.",
    reviewed: "2026-11-26",
    summary: [
      "L'Aide médicale d'État a un coût publié : autour de 1,4 Md€ par an (toutes composantes, 2025). Ce n'est pas zéro — ce n'est pas non plus le budget de l'État.",
      "La seconde moitié du slogan (« attire les migrants ») est une causalité. Les motifs de migration (asile, travail, famille, réseaux) ne se réduisent pas à l'AME dans les publications ouvertes.",
      "On peut débattre du dispositif. Pas en le transformant en aimant magique + fortune sans dénominateur.",
    ],
    figures: [
      { value: "1,47 Md€", label: "Coût réel AME 2025", detail: "Toutes AME incluses. Commission des finances du Sénat d'après Cour des comptes." },
      { value: "1,39 Md€", label: "Ordre 2024", detail: "Même périmètre élargi (~1,387 Md€)." },
      { value: "≠ aimant", label: "Causalité", detail: "Aucun tableau « je migre pour l'AME » comme motif dominant publié." },
    ],
    facts: [
      {
        heading: "Le coût qu'on peut citer",
        paragraphs: [
          "La Cour des comptes et le Sénat retracent l'AME de droit commun, les soins urgents et le reste. En 2025, le coût total réel tourne autour de 1,47 milliard d'euros (dont une part portée in fine par l'assurance maladie puis remboursée — ou due — par l'État).",
          "Les crédits budgétaires votés sont souvent inférieurs à la dépense réelle : d'où l'écart « LFI vs facturation » souligné par la Cour.",
        ],
      },
      {
        heading: "L'attraction n'est pas un chiffre",
        paragraphs: [
          "Aucun indicateur officiel ne classe l'AME comme motif principal d'entrée sur le territoire.",
          "Confondre « des personnes sans titre peuvent être soignées » et « elles viennent pour ça » saute une preuve de causalité.",
        ],
      },
    ],
    limits: [
      "1,5 Md€ peut être jugé trop élevé ou trop bas : c'est un choix politique, pas un badge factuel « fortune ».",
      "Le nombre de bénéficiaires et la dépense moyenne évoluent ; lire l'année exacte.",
      "Soins urgents ≠ AME de droit commun : les périmètres se mélangent souvent dans le débat.",
    ],
    sources: [
      {
        title: "Le budget de l'État en 2025 — Santé",
        publisher: "Cour des comptes",
        url: "https://www.ccomptes.fr/sites/default/files/2026-04/NEB-2026-Sante.pdf",
        date: "2025",
        note: "Dépense réelle AME vs crédits ; ~1,47 Md€ cité via facturation.",
      },
      {
        title: "Note / rapport AME — exécution",
        publisher: "Sénat, commission des finances",
        url: "https://www.senat.fr/rap/l25-736-228/l25-736-2281.pdf",
        date: "2025–2026",
        note: "Tableau des dépenses réelles 2024–2025.",
      },
      {
        title: "Aide médicale de l'État",
        publisher: "Service-public.fr",
        url: "https://www.service-public.fr/particuliers/vosdroits/F3079",
        date: "fiche",
        note: "Qui peut en bénéficier ; conditions.",
      },
    ],
    argumentaire:
      "« L'AME coûte une fortune et attire les migrants » est très exagéré. Coût réel ~1,47 Md€ en 2025. « Attire » n'est pas un résultat de tableau. Débattez du dispositif avec le chiffre ; pas avec l'aimant.",
  },
  {
    slug: "fraude-sociale-plus-fiscale",
    title: "La fraude sociale coûte plus cher que la fraude fiscale",
    themes: ["fiscalite", "economie"],
    tags: ["fraude", "bercy", "hcfips", "dgfip"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Commission UE : VAT compliance gap 2023 ≈ 128 Md€ (9,5 % du VTTL). Un stock fiscal estimé existe à l'échelle UE. Sans méthode comparable au HCFiPS social côté France, le slogan « social > fiscal » ne tient pas.",
    ],
    argumentaireCourt:
      "Faux sur les montants détectés 2024 : 16,7 Md€ de droits et pénalités fiscaux notifiés vs ~2–2,9 Md€ côté social. L'évaluation du stock de fraude sociale (~14 Md€ HCFiPS) n'efface pas l'absence d'estimation fiscale comparable (Cour des comptes).",
    reviewed: "2026-11-26",
    summary: [
      "Deux compteurs différents circulent : ce qui est détecté, et ce qui est estimé. Les mélanger sert le slogan.",
      "Détecté 2024 (Bercy) : fraude fiscale notifiée 16,7 Md€ ; fraude sociale détectée autour de 2,9 Md€. Le fiscal détecté est nettement plus haut.",
      "Estimé : HCFiPS ~14 Md€ de fraude sociale potentielle. Côté fiscal, la Cour des comptes rappelle qu'il n'existe pas d'estimation officielle robuste du stock — donc on ne peut pas « prouver » que le social dépasse le fiscal.",
    ],
    figures: [
      { value: "16,7 Md€", label: "Fiscal détecté 2024", detail: "Droits et pénalités notifiés. Bercy." },
      { value: "2,9 Md€", label: "Social détecté 2024", detail: "Champ organismes de sécurité sociale (annonce plan fraudes)." },
      { value: "~14 Md€", label: "Social estimé", detail: "HCFiPS — potentiel théorique, pas le détecté." },
      { value: "Inconnu", label: "Stock fiscal estimé", detail: "Cour des comptes : pas d'évaluation rigoureuse nationale." },
    ],
    facts: [
      {
        heading: "Ce qui est détecté",
        paragraphs: [
          "Le ministère de l'Économie a publié un point d'étape 2024 : environ 16,7 milliards d'euros de droits et pénalités fiscaux notifiés ; environ 2,9 milliards détectés côté social dans le champ des organismes.",
          "Comparer ces deux lignes : le fiscal détecté est supérieur. Le slogan inverse l'ordre de grandeur observé.",
        ],
      },
      {
        heading: "Ce qui est estimé — et ce qui ne l'est pas",
        paragraphs: [
          "Le HCFiPS publie une évaluation de fraude sociale autour de 14 Md€ (potentiel). Ce n'est pas le même objet que les 2 Md€ détectés.",
          "La Cour des comptes (2023) souligne l'absence d'estimation officielle robuste de la fraude fiscale totale. Sans ce stock, on ne peut pas conclure que « le social coûte plus ».",
        ],
      },
    ],
    limits: [
      "Détecté ≠ fraude réelle totale.",
      "Fraude sociale inclut travail dissimulé, prestations, professionnels de santé — périmètres variables selon les notes.",
      "Optimisation fiscale légale n'est pas de la fraude : ne pas la glisser dans le total.",
    ],
    sources: [
      {
        title: "Plan lutte contre les fraudes — bilans 2024",
        publisher: "Ministère de l'Économie",
        url: "https://www.economie.gouv.fr/actualites/plan-lutte-fraudes-finances-publiques-perspectives",
        date: "14 mars 2025",
        note: "16,7 Md€ fiscal ; ~2,9 Md€ social détectés.",
      },
      {
        title: "Note annuelle de suivi des fraudes sociales",
        publisher: "HCFiPS",
        url: "https://www.strategie-plan.gouv.fr/publications/hcfips-lutte-contre-fraude-sociale-etat-lieux-enjeux",
        date: "2025–2026",
        note: "Évaluation ~14 Md€ ; détections en hausse.",
      },
      {
        title: "La fraude fiscale",
        publisher: "Cour des comptes",
        url: "https://www.ccomptes.fr/fr/documents/67278",
        date: "novembre 2023",
        note: "Pas d'estimation officielle du stock de fraude fiscale.",
      },
    ],
    argumentaire:
      "« La fraude sociale coûte plus que la fraude fiscale » est faux sur les détections 2024 (16,7 vs ~2,9 Md€). L'estimé social (~14 Md€) ne bat pas un stock fiscal officiel… qui n'existe pas. Sources : Bercy, HCFiPS, Cour des comptes.",
  },
  {
    slug: "droit-du-sol-automatique",
    title: "Avec le droit du sol, n'importe qui né en France est automatiquement français",
    themes: ["immigration", "societe"],
    tags: ["nationalité", "code civil", "droit du sol"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Les États-Unis pratiquent un droit du sol plus large à la naissance. Le droit français combine droit du sang et droit du sol différé — ce n'est pas le même régime.",
    ],
    argumentaireCourt:
      "Faux. Né en France de parents étrangers ≠ français à la naissance (sauf cas particuliers / double droit du sol). Acquisition à 18 ans sous conditions de résidence (art. 21-7), ou déclaration anticipée — pas « n'importe qui, automatiquement ».",
    reviewed: "2026-11-26",
    summary: [
      "Le droit français n'est pas un droit du sol pur à la naissance pour tout enfant de parents étrangers.",
      "Article 21-7 du Code civil : acquisition à la majorité si résidence en France et au moins cinq ans de résidence habituelle depuis l'âge de 11 ans.",
      "Le « double droit du sol » (enfant né en France d'un parent lui-même né en France) est une autre règle. La naturalisation par décret est encore une autre voie.",
    ],
    figures: [
      { value: "18 ans", label: "Acquisition type 21-7", detail: "Sous conditions de résidence — pas à la naissance." },
      { value: "5 ans", label: "Résidence depuis 11 ans", detail: "Condition légale (continue ou discontinue)." },
      { value: "Art. 21-7", label: "Texte", detail: "Code civil — Légifrance." },
    ],
    facts: [
      {
        heading: "Ce que dit le Code civil",
        paragraphs: [
          "Tout enfant né en France de parents étrangers acquiert la nationalité française à sa majorité s'il a sa résidence en France et une résidence habituelle d'au moins cinq ans depuis l'âge de onze ans (article 21-7).",
          "Des déclarations anticipées sont possibles dès 13 ou 16 ans sous conditions. On peut aussi décliner la qualité de Français dans un délai autour de la majorité (article 21-8).",
        ],
      },
      {
        heading: "Ce que le slogan écrase",
        paragraphs: [
          "« Automatiquement » à la naissance pour « n'importe qui » ignore le droit du sang (parent français), le double droit du sol, et le caractère différé du jus soli français.",
          "On peut vouloir durcir ou supprimer ces règles : c'est un débat de loi. Pas un constat que « n'importe qui est français dès la maternité ».",
        ],
      },
    ],
    limits: [
      "Mayotte et outre-mer ont connu des aménagements spécifiques : lire le texte applicable au territoire.",
      "Les chiffres d'acquisitions de nationalité (ministère de l'Intérieur) sont une autre fiche possible.",
      "Le débat « faut-il supprimer le droit du sol » est politique ; cette fiche tranche seulement le « n'importe qui automatiquement ».",
    ],
    sources: [
      {
        title: "Article 21-7 du Code civil",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039366780",
        date: "en vigueur",
        note: "Acquisition à la majorité + résidence.",
      },
      {
        title: "Articles 21-7 à 21-11",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006165743",
        date: "Code civil",
        note: "Déclarations anticipées, déclinaison.",
      },
      {
        title: "Comment devient-on citoyen français ?",
        publisher: "Vie-publique.fr",
        url: "https://www.vie-publique.fr/infographie/292902-infographie-comment-devient-citoyen-francais",
        date: "infographie",
        note: "Schéma droit du sang / sol.",
      },
    ],
    argumentaire:
      "« N'importe qui né en France est automatiquement français » est faux. Art. 21-7 : acquisition à 18 ans sous conditions de résidence, pas un droit du sol pur à la naissance. Sources : Légifrance, vie-publique.fr.",
  },
  {
    slug: "zfe-interdit-pauvres",
    title: "Les ZFE, c'est interdit de rouler pour les pauvres",
    themes: ["environnement", "societe"],
    tags: ["zfe", "crit'air", "pollution"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "Londres ULEZ (1 an) : NO₂ roadside −27 % vs scénario sans ULEZ. Critère = normes véhicule. LEZ européennes : ~−4 % PM2.5 en moyenne (panel). Débat social réel ; interdiction de caste absolue non.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). Les ZFE restreignent certains Crit'Air dans certaines villes, pas « les pauvres » comme catégorie. Aides et dérogations existent (ex. Lyon). Le choc social est un vrai débat — pas une interdiction de classe absolue.",
    reviewed: "2026-11-26",
    summary: [
      "Les zones à faibles émissions limitent la circulation de véhicules anciens / plus polluants selon un calendrier local (Crit'Air).",
      "Ce n'est pas une interdiction nationale de « rouler si tu es pauvre ». Beaucoup de ménages modestes ont des véhicules récents ; des ménages aisés ont des diesels anciens.",
      "Des aides à la conversion et des dérogations locales (passes, critères de ressources) existent — variables selon la métropole.",
    ],
    figures: [
      { value: "Local", label: "Calendrier", detail: "Paris, Lyon, etc. : règles différentes. Service-public / ministère." },
      { value: "Crit'Air", label: "Critère", detail: "Classe du véhicule, pas le revenu fiscal." },
      { value: "Aides", label: "Conversion", detail: "Dispositifs nationaux et locaux — pas une absence totale de filet." },
    ],
    facts: [
      {
        heading: "Ce que fait une ZFE",
        paragraphs: [
          "Le ministère de la Transition écologique et Service-public.fr décrivent des ZFE actives avec restrictions progressives selon les vignettes Crit'Air. Depuis 2025, plusieurs grandes agglomérations restreignent notamment les Crit'Air 3 et plus anciens.",
          "Le critère juridique est le véhicule (émissions / date d'immatriculation), pas le statut social de la personne.",
        ],
      },
      {
        heading: "Pauvreté et mobilité",
        paragraphs: [
          "La corrélation « bas revenus ↔ vieux diesel » existe souvent dans les enquêtes de terrain. Elle ne convertit pas la ZFE en interdiction nominative des pauvres.",
          "Des collectivités publient des aides et dérogations (ex. dérogation ressources à Lyon pour certains Crit'Air 3). L'effectivité et le montant restent discutables — c'est le vrai débat.",
        ],
      },
    ],
    limits: [
      "L'accès réel aux aides (reste à charge, offre de transports) varie fortement.",
      "Contrôles et amendes : l'application n'est pas uniforme.",
      "Qualité de l'air vs justice sociale : arbitrage politique ouvert.",
    ],
    sources: [
      {
        title: "Zones à faibles émissions (ZFE)",
        publisher: "Ministère de la Transition écologique",
        url: "https://www.ecologie.gouv.fr/politiques-publiques/zones-faibles-emissions-zfe",
        date: "politique publique",
        note: "Cadre national, calendriers, territoires de vigilance.",
      },
      {
        title: "ZFE — où circuler",
        publisher: "Service-public.fr",
        url: "https://www.service-public.gouv.fr/particuliers/actualites/A17999",
        date: "janvier 2025",
        note: "Outils, Crit'Air, exemples d'agglomérations.",
      },
      {
        title: "Mieux respirer en ville",
        publisher: "Gouvernement",
        url: "https://mieuxrespirerenville.gouv.fr/",
        date: "portail",
        note: "Règles locales, aides, dérogations.",
      },
    ],
    argumentaire:
      "« Les ZFE = interdit de rouler pour les pauvres » est partiellement vrai (trop absolu). Critère = Crit'Air / zone, pas le revenu. Aides et dérogations existent. Le débat social est réel ; le slogan de classe absolue, non.",
  },
  {
    slug: "voitures-thermiques-2035",
    title: "En 2035, les voitures essence et diesel seront interdites",
    themes: ["environnement", "economie"],
    tags: ["2035", "ue", "co2", "automobile"],
    verdict: "partiellement-faux",
    solidity: 2,
    international: [
      "Règlement (UE) 2023/851 : objectif -100 % d'émissions CO₂ du parc neuf à partir de 2035. Les États membres appliquent ce cadre européen.",
    ],
    argumentaireCourt:
      "Partiellement faux. Ce qui est vrai : objectif UE de -100 % CO₂ pour les voitures neuves à partir de 2035. Ce qui est faux : interdiction de rouler / vendre l'occasion thermique existante. Le Parlement européen le dit explicitement.",
    reviewed: "2026-11-26",
    summary: [
      "Le règlement européen vise les émissions moyennes des voitures particulières neuves (et VUL neufs) : -100 % par rapport à 2021 à partir de 2035.",
      "Ce n'est pas « plus aucune essence sur les routes en 2035 ». Les véhicules déjà en circulation et le marché de l'occasion restent possibles selon les explications du Parlement européen.",
      "Des discussions sur carburants synthétiques / révisions d'objectif existent : le débat bouge, le slogan « tout interdit » non.",
    ],
    figures: [
      { value: "2035", label: "Parc neuf -100 % CO₂", detail: "Objectif UE flotte nouvelle (règlement 2019/631 modifié)." },
      { value: "Occasion OK", label: "Après 2035", detail: "Conduire / revendre un thermique déjà immatriculé : pas l'objet du règlement flotte neuve." },
      { value: "Neuf", label: "Périmètre", detail: "Mise sur le marché de véhicules neufs émissifs." },
    ],
    facts: [
      {
        heading: "Le texte européen",
        paragraphs: [
          "Le règlement (UE) 2023/851 modifie les normes CO₂ : à partir du 1er janvier 2035, objectif de réduction de 100 % des émissions moyennes du parc de voitures neuves (et VUL neufs) par rapport à 2021.",
          "Le Parlement européen résume : vous pourrez toujours conduire votre voiture actuelle ; les règles n'imposent pas que toutes les voitures sur la route soient à zéro émission en 2035.",
        ],
      },
      {
        heading: "Ce que le slogan ajoute",
        paragraphs: [
          "« Seront interdites » sans préciser « neuves à moteur thermique / émissives » transforme une norme constructeurs en confiscation du parc roulant.",
          "La France a aussi des objectifs LOM (horizon 2040 sur certains textes) : ne pas les fusionner avec 2035 UE sans lire le périmètre.",
        ],
      },
    ],
    limits: [
      "Le coût d'usage (carburant, entretien) des thermiques peut évoluer sans « interdiction ».",
      "Révisions politiques possibles de la trajectoire 2035 : suivre le Journal officiel de l'UE.",
      "Bornes, prix des électriques, industrie : angles ouverts à côté de ce slogan.",
    ],
    sources: [
      {
        title: "Règlement (UE) 2023/851",
        publisher: "EUR-Lex",
        url: "https://eur-lex.europa.eu/eli/reg/2023/851/oj",
        date: "19 avril 2023",
        note: "Objectif -100 % pour le parc neuf en 2035.",
      },
      {
        title: "Interdiction UE vente voitures neuves émissives — expliquée",
        publisher: "Parlement européen",
        url: "https://www.europarl.europa.eu/topics/fr/article/20221019STO44572/interdiction-de-l-ue-sur-la-vente-de-voitures-neuves-a-partir-de-2035-expliquee",
        date: "mise à jour 2023",
        note: "Occasion et véhicules existants toujours possibles.",
      },
      {
        title: "Synthèse normes CO₂ voitures neuves",
        publisher: "EUR-Lex",
        url: "https://eur-lex.europa.eu/FR/legal-content/summary/reduction-in-co2-emissions-of-new-passenger-cars-and-of-new-light-commercial-vehicles.html",
        date: "synthèse",
        note: "Calendrier 2025 / 2030 / 2035.",
      },
    ],
    argumentaire:
      "« En 2035 les essence/diesel seront interdites » est partiellement faux. Vrai : norme UE -100 % CO₂ sur les neuves. Faux : interdiction de rouler ou de revendre l'existant. Source : règlement 2023/851, Parlement européen.",
  },
  {
    slug: "macron-1800-africains",
    title: "Macron offre 1 800 € par mois aux Africains qui s'installent en France",
    themes: ["immigration", "societe"],
    tags: ["deepfake", "désinformation", "aides"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Aucune table OCDE ne décrit un chèque standard de 1 800 €/mois « à l'installation » pour les Africains en France. Aides d'asile/intégration existent ailleurs sous formes très différentes — le slogan reste non établi.",
    ],
    argumentaireCourt:
      "Faux. Aucun programme MEAE / Élysée de ce type. L'AFP Factuel a documenté une vidéo manipulée (IA / montage) promettant visa, logement et 1 800 € — sans trace administrative.",
    reviewed: "2026-11-26",
    summary: [
      "La vidéo virale attribue à Emmanuel Macron / à la France une offre d'installation avec allocation mensuelle. Aucun décret, circulaire ou page officielle ne porte ce dispositif.",
      "L'analyse factuelle (AFP) pointe une séquence générée ou détournée, typique des campagnes de désinformation.",
      "Confondre une aide réelle existante (APL, RSA sous conditions de séjour régulier) avec « 1 800 € pour venir d'Afrique » est le ressort du fake.",
    ],
    figures: [
      { value: "0 texte", label: "Programme officiel", detail: "Ni MEAE ni Élysée." },
      { value: "IA / montage", label: "Vidéo", detail: "AFP Factuel — deepfake / détournement." },
      { value: "1 800 €", label: "Montant viral", detail: "Aucun barème officiel sous ce libellé." },
    ],
    facts: [
      {
        heading: "Pas de programme",
        paragraphs: [
          "Un dispositif national de visas + allocation 1 800 € laisserait une trace : JO, service-public, ambassades. Rien de tel n'apparaît dans les sources institutionnelles consultées par l'AFP.",
          "Les prestations sociales françaises ont des conditions de séjour et de ressources ; elles ne s'écrivent pas comme une invitation publicitaire à « venir s'installer » avec ce montant.",
        ],
      },
    ],
    limits: [
      "Des arnaques locales ou faux sites peuvent recycler le même récit : rester sur les domaines .gouv.fr.",
      "Le débat sur le niveau des aides aux étrangers en situation régulière est une autre fiche (CAF, AME).",
    ],
    sources: [
      {
        title: "Non, Macron n'a pas lancé un programme offrant 1 800 € mensuels…",
        publisher: "AFP Factuel",
        url: "https://factuel.afp.com/doc.afp.com.728N7G3",
        date: "2025",
        note: "Vidéo manipulée ; absence de programme.",
      },
      {
        title: "Ministère de l'Europe et des Affaires étrangères",
        publisher: "MEAE",
        url: "https://www.diplomatie.gouv.fr/",
        date: "site",
        note: "Aucun appel à candidatures de ce type.",
      },
      {
        title: "Conditions des prestations",
        publisher: "Service-public.fr",
        url: "https://www.service-public.fr/particuliers/vosdroits",
        date: "droits",
        note: "Cadre réel des aides ≠ offre virale.",
      },
    ],
    argumentaire:
      "« Macron offre 1 800 €/mois aux Africains qui s'installent » est faux. Pas de programme officiel ; vidéo manipulée documentée par AFP Factuel.",
  },
  {
    slug: "mourir-avant-retraite",
    title: "On va tous mourir avant d'avoir la retraite",
    themes: ["travail", "societe"],
    tags: ["retraites", "drees", "espérance de vie"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "OCDE Pensions at a Glance 2025 : EV restante à 65 ans ~18,5 ans (H) / 21,6 (F) en moyenne ; France parmi les plus hautes. Sortie effective ~63–65 ans. « Tous morts avant » nie ces moyennes.",
    ],
    argumentaireCourt:
      "Trop catégorique. Âge moyen de départ ~62 ans et 11 mois (DREES, fin 2024). Espérance de vie à 60 ans : ~28 ans (F) / ~24 ans (H) (Insee 2025). Beaucoup partent et vivent des années à la retraite — le « tous » est faux.",
    reviewed: "2026-11-26",
    summary: [
      "Le slogan joue sur l'angoisse face au report de l'âge légal. Les moyennes nationales ne disent pas « on meurt avant ».",
      "DREES : âge conjoncturel moyen de départ à 62 ans et 11 mois fin 2024. Insee : à 60 ans, il reste en moyenne plus de vingt ans d'espérance de vie.",
      "Des inégalités d'espérance de vie selon le milieu social existent — c'est le vrai débat, pas l'universel « tous morts avant ».",
    ],
    figures: [
      { value: "62 ans 11 mois", label: "Âge moyen départ 2024", detail: "DREES, retraités de droit direct résidant en France." },
      { value: "27,9 ans", label: "Espérance à 60 ans (F)", detail: "Insee 2025 (p)." },
      { value: "23,9 ans", label: "Espérance à 60 ans (H)", detail: "Insee 2025 (p)." },
      { value: "≠ tous", label: "Universel", detail: "Le slogan nie la masse des départs observés." },
    ],
    facts: [
      {
        heading: "Départs et longévité",
        paragraphs: [
          "La DREES publie l'âge moyen conjoncturel de départ à la retraite : 62 ans et 11 mois fin 2024 pour les retraités résidant en France.",
          "L'Insee publie l'espérance de vie à 60 et 65 ans : des dizaines d'années en moyenne. Ces deux séries rendent le « tous mourir avant » incompatible avec les données nationales.",
        ],
      },
      {
        heading: "Ce que le slogan écrase",
        paragraphs: [
          "Des métiers pénibles, des écarts d'espérance de vie selon le diplôme ou le revenu : sujets documentés. Ils ne valident pas un universel.",
          "L'âge légal d'ouverture des droits n'est pas l'âge moyen de départ, ni l'âge de décès.",
        ],
      },
    ],
    limits: [
      "L'espérance de vie est une moyenne : elle ne garantit rien à un individu.",
      "Les écarts entre cadres et ouvriers restent un angle de débat légitime.",
      "Durée de retraite espérée par génération : voir projections DREES / Insee.",
    ],
    sources: [
      {
        title: "Âge moyen de départ à la retraite",
        publisher: "DREES",
        url: "https://drees.solidarites-sante.gouv.fr/sites/default/files/2026-10/RR2026%20-%20Fiche%2015%20-%20L%E2%80%99%C3%A2ge%20moyen%20de%20d%C3%A9part%20%C3%A0%20la%20retraite%20et%20son%20%C3%A9volution.pdf",
        date: "édition 2026 / données 2024",
        note: "62 ans et 11 mois.",
      },
      {
        title: "Espérance de vie à divers âges",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2416631",
        date: "2025 (p)",
        note: "À 60 ans : 27,9 (F) / 23,9 (H).",
      },
      {
        title: "Les retraités et les retraites — Édition 2025",
        publisher: "DREES",
        url: "https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-07/Les%20retrait%C3%A9s%20et%20les%20retraites%20-%20%C3%89dition%202025.pdf",
        date: "juillet 2025",
        note: "Âge moyen de départ, effectifs, pensions — contexte réformes.",
      },
    ],
    argumentaire:
      "« On va tous mourir avant la retraite » est trop catégorique. Départ moyen ~63 ans ; espérance de vie à 60 ans > 20 ans. Inégalités oui ; universel non. Sources : DREES, Insee.",
  },
  {
    slug: "ogm-poison-artificiel",
    title: "Les OGM, c'est du poison, c'est artificiel",
    themes: ["environnement", "societe"],
    tags: ["ogm", "efsa", "anses", "golden rice", "biotechnologies"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "Sujet universel (biologie / santé) : les cas hors France (papaye Hawaii, riz doré / IRRI, Elelyso FDA) étayent le même point de fait que l'EFSA — OGM = méthode, pas poison par essence. Ce ne sont pas des « modèles » à importer : ce sont des preuves de mécanismes. Vulgarisation utile : e-penser « Comment on fabrique des OGM » (nov. 2026, sources en description) ; ici on cite les organismes, pas la vidéo comme preuve.",
    ],
    argumentaireCourt:
      "Trop catégorique. OGM ≠ poison par nature (EFSA/Anses, dossier par dossier). « Artificiel » est un jugement : la sélection l'est aussi. C'est un outil : riz doré / papaye / médicaments ≠ tolérance herbicide / brevets. Jugez le but, pas le mot.",
    reviewed: "2026-11-26",
    summary: [
      "Le slogan fusionne « poison » (sanitaire absolu) et « artificiel » (morale). Aucune évaluation réglementaire ne pose « les OGM = poison » comme loi générale.",
      "UE : évaluation EFSA cas par cas (toxicité, allergénicité, environnement) ; Anses en France. Autoriser un dossier ≠ bénir toute la technique.",
      "Le même outil sert des buts opposés : riz doré (bêta-carotène face à la carence en vitamine A), papaye résistante à un virus, usines végétales à médicaments — ou modèles de tolérance aux herbicides avec pression de sélection sur les adventices. Ce n'est pas la même phrase.",
    ],
    figures: [
      { value: "Cas par cas", label: "Évaluation UE", detail: "EFSA avant mise sur le marché / culture." },
      { value: "VAD", label: "Carence vitamine A", detail: "OMS / IRRI : enjeu de santé publique ; le riz doré vise à compléter d'autres interventions." },
      { value: "2012", label: "Elelyso (FDA)", detail: "Enzyme de substitution (maladie de Gaucher) produite dans des cellules de carotte GM." },
      { value: "Outil", label: "Cadre", detail: "Le trait et la gouvernance comptent plus que le label « OGM »." },
    ],
    facts: [
      {
        heading: "Ce que font EFSA et Anses",
        paragraphs: [
          "L'EFSA évalue les risques potentiels des OGM pour la santé humaine, animale et l'environnement : structure moléculaire, comparaison à la variété conventionnelle, toxicité, allergénicité, impact environnemental.",
          "L'Anses contribue en France (sanitaire et environnemental) ; le ministère de l'Agriculture rappelle l'évaluation avant autorisation de mise sur le marché ou de culture.",
        ],
      },
      {
        heading: "« Poison » / « artificiel » — et la sélection qui existait déjà",
        paragraphs: [
          "« Poison » suppose une toxicité générale. Les autorisations reposent sur l'absence de risque inacceptable dans un dossier donné — pas sur une essence toxique de la technique.",
          "« Artificiel » est un jugement. Hybridation, mutations induites, sélection assistée : l'agriculture transforme déjà le vivant. La modification génétique ajoute une précision de méthode ; elle ne crée pas à elle seule le critère moral.",
        ],
      },
      {
        heading: "Usages utiles ≠ blanc-seing",
        paragraphs: [
          "Papaye GM résistante au virus de la tache annulaire (Hawaii) : cas documenté de filière sauvée face à une épidémie.",
          "Riz doré (Golden Rice / Malusog) : grains enrichis en bêta-carotène, précurseur de la vitamine A. IRRI / PhilRice : destiné à compléter les interventions contre la carence (VAD). Autorisations alimentaires dans plusieurs pays ; déploiement agricole encore limité et politiquement disputé (dont décisions judiciaires aux Philippines).",
          "En 2016, plus de 100 lauréats du Nobel ont appelé Greenpeace à abandonner sa campagne contre le riz doré et les cultures biotech en général — lettre publique, pas une évaluation EFSA, mais un signal du débat scientifique international.",
          "Molecular farming : Elelyso (taliglucerase alfa), approuvé par la FDA en 2012, est produit dans des cellules de carotte génétiquement modifiées en bioréacteur — la plante n'est pas mangée ; c'est une usine à médicament.",
        ],
      },
      {
        heading: "Là où ça « crisse » vraiment",
        paragraphs: [
          "Tolérance aux herbicides et plantes Bt (toxine issue de Bacillus thuringiensis) : la technique peut réduire certains traitements ou cibler des ravageurs. La pression de sélection crée aussi des résistances chez adventices et insectes — problème de gestion agronomique, pas preuve que « OGM = poison ».",
          "Flux de pollen, brevets, obligation d'acheter la semence chaque année : débats de gouvernance et de pouvoir économique. Ils méritent des chiffres et des textes — pas le slogan sanitaire absolu.",
        ],
      },
    ],
    limits: [
      "Le riz doré ne remplace pas une alimentation diversifiée ni les suppléments là où ils existent ; IRRI le présente comme complément.",
      "Une lettre de Nobel n'est pas une méta-analyse : elle tranche un conflit politique, pas chaque dossier technique.",
      "Concentration des semences, flux de gènes, NBT/CRISPR : cadres en évolution — lire le texte UE applicable.",
      "Un avis favorable n'oblige pas un État à cultiver sur son territoire.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« Poison » + « artificiel » permet de traiter riz doré, médicament végétal et soja tolérant herbicide comme une seule chose mauvaise.",
          "C'est exactement le raccourci à casser : un OGM ne définit pas une plante — c'est une méthode. Le but compte.",
        ],
      },
      {
        label: "Ce que tiennent les cadres et les cas",
        paragraphs: [
          "Évaluation cas par cas (EFSA/Anses). Exemples d'intérêt sanitaire ou agronomique documentés. Exemples de modèles contestables aussi.",
          "Le vrai débat : pour quel usage, sous quelles règles, avec quels risques écologiques et quelle répartition du pouvoir sur les semences ?",
        ],
      },
    ],
    sources: [
      {
        title: "Organismes génétiquement modifiés",
        publisher: "EFSA",
        url: "https://www.efsa.europa.eu/fr/topics/genetically-modified-organisms",
        date: "page thématique",
        note: "Évaluation cas par cas.",
      },
      {
        title: "OGM : le cadre réglementaire",
        publisher: "Ministère de l'Agriculture",
        url: "https://agriculture.gouv.fr/ogm-le-cadre-reglementaire",
        date: "cadre FR / UE",
        note: "Anses / EFSA avant autorisation.",
      },
      {
        title: "Biotechnologies",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/article/biotechnologies",
        date: "missions",
        note: "Risques sanitaires et environnementaux.",
      },
      {
        title: "Golden Rice",
        publisher: "IRRI",
        url: "https://www.irri.org/golden-rice",
        date: "dossier",
        note: "Bêta-carotène ; complément aux interventions VAD ; évaluations de sécurité alimentaire.",
      },
      {
        title: "Golden Rice FAQs — vitamine A",
        publisher: "IRRI",
        url: "https://www.irri.org/golden-rice-faqs",
        date: "FAQ",
        note: "Chiffres OMS sur la VAD repris par l'IRRI.",
      },
      {
        title: "Laureates letter supporting precision agriculture (GMOs)",
        publisher: "Support Precision Agriculture",
        url: "https://www.supportprecisionagriculture.org/nobel-laureate-gmo-letter_rjr.html",
        date: "29 juin 2016",
        note: "Lettre publique de lauréats du Nobel (dont riz doré).",
      },
      {
        title: "ELELYSO (taliglucerase alfa) — label",
        publisher: "FDA",
        url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2012/022458lbl.pdf",
        date: "2012",
        note: "Produit dans des cellules de carotte GM (ProCellEx).",
      },
      {
        title: "Plant conservation in the age of genome editing",
        publisher: "Genome Biology",
        url: "https://link.springer.com/article/10.1186/s13059-024-03399-0",
        date: "2024",
        note: "Conservation : opportunités et risques.",
      },
      {
        title: "Comment on fabrique des OGM",
        publisher: "e-penser 2.0 (Bruce Benamran)",
        url: "https://www.youtube.com/watch?v=dEMlGqBI5nk",
        date: "16 novembre 2026",
        note: "Vulgarisation ; preuves = EFSA/Anses/IRRI (sources listées en description).",
      },
    ],
    argumentaire:
      "« Les OGM, c'est du poison, c'est artificiel » est trop catégorique. EFSA/Anses : cas par cas. Papaye, riz doré, Elelyso ≠ tolérance herbicide. C'est un outil : jugez le but. Sources : EFSA, Anses, IRRI, FDA, lettre Nobel 2016 ; vulgarisation e-penser.",
  },
  {
    slug: "tchernobyl-nucleaire-tue-enormement",
    title: "Tchernobyl montre que les centrales nucléaires peuvent tuer énormément de gens",
    themes: ["energie", "environnement"],
    tags: ["tchernobyl", "rbmk", "sûreté", "unscear", "irsn"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "Bilan sanitaire : UNSCEAR / Chernobyl Forum (AIEA). Causes : ASNR/IRSN + rapport AIEA INSAG-7. Vulgarisation utile : e-penser — « Ce qui est réellement arrivé à Tchernobyl » (sources dans la description) ; ici on cite les organismes, pas la vidéo comme preuve.",
    ],
    argumentaireCourt:
      "Très exagéré. Des morts et des cancers de la thyroïde sont documentés. Mais Tchernobyl n'est pas « le nucléaire en soi » : essai mal conduit, systèmes de sûreté volontairement inhibés, faiblesses du RBMK soviétique. Le bilan officiel n'est pas « des millions ».",
    reviewed: "2026-11-26",
    summary: [
      "Le 26 avril 1986, le réacteur 4 de Tchernobyl (RBMK) diverge pendant un essai : excursion de puissance, explosions, incendie du graphite, rejets massifs.",
      "ASNR/IRSN : causes conjuguées — défauts de conception du RBMK et violations des règles (plusieurs systèmes de sécurité inhibés pour l'essai).",
      "UNSCEAR : ~28 morts par syndrome aigu dans les trois premiers mois parmi les travailleurs ; milliers de cancers de la thyroïde chez les enfants exposés (souvent guérissables) ; pas de preuve d'une hausse majeure de tous les cancers dans la population générale.",
    ],
    figures: [
      { value: "28", label: "Morts aiguës (3 mois)", detail: "UNSCEAR : travailleurs / pompiers atteints de syndrome d'irradiation aiguë." },
      { value: "~6 000+", label: "Cancers thyroïde (enfants)", detail: "Cas enregistrés jusqu'en 2005 chez les exposés jeunes ; une fraction importante liée à l'iode radioactif (lait)." },
      { value: "~4 000", label: "Ordre Forum 2005", detail: "Chernobyl Forum / AIEA : décès attribués ou attendus parmi ~600 000 les plus exposés — pas « des millions »." },
      { value: "Inhibés", label: "Systèmes de sûreté", detail: "IRSN : ECCS / arrêts d'urgence volontairement coupés pour l'essai." },
    ],
    facts: [
      {
        heading: "Ce qui s'est passé (pas une bombe, pas « le nucléaire générique »)",
        paragraphs: [
          "La tranche 4 était un RBMK soviétique : graphite comme modérateur, instabilité à basse puissance, arrêt d'urgence trop lent dans la conception initiale, pas d'enceinte de confinement comparable aux REP français.",
          "Le 25–26 avril 1986, un essai devait vérifier l'alimentation des pompes par l'inertie d'une turbine en cas de perte de réseau. Le réacteur a été poussé hors de son domaine stable. À 1 h 23, l'essai démarre ; le cœur diverge ; l'arrêt d'urgence est trop tardif face à la vitesse de l'excursion.",
        ],
      },
      {
        heading: "Défaillance humaine + sûreté volontairement coupée",
        paragraphs: [
          "IRSN / ASNR : les opérateurs n'ont pas respecté toutes les règles de conduite et ont inhibé de très importants systèmes de sécurité pour réaliser l'essai malgré un état inapproprié du cœur (empoisonnement au xénon, puissance trop basse, marge de réactivité insuffisante).",
          "Autrement dit : ce n'est pas « une centrale qui tue toute seule parce que c'est du nucléaire ». C'est un enchaînement d'imprudences opérationnelles sur une machine déjà fragile — alors que des protections existaient et ont été désactivées.",
          "Le rapport AIEA INSAG-7 a précisé le partage : erreurs humaines graves et faiblesses de conception (dont coefficient de vide positif et conception des barres de contrôle).",
        ],
      },
      {
        heading: "Le bilan sanitaire — grave, pas « des millions »",
        paragraphs: [
          "UNSCEAR : parmi ~600 travailleurs présents au petit matin, 134 syndromes d'irradiation aiguë ; 28 décès dans les trois premiers mois. D'autres décès ultérieurs chez les survivants ne sont pas tous attribués à la radiation.",
          "Chez les enfants et adolescents exposés (iode 131 via le lait surtout) : plus de 6 000 cancers de la thyroïde enregistrés jusqu'en 2005 ; une large part est liée à l'accident. La plupart se soignent bien si pris en charge — ce n'est pas anodin, ce n'est pas non plus un génocide radiologique.",
          "Chernobyl Forum (AIEA / OMS, 2005) : environ 4 000 décès attribués ou attendus sur la vie parmi les ~600 000 personnes les plus exposées. Hors de ce périmètre, UNSCEAR ne trouve pas de hausse claire de la mortalité / incidence globale de cancers attribuable à Tchernobyl dans la population générale.",
        ],
      },
    ],
    limits: [
      "Les estimations de morts « totaux » varient selon les modèles (Forum ~4 000 vs projections plus hautes hors consensus ONU). La fiche cite les bilans officiels UNSCEAR / Forum, pas les chiffres médiatiques extrêmes.",
      "Tchernobyl ≠ parc français : les REP français ont une enceinte de confinement, une autre physique (eau pressurisée), et une culture de sûreté différente. L'accident ukrainien reste un avertissement sur la gouvernance et le respect des procédures.",
      "Les conséquences sociales, psychologiques et territoriales (évacuations, zone d'exclusion) sont massives et hors du seul compte de décès radiologiques.",
    ],
    lectures: [
      {
        label: "Poncif",
        paragraphs: [
          "Toute centrale = bombe à retardement qui a déjà prouvé qu'elle tue des foules. Tchernobyl suffit à fermer le dossier.",
        ],
      },
      {
        label: "Débat",
        paragraphs: [
          "Accident majeur = conception fragile + procédures bafouées. Comptez les morts documentés ; exigez la sûreté ; ne confondez pas RBMK 1986 et un REP d'aujourd'hui.",
        ],
      },
    ],
    sources: [
      {
        title: "Le scénario de l'accident",
        publisher: "ASNR / IRSN",
        url: "https://recherche-expertise.asnr.fr/savoir-comprendre/scenario-laccident",
        date: "Dossier Tchernobyl",
        note: "RBMK : faiblesses de conception ; opérateurs : règles non respectées et systèmes de sécurité inhibés.",
      },
      {
        title: "The Chornobyl Accident — health effects",
        publisher: "UNSCEAR",
        url: "https://www.unscear.org/unscear/en/areas-of-work/chernobyl.html",
        date: "Synthèse comité ONU",
        note: "28 morts aiguës ; cancers thyroïde ; pas de hausse majeure prouvée de tous les cancers en population générale.",
      },
      {
        title: "Chernobyl: the true scale of the accident",
        publisher: "AIEA / Chernobyl Forum",
        url: "https://www.iaea.org/newscenter/pressreleases/chernobyl-true-scale-accident",
        date: "2005",
        note: "Ordre de grandeur ~4 000 décès attribués ou attendus parmi les plus exposés.",
      },
      {
        title: "The Chernobyl Accident: Updating of INSAG-1 (INSAG-7)",
        publisher: "AIEA (miroir ASNR)",
        url: "https://recherche-expertise.asnr.fr/sites/default/files/documents/connaissances/installations_nucleaires/les-accidents-nucleaires/accident-tchernobyl-1986/consequences-homme-environnement/irsn_tchernobyl_rapport-aiea-insag-7.pdf",
        date: "1992",
        note: "Partage conception / erreurs opérationnelles.",
      },
      {
        title: "Ce qui est réellement arrivé à Tchernobyl",
        publisher: "e-penser 2.0 (Bruce Benamran)",
        url: "https://www.youtube.com/watch?v=7UFF8LTc9Ms",
        date: "22 décembre 2025",
        note: "Vulgarisation ; les preuves restent IRSN / UNSCEAR / AIEA (sources en description vidéo).",
      },
    ],
    argumentaire:
      "« Tchernobyl montre que les centrales peuvent tuer énormément de gens » est très exagéré. Des morts et des cancers de la thyroïde sont réels (UNSCEAR). Mais l'accident combine faiblesses du RBMK et imprudences humaines — dont des systèmes de sûreté volontairement inhibés pendant un essai (ASNR/IRSN). Le Forum 2005 parle d'environ 4 000 décès attendus parmi les plus exposés, pas de millions. Ce n'est pas la preuve que tout le nucléaire « tue des foules » par essence. Sources : ASNR/IRSN, UNSCEAR, AIEA ; vulgarisation e-penser.",
  },
];

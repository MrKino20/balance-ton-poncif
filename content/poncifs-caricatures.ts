import type { Poncif } from "@/lib/types";

/**
 * Lot de nouveaux slogans — caricaturaux mais crédibles à l'oral (gauche / droite nationale).
 * Pas un retitrage du catalogue existant (celui-ci garde les formulations d'origine).
 * Non établi / niveau 5 : on pointe le vide et le jugement stérile
 */
export const PONCIFS_CARICATURES: Poncif[] = [
  {
    slug: "nucleaire-facture-europe",
    title: "On a l'électricité la plus chère d'Europe à cause du nucléaire",
    themes: ["energie", "economie"],
    tags: ["électricité", "eurostat", "nucléaire", "facture"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Eurostat compare les prix ménages TTC par pays de l'UE (tranche DC). Ce n'est pas le prix d'un contrat français individuel.",
    ],
    argumentaireCourt:
      "Faux. 2e semestre 2025 : France à 0,2561 €/kWh TTC (ménages, tranche DC), soit 11,6 % sous la moyenne UE. Irlande et Allemagne sont bien plus chères. Le nucléaire n'est pas « la cause » d'un classement que la France n'occupe pas.",
    reviewed: "2026-11-26",
    summary: [
      "La phrase empile deux erreurs : la France n'a pas l'électricité ménages la plus chère d'Europe, et elle ne prouve pas une cause nucléaire.",
      "Eurostat, 2e semestre 2025 : 0,2561 €/kWh TTC en France contre 0,2896 €/kWh en moyenne UE-27. Allemagne 0,3869 ; Irlande 0,4042.",
      "Le prix TTC mélange énergie, réseaux et taxes. Ce n'est pas un verdict sur une filière.",
    ],
    figures: [
      { value: "0,256 €", label: "France TTC / kWh", detail: "Ménages tranche DC, S2 2025. Eurostat nrg_pc_204." },
      { value: "−11,6 %", label: "Vs moyenne UE", detail: "Sous la moyenne UE-27 (0,290 €/kWh)." },
      { value: "0,404 €", label: "Irlande (plus cher)", detail: "Même période, même tranche." },
      { value: "Pas 1er", label: "Classement France", detail: "Environ 14e / 27 — pas « la plus chère »." },
    ],
    facts: [
      {
        heading: "Ce que publie Eurostat",
        paragraphs: [
          "La série nrg_pc_204 donne le prix moyen TTC pour les ménages de la tranche DC (2 500–4 999 kWh/an).",
          "Au 2e semestre 2025, la France est sous la moyenne européenne. Les pays les plus chers sont l'Irlande et l'Allemagne, pas la France.",
        ],
      },
    ],
    limits: [
      "Un ménage hors tranche DC, ou un tarif réglementé précis, peut payer autrement.",
      "Le mix (nucléaire, renouvelables, fossiles) n'est pas isolé dans ce prix TTC.",
      "Le débat utile porte sur la structure de la facture (fourniture, réseau, taxes), pas sur un classement fantôme.",
    ],
    sources: [
      {
        title: "Electricity prices for household consumers",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_204/default/table",
        date: "nrg_pc_204",
        note: "Prix ménages TTC, données semestrielles.",
      },
      {
        title: "EU household electricity prices stable in 2025",
        publisher: "Eurostat News",
        url: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260505-1",
        date: "5 mai 2026",
        note: "Irlande et Allemagne en tête des prix élevés ; moyenne UE ~0,29 €/kWh.",
      },
      {
        title: "Bilan électrique 2024 — synthèse",
        publisher: "RTE",
        url: "https://analysesetdonnees.rte-france.com/bilan-electrique-2024/synthese",
        date: "2024",
        note: "Nucléaire 67,1 % de la production ; le prix Eurostat n'en découle pas mécaniquement.",
      },
    ],
    argumentaire:
      "« Électricité la plus chère d'Europe à cause du nucléaire » est faux. Eurostat S2 2025 : France 0,256 €/kWh TTC, sous la moyenne UE ; Irlande et Allemagne sont plus chères. Le prix TTC n'isole pas une filière.",
  },
  {
    slug: "on-produit-plus-rien-europe",
    title: "On ne produit plus rien, tout vient de Chine",
    themes: ["economie", "energie"],
    tags: ["industrie", "insee", "eurostat", "chine"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Eurostat publie la valeur ajoutée manufacturière de chaque État membre. La Chine n'efface pas ces totaux.",
    ],
    argumentaireCourt:
      "Faux. France 2024 : 279 Md€ de valeur ajoutée manufacturière (Insee/Eurostat). UE-27 : plus de 2 500 Md€. « Plus rien » et « tout vient de Chine » sont des slogans, pas des totaux.",
    reviewed: "2026-11-26",
    summary: [
      "L'industrie manufacturière européenne et française publie encore des centaines de milliards d'euros de valeur ajoutée.",
      "France 2024 : 279,3 Md€ de VA manufacturière. UE-27 : 2 552 Md€. Ce n'est pas zéro.",
      "La part française (~11 % de la VA totale) a baissé sur longue période : ce n'est pas « plus rien ».",
    ],
    figures: [
      { value: "279 Md€", label: "VA manufacturière FR 2024", detail: "Insee / Eurostat, branche manufacturière." },
      { value: "2 553 Md€", label: "VA manufacturière UE-27", detail: "Même année, prix courants." },
      { value: "11,4 %", label: "Part dans la VA France", detail: "Manufacturier / valeur ajoutée totale, 2024." },
      { value: "≠ 0", label: "« Plus rien »", detail: "Le slogan nie un total publié." },
    ],
    facts: [
      {
        heading: "Des totaux, pas une disparition",
        paragraphs: [
          "L'Insee reprend Eurostat : en 2024, la valeur ajoutée brute de l'industrie manufacturière française atteint 279,3 milliards d'euros.",
          "Dans l'UE-27, le total dépasse 2 500 milliards. La phrase « tout vient de Chine » ignore ces productions et les échanges intra-européens.",
        ],
      },
    ],
    limits: [
      "La part manufacturière a diminué depuis les années 1990 : le débat sur la désindustrialisation reste ouvert.",
      "Dépendance à des importations chinoises sur certains segments ≠ « on ne produit plus rien ».",
      "Automobile, aéronautique, chimie, agroalimentaire : les branches ne se résument pas à un slogan.",
    ],
    sources: [
      {
        title: "Valeur ajoutée de l'industrie manufacturière dans l'UE",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2045089",
        date: "2010–2024",
        note: "France 279,3 Md€ en 2024 ; UE-27 2 552,6 Md€.",
      },
      {
        title: "Indicateurs macroéconomiques de l'industrie manufacturière",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2123180",
        date: "Comptes nationaux",
        note: "Production manufacturière en valeur toujours publiée.",
      },
      {
        title: "Production industrielle zone euro",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/fichier/8388044/ndc-mars-2025-ecl7-ip-ze.pdf",
        date: "mars 2025",
        note: "Production manufacturière FR +2,4 % en 2024 vs 2021.",
      },
    ],
    argumentaire:
      "« On ne produit plus rien, tout vient de Chine » est faux. VA manufacturière France 2024 : 279 Md€ ; UE-27 : >2 500 Md€. La part a baissé, le total n'est pas zéro.",
  },
  {
    slug: "eoliennes-facture-300",
    title: "Les éoliennes ont fait exploser nos factures",
    themes: ["energie"],
    tags: ["éolien", "facture", "rte", "eurostat"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Eurostat H2 2024 : France 29,26 €/100 kWh ménages TTC ; Allemagne 39,43 (1er UE) alors que l'éolien y pèse ~28 % (Destatis). La facture mélange taxes, réseaux, prix de gros — pas « +300 % à cause des éoliennes ».",
    ],
    argumentaireCourt:
      "Faux. Aucune série Eurostat/RTE n'attribue +300 % de facture aux éoliennes. En 2024 l'éolien = 8,7 % de la production (46,8 TWh). Le prix TTC mélange bien plus que l'éolien.",
    reviewed: "2026-11-26",
    summary: [
      "« Exploser de 300 % » et « à cause des éoliennes » : ni le chiffre ni la cause ne tiennent dans les séries ouvertes.",
      "RTE 2024 : éolien 46,8 TWh, 8,7 % du mix. Renouvelables 27,8 %. Ce n'est pas « toute la facture ».",
      "Eurostat montre des hausses et baisses semestrielles selon les pays — pas un +300 % français collé à l'éolien.",
    ],
    figures: [
      { value: "8,7 %", label: "Part éolien 2024", detail: "46,8 TWh / 539 TWh. RTE bilan électrique." },
      { value: "27,8 %", label: "Renouvelables", detail: "Record 150 TWh en 2024." },
      { value: "Pas 300 %", label: "Attribution", detail: "Aucune série n'impute +300 % à l'éolien." },
    ],
    facts: [
      {
        heading: "Part réelle dans le mix",
        paragraphs: [
          "Le bilan électrique RTE 2024 fixe l'éolien à 8,7 % de la production. Le solaire à 4,6 %. Le nucléaire à 67,1 %.",
          "La facture ménages TTC dépend aussi des réseaux, des taxes et du prix de gros. Coller « +300 % » à une seule filière n'est pas une lecture de tableau.",
        ],
      },
    ],
    limits: [
      "Le coût de soutien aux renouvelables existe dans le budget public / CSPE historique : ce n'est pas +300 % de facture.",
      "Un fournisseur peut augmenter un prix sans que ce soit « les éoliennes ».",
    ],
    sources: [
      {
        title: "Bilan électrique 2024 — synthèse",
        publisher: "RTE",
        url: "https://analysesetdonnees.rte-france.com/bilan-electrique-2024/synthese",
        date: "2024",
        note: "Éolien 8,7 % ; renouvelables 27,8 %.",
      },
      {
        title: "Chiffres clés production 2024",
        publisher: "RTE",
        url: "https://assets.rte-france.com/analyse-et-donnees/2025-03/BE2024%20-%20Fiche%20Production.pdf",
        date: "mars 2025",
        note: "46,8 TWh éolien ; 539 TWh total.",
      },
      {
        title: "Electricity prices households",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_204/default/table",
        date: "nrg_pc_204",
        note: "Pas de série « +300 % dus à l'éolien ».",
      },
    ],
    argumentaire:
      "« Les éoliennes ont fait exploser nos factures » est faux. RTE 2024 : éolien = 8,7 % du mix. Aucune série n'attribue +300 % à cette filière.",
  },
  {
    slug: "bruxelles-interdit-usines",
    title: "Bruxelles empêche la France d'avoir une industrie",
    themes: ["economie", "energie"],
    tags: ["ue", "industrie", "green deal"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Le droit de l'Union encadre des normes ; il ne pose pas d'interdiction générale de construire des usines.",
    ],
    argumentaireCourt:
      "Faux. Aucun texte de l'UE n'interdit « d'avoir des usines ». Des normes existent (environnement, aides d'État). L'industrie manufacturière UE produit encore >2 500 Md€ de VA.",
    reviewed: "2026-11-26",
    summary: [
      "« Interdit d'avoir des usines » est une formule totale. Elle n'existe dans aucun traité ni règlement sous cette forme.",
      "Les États membres accueillent des investissements industriels sous règles d'aides d'État et d'environnement — ce n'est pas une interdiction de produire.",
      "La VA manufacturière européenne reste massive : le slogan nie le réel publié.",
    ],
    figures: [
      { value: "0 texte", label: "Interdiction générale", detail: "Aucun règlement « interdiction d'usines »." },
      { value: "2 553 Md€", label: "VA manufacturière UE", detail: "2024, Eurostat via Insee." },
      { value: "Normes ≠ ban", label: "Ce qui existe", detail: "Environnement, concurrence, aides d'État." },
    ],
    facts: [
      {
        heading: "Normes et production",
        paragraphs: [
          "L'Union européenne publie des règles sur les émissions, les aides et le marché unique. Aucune ne s'écrit « il est interdit d'avoir des usines ».",
          "Les totaux de production manufacturière contredisent l'idée d'une Europe sans industrie.",
        ],
      },
    ],
    limits: [
      "Certaines normes peuvent renchérir un projet ou le déplacer : c'est un débat de politique industrielle, pas une interdiction.",
      "Les décisions nationales (urbanisme, fiscalité) pèsent aussi.",
    ],
    sources: [
      {
        title: "Valeur ajoutée manufacturière UE",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2045089",
        date: "2024",
        note: "Totaux incompatibles avec « plus d'usines autorisées ».",
      },
      {
        title: "Traité sur le fonctionnement de l'UE — marché intérieur",
        publisher: "EUR-Lex",
        url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:12016E/TXT",
        date: "version consolidée",
        note: "Libre circulation des marchandises ; pas d'interdiction d'industrie.",
      },
      {
        title: "Aides d'État — règles",
        publisher: "Commission européenne",
        url: "https://competition-policy.ec.europa.eu/state-aid_en",
        date: "encadrement",
        note: "Encadrement ≠ interdiction de produire.",
      },
    ],
    argumentaire:
      "« Bruxelles empêche la France d'avoir une industrie » est faux. Aucun texte d'interdiction générale. VA manufacturière UE 2024 : >2 500 Md€. Des normes existent ; ce n'est pas un ban.",
  },
  {
    slug: "fonctionnaires-coutent-plus-que-pib",
    title: "Les fonctionnaires coûtent une fortune au pays",
    themes: ["economie", "fiscalite"],
    tags: ["fonction publique", "dépenses", "insee"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "Eurostat : rémunérations des administrations ~10,3 % du PIB UE ; France ~12,4 % — haut, loin de « plus que le PIB ». Danemark/Finlande plus hauts. Débat de modèle, pas d'hyperbole.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). Les rémunérations publiques sont un poste réel des comptes (Insee) — pas « une fortune » magique sans chiffre. Le débat utile porte sur le ratio dépenses / PIB, pas sur ce slogan.",
    reviewed: "2026-11-26",
    summary: [
      "« Une fortune » n'est pas un indicateur. Les comptes nationaux mesurent les rémunérations des administrations ; ils ne valident pas cette hyperbole.",
      "Le poids de la dépense publique se discute avec des ratios publiés — pas avec une punchline.",
    ],
    figures: [
      { value: "Impossible", label: "Plus que 100 % du PIB", detail: "Une composante ne dépasse pas le total dans ce sens." },
      { value: "Comptes", label: "Insee / Eurostat", detail: "Rémunérations publiques ⊂ dépenses / VA." },
    ],
    facts: [
      {
        heading: "Définition",
        paragraphs: [
          "Le PIB mesure la production. Les salaires des administrations y entrent comme rémunération. Dire qu'ils « coûtent plus que tout le PIB » confond une part et le tout.",
          "On peut débattre du poids des administrations dans la dépense publique. On ne peut pas soutenir ce slogan comme un chiffre.",
        ],
      },
    ],
    limits: [
      "Le ratio dépenses publiques / PIB est un autre indicateur, souvent cité autour de 55–57 % selon les conventions — ce n'est pas « les fonctionnaires > PIB ».",
      "Effectifs, statut, productivité : débats ouverts à côté de ce mensonge d'ordre de grandeur.",
    ],
    sources: [
      {
        title: "Le PIB et ses composantes",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2830613",
        date: "méthode",
        note: "Définition du PIB et des rémunérations.",
      },
      {
        title: "Dépenses des administrations publiques",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2381414",
        date: "comptes nationaux",
        note: "Structure des dépenses ; pas un total > PIB pour les seuls salaires.",
      },
      {
        title: "Government finance statistics",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/web/government-finance-statistics",
        date: "ESA 2010",
        note: "Cadre européen des comptes publics.",
      },
    ],
    argumentaire:
      "« Les fonctionnaires coûtent une fortune au pays » est partiellement vrai (trop absolu). Les rémunérations des administrations sont un poste réel des comptes (Insee / Eurostat) — environ 12,4 % du PIB en France contre ~10,3 % en moyenne UE — pas une « fortune » sans chiffre, et encore moins « plus que tout le PIB ». Débattez du poids public ; pas de l'hyperbole.",
  },
  {
    slug: "europe-nous-vole",
    title: "On est les pigeons de l'Europe, on paie pour les autres",
    themes: ["economie", "fiscalite"],
    tags: ["budget ue", "contributeur net"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "Le budget de l'UE a des contributeurs nets et des bénéficiaires nets. Ce n'est pas « du vol » ni « juste pour les autres ».",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). La France est souvent contributrice nette au budget UE — montant réel, pas « tout notre fric ». Les fonds reviennent aussi (PAC, recherche, régions). « Vol » est un jugement, pas une ligne budgétaire.",
    reviewed: "2026-11-26",
    summary: [
      "Il existe un solde net pour la France. Il n'équivaut ni à « on paie juste pour les autres » ni à un vol.",
      "Le budget européen finance aussi des politiques dont la France bénéficie (agriculture, R&D, cohésion partielle).",
      "Le mot « vole » transforme une contribution multilatérale en accusation morale.",
    ],
    figures: [
      { value: "Solde net", label: "Existe", detail: "La France est souvent contributrice nette — à chiffrer année par année." },
      { value: "≠ vol", label: "Lecture", detail: "Contribution ≠ confiscation criminelle." },
      { value: "Retours", label: "PAC, Horizon…", detail: "Des lignes reviennent aux acteurs français." },
    ],
    facts: [
      {
        heading: "Contributeur net ≠ « juste pour les autres »",
        paragraphs: [
          "Les documents budgétaires de l'UE et les rapports de la Cour des comptes européenne détaillent recettes et dépenses par pays.",
          "Un solde négatif signifie que l'on verse plus que l'on reçoit en paiements directs budgétaires — pas que l'on ne reçoit rien, ni que l'argent disparaît « pour les autres » sans contrepartie de marché unique.",
        ],
      },
    ],
    limits: [
      "Le bénéfice du marché unique n'est pas dans le solde budgétaire net.",
      "Le montant exact du solde varie selon les années et la méthode.",
      "Souhaiter renégocier la contribution est un choix politique, pas un constat de vol.",
    ],
    sources: [
      {
        title: "EU budget — revenue and expenditure",
        publisher: "Commission européenne",
        url: "https://commission.europa.eu/strategy-and-policy/eu-budget_en",
        date: "budget pluriannuel",
        note: "Structure du budget ; contributeurs et bénéficiaires.",
      },
      {
        title: "Rapports sur le budget de l'UE",
        publisher: "Cour des comptes européenne",
        url: "https://www.eca.europa.eu/fr",
        date: "rapports annuels",
        note: "Contrôle des dépenses.",
      },
      {
        title: "Contribution française au budget de l'UE",
        publisher: "Vie-publique.fr",
        url: "https://www.vie-publique.fr/fiches/268655-quelle-est-la-contribution-de-la-france-au-budget-de-lunion-europeenne",
        date: "fiche",
        note: "Ordre de grandeur et mécanismes.",
      },
    ],
    argumentaire:
      "« L'Europe nous vole, on paie juste pour les autres » est partiellement vrai (trop absolu). Solde net réel ≠ vol, et des retours existent (PAC, R&D). Débattez de la contribution ; pas du complot.",
  },
  {
    slug: "sans-nucleaire-noir",
    title: "Sans le nucléaire, on serait dans le noir",
    themes: ["energie"],
    tags: ["nucléaire", "rte", "blackout"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "Destatis 2024 : Allemagne à 0 % nucléaire, ~503 TWh produits (charbon encore ~21 %). Preuve qu'on peut vivre sans nucléaire électrique — pas qu'on est « dans le noir », ni que le mix FR (67 % nucléaire) se copie.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). Le nucléaire = 67 % de la prod 2024 : majeur, pas une preuve d'obscurité immédiate « sans lui ». Les scénarios RTE étudient des mixes ; ils ne valident pas ce slogan d'apocalypse.",
    reviewed: "2026-11-26",
    summary: [
      "Le nucléaire est central dans le mix français (67,1 % en 2024). En faire une bascule immédiate « dans le noir » saute l'analyse de système.",
      "RTE publie des trajectoires avec plus ou moins de nucléaire et de renouvelables. Aucune ne s'écrit comme ce slogan de comptoir.",
    ],
    figures: [
      { value: "67,1 %", label: "Nucléaire 2024", detail: "361,7 TWh / 539 TWh. RTE." },
      { value: "95 %", label: "Bas-carbone", detail: "Nucléaire + renouvelables." },
      { value: "Scénarios", label: "RTE", detail: "Des mixes alternatifs sont modélisés — pas le slogan." },
    ],
    facts: [
      {
        heading: "Poids réel, phrase absolue",
        paragraphs: [
          "Retirer 67 % de la production sans substitution serait un choc. Ce n'est pas ce que dit « on serait déjà dans le noir » comme fait accompli.",
          "Le débat technique porte sur le rythme, le coût et la sécurité d'approvisionnement des trajectoires — pas sur une nuit permanente.",
        ],
      },
    ],
    limits: [
      "La dépendance au nucléaire est un fait de système français.",
      "Intermittence des renouvelables, stockage, imports : angles encore ouverts.",
    ],
    sources: [
      {
        title: "Bilan électrique 2024",
        publisher: "RTE",
        url: "https://analysesetdonnees.rte-france.com/bilan-electrique-2024/synthese",
        date: "2024",
        note: "67,1 % nucléaire.",
      },
      {
        title: "Futurs énergétiques",
        publisher: "RTE",
        url: "https://www.rte-france.com/analyses-tendances-et-prospectives/bilan-previsionnel-2050-futurs-energetiques",
        date: "prospectives",
        note: "Scénarios de mix, pas le slogan « déjà dans le noir ».",
      },
      {
        title: "Chiffres clés production",
        publisher: "RTE",
        url: "https://assets.rte-france.com/analyse-et-donnees/2025-03/BE2024%20-%20Fiche%20Production.pdf",
        date: "2024",
        note: "Volumes par filière.",
      },
    ],
    argumentaire:
      "« Sans le nucléaire, on serait dans le noir » est partiellement vrai (trop absolu). 67 % du mix : poids majeur. Les scénarios RTE discutent des trajectoires ; pas cette apocalypse de comptoir.",
  },
  {
    slug: "sortir-ue-plus-riches",
    title: "Si on sortait de l'UE, on serait plus riches",
    themes: ["economie", "societe"],
    tags: ["ue", "brexit", "commerce"],
    verdict: "non-etabli",
    solidity: 4,
    international: [
      "Le Royaume-Uni après le Brexit fournit des séries, pas une preuve que « la France serait forcément plus riche ».",
    ],
    argumentaireCourt:
      "Non établi. Aucune série ne prouve qu'une sortie française ferait « forcément » monter le niveau de vie. C'est un pari politique présenté comme une évidence.",
    reviewed: "2026-11-26",
    summary: [
      "« Forcément plus riches » est une prédiction absolue. Elle n'est pas un résultat de tableau.",
      "Des études d'impact existent dans les deux sens ; aucune ne clôt le « forcément ».",
      "Pointer du doigt : le slogan vend une certitude là où il n'y a qu'un scénario contesté.",
    ],
    figures: [
      { value: "0 preuve", label: "« Forcément »", detail: "Aucune série ne garantit un enrichissement." },
      { value: "Pari", label: "Nature", detail: "Choix politique, pas mesure." },
    ],
    facts: [
      {
        heading: "Ce qui n'est pas mesuré",
        paragraphs: [
          "Le PIB, les salaires et le commerce extérieur français sont mesurés dans l'UE. L'effet net d'une sortie hypothétique n'est pas un chiffre officiel français publié comme fait.",
          "Comparer au Royaume-Uni exige des périmètres (commerce, migration, réglementation) que le slogan ignore.",
        ],
      },
    ],
    limits: [
      "Souhaiter quitter l'UE est un jugement politique légitime à débattre.",
      "Le slogan devient trompeur dès qu'il promet un enrichissement certain.",
    ],
    sources: [
      {
        title: "Solde de la balance commerciale en biens",
        publisher: "Douanes / Insee",
        url: "https://www.insee.fr/fr/statistiques/2381430",
        date: "séries annuelles",
        note: "Échanges actuels ; pas l'effet d'une sortie.",
      },
      {
        title: "UE — marché intérieur",
        publisher: "EUR-Lex",
        url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:12016E/TXT",
        date: "TFUE",
        note: "Cadre juridique actuel.",
      },
      {
        title: "Brexit analysis",
        publisher: "Office for Budget Responsibility (UK)",
        url: "https://obr.uk/forecasts-in-depth/the-economy-forecast/brexit-analysis/",
        date: "Hypothèses de prévision",
        note: "Productivité de long terme ≈ −4 % vs maintien dans l'UE — pas « plus riches ».",
      },
    ],
    argumentaire:
      "« On sort et on sera forcément plus riches » n'est pas établi. C'est un pari vendu comme une certitude. Aucune série française ne valide le « forcément ».",
  },
  {
    slug: "teletravail-tue-productivite",
    title: "Le télétravail a tué la productivité",
    themes: ["travail", "economie"],
    tags: ["télétravail", "productivité", "dares"],
    verdict: "non-etabli",
    solidity: 4,
    international: [
      "OCDE (enquête managers/salariés, 25 pays) : jugement globalement positif ; productivité perçue en hausse chez une majorité de managers, avec risque de baisse si télétravail excessif. Dosage 2–3 j/semaine souvent cité — pas « tué ».",
    ],
    argumentaireCourt:
      "Non établi. La productivité française a des séries longues ; aucune ne conclut « le télétravail a définitivement tué ». Formule totale sans preuve unique.",
    reviewed: "2026-11-26",
    summary: [
      "« Définitivement tué » ferme un débat empirique encore ouvert (secteurs, mesures, période).",
      "Des travaux Dares / Insee existent sur le télétravail ; ils ne portent pas ce verdict funèbre.",
    ],
    figures: [
      { value: "Pas ce verdict", label: "Séries productivité", detail: "Aucun libellé officiel « tué par le télétravail »." },
      { value: "Hétérogène", label: "Effets", detail: "Selon métiers et mesures." },
    ],
    facts: [
      {
        heading: "Ce que les stats ne disent pas",
        paragraphs: [
          "La productivité horaire est publiée. Son lien causal exclusif au télétravail n'est pas un résultat officiel unique.",
          "Le slogan transforme une inquiétude managériale en constat national définitif.",
        ],
      },
    ],
    limits: [
      "Certains secteurs peuvent perdre en coordination ; d'autres gagner en temps de trajet.",
      "Mesurer la productivité du tertiaire reste délicat.",
    ],
    sources: [
      {
        title: "Productivité du travail",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2381404",
        date: "séries",
        note: "Productivité ; pas l'imputation « télétravail a tué ».",
      },
      {
        title: "Télétravail",
        publisher: "Dares",
        url: "https://dares.travail-emploi.gouv.fr/themes/conditions-de-travail-et-sante-au-travail",
        date: "enquêtes",
        note: "Pratiques de télétravail ; pas le slogan.",
      },
    ],
    argumentaire:
      "« Le télétravail a définitivement tué la productivité » n'est pas établi. Aucune série ne porte ce verdict. C'est une punchline, pas une mesure.",
  },
  {
    slug: "boomers-tout-vole",
    title: "Les boomers ont tout pris, les jeunes n'auront rien",
    themes: ["societe", "economie"],
    tags: ["générations", "logement", "retraites"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "OCDE / comptes générationnels : les transferts publics nets varient selon l'âge et le pays. Aucune série ne valide « les boomers ont tout pris » comme solde unique — débat de répartition, pas de verdict magique.",
    ],
    argumentaireCourt:
      "Jugement de valeur déguisé en fait. Aucune série ne « prouve un vol » générationnel. Des écarts existent (logement, patrimoine) : ce n'est pas un tribunal moral.",
    reviewed: "2026-11-26",
    summary: [
      "Pointer du doigt : « volé » + « c'est un fait » colle une accusation pénale sur des écarts statistiques.",
      "On peut documenter le prix du logement, le patrimoine médian par âge, le taux de remplacement des retraites — sans valider le slogan.",
      "Le débat constructif pose des indicateurs. Ce poncif pose une culpabilité collective.",
    ],
    figures: [
      { value: "Jugement", label: "« Volé »", detail: "Mot moral, pas une ligne Insee." },
      { value: "Écarts ≠ vol", label: "Ce qui existe", detail: "Logement, patrimoine : séries possibles à côté." },
    ],
    facts: [
      {
        heading: "Accusation, pas mesure",
        paragraphs: [
          "L'Insee publie patrimoine et niveaux de vie par âge. Aucun tableau ne s'intitule « vol des boomers ».",
          "Transformer un écart en crime collectif ferme le débat sur le logement, les salaires d'entrée ou les retraites.",
        ],
      },
    ],
    limits: [
      "Le coût du logement pour les primo-accédants est un vrai sujet chiffrable.",
      "La solidarité intergénérationnelle via les retraites est un autre débat — pas ce slogan.",
    ],
    sources: [
      {
        title: "Patrimoine et endettement des ménages en 2024",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8736846",
        date: "enquête HVP 2023-2024",
        note: "Patrimoine par âge ; pas un « vol ».",
      },
      {
        title: "Indices Notaires-Insee des prix des logements anciens",
        publisher: "Insee / Notaires",
        url: "https://www.insee.fr/fr/statistiques/3622351",
        date: "série CVS",
        note: "Évolution des prix ; autre fiche possible.",
      },
      {
        title: "Society at a Glance 2024",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/society-at-a-glance-2024_918d8db3-en.html",
        date: "2024",
        note: "Indicateurs par âge / logement ; aucun libellé « vol des boomers ».",
      },
    ],
    argumentaire:
      "« Les boomers ont tout pris, les jeunes n'auront rien » est un jugement stérile. Des écarts se mesurent ; le « vol » ne se trouve dans aucune série. Sortez du tribunal générationnel.",
  },
  {
    slug: "jeunes-tous-feignants",
    title: "Les jeunes ne veulent plus travailler, ils préfèrent les aides",
    themes: ["societe", "travail"],
    tags: ["jeunes", "emploi", "rsa"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "OCDE Employment Outlook : taux d'emploi des jeunes et NEET varient fortement. Aucun tableau ne dit « les jeunes préfèrent les aides » comme loi. Débat sur insertion et qualité d'emploi.",
    ],
    argumentaireCourt:
      "Jugement de valeur total (« tous »). Contredit par l'existence même de l'emploi salarié jeune et des formations. Aucune série ne valide « tous feignants ».",
    reviewed: "2026-11-26",
    summary: [
      "Pointer du doigt : le « tous » est déjà une imposture statistique. Un taux de chômage ou de NEET n'égale pas une essence morale.",
      "Des jeunes travaillent, étudient, créent. Le slogan les efface pour une punchline de bar.",
    ],
    figures: [
      { value: "« Tous »", label: "Mot interdit en stats", detail: "Aucun universel moral n'est une série." },
      { value: "Jugement", label: "Feignant", detail: "Qualificatif, pas un indicateur." },
    ],
    facts: [
      {
        heading: "Universel absurde",
        paragraphs: [
          "Dès qu'un seul jeune travaille, « tous feignants » est faux comme universel. Or des millions d'emplois et d'inscriptions scolaires existent.",
          "On peut parler du taux d'emploi des 15–24 ans. On ne peut pas recycler ça en mépris collectif.",
        ],
      },
    ],
    limits: [
      "Le chômage des jeunes et le décrochage sont des sujets chiffrables.",
      "Ce poncif n'aide pas : il humilie au lieu d'ouvrir un critère.",
    ],
    sources: [
      {
        title: "Actifs de 15 à 29 ans — Formations et emploi",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8305512?sommaire=8306008",
        date: "2023",
        note: "Taux d'emploi / chômage des jeunes — pas « feignants ».",
      },
      {
        title: "Part des jeunes 15-29 ans ni en emploi ni en formation (NEET)",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/serie/011818639",
        date: "série CVS",
        note: "Part hors emploi et formation ; autre débat.",
      },
    ],
    argumentaire:
      "« Les jeunes sont tous des feignants assistés » est un jugement stérile. Le « tous » casse toute série. Parlez d'emploi ou de formation ; pas de mépris collectif.",
  },
  {
    slug: "ecologie-religion-bobos",
    title: "L'écologie, c'est une religion de bobos",
    themes: ["environnement", "societe"],
    tags: ["climat", "écologie", "jugement"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "IPCC / AIE : le constat climatique et énergétique est scientifique, pas une « religion ». Les préférences de mode de vie (urbain, aisé) existent — elles ne transforment pas le forçage CO₂ en opinion.",
    ],
    argumentaireCourt:
      "Jugement de valeur. Le GIEC et le Haut conseil pour le climat publient des faits physiques ; « religion de bobos » n'y figure pas. Slogan qui évite le débat sur les émissions.",
    reviewed: "2026-11-26",
    summary: [
      "Pointer du doigt : on remplace des séries (émissions, températures, expositions) par une sociologie de comptoir.",
      "Haïr « le peuple » n'est pas un résultat scientifique. C'est une accusation pour ne pas parler des tonnes de CO₂.",
    ],
    figures: [
      { value: "Pas une série", label: "« Religion de bobos »", detail: "Aucun institut ne mesure ça." },
      { value: "Séries à côté", label: "Émissions, climat", detail: "Citez-les si vous voulez débattre." },
    ],
    facts: [
      {
        heading: "Éviter le fond",
        paragraphs: [
          "Les publications climatiques mesurent des grandeurs physiques et des inventaires d'émissions.",
          "Traiter ça comme une secte de classe évite d'ouvrir le débat sur coûts, calendrier et justice — justement le débat utile.",
        ],
      },
    ],
    limits: [
      "Des politiques climatiques peuvent être mal conçues ou mal redistribuées : critique légitime, chiffrable.",
      "Ce poncif ne critique pas une mesure : il insultait une intention.",
    ],
    sources: [
      {
        title: "Haut conseil pour le climat",
        publisher: "HCC",
        url: "https://www.hautconseilclimat.fr/",
        date: "rapports",
        note: "Suivi de la trajectoire française.",
      },
      {
        title: "Inventaire des émissions de GES",
        publisher: "Citepa / SDES",
        url: "https://www.statistiques.developpement-durable.gouv.fr/",
        date: "inventaires",
        note: "Tonnes, pas « bobos ».",
      },
      {
        title: "AR6 Synthesis Report",
        publisher: "GIEC / IPCC",
        url: "https://www.ipcc.ch/report/ar6/syr/",
        date: "2023",
        note: "Évaluation scientifique du climat — pas une « religion de bobos ».",
      },
    ],
    argumentaire:
      "« L'écologie c'est une religion de bobos » est un jugement stérile. Les séries climatiques existent. Ce slogan sert à ne pas les ouvrir.",
  },
  {
    slug: "critiquer-mon-camp-mal",
    title: "Critiquer mon camp, c'est faire le jeu de l'ennemi",
    themes: ["societe"],
    tags: ["polarisation", "morale", "débat"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "CEDH art. 10 / PIDCP art. 19 : la critique des politiques et des partis est protégée. Aucun instrument ne pose la loyauté de camp comme condition de parole légitime.",
    ],
    argumentaireCourt:
      "Jugement de valeur pur. Aucun indicateur ne place un camp « objectivement » du côté du Mal. C'est l'anti-débat : la critique devient preuve de culpabilité.",
    reviewed: "2026-11-26",
    summary: [
      "Pointer du doigt : ce poncif transforme le désaccord en péché. Il n'y a rien à vérifier, donc rien à apprendre.",
      "Un débat public a besoin de critères (chiffres, textes, conséquences). Ici le critère est l'appartenance.",
    ],
    figures: [
      { value: "0 critère", label: "« Objectivement »", detail: "Le mot est usurpé : aucun objet mesuré." },
      { value: "Anti-méthode", label: "Effet", detail: "Ferme toute vérification." },
    ],
    facts: [
      {
        heading: "Pas de série possible",
        paragraphs: [
          "« Le Mal » n'est pas une variable Insee. « Mon camp » non plus.",
          "Dès qu'une phrase se protège ainsi, elle sort du fact-checking et entre dans le catéchisme.",
        ],
      },
    ],
    limits: [
      "Des actes illégaux se jugent au pénal, pas au slogan de camp.",
      "La fidélité partisane est un choix ; elle n'est pas une vérité scientifique.",
    ],
    sources: [
      {
        title: "Pacte international relatif aux droits civils et politiques / fiche CEDH",
        publisher: "ONU / CEDH",
        url: "https://www.ohchr.org/fr/instruments-mechanisms/instruments/international-covenant-civil-and-political-rights",
        date: "Cadre",
      },
      {
        title: "Déclaration de 1789 — articles 10 et 11",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789",
        date: "1789",
        note: "Opinion et communication : cadre juridique, pas un camp du Mal.",
      },
    ],
    argumentaire:
      "« Critiquer mon camp = être du Mal » n'est pas établi : c'est un jugement stérile. Aucun critère vérifiable. C'est l'inverse d'un débat.",
  },
  {
    slug: "democratie-arnaque-chef",
    title: "La démocratie ne marche plus, il faut un vrai chef",
    themes: ["societe"],
    tags: ["démocratie", "élections", "institutions"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "International IDEA / V-Dem : indices de démocratie électorale et libérale. Les démocraties restent distinctes des autocraties ; « arnaque + vrai chef » n'est pas un résultat de ces séries.",
    ],
    argumentaireCourt:
      "Jugement de valeur. Les élections françaises sont organisées et contrôlées ; « arnaque » n'est pas un résultat d'urne. « Chef fort » est une préférence de régime, pas un fait.",
    reviewed: "2026-11-26",
    summary: [
      "Pointer du doigt : on liquéfie institutions et contrôles en une punchline autoritaire.",
      "On peut critiquer un scrutin, une abstention, un mode de scrutin — avec des chiffres. Pas avec « arnaque » + « chef fort ».",
    ],
    figures: [
      { value: "Préférence", label: "« Chef fort »", detail: "Choix de régime, pas mesure." },
      { value: "Accusation", label: "« Arnaque »", detail: "Sans preuve de fraude généralisée." },
    ],
    facts: [
      {
        heading: "Institutions vs slogan",
        paragraphs: [
          "Le code électoral, le Conseil constitutionnel et les procès-verbaux de bureaux de vote existent.",
          "Une fraude locale éventuelle se traite au cas par cas. Elle ne convertit pas la démocratie en « arnaque » totale.",
        ],
      },
    ],
    limits: [
      "La fiche « élections truquées » traite déjà le complot électoral.",
      "Le débat sur le régime présidentiel / parlementaire est politique.",
    ],
    sources: [
      {
        title: "Global State of Democracy / V-Dem",
        publisher: "International IDEA / V-Dem",
        url: "https://www.idea.int/gsod",
        date: "Série",
      },
      {
        title: "Conseil constitutionnel — élections",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/",
        date: "contentieux",
        note: "Contrôle des élections nationales.",
      },
      {
        title: "Code électoral",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070239",
        date: "en vigueur",
        note: "Règles du scrutin.",
      },
    ],
    argumentaire:
      "« La démocratie c'est une arnaque, il faut un chef fort » est un jugement stérile. Préférence de régime ≠ constat. Aucune série ne valide l'arnaque totale.",
  },
  {
    slug: "etat-forcement-pourri",
    title: "Tout ce que fait l'État est forcément inefficace",
    themes: ["societe", "economie"],
    tags: ["État", "services publics", "jugement"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "OCDE Government at a Glance : efficacité et satisfaction varient selon les services et les pays. « Tout ce que fait l'État est inefficace » n'a pas de série.",
    ],
    argumentaireCourt:
      "Jugement total. Routes, écoles, hôpitaux, justice, stats publiques existent. « Tout » + « forcément pourri » n'est pas une évaluation : c'est un refus de critère.",
    reviewed: "2026-11-26",
    summary: [
      "Pointer du doigt : dès qu'un service public fonctionne pour quelqu'un, l'universel tombe. Le slogan refuse toute nuance pour rester confortable.",
      "On peut auditer un ministère, un coût, un dysfonctionnement. Pas « tout » d'un coup.",
    ],
    figures: [
      { value: "« Tout »", label: "Universel", detail: "Incompatible avec toute série partielle." },
      { value: "« Forcément »", label: "Mot magique", detail: "Remplace l'évaluation." },
    ],
    facts: [
      {
        heading: "Évaluer ≠ maudire",
        paragraphs: [
          "La Cour des comptes publie des audits. Les comptes nationaux mesurent la production des APU.",
          "Ces outils servent à juger des politiques. Le poncif sert à ne plus juger : tout est déjà « pourri ».",
        ],
      },
    ],
    limits: [
      "Des gaspillages et échecs publics sont documentés.",
      "Ce n'est pas une licence pour l'absolutisme anti-État.",
    ],
    sources: [
      {
        title: "Government at a Glance 2023",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/government-at-a-glance-2023_3d5c5d61-en.html",
        date: "2023",
      },
      {
        title: "Cour des comptes",
        publisher: "Cour des comptes",
        url: "https://www.ccomptes.fr/",
        date: "rapports",
        note: "Audits : l'inverse du « forcément » sans lecture.",
      },
      {
        title: "Comptes des administrations publiques",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2381414",
        date: "comptes",
        note: "Dépenses et production publiques.",
      },
    ],
    argumentaire:
      "« Tout ce qui vient de l'État est forcément pourri » est un jugement stérile. Auditez une politique ; n'inventez pas un universel confortable.",
  },
  {
    slug: "migrants-tous-argent-gratuit",
    title: "Ils viennent juste pour les aides",
    themes: ["immigration", "societe"],
    tags: ["immigration", "aides", "emploi"],
    verdict: "faux",
    solidity: 2,
    international: [
      "OCDE International Migration Outlook : motifs de migration = travail, famille, asile, études. « Juste pour les aides » n'est pas le motif dominant dans les enquêtes standard.",
    ],
    argumentaireCourt:
      "Faux. Le « tous » est déjà contredit par l'emploi salarié immigré publié par l'Insee. Motifs de séjour, travail, famille, asile : ce n'est pas « l'argent gratuit » pour une population entière.",
    reviewed: "2026-11-26",
    summary: [
      "Universel insultant et faux : des immigrés occupent des emplois, paient des cotisations, ont d'autres motifs de séjour que les prestations.",
      "On peut débattre du solde net budgétaire (autre fiche). Pas de cette essence « tous pour l'argent gratuit ».",
    ],
    figures: [
      { value: "Faux", label: "Universel « tous »", detail: "Contredit par l'emploi immigré." },
      { value: "Motifs", label: "Séjour", detail: "Travail, famille, asile… pas un motif unique." },
    ],
    facts: [
      {
        heading: "Emploi et motifs",
        paragraphs: [
          "L'Insee et la Dares publient l'emploi des immigrés et descendants. Une population au travail n'est pas « tous là pour l'argent gratuit ».",
          "Les titres de séjour du ministère de l'Intérieur distinguent des motifs. Le slogan les écrase.",
        ],
      },
    ],
    limits: [
      "Fraudes individuelles existent dans toute population : elles ne fondent pas un universel.",
      "Le débat sur les conditions d'accès aux prestations reste politique et juridique.",
    ],
    sources: [
      {
        title: "Immigrés et descendants d'immigrés — emploi et niveaux de vie",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/6793314?sommaire=6793391",
        date: "références",
        note: "Emploi, niveaux de vie : pas « tous pour l'aide ».",
      },
      {
        title: "Titres de séjour",
        publisher: "Ministère de l'Intérieur",
        url: "https://www.immigration.interieur.gouv.fr/Info-ressources/Etudes-et-statistiques",
        date: "statistiques",
        note: "Motifs de séjour.",
      },
      {
        title: "Emploi des immigrés",
        publisher: "Dares",
        url: "https://dares.travail-emploi.gouv.fr/",
        date: "enquêtes",
        note: "Participation au marché du travail.",
      },
    ],
    argumentaire:
      "« Ils viennent juste pour les aides » est faux. L'emploi immigré et la diversité des motifs de séjour contredisent le « tous ». Débattez des règles ; pas de cette essence.",
  },
  {
    slug: "riches-exproprier-vol",
    title: "Les grandes fortunes, c'est du vol",
    themes: ["fiscalite", "economie"],
    tags: ["patrimoine", "expropriation", "jugement"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "OCDE Wealth Distribution / Revenue Statistics : parts de patrimoine et impôts sur le capital. Aucune table n'intitule les grandes fortunes « vol ».",
    ],
    argumentaireCourt:
      "Jugement de valeur. Le droit de propriété est constitutionnel ; « fortune = vol » n'est pas un résultat fiscal. On peut taxer davantage : ce n'est pas la même phrase.",
    reviewed: "2026-11-26",
    summary: [
      "Pointer du doigt : on glisse d'un débat fiscal (taux, assiette) vers une criminalisation morale de la richesse.",
      "L'Insee mesure le patrimoine. Elle ne le qualifie pas de butin.",
    ],
    figures: [
      { value: "Jugement", label: "« Vol »", detail: "Pas une catégorie fiscale." },
      { value: "Choix", label: "Exproprier", detail: "Préférence politique radicale, pas un fait." },
    ],
    facts: [
      {
        heading: "Fiscalité ≠ tribunal",
        paragraphs: [
          "Impôt sur le revenu, IFI, droits de succession : des outils existent pour prélever.",
          "Les appeler « restitution d'un vol » change la nature du débat : on quitte le chiffrage pour l'anathème.",
        ],
      },
    ],
    limits: [
      "Fraudes et optimisations illégales se traitent au droit.",
      "Le niveau souhaitable d'imposition du patrimoine reste un choix.",
    ],
    sources: [
      {
        title: "Wealth Distribution Database",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/data/datasets/wealth-distribution-database.html",
        date: "Cadre",
      },
      {
        title: "Déclaration de 1789 — propriété",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789",
        date: "1789",
        note: "Article 17 : propriété comme droit.",
      },
      {
        title: "Distribution du patrimoine des ménages",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2388851",
        date: "2024",
        note: "Distribution du patrimoine.",
      },
    ],
    argumentaire:
      "« Les riches expropriés, fortune = vol » est un jugement stérile. Taxer est un débat chiffrable ; traiter la richesse comme un crime collectif n'en est pas un.",
  },
  {
    slug: "medias-tous-menteurs",
    title: "Les médias officiels mentent tous",
    themes: ["societe"],
    tags: ["médias", "confiance", "jugement"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Eurobaromètre standard 102 (automne 2024) : UE-27, 60 % de confiance déclarée envers la presse écrite, 69 % envers la radio ; France 59 % et 64 %. Cadre d'opinion, pas un audit d'exactitude de chaque titre.",
    ],
    argumentaireCourt:
      "Jugement circulaire. « Tous mentent » sauf l'exception confortable : aucun critère externe. L'Arcom et les corrections de presse existent ; ce n'est pas la thèse du mensonge total.",
    reviewed: "2026-11-26",
    summary: [
      "Pointer du doigt : le poncif est infalsifiable — toute source adverse « ment », toute source amie « révèle ».",
      "C'est l'opposé d'une méthode : on ne peut plus confronter une phrase à une publication.",
    ],
    figures: [
      { value: "Circulaire", label: "Logique", detail: "L'exception choisie prouve la règle." },
      { value: "0 test", label: "Falsifiabilité", detail: "Rien ne peut contredire le slogan." },
    ],
    facts: [
      {
        heading: "Méthode vs confort",
        paragraphs: [
          "Une erreur de presse se corrige. Une manipulation se documente. Un mensonge généralisé « sauf mon média » n'est pas une preuve : c'est une identité.",
          "Le site compare des phrases à des sources primaires — précisément pour sortir de ce piège.",
        ],
      },
    ],
    limits: [
      "Des médias se trompent ou orientent. La critique source par source reste utile.",
      "Ce poncif empêche la critique utile.",
    ],
    sources: [
      {
        title: "Eurobaromètre standard 102 — confiance dans les médias",
        publisher: "Commission européenne",
        url: "https://europa.eu/eurobarometer/surveys/detail/3215",
        date: "Automne 2024",
      },
      {
        title: "Arcom",
        publisher: "Arcom",
        url: "https://www.arcom.fr/",
        date: "régulation",
        note: "Régulation audiovisuelle ; pas le complot total.",
      },
      {
        title: "Déontologie de la presse — chartes",
        publisher: "Conseil de déontologie journalistique (repères)",
        url: "https://www.culture.gouv.fr/Thematiques/Presse-ecrite",
        date: "cadre",
        note: "Des règles existent ; elles ne valident pas « tous mentent sauf les miens ».",
      },
    ],
    argumentaire:
      "« Tous les médias mentent sauf les miens » est un jugement circulaire stérile. Aucun test possible. Ouvrez une source primaire ; sortez du club.",
  },
];

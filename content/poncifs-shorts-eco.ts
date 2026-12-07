import type { Poncif } from "@/lib/types";

/**
 * Lot Shorts « Économie / Finance » — novembre 2026.
 * Slogans motivation / finance viraux. Sources primaires.
 */
export const PONCIFS_SHORTS_ECO: Poncif[] = [
  {
    slug: "inflation-vol-banques-centrales",
    title: "L'inflation est un vol organisé par les banques centrales pour t'appauvrir",
    themes: ["economie", "fiscalite"],
    tags: ["inflation", "bce", "insee", "pouvoir d'achat"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "Mandat BCE / Eurosystème : stabilité des prix ≈ 2 % d'inflation à moyen terme (zone euro). Ce n'est pas un objectif de « vol ». L'inflation a aussi des causes d'offre (énergie, alimentation) et de demande — BdF / Insee.",
    ],
    argumentaireCourt:
      "Trop catégorique. L'inflation érode le pouvoir d'achat : vrai. « Vol organisé par les banques centrales » : faux cadre. Mandat BCE = ~2 %. Insee : +5,2 % (2022), +2,0 % (2024), +0,9 % (2025) — pas un hold-up permanent.",
    reviewed: "2026-11-26",
    summary: [
      "L'inflation est une hausse généralisée des prix. Elle diminue ce que 1 € achète — ce n'est pas un transfert magique de chaque centime vers une banque centrale.",
      "Le mandat de l'Eurosystème est la stabilité des prix, définie autour de 2 % à moyen terme — pas d'appauvrir les ménages.",
      "2022–2023 ont été des années de choc (énergie, alimentation). 2024–2025 : net ralentissement en France. Le slogan fige une crise en complot permanent.",
    ],
    figures: [
      { value: "2 %", label: "Cible BCE", detail: "Inflation à moyen terme, zone euro. Banque de France / BCE." },
      { value: "+5,2 %", label: "IPC France 2022", detail: "Moyenne annuelle Insee — pic récent." },
      { value: "+2,0 %", label: "IPC 2024", detail: "Insee, moyenne annuelle." },
      { value: "+0,9 %", label: "IPC 2025", detail: "Insee, moyenne annuelle — nouveau ralentissement." },
    ],
    facts: [
      {
        heading: "Ce que mesurent Insee et la BdF",
        paragraphs: [
          "L'Insee publie l'indice des prix à la consommation (IPC). Moyennes annuelles : +5,2 % en 2022, +4,9 % en 2023, +2,0 % en 2024, +0,9 % en 2025.",
          "La Banque de France rappelle les causes possibles : coûts (matières premières), demande, importations / change. Le financement monétaire direct des États est interdit par les traités — autre objet que le slogan « vol ».",
        ],
      },
      {
        heading: "« Vol organisé » n'est pas le mandat",
        paragraphs: [
          "Le mandat de l'Eurosystème est la stabilité des prix (~2 %). Une banque centrale qui laisse l'inflation s'emballer échoue à ce mandat ; une qui vise ~2 % ne « vole » pas par définition.",
          "Que l'inflation redistribue (créanciers / débiteurs, salaires indexés ou non) est un débat économique réel. Il ne transforme pas l'IPC en hold-up nominal.",
        ],
      },
    ],
    limits: [
      "Le ressenti d'inflation (panier personnel) peut différer de l'IPC moyen.",
      "Les effets distributifs de l'inflation et de la politique monétaire restent débattus — hors du slogan « vol ».",
      "Cette fiche ne traite pas chaque épisode historique d'hyperinflation.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« Vol organisé » personnalise un phénomène de prix et désigne un coupable unique : la banque centrale.",
          "Ça ferme le débat sur l'offre d'énergie, les marges, les salaires et le mandat de stabilité.",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "IPC publié, mandat ~2 %, causes multiples. Pic 2022 puis ralentissement.",
          "Vrai débat : qui porte le choc, quels salaires, quel rythme de resserrement — pas le hold-up permanent.",
        ],
      },
    ],
    sources: [
      {
        title: "L'essentiel sur… l'inflation",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/4268033",
        date: "Séries annuelles",
        note: "IPC 2022–2025 : +5,2 ; +4,9 ; +2,0 ; +0,9 %.",
      },
      {
        title: "Inflation",
        publisher: "Banque de France",
        url: "https://www.banque-france.fr/fr/statistiques/themes-statistiques-et-series-webstat-associees/inflation",
        date: "Page thématique",
        note: "Cible 2 %, causes, IPCH.",
      },
    ],
    argumentaire:
      "« L'inflation est un vol organisé par les banques centrales » est trop catégorique. L'IPC érode le pouvoir d'achat — vrai. Le mandat BCE/BdF vise ~2 % de stabilité, pas un hold-up. Insee : +5,2 % (2022) puis +0,9 % (2025). Sources : Insee, Banque de France.",
  },
  {
    slug: "livret-a-perd-argent",
    title: "Le livret A te fait perdre de l'argent chaque seconde",
    themes: ["economie", "fiscalite"],
    tags: ["livret a", "épargne", "inflation", "banque de france"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "Le rendement réel = taux nominal − inflation (approximation). Même logique OCDE pour tout placement « sûr ». Le Livret A est un produit français réglementé — pas un modèle à importer.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). Quand l'inflation dépasse le taux, le pouvoir d'achat du stock baisse — vrai. « Chaque seconde » et « toujours » : faux. Taux et IPC bougent ; le capital en euros ne disparaît pas.",
    reviewed: "2026-11-26",
    summary: [
      "Le Livret A protège le capital en euros (pas de perte nominale du solde hors retrait) et verse des intérêts exonérés.",
      "Le rendement réel peut être négatif si l'inflation sur un an dépasse le taux — alors 100 € placés achètent moins de panier.",
      "Le taux est révisé périodiquement (formule BdF + décision ministérielle). « Chaque seconde » transforme un écart possible en loi physique.",
    ],
    figures: [
      { value: "1,7 %", label: "Taux Livret A", detail: "À compter du 1er août 2026 (après 1,5 % depuis fév. 2026). Service-public / ministère." },
      { value: "~440 Md€", label: "Encours Livret A", detail: "Fin 2025, rapport épargne réglementée BdF." },
      { value: "83 %", label: "Détention", detail: "Français détenteurs fin 2025. BdF." },
      { value: "Réel ≠ nominal", label: "Cadre", detail: "Perte de pouvoir d'achat possible ; pas destruction du solde en euros." },
    ],
    facts: [
      {
        heading: "Ce que le livret fait et ne fait pas",
        paragraphs: [
          "Le livret A est un produit d'épargne réglementée : intérêts calculés par quinzaine, exonérés d'IR et de prélèvements sociaux, fonds disponibles. Le solde en euros n'est pas « mangé » par la banque chaque seconde.",
          "Le rendement réel se discute en confrontant le taux au glissement annuel de l'IPC. Si l'inflation > taux, le pouvoir d'achat du stock baisse. C'est un écart de panier, pas une saisie.",
        ],
      },
      {
        heading: "Taux et inflation bougent",
        paragraphs: [
          "Banque de France / ministère : le taux a été abaissé puis relevé selon la formule (inflation hors tabac + taux courts). Août 2025 : BdF indiquait encore un taux supérieur à l'inflation du moment ; d'autres fenêtres (fin 2026) peuvent inverser le signe réel.",
          "Le LEP (sous conditions de revenus) reste plus rémunéré que le Livret A — autre produit, même logique réel/nominal.",
        ],
      },
    ],
    limits: [
      "Le panier IPC n'est pas ton panier personnel.",
      "Comparer Livret A et actions / immo sans risque et liquidité mélange les objets.",
      "Plafond et fiscalité d'autres placements changent le calcul net.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« Chaque seconde » dramatise un calcul de rendement réel négatif possible.",
          "Ça pousse à fuir toute épargne liquide — autre débat (allocation) que le slogan.",
        ],
      },
      {
        label: "Ce que tient le produit",
        paragraphs: [
          "Capital disponible, intérêts, taux publié. Réel parfois négatif, parfois non.",
          "Vrai débat : part d'épargne de précaution vs actifs risqués — pas « le Livret A vole ».",
        ],
      },
    ],
    sources: [
      {
        title: "Livret A : comment ça marche ?",
        publisher: "economie.gouv.fr",
        url: "https://www.economie.gouv.fr/particuliers/gerer-mon-argent/gerer-mon-budget-et-mon-epargne/livret-comment-ca-marche",
        date: "MàJ 2026",
        note: "Taux 1,5 % puis 1,7 % au 1er août 2026.",
      },
      {
        title: "Rapport sur l'épargne réglementée 2025",
        publisher: "Banque de France",
        url: "https://www.banque-france.fr/fr/publications-et-statistiques/publications/rapport-sur-lepargne-reglementee-2025",
        date: "2025 / publié 2026",
        note: "Encours ~440 Md€ Livret A ; 83 % de détention.",
      },
      {
        title: "Livrets d'épargne réglementée : leur rémunération change",
        publisher: "Banque de France",
        url: "https://www.banque-france.fr/fr/actualites/livrets-depargne-reglementee-leur-remuneration-change-0",
        date: "1er août 2025",
        note: "À cette date : taux Livret A présenté comme supérieur à l'inflation.",
      },
      {
        title: "Long-term interest rates / Inflation (CPI)",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/data/indicators/long-term-interest-rates.html",
        date: "Indicateurs",
        note: "Cadre taux réel ≈ nominal − inflation ; période-dépendant, pas « chaque seconde » éternel.",
      },
    ],
    argumentaire:
      "« Le Livret A te fait perdre de l'argent chaque seconde » est partiellement vrai (trop absolu). Le pouvoir d'achat peut baisser si l'IPC > taux. Le solde en euros et les intérêts restent. Taux 1,7 % au 1er août 2026 ; le signe réel dépend de la fenêtre d'inflation. Sources : économie.gouv.fr, Banque de France.",
  },
  {
    slug: "impots-racket-legal",
    title: "Les impôts en France sont du racket légal",
    themes: ["fiscalite", "economie"],
    tags: ["prélèvements", "ocde", "jugement"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "OCDE Revenue Statistics 2025 : France ~43,5 % du PIB (impôts + cotisations), 2e des 38 — derrière le Danemark. Un ratio haut n'est pas la définition juridique d'un racket.",
    ],
    argumentaireCourt:
      "Non établi / jugement. « Racket » est un mot pénal et moral. Les prélèvements sont votés, publiés, contestables démocratiquement. On peut débattre du niveau (OCDE : haut) — pas transformer le Code général des impôts en hold-up.",
    reviewed: "2026-11-26",
    summary: [
      "Un racket suppose une contrainte illégale contre une contrepartie absente. L'impôt est prévu par la loi ; les services publics et transferts existent — leur qualité se discute ailleurs.",
      "Le niveau français est élevé dans l'OCDE. Ça ouvre un débat de modèle, pas un verdict « racket ».",
      "Sans critère vérifiable de « racket », le slogan est un jugement de valeur stérile pour une fiche de faits.",
    ],
    figures: [
      { value: "43,5 %", label: "Impôts/PIB 2024", detail: "OCDE, provisoire — cotisations incluses. 2e/38." },
      { value: "34,1 %", label: "Moyenne OCDE", detail: "Même table." },
      { value: "Jugement", label: "« Racket »", detail: "Pas une ligne des comptes nationaux." },
    ],
    facts: [
      {
        heading: "Ce qui se mesure",
        paragraphs: [
          "L'OCDE publie le ratio impôts/PIB. La France y figure parmi les plus hauts des 38 membres. Les cotisations sociales obligatoires sont incluses dans cette définition.",
          "Le Journal officiel, le Code général des impôts et le vote budgétaire encadrent les prélèvements. Contester le niveau ou l'usage est légitime ; « racket légal » mélange illégalité et légalité dans la même phrase.",
        ],
      },
    ],
    limits: [
      "Le ratio OCDE n'est pas le taux sur chaque bulletin de salaire.",
      "La qualité des services rendus n'est pas dans ce tableau.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« Racket » court-circuite tout débat sur barèmes, niches et dépenses.",
          "C'est un verdict moral vendu comme un fait.",
        ],
      },
      {
        label: "Vers quoi déplacer",
        paragraphs: [
          "Quel ratio viser, pour quels services, avec quelle progressivité — chiffres OCDE / Insee en main.",
          "Pas le mot « racket ».",
        ],
      },
    ],
    sources: [
      {
        title: "Revenue Statistics 2025",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/revenue-statistics-2025_f7a1e5e4-en.html",
        date: "2024 provisoire / publié 2025",
        note: "France 43,5 % du PIB ; moyenne 34,1 %.",
      },
    ],
    argumentaire:
      "« Les impôts sont du racket légal » est un jugement de valeur, non établi comme fait. Niveau français élevé dans l'OCDE (43,5 % du PIB, 2024) — débat de modèle. « Racket » n'est pas une catégorie fiscale. Source : OCDE Revenue Statistics.",
  },
  {
    slug: "residence-principale-pire-investissement",
    title: "Acheter sa résidence principale est le pire investissement financier possible",
    themes: ["economie", "societe"],
    tags: ["immobilier", "patrimoine", "insee"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "La RP est à la fois logement (consommation) et actif. Les comparaisons internationales de « rendement » hors loyer implicite et hors coûts de transaction trompent. Insee : 57 % de propriétaires de leur RP en 2024.",
    ],
    argumentaireCourt:
      "Trop catégorique. La RP est d'abord un toit, ensuite un actif. Insee 2024 : 57,2 % de propriétaires ; l'immobilier domine le patrimoine des classes moyennes. « Pire investissement possible » ignore loyer évité, horizon et risque — ce n'est pas une série.",
    reviewed: "2026-11-26",
    summary: [
      "Comparer la RP à une action ou un livret sans compter le service de logement (loyer évité) fausse le match.",
      "Pour une large part des ménages, l'immobilier — surtout la RP — est le gros du patrimoine. Ce n'est pas la preuve que c'est « le pire ».",
      "Frais, illiquidité, concentration du risque local : vrais points. Ils ne valident pas le superlatif absolu.",
    ],
    figures: [
      { value: "57,2 %", label: "Propriétaires RP", detail: "Ménages, France, 2024. Insee Focus." },
      { value: "~70 %", label: "Part immo (déciles médians)", detail: "Patrimoine brut, 4e–9e déciles. Insee Focus 371." },
      { value: "Toit + actif", label: "Double nature", detail: "Consommation de logement ≠ pure spéculation." },
    ],
    facts: [
      {
        heading: "Ce que dit l'Insee sur le patrimoine",
        paragraphs: [
          "Début 2024, 57,2 % des ménages sont propriétaires de leur résidence principale. Entre le 4e et le 9e décile de patrimoine, l'immobilier représente autour de 70 % du patrimoine brut — surtout la RP.",
          "Les ménages propriétaires de leur RP ont un patrimoine brut médian nettement supérieur aux autres. Ce n'est pas un classement de « meilleur / pire rendement annualisé ».",
        ],
      },
      {
        heading: "Pourquoi « pire possible » ne tient pas",
        paragraphs: [
          "Un investissement financier pur maximise un rendement sous contrainte de risque. Une RP fournit un service de logement chaque mois. Omettre ce service, c'est comparer une pomme à un loyer.",
          "Des analyses peuvent montrer qu'à certains moments un locataire diversifié « gagne » sur le papier. D'autres horizons, villes et taux d'emprunt inversent le calcul. Aucune publication Insee ne pose « pire possible » comme loi.",
        ],
      },
    ],
    limits: [
      "Pas de rendement unique RP publié ici (ville, année d'achat, apport, taux).",
      "Les coûts de transaction et l'entretien pèsent — le slogan les absolutise.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« Pire possible » sert souvent à vendre une autre allocation (bourse, crypto, locatif pur).",
          "Il efface le besoin de se loger.",
        ],
      },
      {
        label: "Vrai débat",
        paragraphs: [
          "Quand acheter, où, avec quel apport, quelle part du patrimoine — chiffré.",
          "Pas le superlatif de comptoir.",
        ],
      },
    ],
    sources: [
      {
        title: "La détention de patrimoine des ménages en 2024",
        publisher: "Insee Focus n° 354",
        url: "https://www.insee.fr/fr/statistiques/8569009",
        date: "2024",
        note: "57,2 % propriétaires de la RP.",
      },
      {
        title: "Les montants de patrimoine détenus par les ménages en 2024",
        publisher: "Insee Focus n° 371",
        url: "https://www.insee.fr/fr/statistiques/8672665",
        date: "2024",
        note: "Poids de l'immobilier dans le patrimoine selon les déciles.",
      },
      {
        title: "Affordable housing — Society at a Glance 2024",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/society-at-a-glance-2024_918d8db3-en/full-report/affordable-housing_1a2ec30f.html",
        date: "2024 (données 2022)",
        note: "≈ 71 % de propriétaires en moyenne OCDE — tenure dominant, pas « pire investissement » absolu.",
      },
    ],
    argumentaire:
      "« La RP est le pire investissement possible » est trop catégorique. Insee 2024 : 57,2 % de propriétaires ; l'immo domine le patrimoine des classes moyennes. La RP est un toit + un actif. Sans loyer évité ni horizon, le superlatif ne tient pas. Sources : Insee Focus 354 et 371.",
  },
  {
    slug: "milliardaires-zero-impot",
    title: "Les milliardaires ne paient littéralement zéro euro d'impôt",
    themes: ["fiscalite", "economie"],
    tags: ["ipp", "dgfip", "isf", "impôt sur les sociétés"],
    verdict: "faux",
    solidity: 2,
    international: [
      "IPP (données FR 2016) : au sommet, taux effectif global baisse (régressivité) — mais pas à zéro. L'impôt sur les sociétés reste le principal prélèvement « atteint ». Même mécanisme dans d'autres pays européens (revenus via sociétés).",
    ],
    argumentaireCourt:
      "Faux. « Zéro euro » est contredit. IPP : taux global ~26 % pour les « milliardaires » (0,0002 %) vs ~46 % pour le top 0,1 % — régressif au sommet, pas nul. DGFiP : les plus aisés paient l'essentiel de l'IR / IFI.",
    reviewed: "2026-11-26",
    summary: [
      "« Littéralement zéro » est une phrase absolue. Les travaux IPP sur 2016 montrent des taux effectifs bas au sommet, pas nuls.",
      "Beaucoup de revenus économiques restent dans des sociétés (bénéfices non distribués) : l'IR du foyer peut paraître faible ; l'IS existe.",
      "Variante plus juste à débattre : « trop peu au regard du revenu économique » — pas « zéro ».",
    ],
    figures: [
      { value: "~26 %", label: "Taux global « milliardaires »", detail: "IPP, top 0,0002 %, revenus économiques 2016, impôts directs + IS." },
      { value: "~46 %", label: "Top 0,1 %", detail: "Même note IPP — plus haut que le sommet absolu." },
      { value: "~2 %", label: "IR / revenu économique", detail: "Ordre de grandeur IPP au très sommet — bas, pas zéro." },
      { value: "≠ 0 €", label: "Slogan", detail: "Absolu factuellement faux." },
    ],
    facts: [
      {
        heading: "Ce que mesure l'IPP",
        paragraphs: [
          "La note IPP n° 92 relie déclarations IR / ISF et sociétés (2016). Avec une mesure de revenu économique incluant les profits non distribués, le taux d'imposition global est progressif jusqu'à un niveau élevé, puis régressif au sein du 0,1 % : ~46 % pour le 0,1 %, ~26 % pour les « milliardaires » (0,0002 %).",
          "L'impôt sur le revenu du foyer peut être très faible en pourcentage de ce revenu économique élargi (~2 % au top 0,001 %). L'impôt sur les sociétés est alors le principal prélèvement qui « touche » ce sommet. Ce n'est pas zéro.",
        ],
      },
      {
        heading: "Ce que dit aussi la DGFiP",
        paragraphs: [
          "Sur l'IR et l'IFI, les foyers les plus aisés concentrent l'essentiel des montants. « Les riches ne paient pas » au sens IR est déjà contredit par les déciles (fiche dédiée). « Milliardaires = 0 € » empile un absolu sur une autre définition de revenu.",
        ],
      },
    ],
    limits: [
      "Les chiffres IPP cités portent sur 2016 ; barèmes et IFI ont bougé.",
      "« Milliardaire » n'est pas une case fiscale DGFiP.",
      "TVA et cotisations ne sont pas dans le taux global IPP présenté ici.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« Zéro » permet d'ignorer IS, IFI résiduel et IR faible mais non nul.",
          "Ça transforme une critique de régressivité au sommet en mensonge absolu.",
        ],
      },
      {
        label: "Vrai débat",
        paragraphs: [
          "Faut-il imposer davantage les profits non distribués / plus-values latentes ? Chiffré.",
          "Pas « zéro euro ».",
        ],
      },
    ],
    sources: [
      {
        title: "Quels impôts les milliardaires paient-ils ?",
        publisher: "IPP, note n° 92",
        url: "https://www.ipp.eu/publication/note-ipp-n92-quels-impots-les-milliardaires-paient-ils/",
        date: "Données 2016 / note actualisée",
        note: "~26 % vs ~46 % ; IR faible au sommet ; IS principal.",
      },
      {
        title: "Revenus et patrimoine des foyers les plus aisés",
        publisher: "DGFiP Analyses n° 08",
        url: "https://www.impots.gouv.fr/dgfip-analyses-revenus-et-patrimoine-des-foyers-les-plus-aises-en-france",
        date: "2025 (données 2022)",
        note: "Concentration IR / IFI au sommet.",
      },
      {
        title: "Revenue Statistics 2025",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/revenue-statistics-2025_c86b7db9-en.html",
        date: "2025 / année 2024 provisoire",
        note: "France ≈ 43,5 % du PIB ; Danemark ≈ 45,2 % ; moyenne OCDE ≈ 34,1 %. Ratio système, pas taux milliardaire.",
      },
    ],
    argumentaire:
      "« Les milliardaires paient littéralement zéro euro d'impôt » est faux. IPP 2016 : taux global ~26 % au très sommet (pas 0) ; IR faible en % du revenu économique, IS substantiel. Régressivité au sommet = vrai débat. Sources : IPP, DGFiP.",
  },
  {
    slug: "ia-remplace-90-emplois-bureau",
    title: "L'IA va remplacer 90 % des emplois de bureau d'ici 2 ans",
    themes: ["numerique", "travail", "economie"],
    tags: ["ia", "ocde", "emploi", "automatisation"],
    verdict: "tres-exagere",
    solidity: 2,
    international: [
      "OCDE : exposition ≠ destruction. Pas de signe d'effondrement net de la demande de travail à ce stade ; occupations « white collar » les plus exposées. Générative AI : exposition possible élevée à terme — pas « 90 % en 2 ans ».",
    ],
    argumentaireCourt:
      "Très exagéré. Aucune publication OCDE ne pose 90 % des emplois de bureau détruits en 2 ans. Exposition aux tâches IA ≠ licenciement. Jusqu'ici : peu de baisse nette d'emploi liée à l'IA dans les séries.",
    reviewed: "2026-11-26",
    summary: [
      "L'IA générative touche surtout des tâches cognitives / de bureau : vrai sens de l'exposition.",
      "« Remplacer 90 % » et « d'ici 2 ans » sont des ordres de grandeur non publiés comme prévision institutionnelle.",
      "L'OCDE distingue déplacement, productivité et création de tâches. Le bilan net n'est pas un massacre immédiat.",
    ],
    figures: [
      { value: "Exposition", label: "≠ licenciement", detail: "Chevauchement tâches / capacités IA — pas un décompte de postes détruits." },
      { value: "~27 %", label: "Emplois à fort risque d'automatisation", detail: "Ordre de grandeur OCDE (occupations) — pas 90 % bureau en 2 ans." },
      { value: "Pas (encore)", label: "Chute nette", detail: "Employment Outlook : pas de signe clair de freinage de la demande de travail dû à l'IA." },
    ],
    facts: [
      {
        heading: "Ce que dit l'OCDE",
        paragraphs: [
          "Les occupations les plus exposées à l'IA sont souvent des métiers qualifiés de bureau (cadres, professions intellectuelles, administratif). L'exposition mesure un chevauchement de tâches, pas une date de licenciement.",
          "Employment Outlook / travaux 2023–2024 : peu de preuves d'un effet négatif net massif sur l'emploi à ce stade. Des gains d'emploi relatifs ont même été observés côté plus exposés / plus éduqués sur certaines périodes — avec risques d'inégalités.",
        ],
      },
      {
        heading: "D'où peut venir le « 90 % »",
        paragraphs: [
          "Des scénarios marketing ou des études de « tâches automatisables » gonflent un pourcentage de tâches en pourcentage d'emplois. Une tâche aidée par l'IA n'est pas un poste supprimé.",
          "« D'ici 2 ans » n'apparaît pas comme horizon officiel OCDE pour une destruction de 90 % des emplois de bureau.",
        ],
      },
    ],
    limits: [
      "La technologie évolue vite : l'absence d'effet net passé ne garantit pas l'avenir.",
      "Des secteurs / entreprises peuvent détruire des postes localement sans que l'agrégat OCDE bouge.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« 90 % / 2 ans » vend la panique ou le produit miracle.",
          "Ça évite le débat compétences, formation, productivité.",
        ],
      },
      {
        label: "Vrai débat",
        paragraphs: [
          "Quelles tâches, quels métiers, quelle redistribution des gains de productivité ?",
          "Pas la date d'apocalypse.",
        ],
      },
    ],
    sources: [
      {
        title: "Artificial intelligence and jobs: No signs of slowing labour demand (yet)",
        publisher: "OCDE, Employment Outlook 2023",
        url: "https://www.oecd.org/en/publications/oecd-employment-outlook-2023_08785bba-en/full-report/artificial-intelligence-and-jobs-no-signs-of-slowing-labour-demand-yet_5aebe670.html",
        date: "2023",
        note: "Exposition vs emploi ; pas de chute nette claire à ce stade.",
      },
      {
        title: "Who will be the workers most affected by AI?",
        publisher: "OCDE",
        url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/10/who-will-be-the-workers-most-affected-by-ai_fb7fcccd/14dc6f89-en.pdf",
        date: "2024",
        note: "White collar les plus exposés ; pas de bilan négatif agrégé passé.",
      },
    ],
    argumentaire:
      "« L'IA va remplacer 90 % des emplois de bureau d'ici 2 ans » est très exagéré. OCDE : forte exposition des métiers de bureau, mais exposition ≠ destruction, et pas de signe d'effondrement net à ce stade. Aucune série ne valide 90 % / 2 ans. Sources : OCDE.",
  },
  {
    slug: "retraites-ponzi-legale",
    title: "Le système des retraites est une pyramide de Ponzi légale qui va s'effondrer avant tes 50 ans",
    themes: ["economie", "travail"],
    tags: ["retraites", "cor", "répartition", "ponzi"],
    verdict: "partiellement-faux",
    solidity: 2,
    international: [
      "Les systèmes par répartition existent dans de nombreux pays OCDE. Un Ponzi promet un rendement artificiel hors de tout pilotage paramétrique ; la répartition ajuste cotisations, âge, pensions. Ce n'est pas le même objet.",
    ],
    argumentaireCourt:
      "Partiellement faux. Répartition ≠ Ponzi : pas de promesse hors pilotage, paramètres ajustables. COR 2025 : déficits projetés sous règles inchangées — vrai enjeu — pas « effondrement avant 50 ans » comme date.",
    reviewed: "2026-11-26",
    summary: [
      "En répartition, les cotisations des actifs paient les pensions des retraités la même année. C'est explicite, pas une arnaque cachée.",
      "Un Ponzi recrute sans cesse pour payer les anciens et s'effondre quand le recrutement s'arrête. Un régime public peut changer l'âge, le taux, la pension.",
      "Le COR projette des besoins de financement si rien ne change. C'est un problème de pilotage — pas une date d'apocalypse personnelle « avant 50 ans ».",
    ],
    figures: [
      { value: "−0,1 pt PIB", label: "Solde 2024", detail: "COR : −1,7 Md€ hors charges/produits financiers." },
      { value: "−0,2 pt", label: "2030 (réf.)", detail: "COR 2025, réglementation inchangée." },
      { value: "−1,4 pt", label: "2070 (réf.)", detail: "Même rapport — horizon long, pas « avant 50 ans »." },
      { value: "≠ Ponzi", label: "Cadre", detail: "Pilotage paramétrique possible." },
    ],
    facts: [
      {
        heading: "Répartition vs Ponzi",
        paragraphs: [
          "Le Conseil d'orientation des retraites décrit un système essentiellement par répartition et solidarité intergénérationnelle. Les paramètres (durée, âge, taux de cotisation, indexation) sont des leviers politiques.",
          "Un schéma de Ponzi dissimule l'insolvabilité et dépend du seul recrutement de nouveaux payeurs sans ajustement transparent. Coller le mot « Ponzi » sur la répartition efface cette différence.",
        ],
      },
      {
        heading: "Ce que projettent les comptes",
        paragraphs: [
          "Rapport COR 2025, scénario de référence à réglementation inchangée : besoins de financement sur toute la projection (−0,2 point de PIB en 2030, −1,4 en 2070). Les dépenses restent proches de 14 % du PIB ; les ressources baissent davantage.",
          "C'est un signal de tension démographique et de règles figées — pas la preuve que « ça s'effondre avant tes 50 ans » comme échéance individuelle.",
        ],
      },
    ],
    limits: [
      "Les scénarios COR dépendent d'hypothèses (productivité, chômage, démographie).",
      "Des régimes ont des réserves ; d'autres non — le slogan les fond en un seul destin.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« Ponzi » + « avant 50 ans » vend la sortie individuelle (capitalisation pure) par la panique.",
          "Ça évite le débat âge / cotisations / niveau de pension.",
        ],
      },
      {
        label: "Vrai débat",
        paragraphs: [
          "Quel sentier d'équilibre, quelle part de capitalisation en plus, quelle équité intergénérationnelle ?",
          "Chiffré par le COR — pas par le mot Ponzi.",
        ],
      },
    ],
    sources: [
      {
        title: "Évolutions et perspectives des retraites en France",
        publisher: "COR",
        url: "https://www.cor-retraites.fr/sites/default/files/2025-06/RA_2025_def_publi.pdf",
        date: "Rapport 2025",
        note: "Soldes projetés ; logique de répartition.",
      },
      {
        title: "Situation financière et perspectives du système de retraites",
        publisher: "Cour des comptes",
        url: "https://www.ccomptes.fr/fr/publications/situation-financiere-et-perspectives-du-systeme-de-retraites",
        date: "Publication",
        note: "Complément sur les besoins de financement.",
      },
      {
        title: "Pensions at a Glance 2025 — âge effectif de sortie",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/effective-age-of-labour-market-exit_fd1212b7.html",
        date: "2024 / publié 2025",
        note: "Répartition dominante OCDE ; sortie effective moyenne ~64,7 (H) / 63,6 (F).",
      },
      {
        title: "Pensions at a Glance 2025 — espérance de vie",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/life-expectancy_02c88784.html",
        date: "2025",
        note: "EV à 65 ans moyenne OCDE ~18,5 (H) / 21,6 (F).",
      },
    ],
    argumentaire:
      "« Les retraites sont une Ponzi légale qui s'effondre avant tes 50 ans » est partiellement faux. Répartition ≠ Ponzi (pilotage possible). COR 2025 : déficits projetés si rien ne change — enjeu réel, pas date d'apocalypse. Source : COR.",
  },
  {
    slug: "cash-bientot-interdit",
    title: "L'argent liquide va bientôt disparaître pour que l'État contrôle chaque centime",
    themes: ["economie", "societe"],
    tags: ["espèces", "euro numérique", "bce", "cash"],
    verdict: "faux",
    solidity: 2,
    international: [
      "BCE / Commission : euro numérique conçu en complément des espèces ; paquet « monnaie unique » vise aussi à renforcer le cours légal du cash. Pas une suppression.",
    ],
    argumentaireCourt:
      "Faux sur « bientôt disparaître » + mobile de contrôle total. BCE : l'euro numérique ne remplace pas les espèces. L'usage du cash recule (habitude) ; le cadre UE prépare au contraire le maintien du cours légal.",
    reviewed: "2026-11-26",
    summary: [
      "Les espèces ont encore cours légal. Un projet d'euro numérique est en préparation — explicitement comme complément.",
      "La part du cash dans les paiements en magasin baisse (habitudes, cartes). Ce n'est pas une loi « interdiction demain ».",
      "Le débat vie privée / plafonds de détention d'un euro numérique est réel. Il ne valide pas le slogan de disparition + contrôle total.",
    ],
    figures: [
      { value: "42 %", label: "Paiements espèces en magasin", detail: "France 2024, vs 68 % en 2016. Banque de France." },
      { value: "Complément", label: "Euro numérique", detail: "FAQ BCE : ne remplace pas les billets et pièces." },
      { value: "Cours légal", label: "Espèces", detail: "Paquet UE « monnaie unique » : renforcer acceptation / accès." },
    ],
    facts: [
      {
        heading: "Ce que disent BCE et Banque de France",
        paragraphs: [
          "FAQ BCE : l'euro numérique coexisterait avec les espèces, sans s'y substituer. Les espèces continueraient d'avoir cours légal. Un nouveau design de billets est même en préparation.",
          "Banque de France : usage des espèces en magasin passé de 68 % (2016) à 42 % (2024). Décision d'émission d'euro numérique conditionnée au cadre juridique ; pilote / lancement éventuel évoqués plutôt fin de décennie — pas « demain, plus de cash ».",
        ],
      },
      {
        heading: "Contrôle de chaque centime",
        paragraphs: [
          "Les paiements scripturaux (carte, virement) sont déjà traçables chez les prestataires privés. Le cash reste l'outil le plus anonyme du quotidien.",
          "Un euro numérique soulève des questions de plafonds et de données — débat légitime. Les textes préparatoires européens insistent sur le maintien du choix espèces / numérique, pas sur l'abolition du liquide.",
        ],
      },
    ],
    limits: [
      "Des plafonds de paiement en espèces existent déjà pour certains montants / professions — autre objet que la disparition.",
      "Le calendrier législatif UE peut glisser.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "« Bientôt disparaître » + « contrôler chaque centime » fusionne tendance d'usage et complot d'interdiction.",
          "Ça évite de lire le paquet espèces + euro numérique.",
        ],
      },
      {
        label: "Vrai débat",
        paragraphs: [
          "Quels plafonds, quelle vie privée, quelle obligation d'accepter le cash ?",
          "Pas la disparition annoncée.",
        ],
      },
    ],
    sources: [
      {
        title: "Questions fréquemment posées sur l'euro numérique",
        publisher: "BCE",
        url: "https://www.ecb.europa.eu/euro/digital_euro/faqs/html/ecb.faq_digital_euro.fr.html",
        date: "MàJ 2026",
        note: "Ne remplace pas les espèces ; cours légal maintenu.",
      },
      {
        title: "L'euro numérique",
        publisher: "Banque de France",
        url: "https://www.banque-france.fr/fr/strategie-monetaire/moyens-de-paiement/leuro-numerique",
        date: "2025–2026",
        note: "42 % d'espèces en magasin (2024) ; complément, pas remplacement.",
      },
    ],
    argumentaire:
      "« L'argent liquide va bientôt disparaître pour contrôler chaque centime » est faux. BCE : euro numérique = complément, espèces restent. BdF : recul d'usage (42 % en magasin 2024), pas interdiction. Sources : BCE, Banque de France.",
  },
];

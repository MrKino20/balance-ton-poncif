import type { Visions } from "@/lib/types";

/**
 * Visions pour les fiches sans bloc \`lectures\`.
 * Structure : poncif → debunk → angles morts (vrai débat encore ouvert).
 */
export const VISIONS_COMPLEMENTS: Record<string, Visions> = {
  'augmenter-le-smic': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Il faut fortement augmenter le SMIC » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Le mot de choix (« il faut », « suffit », « devrait », « forcément ») est traité comme un résultat de mesure. On glisse d\'un constat partiel à une prescription, comme si le tableau votait.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : « Il faut » désigne un choix de politique publique. Ce n\'est pas un résultat de mesure.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        '« Il faut » désigne un choix de politique publique. Ce n\'est pas un résultat de mesure.',
        'Au 1er juin 2026, le SMIC brut est de 12,31 € de l\'heure, soit 1 867,02 € par mois pour 35 heures. Le net indiqué par le service public est de 1 477,93 €, à titre indicatif.',
        'En 2024, le groupe d\'experts sur le SMIC situe le minimum français à 62,5 % du salaire net médian et à 50,4 % du salaire net moyen, au-dessus des deux seuils de référence fixés en France pour appliquer la directive européenne (60 % et 50 %). Il écrit que ce ratio au médian est le plus élevé parmi les pays européens.',
        'Ces ratios ne disent pas quel montant de SMIC serait souhaitable. Ils disent où se situe le minimum légal par rapport aux salaires observés et aux repères officiels.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : la phrase « il faut fortement augmenter » n\'est pas une proposition testable. Aucun tableau ne dit ce qu\'il faudrait faire. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Le groupe d\'experts mentionne des travaux empiriques internationaux selon lesquels les risques pour l\'emploi des travailleurs peu qualifiés augmentent lorsque le minimum se rapproche fortement du médian. C\'est une lecture d\'études, pas un effet chiffré propre à une hausse française future. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : le SMIC de Mayotte, les abattements jeunes et les salaires conventionnels plus hauts ne sont pas le cas général décrit par le montant de 12,31 €. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : le pouvoir d\'achat d\'une personne au SMIC dépend du temps de travail, du ménage, du loyer et des prestations. Le ratio au salaire médian ne mesure pas ce reste à vivre. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'statistiques-ethniques': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« Ils interdisent les stats ethniques pour qu\'on se taise » transforme un encadrement juridique en intention : on nous ferait taire exprès.',
        'Sous-entendu fréquent : sans case ethnique, on ne pourrait pas « montrer le problème ». La demande de données (parfois légitime) se confond avec le complot du silence.',
        'En débat, ce raccourci ignore les séries déjà ouvertes (immigrés, étrangers, TeO) — comme s\'il n\'y avait que le vide ou la censure.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'On peut déjà parler avec des chiffres. Insee : immigrés et étrangers chaque année ; TeO2 : origines des parents, religion déclarée, discriminations ressenties.',
        'Encadrement réel : pas de référentiel ethno-racial administratif (Conseil constitutionnel 2007). Ce n\'est pas la preuve d\'un silence total ni d\'une interdiction de connaître quoi que ce soit.',
        'Cette fiche ne dit pas que vouloir des stats ethno-raciales plus fines est absurde. Elle dit que « pour qu\'on se taise » — le silence imposé — est faux.',
      ],
    },
    anglesMorts: [
      'Faut-il une case d\'appartenance ethno-raciale auto-déclarée au recensement (comme au Royaume-Uni), et pour quelles finalités précises — discrimination, démographie, autre ?',
      'Les variables déjà ouvertes (pays de naissance, nationalité, origine des parents) suffisent-elles pour les écarts que l\'on veut mesurer, ou laissent-elles un angle mort méthodologique ?',
      'Comment articuler mesure des discriminations et risque de fixation identitaire — sans transformer ce dilemme en slogan « on nous fait taire » ou « tout autoriser » ?',
      'Que changeraient concrètement des recommandations CNIL / un panel permanent par rapport aux enquêtes ponctuelles type TeO2 ?',
    ],
  },
  'rien-prouver-sans-stats-ethniques': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« Sans stats ethniques, on ne peut rien conclure : c\'est du présupposé » transforme l\'absence de case race en interdiction de lire les tableaux déjà publiés.',
        'Souvent collé au « pas d\'amalgame » : toute citation d\'un écart d\'origine serait illégitime faute de case ethnique « vraie ». Le mot présupposé ferme la page avant Insee, SSMSI, Brå ou CBS.',
        'En débat, ce raccourci évite deux questions distinctes : que mesurent déjà les séries ? et que faudrait-il encore pour isoler une cause — sans essentialiser un groupe ?',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'La France publie déjà origine géographique et nationalité. Les voisins croisent naissance et parents : surreprésentations descriptives publiées (Brå, DST, CBS, BKA).',
        'Ce n\'est pas une case « race ». Ce n\'est pas non plus du vide statistique, ni un « amalgame » par le seul fait d\'ouvrir la table.',
        'Avoir un écart dans une table ne dit pas, à lui seul, pourquoi il existe — ni qu\'on n\'a « rien » à en dire.',
      ],
    },
    anglesMorts: [
      'Une fois les écarts admis comme descriptifs : d\'où viennent-ils — structure d\'âge, diplôme, ségrégation résidentielle, discrimination à l\'emploi ou au contrôle, composition des motifs d\'entrée, autre ?',
      'Quelle part de l\'écart reste après standardisation âge / sexe / diplôme — et quelle publication française ou européenne permettrait de le mesurer proprement ?',
      'Faut-il davantage de données (panel permanent, testing, case auto-déclarée) pour isoler les mécanismes, ou les variables déjà ouvertes suffisent-elles à orienter des politiques ?',
      'Comment parler de ces écarts sans les transformer en hiérarchie des personnes — et sans retomber dans le slogan « on ne peut rien conclure » ?',
    ],
  },
  'aucun-lien-immigration-criminalite-racisme': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« Aucun lien » pose un zéro absolu. « Affirmer le contraire, c\'est du racisme » criminalise moralement la citation d\'un tableau officiel.',
        'Les deux moitiés ferment le débat avant SSMSI, Justice, Brå ou BKA.',
        'En conversation, ce couple sert souvent à éviter la question suivante : si l\'écart descriptif est là, d\'où vient-il et que peut-on tester ?',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'SSMSI 2024 et Justice 2026 publient des surreprésentations de nationalité étrangère parmi certains mis en cause et parmi les détenus.',
        'Des pays voisins qui croisent l\'origine publient des écarts du même ordre descriptif.',
        'Citer ces tables n\'est pas, en soi, du racisme. Ce n\'est pas non plus une preuve que « l\'immigration cause le crime ».',
      ],
    },
    anglesMorts: [
      'D\'où vient l\'écart : âge et sexe, concentration urbaine, niveau scolaire, chômage, modes de contrôle policier, infractions au séjour dans le stock carcéral — quelle part chacun explique, et avec quelle série ?',
      'Que reste-t-il après standardisation par âge et sexe (comme Brå ou le Danemark le tentent) — et pourquoi la France ne publie-t-elle pas plus systématiquement ces versions standardisées ?',
      'Quelles politiques tester une fois le slogan écarté : sélection des motifs d\'entrée, insertion, police de proximité, justice des mineurs, logement — et sur quel indicateur juger le résultat ?',
      'Comment distinguer « lire un écart officiel » et « essentialiser un groupe » — pour que le débat ne bascule ni dans le déni, ni dans la stigmatisation ?',
    ],
  },
  'surtout-immigration-de-travail': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« C\'est surtout de l\'immigration de travail » transforme un argument de pénurie de bras en description des flux.',
        'Il évite le classement des motifs publié par la DGEF.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Premiers titres 2024 : études puis famille dominent ; le motif économique est autour de 17 %.',
        '« On a besoin de bras » reste un autre débat, sectoriel.',
      ],
    },
    anglesMorts: [
      'Faut-il réorienter les admissions vers le motif économique — et dans quels métiers, avec quels seuils de salaire ou de langue ?',
      'Quelle part des titres étudiants ou familiaux bascule ensuite vers l\'emploi, et en combien de temps ?',
      'Comment articuler pénuries sectorielles (santé, BTP, hôtellerie) et capacité d\'intégration — sans confondre « besoin de bras » et « composition actuelle des premiers titres » ?',
    ],
  },
  'immigres-meme-taux-emploi': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« Même taux d\'emploi » traite l\'intégration économique comme déjà close.',
        'Il efface Maghreb / UE / hors UE, pourtant découpés dans la même table.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Enquête Emploi 2024 : écart net d\'emploi et de chômage entre immigrés et non-immigrés ; plus marqué pour certaines origines.',
        'La majorité des immigrés de 15-64 ans travaille. Les taux ne sont pas égaux.',
      ],
    },
    anglesMorts: [
      'D\'où vient l\'écart d\'emploi : diplôme, reconnaissance des qualifications, discrimination à l\'embauche, structure familiale, secteurs d\'insertion — quelle part mesurer en premier ?',
      'Quelles politiques d\'insertion (langue, validation des acquis, accompagnement) ont un effet documenté sur le taux d\'emploi des primo-arrivants ?',
      'Comment lire l\'écart des descendants (souvent plus jeunes) sans le confondre avec celui de la première génération ?',
    ],
  },
 
  'riches-impots': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les riches ne paient pas d\'impôts » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Sur l\'impôt sur le revenu, la phrase est contredite par la DGFiP. Pour les revenus 2024, les foyers du dernier décile de revenu fiscal de référence par part paient en moyenne 16 395 €, soit 15,6 % de leur revenu fiscal de référence.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Sur l\'impôt sur le revenu, la phrase est contredite par la DGFiP. Pour les revenus 2024, les foyers du dernier décile de revenu fiscal de référence par part paient en moyenne 16 395 €, soit 15,6 % de leur revenu fiscal de référence.',
        'La même publication écrit que ces foyers acquittent à eux seuls près des trois quarts de l\'impôt sur le revenu net, après réductions et crédits.',
        '« Les riches » n\'est pas une catégorie fiscale. Le chiffre ci-dessus décrit un dixième des foyers, pas une liste de patrimoines. Il décrit l\'impôt sur le revenu, pas la TVA ni les cotisations.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : l\'impôt sur le revenu n\'est pas l\'ensemble des prélèvements. La TVA, la taxe foncière et les cotisations sociales n\'ont pas la même répartition. Cette fiche ne la reconstitue pas. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : « Près des trois quarts » n\'est pas un 75,0 % publié dans le passage cité. Aucun graphique ne transforme cette formule en décimale. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : un foyer du dernier décile de RFR par part n\'est pas forcément un patrimoine élevé : le classement repose sur le revenu fiscal déclaré, rapporté aux parts. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Des revenus peuvent ne pas figurer dans l\'assiette, ou figurer dans un autre impôt. La DGFiP mesure ici l\'impôt déclaré et liquidé, pas l\'optimisation qui n\'entrerait pas dans le fichier. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'ecart-salarial': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les femmes gagnent 25 % de moins que les hommes à travail égal » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Un ordre de grandeur est détaché de son périmètre : on cite un pourcentage sans dire le dénominateur, l\'année, ni la définition, puis on le brandit comme preuve.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : L\'Insee publie trois écarts différents pour le secteur privé en 2024. Les ajouter, ou coller 25 % sur « à travail égal », change l\'objet mesuré.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'L\'Insee publie trois écarts différents pour le secteur privé en 2024. Les ajouter, ou coller 25 % sur « à travail égal », change l\'objet mesuré.',
        'Le revenu salarial, qui inclut le temps partiel et les périodes sans emploi, est inférieur de 21,8 % pour les femmes. À temps de travail identique, l\'écart de salaire net est de 14,0 %. Pour le même emploi dans le même établissement, il est de 3,6 %.',
        'L\'Insee écrit que ce 3,6 % n\'est pas, au sens strict, une mesure de discrimination : l\'expérience, l\'ancienneté et le diplôme ne sont pas neutralisés, et le calcul ne porte que sur les établissements où un homme et une femme occupent le même emploi.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : Le champ est le secteur privé. La fonction publique a d\'autres écarts, non détaillés dans cette fiche. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : « À travail égal » dans la phrase courante ne correspond à aucune des trois définitions tant qu\'on ne dit pas laquelle. Le 21,8 % n\'est pas un écart à travail égal. Le 3,6 % n\'est pas un écart de 25 %. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : le temps partiel peut être subi. L\'Insee le dit et ne publie pas, dans ces pages, la part subie qui expliquerait les 9,1 % de volume. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : La baisse de l\'écart EQTP entre 2024 (14,0 % dans le Focus, 13,0 % dans Insee Première sur la moyenne des salaires) tient aussi à des définitions de livraison. On cite ici chaque pourcentage avec sa publication, sans les fusionner. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'retraites-pauvres': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les retraités sont les plus pauvres » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : En 2024, en France métropolitaine, le taux de pauvreté des retraités est de 10,4 %. Celui de l\'ensemble de la population est de 15,4 %.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'En 2024, en France métropolitaine, le taux de pauvreté des retraités est de 10,4 %. Celui de l\'ensemble de la population est de 15,4 %.',
        'Plusieurs catégories ont un taux plus élevé : 36,1 % des chômeurs, 34,0 % des personnes en famille monoparentale, 37,6 % des autres inactifs, 22,4 % des enfants de moins de 18 ans.',
        'Le constat ne dit pas que la pauvreté des retraités est nulle. L\'Insee en compte 1,6 million sous le seuil. Il dit que « les plus pauvres », au sens du taux le plus haut, ne sont pas les retraités.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : un taux plus bas que la moyenne laisse 1,6 million de retraités sous le seuil. « Pas les plus pauvres » n\'est pas « pas pauvres ». Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Les personnes seules de 65 ans ou plus, quand la personne de référence a cet âge, ont un taux de 17,0 % en 2024, au-dessus de la moyenne. Le statut « retraité » et le ménage « personne âgée seule » ne se confondent pas. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : La baisse de 0,7 point en 2024 suit une période où le taux des retraités avait augmenté, à 11,1 % en 2023. Une année ne fixe pas une tendance. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : Le seuil de 1 337 € est un seuil statistique, pas un budget type publié par l\'Insee. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'nucleaire-marginal': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Le nucléaire est marginal dans l\'électricité française » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : En 2025, le nucléaire a produit 373,0 TWh en France métropolitaine, soit 68,1 % des 547,5 TWh produits.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'En 2025, le nucléaire a produit 373,0 TWh en France métropolitaine, soit 68,1 % des 547,5 TWh produits.',
        'RTE place ensuite l\'hydraulique (11,4 %), l\'éolien (9,1 %) et le solaire (6,0 %). Le gaz représente 3,0 %, le charbon 0,1 %.',
        'La production bas-carbone, nucléaire et renouvelable ensemble, atteint 521,1 TWh, soit 95,2 % du total. « Marginal » ne décrit pas la première filière.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : 68,1 % de l\'électricité n\'est pas 68,1 % de l\'énergie finale. Cette fiche ne convertit pas les deux. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : La production fossile restante, surtout le gaz, existe : 16,4 TWh. « Marginal » est faux pour le nucléaire ; « exclusif » serait faux aussi. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : les déchets et le démantèlement ne sont pas des TWh. Ils ne sont pas comptés dans la part de production. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Le SDES, dans les chiffres clés de l\'énergie 2026, retient une production nette d\'électricité de 559 TWh et le même ordre de grandeur nucléaire, 373 TWh. L\'écart de total avec les 547,5 TWh de RTE tient au périmètre (pompage, Corse, conventions). On ne moyenne pas les deux pourcentages. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'pays-le-plus-taxe': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « La France est le pays le plus taxé au monde » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Un ordre de grandeur est détaché de son périmètre : on cite un pourcentage sans dire le dénominateur, l\'année, ni la définition, puis on le brandit comme preuve.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : En 2024, le ratio impôts/PIB de la France est de 43,5 % selon l\'OCDE. C\'est le deuxième des 38 pays membres, derrière le Danemark (45,2 %) et devant l\'Autriche (43,4 %). La moyenne de l\'OCDE est de 34,1 %.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'En 2024, le ratio impôts/PIB de la France est de 43,5 % selon l\'OCDE. C\'est le deuxième des 38 pays membres, derrière le Danemark (45,2 %) et devant l\'Autriche (43,4 %). La moyenne de l\'OCDE est de 34,1 %.',
        'Le classement est celui de l\'OCDE, pas celui du monde. Les cotisations sociales obligatoires sont incluses dans le ratio.',
        '43,5 % du PIB n\'est pas le taux prélevé sur chaque salaire. C\'est le total des recettes rapporté à la production de l\'année.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : Les données 2024 sont provisoires. Le rang peut bouger lors de la révision, comme entre une estimation et les chiffres définitifs. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : le ratio ne mesure ni la progressivité, ni la fraude, ni le service reçu en retour. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Comparer des pays dont la protection sociale est publique ou privée sans le rappeler change le sens du classement. L\'OCDE le précise dans sa définition. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : cette fiche ne dit pas si 43,5 % est trop ou pas assez. Elle situe le chiffre et le rang publiés. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'plus-d-industrie': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « La France n\'a plus d\'industrie » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'L\'absolu (« aucun », « rien », « plus », « interdit », « ne peuvent pas ») sert d\'argument : une fois le mot posé, tout écart publié devient « exception », « biais », ou « sentiment », sans lire le tableau.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : En 2025, la valeur ajoutée de l\'industrie — manufacturière, extractive et autres — est de 358,5 milliards d\'euros, sur 2 664,9 milliards pour l\'ensemble des branches.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'En 2025, la valeur ajoutée de l\'industrie — manufacturière, extractive et autres — est de 358,5 milliards d\'euros, sur 2 664,9 milliards pour l\'ensemble des branches.',
        'Cela représente 13,5 % de la valeur ajoutée. La part est minoritaire. Elle n\'est pas nulle. « N\'a plus » est une phrase absolue, contredite par les comptes nationaux.',
        'Les services principalement marchands pèsent 1 536,8 milliards, soit 57,7 %. Dire que l\'économie est surtout tertiaire est compatible avec les comptes. Dire que l\'industrie a disparu ne l\'est pas.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : la valeur ajoutée n\'est pas l\'emploi industriel, ni la production brute, ni la part dans les exportations. Un emploi détruit dans une usine n\'est pas contredit par un total national encore élevé. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 2025 est provisoire, 2024 semi-définitif. Les comptes seront révisés. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : Le partage industrie / services dépend de la nomenclature. L\'Insee range l\'énergie dans le bloc industriel de ce tableau. Un autre découpage, limité au manufacturier, donnerait un pourcentage plus bas, toujours positif. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : Les pourcentages sont arrondis au dixième. Leur somme peut faire 100,1 ou 99,9. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'immigres-rapportent': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les immigrés rapportent plus qu\'ils ne coûtent » traite le groupe comme s\'il avait un seul solde. Un chiffre moyen suffit à clore la conversation.',
        'Le raccourci élargit une moyenne — ou une convention favorable — à une loi générale, sans demander qui est dans le dénominateur ni ce que publient les voisins par origine.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : le signe dépend de la colonne OCDE, et là où l\'origine est ventilée (Danemark FM, OCDE UE/hors UE), les tranches n\'ont pas le même solde.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est nuancé : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'OCDE, France, nés à l\'étranger, 2006-2018 : +1,02 % / +0,25 % / −0,85 % du PIB. Agrégat — pas une ligne Maghreb.',
        'Ce que publient les voisins : Danemark FM 2019, occidentaux +11 Md DKK vs non occidentaux −27 (MENAPT −24) ; Belgique BNB, 1re génération −1 224 € (UE) vs −2 506 € (hors UE) par rapport à la moyenne ; OCDE / Suède 25-54 ans, ratio 179 % / 109 %.',
        'Emploi France par aire (DGEF) : UE 68,5 %, Maghreb 58,1 % — proxy d\'hétérogénéité, pas un solde fiscal. L\'écart de recettes passe surtout par l\'emploi (OCDE, BNB).',
        'Ce n\'est pas une « race » : ce sont des origines / groupes de pays publiés. Coller Copenhague ou Bruxelles sur Paris serait un autre raccourci.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : la France doit-elle publier un solde fiscal net par aire d\'origine (comme le FM danois ou la BNB), ou l\'emploi / TeO suffisent-ils ? Ni le poncif ni le debunk ne tranchent la demande institutionnelle.',
      'Angle encore ouvert : d\'où vient l\'écart — motif d\'entrée, diplôme, discrimination, sélection ? Qui tire le solde ? C\'est sur ce point que le débat peut se déplacer.',
      'Angle encore ouvert : les chiffres danois, belges et le ratio suédois OCDE ne se transposent pas mécaniquement. Composition, prestations et règles d\'accès diffèrent.',
      'Angle encore ouvert : un solde C2 négatif ne signifie pas que le groupe « coûte la défense ». Emploi ≠ productivité « ethnique ».',
    ],
  },
  'insecurite-sentiment': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « L\'insécurité n\'est qu\'un sentiment » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'L\'absolu (« aucun », « rien », « plus », « interdit », « ne peuvent pas ») sert d\'argument : une fois le mot posé, tout écart publié devient « exception », « biais », ou « sentiment », sans lire le tableau.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Le sentiment d\'insécurité est mesuré. Les actes aussi. Les deux ne sont pas la même série, et aucun des deux n\'est nul.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Le sentiment d\'insécurité est mesuré. Les actes aussi. Les deux ne sont pas la même série, et aucun des deux n\'est nul.',
        'Insee, enquête Vécu et ressenti en matière de sécurité, édition 2024 : les questions de victimation portent sur 2023. 643 000 personnes de 18 ans ou plus déclarent des violences physiques (1,2 %), 325 000 des violences sexuelles physiques (0,6 %), 1 621 000 des violences sexuelles non physiques (3,1 %).',
        'SSMSI, bilan 2024, faits enregistrés par la police et la gendarmerie : 976 victimes d\'homicide (−2 %, première baisse depuis 2020) et 4 290 victimes de tentative d\'homicide (+7 %).',
        'Le même dispositif mesure le ressenti en 2024 : 15 % se disent souvent ou de temps en temps en insécurité à leur domicile, 22 % dans leur quartier ou village, 42 % dans les transports. 21 % ont déjà renoncé à sortir seuls.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : dire que le sentiment existe ne dit pas qu\'il est proportionné aux actes. Dire que les actes existent ne dit pas que le sentiment est une illusion. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : La victimation de l\'enquête VRS 2024 décrit 2023. Le sentiment décrit 2024. Les homicides enregistrés décrivent 2024. Trois calendriers, trois définitions. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : 976 homicides sont des victimes enregistrées, pas une enquête de victimation. Le champ géographique du bilan n\'est pas celui de l\'enquête. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Aucun de ces chiffres n\'est un taux par quartier, ni une cause, ni une comparaison avec un autre pays. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'attentats-islam': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les attentats n\'ont rien à voir avec l\'islam » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'L\'absolu (« aucun », « rien », « plus », « interdit », « ne peuvent pas ») sert d\'argument : une fois le mot posé, tout écart publié devient « exception », « biais », ou « sentiment », sans lire le tableau.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Europol classe une partie des attentats déclarés dans l\'Union européenne comme djihadistes, et une autre partie autrement. « Rien à voir » ne correspond pas à ce classement.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Europol classe une partie des attentats déclarés dans l\'Union européenne comme djihadistes, et une autre partie autrement. « Rien à voir » ne correspond pas à ce classement.',
        'TE-SAT 2025, année 2024 : 58 attentats (34 aboutis, 5 échoués, 19 déjoués), déclarés par 14 États. 24 sont djihadistes, 21 de gauche et anarchistes, 8 autres ou non précisés, 4 séparatistes, 1 de droite.',
        'La catégorie djihadiste est la plus meurtrière cette année-là : 5 personnes tuées, 18 blessées. Six attentats djihadistes aboutis : France 2, Allemagne 2, Irlande 1, Pays-Bas 1. Dix-huit déjoués.',
        'TE-SAT 2026, année 2025 : 45 attentats. 24 djihadistes, dont 9 aboutis. Cinq personnes tuées et 81 blessées dans cette catégorie. Cinq attentats sont classés de droite, 12 de gauche et anarchistes, 4 autres, aucun séparatiste vérifié.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : Une catégorie Europol « djihadiste » ne décrit pas les musulmans, ni l\'islam comme ensemble de croyants. La fiche ne fait pas ce glissement. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : abouti, échoué et déjoué sont additionnés par Europol dans le total des attentats. Un complot déjoué n\'est pas un attentat accompli. Les deux sont indiqués séparément. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Les États membres déclarent les faits. Un changement de qualification d\'une année à l\'autre peut déplacer un attentat de catégorie. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : les intitulés « droite », « gauche et anarchiste » et « séparatiste » sont ceux du rapport. Ils ne sont pas un commentaire sur des électeurs. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'dechets-nucleaires': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « On ne sait pas traiter les déchets nucléaires » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : En France, le combustible usé des réacteurs est retraité. L\'Andra et Orano décrivent le même partage : environ 96 % du contenu est de l\'uranium et du plutonium récupérables, 4 % sont des produits de fission et des actinides mineurs, coulés dans du verre.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'En France, le combustible usé des réacteurs est retraité. L\'Andra et Orano décrivent le même partage : environ 96 % du contenu est de l\'uranium et du plutonium récupérables, 4 % sont des produits de fission et des actinides mineurs, coulés dans du verre.',
        'Fin 2024, l\'inventaire national compte 4 717 m³ de déchets de haute activité. La part française des colis vitrifiés CSD-V issus de La Hague est de 3 956 m³.',
        'Ce volume n\'est pas celui de tous les déchets radioactifs. Les déchets de très faible activité et de faible ou moyenne activité à vie courte se comptent en centaines de milliers de mètres cubes. « Minuscule » ne décrit que la haute activité.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : Récupérer 96 % du contenu n\'efface pas les 4 %. Le verre de haute activité reste à gérer sur des durées très longues. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : l\'entreposage à La Hague n\'est pas un stockage géologique. Cigéo n\'est pas autorisé. Les premiers colis de haute activité n\'y sont pas attendus avant les années 2080 si le stockage est autorisé. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : le volume de haute activité ne dit rien de la radiotoxicité. Un petit volume peut être très radioactif. C\'est le cas de ces verres. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 96 % et 4 % décrivent le contenu du combustible traité, pas 96 % de tous les déchets radioactifs produits par la filière. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'nucleaire-recyclage-mensonge': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« Recyclage = mensonge / presque rien n\'est recyclé » part d\'une critique juste du marketing « 96 % ».',
        'Il fusionne pub trompeuse, mono-recyclage et retard Cigéo en un seul complot.',
        'En débat, il évite JDP (1 % effectif) et ASNR (MOX réel).',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'JDP 2022 : « 96 % recyclable » façon verre = trompeur.',
        'Andra : 96 % récupérable, 4 % vitrifiés. Recyclage industriel actuel = surtout Pu → MOX.',
        'Pas de boucle infinie ; URT surtout stock ; MOX usé pas retraité en routine.',
      ],
    },
    anglesMorts: [
      'Faut-il relancer massivement l\'URE / multi-recyclage, et à quel coût / risque prolifération ?',
      'Comment parler densification des piscines sans amalgamer avec « le recyclage est fake » ?',
    ],
  },
  'dechets-enterres': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Enterrer les déchets nucléaires irradie la planète » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Le sous-sol est déjà radioactif. Le bilan IRSN, toujours cité par l\'Andra et l\'ASNR, retient une exposition moyenne de 4,5 mSv par an en France métropolitaine, dont 2,9 mSv d\'origine naturelle.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Le sous-sol est déjà radioactif. Le bilan IRSN, toujours cité par l\'Andra et l\'ASNR, retient une exposition moyenne de 4,5 mSv par an en France métropolitaine, dont 2,9 mSv d\'origine naturelle.',
        'Un colis de haute activité émet fortement. Ce n\'est pas « aucune radiation sous terre ». Quelques mètres de roche suffisent à arrêter le rayonnement gamma direct. À la profondeur visée par Cigéo, de l\'ordre de 500 m d\'argile, ce rayonnement n\'atteint pas la surface.',
        'La sûreté étudiée porte sur l\'eau : quelques radionucléides solubles qui migreraient très lentement dans l\'argile. Ce n\'est pas un sol rendu radioactif par des rayons qui le traverseraient. Cigéo n\'est pas autorisé. Les doses citées par l\'Andra, de l\'ordre de 0,001 à 0,01 mSv par an selon le dossier, sont des calculs, pas des mesures d\'un site en service.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : Le colis émet. La roche empêche ce rayonnement direct d\'atteindre la surface. Les deux phrases sont vraies ensemble. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : cigéo n\'est pas autorisé. Aujourd\'hui les verres sont à La Hague, dans des puits ventilés, pas à 500 m sous terre. Les colis de moyenne activité à vie longue sont envisagés vers les années 2040, la haute activité vers les années 2080, si le stockage est autorisé. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 0,001 et 0,01 mSv par an ne sont pas des doses mesurées sur un site ouvert. Deux dossiers ne donnent pas le même ordre de grandeur. Un modèle peut être révisé. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : la radioactivité naturelle du granite ou du radon n\'est pas un argument pour dire que le déchet concentré est « rien ». La fiche ne fait pas cette équivalence. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Le volume des déchets de faible activité est grand. Cette fiche porte sur le rayonnement d\'un stockage profond de haute activité, pas sur l\'emprise de tous les centres de surface. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'reacteur-bombe': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Une centrale nucléaire peut exploser comme une bombe atomique » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Le combustible d\'un réacteur à eau sous pression est de l\'uranium enrichi à quelques pour cent en uranium 235. Une arme nucléaire utilise une matière et une géométrie prévues pour qu\'une réaction en chaîne diverge en une explosion.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Le combustible d\'un réacteur à eau sous pression est de l\'uranium enrichi à quelques pour cent en uranium 235. Une arme nucléaire utilise une matière et une géométrie prévues pour qu\'une réaction en chaîne diverge en une explosion.',
        'Un réacteur peut connaître une fusion du cœur, une explosion de vapeur ou un rejet radioactif. Ce n\'est pas une explosion atomique. L\'accident de Tchernobyl, en 1986, a été une excursion de puissance suivie d\'une explosion qui a détruit le bâtiment : pas une bombe.',
        'La phrase tombe sur la nature de l\'explosion. Elle ne dit rien de la gravité d\'un accident de réacteur, qui peut être majeure sans être une arme.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : Faux pour « comme une bombe » ne veut pas dire « un accident est anodin ». Fusion du cœur et rejets sont des risques réels, avec des conséquences sanitaires et territoriales. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : La fiche ne donne pas un pourcentage d\'enrichissement militaire : les ordres de grandeur suffisent, et les valeurs exactes dépendent de l\'arme. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : D\'autres filières que les réacteurs à eau existent dans le monde. La phrase vise les centrales électrogènes du type discuté en France. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'eolien-solaire-rien': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « L\'éolien et le solaire ne produisent rien » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'L\'absolu (« aucun », « rien », « plus », « interdit », « ne peuvent pas ») sert d\'argument : une fois le mot posé, tout écart publié devient « exception », « biais », ou « sentiment », sans lire le tableau.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : En 2025, l\'éolien a produit 49,6 TWh en France métropolitaine, soit 9,1 % des 547,5 TWh. Le solaire a produit 32,9 TWh, soit 6,0 %.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'En 2025, l\'éolien a produit 49,6 TWh en France métropolitaine, soit 9,1 % des 547,5 TWh. Le solaire a produit 32,9 TWh, soit 6,0 %.',
        'Ensemble, environ 15 % de l\'électricité de l\'année. Ce n\'est pas rien. Ce n\'est pas non plus la base du mix : le nucléaire est à 68,1 %, l\'hydraulique à 11,4 %.',
        'Une heure sans vent ni soleil ne produit pas la moyenne annuelle. La phrase « rien » tombe. La phrase « ils suffisent seuls » n\'est pas celle-ci.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : produire 15 % de l\'électricité de l\'année n\'est pas produire à la demande, ni couvrir une pointe d\'hiver sans vent. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : ce n\'est pas 15 % de toute l\'énergie : transports et chaleur sont en dehors. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : le périmètre SDES n\'est pas celui de RTE. On ne moyenne pas les deux totaux. Les parts citées sont celles de RTE. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'sortie-nucleaire-100': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Sortir du nucléaire pour faire 100 % de renouvelable, c\'est mieux » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Un ordre de grandeur est détaché de son périmètre : on cite un pourcentage sans dire le dénominateur, l\'année, ni la définition, puis on le brandit comme preuve.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : L\'Allemagne a arrêté ses derniers réacteurs le 15 avril 2023. En 2024, première année pleine sans nucléaire, le charbon représente encore environ 20 % de sa production d\'électricité, après 24 % en 2023. L\'éolien est la première source, à 28 %, le solaire à 15 %. Ce n\'est pas 100 % de renouvelable.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'L\'Allemagne a arrêté ses derniers réacteurs le 15 avril 2023. En 2024, première année pleine sans nucléaire, le charbon représente encore environ 20 % de sa production d\'électricité, après 24 % en 2023. L\'éolien est la première source, à 28 %, le solaire à 15 %. Ce n\'est pas 100 % de renouvelable.',
        'En France, en 2025, l\'électricité produite est à 95,2 % bas-carbone et à 19,6 gCO2eq/kWh. Le charbon pèse 0,1 %. Retirer une production déjà bas-carbone sans la remplacer par une autre production bas-carbone laisse la place au charbon, au gaz ou aux imports.',
        'RTE ne conclut pas qu\'un mix 100 % renouvelable est impossible. Dans Futurs énergétiques 2050, ce scénario est compatible avec la neutralité carbone sous des conditions que RTE juge très lourdes, et plus coûteux, dans le cas central, que des scénarios qui gardent un parc nucléaire d\'au moins 40 GW.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : la baisse de la part du charbon allemand est réelle. Cette fiche ne dit pas que les renouvelables allemands n\'ont servi à rien, ni que le charbon a augmenté après 2023. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : « Mieux » peut viser le prix, l\'occupation des sols, l\'indépendance ou les déchets. La comparaison ici est le carbone de l\'électricité et le coût complet des scénarios RTE. Elle ne tranche pas les autres critères. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : l\'électricité n\'est pas toute l\'énergie. Le chauffage et les transports restent largement fossiles des deux côtés du Rhin. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 19,6 g est une moyenne annuelle 2025. RTE signale des heures plus hautes. L\'année 2022, marquée par les arrêts de réacteurs, n\'avait pas cette intensité. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : les scénarios de 2021 ne sont pas une prévision. Leurs coûts peuvent bouger avec le financement, l\'éolien en mer et les gaz verts. L\'avantage du nucléaire neuf disparaît dans certaines variantes que RTE publie lui-même. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : ne pas lire 19,6 g français et une intensité allemande ancienne dans la même phrase. Cette fiche ne publie pas un nombre de grammes allemands qu\'elle n\'a pas repris d\'une série primaire de la même année. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'foret-disparait': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « La forêt française disparaît » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : L\'IGN compte 17,6 millions d\'hectares de forêt en France métropolitaine. La surface augmente d\'environ 90 000 hectares par an, et d\'environ 900 000 hectares en dix ans.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'L\'IGN compte 17,6 millions d\'hectares de forêt en France métropolitaine. La surface augmente d\'environ 90 000 hectares par an, et d\'environ 900 000 hectares en dix ans.',
        'Elle est proche du double de celle du début du XXe siècle. « Disparaît » et « recule » ne décrivent pas cette série.',
        'La santé des arbres est une autre série : l\'IGN indique que la mortalité a doublé en dix ans. Une forêt plus étendue peut être une forêt plus fragile.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : la surface boisée n\'est pas le puits de carbone, ni la biodiversité, ni la qualité des peuplements. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : une plantation qui remplace une forêt ancienne n\'est pas « la même forêt ». L\'IGN mesure des hectares et l\'état des arbres, pas un jugement sur le paysage. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 17,5 et 17,6 millions d\'hectares sont deux arrondis de publications IGN. On ne les oppose pas. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'patrimoine-1-pourcent': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les 1 % détiennent 99 % du patrimoine » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Un ordre de grandeur est détaché de son périmètre : on cite un pourcentage sans dire le dénominateur, l\'année, ni la définition, puis on le brandit comme preuve.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Au début 2024, en France hors Mayotte, le 1 % des ménages les plus fortunés détient 15,4 % du patrimoine brut. Les 10 % en détiennent 47,9 %. Les 50 % en détiennent 92,8 %.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Au début 2024, en France hors Mayotte, le 1 % des ménages les plus fortunés détient 15,4 % du patrimoine brut. Les 10 % en détiennent 47,9 %. Les 50 % en détiennent 92,8 %.',
        'La concentration est réelle : la moitié des ménages possède moins de 8 % du patrimoine brut. Elle n\'est pas de 99 % pour le seul 1 % du haut.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : le patrimoine brut n\'est pas le patrimoine net de dettes, ni le revenu, ni l\'héritage d\'une année. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Le haut de la distribution est difficile à mesurer. L\'Insee le dit. Une révision de méthode peut bouger 15,4 %. Elle ne le transforme pas en 99 %. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : mayotte est hors champ. Le logement ordinaire aussi : les personnes en communauté ne sont pas dans cette série. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'rsa-smic': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Le RSA rapporte plus que le SMIC » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Pour une personne seule, le RSA est de 651,69 € au 1er avril 2026. S\'il y a une aide au logement, ou pas de charge de logement, le forfait logement en retire 78,20 €, soit 573,49 €. La prime de Noël 2025 ajoute 152,45 € une fois l\'an, soit 12,70 € par mois. Le total lissé est d\'environ 586 €.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Pour une personne seule, le RSA est de 651,69 € au 1er avril 2026. S\'il y a une aide au logement, ou pas de charge de logement, le forfait logement en retire 78,20 €, soit 573,49 €. La prime de Noël 2025 ajoute 152,45 € une fois l\'an, soit 12,70 € par mois. Le total lissé est d\'environ 586 €.',
        'Le SMIC net indicatif pour 35 heures est de 1 477,93 € au 1er juin 2026. La prime d\'activité s\'y ajoute. Avec la formule publiée par Service-public, le revenu professionnel pris égal à ce net, une bonification proportionnelle et le forfait logement d\'une personne, le cas-type donne 154,28 € de prime, soit environ 1 632 € au total.',
        'Avec un enfant, les deux barèmes montent. L\'écart mensuel reste d\'environ 1 000 € dans les cas-types ci-dessous. L\'allocation de rentrée scolaire et les allocations familiales ne sont pas une rente du seul RSA : la première est ouverte sous un plafond que le SMIC ne dépasse pas, les secondes réduisent le RSA puisqu\'elles comptent dans ses ressources.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : 154,28 €, 396,82 €, 532,24 € et 591,16 € sont des cas-types de la formule de Service-public, pas des notifications de la CAF. Le revenu professionnel est posé égal au net indicatif de 1 477,93 €. Si le montant net social du bulletin diffère, la prime diffère. La bonification est posée proportionnelle entre 726,29 € et 1 698,78 €. Service-public la dit croissante entre ces bornes, et constante au-dessus. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : l\'aide personnalisée au logement n\'est pas dans ces totaux. À loyer égal, le foyer au RSA en reçoit davantage. Le montant dépend du loyer, de la zone et de la composition. Cette fiche ne choisit pas un loyer. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : la majoration parent isolé n\'est pas le droit permanent de tout parent seul. Passé les trois ans du plus jeune, ou les douze mois après une séparation, le barème redescend. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Un foyer isolé avec plusieurs enfants a un barème de RSA plus haut. Cette fiche ne le pose pas en face d\'un seul SMIC pour conclure qu\'un salaire est inutile : le même foyer, s\'il a ce SMIC, ouvre aussi une prime d\'activité plus haute. Les deux colonnes du graphique montent ensemble. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : le SMIC net est indicatif. Le prélèvement à la source, une mutuelle d\'entreprise et des tickets-restaurant changent le net à payer. Ils ne sont pas simulés. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'licenciement-interdit': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « On ne peut pas licencier en France » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'L\'absolu (« aucun », « rien », « plus », « interdit », « ne peuvent pas ») sert d\'argument : une fois le mot posé, tout écart publié devient « exception », « biais », ou « sentiment », sans lire le tableau.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Le code du travail organise le licenciement pour motif personnel, qui doit reposer sur une cause réelle et sérieuse, et le licenciement économique.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Le code du travail organise le licenciement pour motif personnel, qui doit reposer sur une cause réelle et sérieuse, et le licenciement économique.',
        'La rupture conventionnelle est un troisième mode de fin de contrat à durée indéterminée, homologué, distinct du licenciement.',
        'Des délais, un entretien, une motivation et, dans certains cas, un plan de sauvegarde de l\'emploi rendent l\'acte plus long que dans d\'autres droits. Ils ne le suppriment pas.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : cette fiche ne dit pas que licencier est facile, rapide ou peu coûteux. Elle dit que « impossible » et « interdit » sont faux. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Les salariés protégés, les seuils d\'un plan social et les conventions d\'entreprise ajoutent des règles. Ces règles sont des conditions, pas une interdiction de principe. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : aucun chiffre de cette fiche ne mesure le nombre de licenciements jugés sans cause réelle et sérieuse. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'heures-sup-interdites': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les heures supplémentaires sont interdites depuis les 35 heures » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'L\'absolu (« aucun », « rien », « plus », « interdit », « ne peuvent pas ») sert d\'argument : une fois le mot posé, tout écart publié devient « exception », « biais », ou « sentiment », sans lire le tableau.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : La durée légale est de 35 heures par semaine. Les heures faites au-delà, à la demande de l\'employeur, sont des heures supplémentaires. Elles ne sont pas interdites.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'La durée légale est de 35 heures par semaine. Les heures faites au-delà, à la demande de l\'employeur, sont des heures supplémentaires. Elles ne sont pas interdites.',
        'Sans accord, la majoration est de 25 % pour les huit premières heures, puis de 50 %. Un accord d\'entreprise ou de branche peut prévoir un autre taux, au minimum 10 %.',
        '35 heures est un seuil de déclenchement et de majoration, pas un plafond pénal qui interdirait de travailler davantage.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : Le salarié ne décide pas seul de faire des heures supplémentaires rémunérées. C\'est l\'employeur qui les demande, dans la limite des durées maximales. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : Des forfaits en jours, dans les conditions légales, comptent autrement que l\'heure. Cette fiche porte sur la durée hebdomadaire de droit commun. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : une majoration légale n\'est pas le taux réellement payé dans chaque entreprise : l\'accord peut être à 10 %, et des heures peuvent être non déclarées. Le non-paiement est une infraction, pas la règle écrite. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'succession-60': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « On paie 60 % de droits de succession dès le premier euro » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Un ordre de grandeur est détaché de son périmètre : on cite un pourcentage sans dire le dénominateur, l\'année, ni la définition, puis on le brandit comme preuve.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : En ligne directe, chaque enfant bénéficie d\'un abattement de 100 000 € sur la part reçue de chaque parent. En dessous, il n\'y a pas de droits. Au-dessus, le barème est progressif. Le taux le plus haut, 45 %, ne s\'applique qu\'à la fraction supérieure à 1 805 677 € de part taxable, après abattement.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'En ligne directe, chaque enfant bénéficie d\'un abattement de 100 000 € sur la part reçue de chaque parent. En dessous, il n\'y a pas de droits. Au-dessus, le barème est progressif. Le taux le plus haut, 45 %, ne s\'applique qu\'à la fraction supérieure à 1 805 677 € de part taxable, après abattement.',
        'Le taux de 60 % existe. Il s\'applique aux parents au-delà du 4e degré et aux personnes non parentes, après un abattement de 1 594 €. Ce n\'est pas le barème des enfants.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : Au-delà de 100 000 €, des droits sont dus. Ils commencent à 5 % sur la première tranche taxable, pas à zéro pour toujours. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : L\'abattement peut avoir été entamé par des donations de moins de quinze ans. « Dès le premier euro » redevient faux : ce sont les euros au-delà du reliquat d\'abattement. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : Assurance-vie et autres régimes particuliers ont leurs propres seuils. Cette fiche porte sur le barème des successions en ligne directe, pas sur tous les transferts. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : 45 % est un taux marginal, pas un taux moyen sur toute la succession. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'universite-etats-unis': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « L\'université française coûte aussi cher qu\'aux États-Unis » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Pour l\'année 2026-2027, les droits d\'inscription nationaux dans une université publique sont de 178 € en licence, 255 € en master et 398 € en doctorat.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Pour l\'année 2026-2027, les droits d\'inscription nationaux dans une université publique sont de 178 € en licence, 255 € en master et 398 € en doctorat.',
        'Ces montants ne sont pas une année d\'université américaine. La fiche ne choisit pas un campus des États-Unis pour le prouver : 178 € ne sont pas le prix dont parle la phrase.',
        'Le logement, la vie quotidienne et certaines écoles ne sont pas dans ces 178 €. Des étudiants extracommunautaires, à la première inscription, peuvent relever de droits différenciés beaucoup plus hauts.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : les droits d\'inscription ne sont pas le coût de la vie étudiante. Le loyer peut dépasser largement 178 € par mois. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Les étudiants extracommunautaires qui s\'inscrivent pour la première fois dans une formation concernée peuvent payer des droits différenciés, de plusieurs milliers d\'euros. La phrase sur « l\'université française » au taux national ne les décrit pas, et cette fiche ne les fait pas disparaître. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : les établissements privés ne sont pas au tarif de 178 €. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'pisa-derniere': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « La France est dernière au classement PISA » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Un ordre de grandeur est détaché de son périmètre : on cite un pourcentage sans dire le dénominateur, l\'année, ni la définition, puis on le brandit comme preuve.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : En mathématiques, PISA 2022 donne 474 points à la France. La moyenne des pays de l\'OCDE est de 472.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'En mathématiques, PISA 2022 donne 474 points à la France. La moyenne des pays de l\'OCDE est de 472.',
        'Compte tenu des intervalles de confiance, la note pays de l\'OCDE place la France dans une fourchette d\'environ la 15e à la 29e position parmi les pays de l\'OCDE. Ce n\'est pas la dernière.',
        'Être dans la moyenne n\'est pas être en tête. Le score français a baissé d\'une vingtaine de points depuis 2018. La phrase « dernière » tombe. La phrase « rien à signaler » tomberait aussi.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : pISA mesure des compétences d\'élèves de 15 ans sur un test standardisé. Ce n\'est pas le bac, ni le budget de l\'éducation, ni la valeur des enseignants. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : la France n\'est pas en tête. Les écarts selon le milieu social y sont larges. La note pays le signale. Cette fiche ne les transforme pas en « dernière place ». Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : le rang mondial et le rang OCDE ne sont pas le même dénominateur. « Dernière au monde » serait encore plus faux. La phrase courante vise le classement dont on parle, celui de l\'OCDE. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'francais-travaillent-moins': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les Français sont ceux qui travaillent le moins au monde » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Un ordre de grandeur est détaché de son périmètre : on cite un pourcentage sans dire le dénominateur, l\'année, ni la définition, puis on le brandit comme preuve.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Dans la série OCDE des heures annuelles par personne ayant un emploi, la France est autour de 1 513 heures en 2024. L\'Allemagne est autour de 1 345 heures. La France n\'est pas le dernier pays de cette série.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Dans la série OCDE des heures annuelles par personne ayant un emploi, la France est autour de 1 513 heures en 2024. L\'Allemagne est autour de 1 345 heures. La France n\'est pas le dernier pays de cette série.',
        'L\'OCDE prévient que les écarts de méthode rendent les comparaisons de niveau fragiles. Elles servent mieux à regarder l\'évolution d\'un pays. L\'ordre de grandeur, lui, suffit à écarter « le moins au monde ».',
        'Les heures par habitant, elles, sont plus basses lorsque moins de personnes travaillent. Ce n\'est pas la même phrase. Cette fiche ne mélange pas les deux.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : heures par emploi et heures par habitant ne se contredisent pas. Si moins de personnes sont en emploi, chaque habitant travaille moins d\'heures en moyenne même lorsque ceux qui travaillent ne sont pas les derniers. Cette fiche ne publie pas un nombre d\'heures par habitant. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Congés, temps partiel et indépendants entrent dans la série selon des conventions nationales. C\'est précisément la raison de l\'avertissement de l\'OCDE. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : « Au monde » inclut des pays hors OCDE, dont la durée n\'est pas dans ce tableau. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'jeune-sur-quatre': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Un jeune sur quatre est au chômage » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Un ordre de grandeur est détaché de son périmètre : on cite un pourcentage sans dire le dénominateur, l\'année, ni la définition, puis on le brandit comme preuve.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : En moyenne en 2025, le taux de chômage des 15-24 ans est de 19,8 % des actifs de cet âge, soit 678 000 personnes. Un actif sur cinq, pas un jeune sur quatre.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'En moyenne en 2025, le taux de chômage des 15-24 ans est de 19,8 % des actifs de cet âge, soit 678 000 personnes. Un actif sur cinq, pas un jeune sur quatre.',
        'Rapporté à tous les jeunes de 15 à 24 ans, chômeurs compris ou non dans la population active, la part au chômage est de 8,5 %. Les lycéens et étudiants qui ne cherchent pas d\'emploi ne sont pas dans le dénominateur du taux.',
        'Le halo autour du chômage représente 7,4 % de la classe d\'âge. Chômage et halo ensemble : 15,9 % des 15-24 ans souhaitent travailler sans tous entrer dans le chômage au sens du BIT. Ce n\'est toujours pas un sur quatre.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : 19,8 % des actifs jeunes est un taux élevé. Cette fiche ne le transforme pas en bonne nouvelle. Elle dit que « un sur quatre » n\'est pas la mesure. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : le halo, 7,4 %, compte des jeunes qui souhaitent travailler sans remplir tous les critères du chômage BIT. Les additionner aux 8,5 % est légitime pour dire « veulent travailler ». Le total, 15,9 %, n\'est pas 25 %. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : un trimestre n\'est pas l\'année. 21,5 % au quatrième trimestre 2025 ne remplace pas la moyenne annuelle de 19,8 %. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'delinquance-cachee': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les chiffres de la délinquance sont cachés » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Le Service statistique ministériel de la sécurité intérieure publie le bilan annuel « Insécurité et délinquance », département par département, et le communiqué qui l\'accompagne.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Le Service statistique ministériel de la sécurité intérieure publie le bilan annuel « Insécurité et délinquance », département par département, et le communiqué qui l\'accompagne.',
        'L\'enquête Vécu et ressenti en matière de sécurité est publique aussi. Elle mesure ce que les personnes déclarent, y compris des faits non portés à la police.',
        'Une partie des infractions n\'est ni plainte ni enregistrée. C\'est un biais connu, discuté dans ces publications. Ce n\'est pas une série tenue secrète.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : tous les tableaux ne sont pas dans le communiqué de presse. Le détail est dans le bilan et dans les bases mises en ligne. « Pas dans un tweet » n\'est pas « caché ». Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : la sous-déclaration existe, surtout pour certaines violences. La dire, c\'est lire l\'enquête. Ce n\'est pas accuser une série publiée d\'être secrète. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Cette fiche ne reprend pas les parts de mis en cause selon la nationalité. Elles sont dans une autre fiche, avec leurs limites. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'total-profits-france': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Total fait ses profits en France, l\'État devrait tout prendre » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Le mot de choix (« il faut », « suffit », « devrait », « forcément ») est traité comme un résultat de mesure. On glisse d\'un constat partiel à une prescription, comme si le tableau votait.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : En 2024, TotalEnergies publie un résultat net de 15,8 milliards de dollars, soit 14,6 milliards d\'euros, et un résultat net ajusté de 18,3 milliards de dollars. C\'est le groupe, pas la France.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'En 2024, TotalEnergies publie un résultat net de 15,8 milliards de dollars, soit 14,6 milliards d\'euros, et un résultat net ajusté de 18,3 milliards de dollars. C\'est le groupe, pas la France.',
        'Le plafond de 1,99 € le litre d\'essence et de gazole, dans les stations de la marque, est un engagement commercial annoncé pour toute l\'année 2024. C\'est un prix maximum, pas un gel de toutes les marges du groupe.',
        'La société française TotalEnergies Marketing Services perd de l\'exploitation en 2024 (−286,7 millions d\'euros) et dégage un bénéfice net (+598,2 millions), tiré par les dividendes de ses participations. « Aucun bénéfice en France » et « l\'État prend tout » ne décrivent ni ce périmètre, ni le groupe.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : « Il devrait payer » est un choix de politique fiscale. Cette fiche ne dit pas quel taux serait juste. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : les comptes de Marketing Services ne sont pas le résultat de toutes les sociétés françaises du groupe. Le raffinage, l\'électricité et le gaz sont d\'autres périmètres. Le communiqué de 2024 rappelle que les raffineries françaises ont été fortement déficitaires jusqu\'en 2021. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : le plafond cité vaut pour 2024. Cette fiche ne dit pas s\'il a été prolongé ensuite. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 320 millions et 2 milliards sont des montants déclarés par l\'entreprise pour 2023. Ils mélangent, dans le second, l\'impôt sur les bénéfices et des cotisations. On ne les soustrait pas du résultat net mondial de 2024. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : environ 60 % est l\'ordre de grandeur du ministère pour le prix à la pompe. Ce n\'est pas le taux de l\'impôt sur les sociétés. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 49,3 milliards de dollars sont des ventes externes comptées en France en 2024. Une partie est de l\'accise reversée. Ce n\'est pas un bénéfice, et on ne le divise pas par le résultat mondial pour en fabriquer un. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'equateur-annule-dette': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « L\'Équateur a annulé sa dette, la France peut faire pareil » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : L\'épisode cité pour cette phrase est équatorien, pas une annulation générale en Amérique latine. En 2008, l\'Équateur cesse de payer 3,2 milliards de dollars d\'obligations arrivant en 2012 et en 2030. En 2009, il en rachète 91 % à 35 cents pour un dollar. Les créanciers qui vendent sont payés. La créance n\'est pas déclarée inexistante.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'L\'épisode cité pour cette phrase est équatorien, pas une annulation générale en Amérique latine. En 2008, l\'Équateur cesse de payer 3,2 milliards de dollars d\'obligations arrivant en 2012 et en 2030. En 2009, il en rachète 91 % à 35 cents pour un dollar. Les créanciers qui vendent sont payés. La créance n\'est pas déclarée inexistante.',
        'Le même pays réemprunte. Le FMI écrit qu\'il retrouve l\'accès au marché en 2014. En 2020, il échange environ 17,4 milliards de dollars d\'obligations contre de nouveaux titres. L\'évaluation du FMI publiée en 2023 constate que cet accès au marché n\'est pas rétabli.',
        'En France, au 31 octobre 2026, l\'encours de la dette négociable de l\'État est de 2 921 milliards d\'euros. L\'article 123 du traité interdit à la Banque de France et à la BCE d\'accorder un crédit à l\'État ou d\'acheter sa dette directement auprès de lui. Il n\'écrit pas qu\'un défaut est juridiquement impossible. Un défaut n\'efface pas le stock : il cesse de le payer.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : Le Venezuela est parfois mis à la place de l\'Équateur. En 2007, Caracas annonce avoir payé ce qui restait dû à la Banque mondiale, et ne plus rien devoir au FMI : c\'est un remboursement. À partir de 2017, le pays cesse des paiements d\'obligations. En octobre 2025, un juge de New York condamne la compagnie pétrolière publique à verser 2,86 milliards de dollars à des porteurs. La créance est jugée, pas annulée. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : 35 cents et 91 % portent sur les obligations 2012 et 2030, pas sur toute la dette publique équatorienne. 17,4 milliards de dollars portent sur l\'échange obligataire de 2020, pas sur les prêts bilatéraux. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : 2 921 milliards d\'euros sont la dette négociable de l\'État au 31 octobre 2026. 2 851 milliards, dans la statistique de la Banque de France, sont l\'encours brut des titres de dette de l\'État au 30 juin 2026, non consolidé. Ce ne sont pas deux mesures du même objet au même jour. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 58,4 % sont la part des non-résidents dans les titres de dette de long terme des administrations publiques, pas dans chaque OAT. Cette fiche ne répartit pas le solde résident entre assureurs, banques et Banque de France. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : cette fiche ne dit pas si un défaut serait souhaitable. Elle dit ce que l\'Équateur a fait, et quelle porte l\'article 123 ferme. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'plafonnement-loyers': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Si tout est trop cher, il suffit de plafonner les loyers » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Le mot de choix (« il faut », « suffit », « devrait », « forcément ») est traité comme un résultat de mesure. On glisse d\'un constat partiel à une prescription, comme si le tableau votait.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : La phrase traite le plafond comme la réponse à des loyers trop chers. Les études d\'un plafond dur mesurent autre chose : le loyer des logements couverts baisse, et la quantité de logements proposés à la location se réduit.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'La phrase traite le plafond comme la réponse à des loyers trop chers. Les études d\'un plafond dur mesurent autre chose : le loyer des logements couverts baisse, et la quantité de logements proposés à la location se réduit.',
        'En 1992, l\'American Economic Review publie un sondage d\'économistes. La phrase « un plafond de loyers réduit la quantité et la qualité des logements disponibles » recueille le plus fort accord des quarante questions : 93,5 %, avec ou sans réserves. À San Francisco, une extension du contrôle en 1994 réduit de 15 % l\'offre locative des immeubles concernés. Les locataires déjà en place bougent moins. Les loyers de marché, ensuite, ont de fortes chances d\'avoir augmenté.',
        'Le dispositif français n\'est pas ce gel. Dans les communes dotées d\'un arrêté, le loyer de base d\'un nouveau bail ne peut pas dépasser le loyer de référence majoré, fixé à 20 % au-dessus du loyer médian observé. Un complément de loyer reste possible. Le Sénat rappelle que l\'expérimentation court jusqu\'au 23 novembre 2026, et résume un rapport d\'évaluation par des effets ambivalents.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : 93,5 % portent sur une phrase de 1990, posée à des économistes américains, publiée en 1992. Ce n\'est pas un vote des économistes français en 2026, ni une mesure des loyers parisiens. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : −15 % et −20 % sont ceux de San Francisco après 1994. Les loyers annoncés en baisse et l\'offre en baisse sont ceux de Berlin en 2020-2021. Les deux études sont étrangères. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : L\'arrêt allemand du 25 mars 2021 annule le gel pour une raison de compétence, pas pour une raison d\'effet économique. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : Le loyer de référence majoré laisse passer les loyers jusqu\'à 20 % au-dessus de la médiane, et un complément au-delà. Il ne gèle pas le bail en cours qui n\'est ni renouvelé ni reloué. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : « Trop cher » n\'est pas une mesure. Cette fiche ne dit pas quel loyer serait le bon. Elle dit ce qu\'un plafond change, et ce qu\'il ne remplace pas. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'manifestations-violence': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les manifestations nécessitent la violence » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Le mot de choix (« il faut », « suffit », « devrait », « forcément ») est traité comme un résultat de mesure. On glisse d\'un constat partiel à une prescription, comme si le tableau votait.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Sur la voie publique, une manifestation se déclare à la mairie ou à la préfecture, entre 3 et 15 jours francs avant la date. Le dossier décrit l\'objet, le lieu, l\'horaire, l\'itinéraire et les dispositifs de sécurité. L\'autorité vérifie la sécurité des personnes et des biens, et la remise en état de la voie publique.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Sur la voie publique, une manifestation se déclare à la mairie ou à la préfecture, entre 3 et 15 jours francs avant la date. Le dossier décrit l\'objet, le lieu, l\'horaire, l\'itinéraire et les dispositifs de sécurité. L\'autorité vérifie la sécurité des personnes et des biens, et la remise en état de la voie publique.',
        'Le maire ou le préfet peut interdire la manifestation si elle est de nature à troubler l\'ordre public. Il peut aussi interdire, autour de l\'événement, le port d\'objets pouvant constituer une arme. Organiser sans déclaration, ou une manifestation interdite, est puni. Rien, dans cette procédure, n\'exige une casse, un vol ou une violence.',
        'Des violences ont lieu. Au printemps 2023, une commission d\'enquête a recensé 73 manifestations émaillées de violences, et le ministère de l\'Intérieur a communiqué des blessés et des dégradations. Cela décrit des faits. Cela n\'en fait pas la condition pour défiler.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : cette fiche ne dit pas que toute revendication a été obtenue sans violence, ni le contraire. Elle n\'a pas de série qui compterait les lois votées d\'un côté et les émeutes de l\'autre. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 73 manifestations et les blessés de 2023 sont le bilan d\'une période, repris par Vie publique. Ce n\'est pas le total de toutes les manifestations déclarées en France cette année-là. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : une décision publique peut être annoncée pendant un mouvement où il y a eu des violences. La concomitance n\'est pas, ici, une mesure de la cause. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Les vols, les violences et les dégradations restent des infractions quand ils sont commis dans un cortège. Cette fiche n\'en recopie pas chaque article. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'baisser-impots-riches': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Enlever les taxes, ça ne profite qu\'aux riches » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : « Les taxes » mêlent des impôts qui n\'ont pas la même répartition. L\'impôt sur le revenu est concentré. La TVA ne l\'est pas de la même façon.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        '« Les taxes » mêlent des impôts qui n\'ont pas la même répartition. L\'impôt sur le revenu est concentré. La TVA ne l\'est pas de la même façon.',
        'Pour les revenus 2024, la DGFiP écrit que les foyers du dernier décile de revenu fiscal de référence se sont acquittés d\'un impôt moyen de 16 395 €, et qu\'ils paient à eux seuls près des trois quarts de l\'impôt sur le revenu. 47,2 % des foyers paient un impôt net. Retirer cet impôt rend surtout des euros à ceux qui le paient.',
        'L\'Insee, dans une analyse sur une hausse de TVA, rappelle que les 10 % des personnes les plus modestes consacrent 12 % de leur revenu disponible à cette taxe, contre 5 % pour les 10 % les plus aisées. Une baisse de TVA ne rend donc pas « que » aux plus aisés. Elle allège une taxe qui pèse davantage, en part de revenu, en bas de l\'échelle.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : « Près des trois quarts » est la formule de la DGFiP. Cette fiche ne la remplace pas par un 74 % lu ailleurs. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : 12 % et 5 % datent de l\'étude citée en 2015, reprise par l\'Insee. Ce n\'est pas une répartition de la TVA de 2026. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 92 milliards d\'euros d\'impôt sur le revenu 2024 sont une estimation provisoire, arrêtée avant le 15 septembre 2025. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : la CSG, la TICPE, la taxe foncière et les cotisations ne sont pas dans ces deux chiffres. « Enlever les taxes » sans dire lesquelles dépasse ce que ces publications mesurent. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Un gain en euros et un gain en part du revenu ne racontent pas la même chose. L\'impôt sur le revenu concentre les euros. La TVA pèse plus lourd, en part de revenu, en bas. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'voile-pas-religieux': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Le voile n\'est pas une expression religieuse de l\'islam » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : La loi du 15 mars 2004 interdit, dans les écoles, collèges et lycées publics, les signes ou tenues par lesquels les élèves manifestent ostensiblement une appartenance religieuse.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'La loi du 15 mars 2004 interdit, dans les écoles, collèges et lycées publics, les signes ou tenues par lesquels les élèves manifestent ostensiblement une appartenance religieuse.',
        'Le Conseil d\'État, le 27 septembre 2024, relit cette loi. Il distingue les signes dont le port, par lui-même, manifeste cette appartenance, et il nomme parmi eux un voile ou un foulard islamique, au même titre qu\'une kippa ou une grande croix. Dire que le voile n\'est pas une expression religieuse contredit ce classement.',
        'Ce classement ne dit pas que chaque femme musulmane est obligée de le porter, ni que tout tissu sur une tête est un signe. L\'obligation religieuse, son étendue et les désaccords entre croyants sont une autre phrase.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : le Conseil d\'État classe un signe. Il ne dit pas que toute femme musulmane doit le porter, ni que celles qui ne le portent pas sortent de leur religion. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Un tissu peut être porté sans motif religieux. La loi vise la manifestation ostensible d\'une appartenance, et le juge dit que le voile islamique, lui, la manifeste par son port même. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : les désaccords sur les versets, sur le visage, les mains ou le nom du vêtement ne sont pas tranchés ici. Cette fiche n\'ajoute pas une théologie au classement juridique. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : la loi de 2004 vise les écoles, collèges et lycées publics. Elle n\'est pas, à elle seule, la règle de la rue, du travail ou de l\'université. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'arn-modifie-adn': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les vaccins à ARN modifient l\'ADN » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : L\'Inserm répond à la phrase sur les vaccins à ARN contre le coronavirus. L\'ARN injecté entre dans le cytoplasme des cellules, pas dans le noyau. L\'ADN est dans le noyau. L\'Inserm écrit qu\'il n\'a aucun risque de transformer le génome ni d\'être transmis à la descendance.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'L\'Inserm répond à la phrase sur les vaccins à ARN contre le coronavirus. L\'ARN injecté entre dans le cytoplasme des cellules, pas dans le noyau. L\'ADN est dans le noyau. L\'Inserm écrit qu\'il n\'a aucun risque de transformer le génome ni d\'être transmis à la descendance.',
        'Le portail européen d\'information sur la vaccination écrit qu\'aucun vaccin ne modifie ni n\'interagit avec l\'ADN humain, et que l\'ARN messager n\'entre pas dans le noyau. Il est dégradé ensuite.',
        'Cette réponse porte sur la modification de l\'ADN. Elle ne dit pas que ces vaccins sont sans effet indésirable. C\'est une autre phrase, que ces deux pages ne soldent pas.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : ces deux pages répondent à la modification du génome. Elles ne sont pas un bilan des effets indésirables notifiés après vaccination. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : une expérience sur des cellules en culture n\'est pas, dans ces textes, une modification mesurée de l\'ADN des personnes vaccinées. Cette fiche ne la transforme pas en ce résultat. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : L\'Inserm parle des vaccins à ARN contre le coronavirus décrits sur sa page. La fiche ne l\'étend pas à toute molécule d\'ARN utilisée en recherche. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'bio-sans-pesticides': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Le bio, c\'est sans pesticides » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : L\'agriculture biologique est encadrée, dans toute l\'Union européenne, par le règlement 2018/848. L\'INAO, en France, explique ce cadre.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'L\'agriculture biologique est encadrée, dans toute l\'Union européenne, par le règlement 2018/848. L\'INAO, en France, explique ce cadre.',
        'Les produits de protection des cultures ne sont pas eux-mêmes certifiés biologiques. Les substances actives autorisées dans les produits utilisables en agriculture biologique sont listées à l\'annexe I du règlement 2021/1165. Une liste d\'autorisés contredit « aucun pesticide ».',
        '« Sans les produits que ce cahier des charges interdit » est une autre phrase. Elle peut être vraie pour un produit interdit. Elle n\'est pas la phrase « sans pesticides ».',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : cette fiche ne dit pas qu\'un aliment biologique contient les mêmes résidus qu\'un aliment conventionnel. Elle n\'a pas ouvert une mesure de résidus. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : une substance autorisée en bio peut être d\'origine naturelle. Naturel n\'est pas le mot « absent ». Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Le règlement interdit d\'autres substances. « Sans tel pesticide interdit » peut être exact. « Sans pesticides » ne l\'est pas. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  '5g-cancer': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « La 5G donne le cancer » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : L\'Anses a examiné l\'exposition liée à la 5G. Pour la bande autour de 3,5 GHz, déjà déployée, elle juge peu probable que ce déploiement présente de nouveaux risques pour la santé, au vu des données disponibles.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'L\'Anses a examiné l\'exposition liée à la 5G. Pour la bande autour de 3,5 GHz, déjà déployée, elle juge peu probable que ce déploiement présente de nouveaux risques pour la santé, au vu des données disponibles.',
        'Pour la bande autour de 26 GHz, qui n\'était pas exploitée en France pour la 5G au moment de l\'avis, l\'agence écrit que les données ne suffisent pas à conclure à l\'existence ou à l\'absence d\'effets sanitaires.',
        'Sur les radiofréquences des usages numériques courants, les travaux antérieurs de l\'agence ne trouvent pas de preuve d\'effet sanitaire aux niveaux d\'exposition correspondants. Le cancer fait partie des effets qui restent un sujet de recherche. « Donne le cancer » transforme cette absence de preuve nouvelle en son contraire.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : « Peu probable » et « pas de preuve » ne sont pas la phrase « aucun effet n\'existera jamais ». L\'Anses dit qu\'elle pourra revoir son avis. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : l\'avis porte sur les bandes et les niveaux décrits. Il n\'est pas une mesure dans un appartement précis. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : les valeurs limites françaises reprennent les lignes directrices citées par l\'agence. Certains pays européens appliquent des limites plus basses pour des sources éloignées du corps. Cette fiche ne dit pas que toutes les réglementations sont identiques. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'liberte-blesse-minorite': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « La liberté d\'expression s\'arrête là où elle blesse une minorité » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : L\'article 11 de la Déclaration de 1789 dit que la libre communication des pensées et des opinions est un droit, et que le citoyen répond de l\'abus de cette liberté dans les cas déterminés par la loi.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'L\'article 11 de la Déclaration de 1789 dit que la libre communication des pensées et des opinions est un droit, et que le citoyen répond de l\'abus de cette liberté dans les cas déterminés par la loi.',
        'La loi du 29 juillet 1881 détermine des abus : provocation à la discrimination, à la haine ou à la violence, diffamation, injure. L\'injure est une expression outrageante, un terme de mépris ou une invective, sans imputation d\'un fait.',
        '« S\'arrête là où elle blesse une minorité » remplace cette liste par une blessure. La loi vise des propos et des cibles qu\'elle décrit. Elle ne prend pas le sentiment d\'être blessé comme seuil général.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : cette fiche ne dit pas que tout propos est licite. Elle dit que la limite publiée est une liste d\'infractions, pas le fait d\'être blessé. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : l\'injure et la diffamation peuvent viser un groupe. « Une minorité ne peut jamais être nommée » n\'est pas la phrase de la loi, et ce n\'est pas non plus la phrase inverse, « rien ne limite ». Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Les peines citées sont celles des alinéas lus. D\'autres articles de la même loi en ajoutent. Cette fiche ne les recopie pas tous. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'blancs-victimes-racisme': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les Blancs ne peuvent pas être victimes de racisme » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'L\'absolu (« aucun », « rien », « plus », « interdit », « ne peuvent pas ») sert d\'argument : une fois le mot posé, tout écart publié devient « exception », « biais », ou « sentiment », sans lire le tableau.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : L\'article 225-1 du code pénal, en vigueur depuis le 1er septembre 2022, définit une discrimination comme une distinction entre des personnes fondée sur une liste de critères.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'L\'article 225-1 du code pénal, en vigueur depuis le 1er septembre 2022, définit une discrimination comme une distinction entre des personnes fondée sur une liste de critères.',
        'Pour l\'ethnie, la nation, une prétendue race ou une religion, le texte vise l\'appartenance ou la non-appartenance, vraie ou supposée. Il ne nomme pas une couleur de victime, et il ne retire le délit à personne selon la sienne.',
        '« Ne peuvent pas être victimes » contredit cette rédaction. Le code ne publie pas, dans cet article, combien de distinctions visent quel groupe.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : définir le délit ne dit pas que chaque groupe subit le même nombre de distinctions. Cette fiche n\'a pas ouvert un tableau de plaintes. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : « Racisme » dans la phrase courante est plus large que le seul article 225-1. L\'article suffit à contredire « ne peuvent pas », parce qu\'il n\'exclut personne du critère. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : Une distinction autorisée par d\'autres textes, dans des cas que l\'article 225-3 vise, n\'efface pas la symétrie du critère. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'argent-magique-bce': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « L\'argent magique existe, via la BCE » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On oppose une intention (« sentiment », « exagération », « cycle », « projet ») à la série, ou on invente une catégorie que la statistique publique ne publie pas, pour faire tenir la formule.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : La BCE explique qu\'elle achète des titres, dont des obligations d\'État, quand les taux sont proches de leur plancher et que l\'inflation risque de rester trop basse. L\'objectif qu\'elle rappelle est une inflation de 2 %.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'La BCE explique qu\'elle achète des titres, dont des obligations d\'État, quand les taux sont proches de leur plancher et que l\'inflation risque de rester trop basse. L\'objectif qu\'elle rappelle est une inflation de 2 %.',
        'Ces achats se font sur le marché secondaire, après qu\'un prix de marché a été fixé. La BCE écrit qu\'elle n\'achète pas sur le marché primaire et qu\'elle tient l\'interdiction du financement monétaire. Elle ajoute que le programme ne réduit la dette d\'aucun pays.',
        'L\'article 123 du traité interdit à la BCE et aux banques centrales nationales d\'accorder un crédit aux États ou d\'acheter leur dette directement auprès d\'eux. Des achats existent. Une caisse sans limite, qui effacerait la contrainte, n\'est pas ce que ces textes décrivent.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : Les achats existent. Dire qu\'ils sont imaginaires serait faux. « Magique » ajoute l\'absence de limite et l\'effacement de la dette, que la BCE écarte. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : l\'explainer date de 2022 pour sa mise à jour. Il décrit le programme d\'achats et le mandat. Il n\'est pas le bilan d\'une année précise. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : d\'autres banques centrales ont acheté des titres. Cette fiche ne dit pas que leurs règles sont celles de l\'article 123. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'grand-remplacement': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Le grand remplacement est un fait démographique incontestable et volontaire » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On oppose une intention (« sentiment », « exagération », « cycle », « projet ») à la série, ou on invente une catégorie que la statistique publique ne publie pas, pour faire tenir la formule.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : En 2024, l\'Insee compte 7,6 millions d\'immigrés en France hors Mayotte, soit 11,2 % de la population. Le chiffre est provisoire. En 1946, la même série donne 5,0 %, et 6,5 % en 1968. Le champ est la France métropolitaine jusqu\'en 1982, puis la France hors Mayotte.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'En 2024, l\'Insee compte 7,6 millions d\'immigrés en France hors Mayotte, soit 11,2 % de la population. Le chiffre est provisoire. En 1946, la même série donne 5,0 %, et 6,5 % en 1968. Le champ est la France métropolitaine jusqu\'en 1982, puis la France hors Mayotte.',
        'Les descendants d\'immigrés, personnes nées en France ayant au moins un parent immigré, sont 8,0 millions en 2024, soit 12 % des personnes en logement ordinaire. 55 % n\'ont qu\'un seul parent immigré. Ce n\'est pas le même champ que les 11,2 %, et cette fiche ne les additionne pas.',
        'La part des immigrés a monté. « Incontestable » bute sur ces définitions, qui ne sont pas celles du slogan. « Volontaire », au sens d\'un projet de remplacer la population, n\'est pas une phrase de cette publication. L\'Insee y décrit un besoin de main-d\'œuvre, puis des migrations familiales, des études et des emplois.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : La hausse de la part d\'immigrés est dans la série. Cette fiche ne la traite pas comme négligeable. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : 11,2 % et 12 % ne s\'additionnent pas ici : les champs diffèrent. Un total unique n\'est pas publié dans les tableaux lus. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : « Volontaire » au sens des lois qui fixent les conditions d\'entrée est une autre phrase. Cette fiche dit que la publication démographique ne décrit pas un projet de remplacement. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : Le champ change en 1990, de la métropole à la France hors Mayotte. Les points du graphique viennent pourtant de la même série publiée, avec cette note. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'aides-captees-immigres': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les aides sociales sont principalement captées par les immigrés » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : En 2021, l\'Insee mesure les prestations familiales, les aides au logement, les minima sociaux et la prime d\'activité dans le niveau de vie. Elles y pèsent 2 410 euros pour les immigrés, 1 530 euros pour les non-immigrés, et 1 610 euros pour l\'ensemble.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'En 2021, l\'Insee mesure les prestations familiales, les aides au logement, les minima sociaux et la prime d\'activité dans le niveau de vie. Elles y pèsent 2 410 euros pour les immigrés, 1 530 euros pour les non-immigrés, et 1 610 euros pour l\'ensemble.',
        'Les immigrés sont 10 % des personnes de cette étude. Leur montant par personne est plus élevé. La moyenne de tout le monde reste collée au montant des non-immigrés, pas à celui des immigrés.',
        '« Principalement captées » voudrait que l\'essentiel de la masse aille vers les immigrés. Une moyenne d\'ensemble à 1 610 euros, à côté de 1 530, ne décrit pas cette capture. Les revenus d\'activité restent 75 % du niveau de vie des immigrés.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : l\'Insee ne publie pas, dans ce tableau, une ligne « part de la masse ». La lecture vient de la place de la moyenne entre les deux montants, et de la part de 10 % écrite dans le même dossier. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : le champ est la France métropolitaine en 2021, logements ordinaires, revenu déclaré positif ou nul, personne de référence non étudiante. Ce n\'est pas le budget 2026 de la Sécurité sociale. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : les descendants d\'immigrés nés en France ne sont pas dans la colonne « immigrés ». Les pensions et le chômage non plus : ils ont leurs propres colonnes. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : un montant plus élevé par personne peut venir de familles plus nombreuses. L\'Insee le dit pour les immigrés nés en Afrique. Ce n\'est pas une capture de l\'essentiel des aides. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'francais-souche-villes': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Il n\'y a presque plus de Français de souche dans plusieurs grandes villes » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On oppose une intention (« sentiment », « exagération », « cycle », « projet ») à la série, ou on invente une catégorie que la statistique publique ne publie pas, pour faire tenir la formule.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : L\'Insee ne publie pas une catégorie « Français de souche ». Il publie les immigrés, nés étrangers à l\'étranger, et les descendants d\'immigrés, nés en France avec au moins un parent immigré.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'L\'Insee ne publie pas une catégorie « Français de souche ». Il publie les immigrés, nés étrangers à l\'étranger, et les descendants d\'immigrés, nés en France avec au moins un parent immigré.',
        'En moyenne en 2020 et 2021, les immigrés sont 31,6 % de la population de la Seine-Saint-Denis, 20,1 % à Paris, 13,1 % dans le Rhône, 11,3 % dans les Bouches-du-Rhône, et 10,1 % en France hors Mayotte. Ce sont les estimations de population.',
        'Les descendants, dans l\'enquête Emploi de la même publication, sont 31,6 % en Seine-Saint-Denis et 14,8 % à Paris, parmi les personnes en logement ordinaire. Les deux pourcentages ne s\'additionnent pas : les sources diffèrent. Aucun des deux n\'est « presque plus personne » en dehors du groupe.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : 31,6 % n\'est pas « peu ». La phrase écartée est « presque plus », pas « la part est la même partout ». Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Les deux 31,6 % de la Seine-Saint-Denis ne se somment pas. Sources et champs diffèrent. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : Le tableau est départemental, moyenne 2020-2021. Une commune à l\'intérieur d\'un département peut s\'en écarter. Cette fiche n\'a pas ouvert chaque commune. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : mayotte, dans d\'autres tableaux de l\'Insee, a une part d\'immigrés plus haute. Elle n\'est pas dans ce champ « hors Mayotte », et ce n\'est pas l\'une des grandes villes de la phrase courante. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'rechauffement-cycle-naturel': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Le réchauffement est largement exagéré, ou un cycle naturel » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On oppose une intention (« sentiment », « exagération », « cycle », « projet ») à la série, ou on invente une catégorie que la statistique publique ne publie pas, pour faire tenir la formule.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Le 23 mars 2026, Météo-France écrit que la température moyenne observée en France en 2025 a été de +2,5 °C par rapport à l\'ère préindustrielle, sous l\'effet combiné du réchauffement lié aux activités humaines et de la variabilité naturelle d\'une année sur l\'autre.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Le 23 mars 2026, Météo-France écrit que la température moyenne observée en France en 2025 a été de +2,5 °C par rapport à l\'ère préindustrielle, sous l\'effet combiné du réchauffement lié aux activités humaines et de la variabilité naturelle d\'une année sur l\'autre.',
        'Le seul réchauffement dû aux activités humaines est estimé à +1,8 °C. L\'écart entre les deux chiffres est la variabilité de l\'année, pas une autre explication de la hausse de long terme.',
        '« Largement exagéré » ne correspond pas à un organisme qui publie sa propre mesure. « Ou un cycle naturel », comme cause de cette hausse de fond, non plus : l\'établissement attribue le réchauffement de long terme aux activités humaines, et isole la variabilité naturelle à côté.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : La variabilité naturelle est réelle : c\'est elle qui fait passer, dans ce texte, de +1,8 °C à +2,5 °C pour l\'année 2025. « Il n\'y a aucune variation naturelle » serait faux. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : ces degrés sont ceux de la France dans ce communiqué. Ils ne sont pas la moyenne planétaire. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : le communiqué cite aussi un sondage sur les dommages déclarés. Cette fiche ne l\'utilise pas comme une mesure de température. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'vaccins-covid-tues': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les vaccins contre le Covid ont tué massivement » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : L\'ANSM écrit, à propos des enquêtes de pharmacovigilance de janvier 2023 à février 2024, que les résultats confirment de nouveau le profil de sécurité des vaccins contre le Covid utilisés en France. La majorité des effets déclarés ne sont pas graves.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'L\'ANSM écrit, à propos des enquêtes de pharmacovigilance de janvier 2023 à février 2024, que les résultats confirment de nouveau le profil de sécurité des vaccins contre le Covid utilisés en France. La majorité des effets déclarés ne sont pas graves.',
        'Ces enquêtes partent des déclarations des professionnels, des personnes vaccinées ou de leur entourage. Une déclaration est un signal à expertiser. Elle n\'est pas, par elle-même, un décès dont la cause est le vaccin.',
        'Des signaux rares restent étudiés, et des rapports plus anciens n\'excluent pas un lien pour quelques décès individuels. « Massivement » n\'est la conclusion d\'aucun de ces textes.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : « Pas massivement » n\'est pas « aucun mort en lien avec un vaccin ». Le rapport Janssen laisse des liens non exclus. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Les enquêtes 2023-2024 ne couvrent pas toute la campagne depuis décembre 2020. Elles sont le bilan récent publié par l\'agence sur les vaccins alors suivis. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : Cette fiche ne reprend pas un nombre de doses ni un nombre de décès du Covid. Elle ne les a pas ouverts dans la même page. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'penetration-non-enthousiaste': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Toute pénétration non enthousiaste est un viol » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : L\'article 222-23 du code pénal, en vigueur depuis le 8 novembre 2025, définit le viol comme tout acte de pénétration sexuelle, ou tout acte bucco-génital ou bucco-anal, commis par violence, contrainte, menace ou surprise. La peine est de quinze ans de réclusion.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'L\'article 222-23 du code pénal, en vigueur depuis le 8 novembre 2025, définit le viol comme tout acte de pénétration sexuelle, ou tout acte bucco-génital ou bucco-anal, commis par violence, contrainte, menace ou surprise. La peine est de quinze ans de réclusion.',
        'La loi du 6 novembre 2025, présentée par Vie publique, inscrit le non-consentement dans la définition des agressions sexuelles. Le consentement doit être libre et éclairé, spécifique, préalable et révocable. Il ne se déduit pas du seul silence ou de la seule absence de réaction.',
        '« Non enthousiaste » n\'est pas dans ces formules. « Retiré après coup, de façon rétroactive » non plus. Préalable vise le moment de l\'acte. Révocable veut dire que l\'accord peut être retiré. Le texte résumé par Vie publique ne dit pas qu\'un regret ultérieur réécrit la partie déjà couverte par un consentement.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : Vie publique prévient que sa page est un résumé. L\'article 222-23, lui, a été lu sur Légifrance. Les deux ne se contredisent pas dans les passages cités : l\'un définit le viol par les quatre modes, l\'autre résume le consentement ajouté à la section. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : Le silence ne vaut pas consentement. Écarter « non enthousiaste » ne revient pas à dire que l\'absence de réaction couvre l\'acte. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : cette fiche ne dit pas comment un tribunal apprécie un dossier. Elle compare la phrase courante aux mots de la loi. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'vote-gauche-plus-intelligents': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les électeurs de gauche sont plus cultivés et plus intelligents » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Au premier tour de 2022, la part d\'électeurs ayant au moins un bac+3 est de 46 % chez Yannick Jadot, 43 % chez Anne Hidalgo, 39 % chez Jean-Luc Mélenchon, 39 % chez Valérie Pécresse et 38 % chez Emmanuel Macron. Elle est de 18 % chez Marine Le Pen.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Au premier tour de 2022, la part d\'électeurs ayant au moins un bac+3 est de 46 % chez Yannick Jadot, 43 % chez Anne Hidalgo, 39 % chez Jean-Luc Mélenchon, 39 % chez Valérie Pécresse et 38 % chez Emmanuel Macron. Elle est de 18 % chez Marine Le Pen.',
        'Ne pas avoir ce diplôme ne classe personne comme moins intelligent ou moins cultivé. Les enquêtes comptent des diplômes. Elles ne font pas passer un test de culture, ni un quotient intellectuel, aux personnes qui n\'en ont pas.',
        'Dans les années 1950-1970, les enquêtes post-électorales réunies par Thomas Piketty associent ce vote aux électeurs les moins diplômés, aux revenus et aux patrimoines les plus bas. En 2022, Luc Rouban écrit que son regroupement de catégories populaires est le plus fréquent chez Marine Le Pen et Jean Lassalle, et qu\'il échappe à la NUPES.',
        'Les intentions de vote changent selon la filière, dans un sondage étudiant de 2012. Ce sondage ne dit pas que le cours fabrique le bulletin. Un décompte des intitulés de licence d\'économie ne dit pas non plus que ces cours ne contiennent que des textes d\'un seul bord.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : L\'écart de diplôme avec l\'électorat de Marine Le Pen est dans le tableau de 2022. Cette fiche n\'en fait pas un écart de quotient intellectuel, ni de culture. L\'absence de diplôme n\'y abaisse personne. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : « On peut tout faire en autodidacte » va au-delà. Cette fiche n\'ouvre pas les activités dont l\'exercice demande un titre. Elle dit que les enquêtes citées ne transforment pas l\'absence de diplôme en manque d\'intelligence ou de culture. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : « Mépris de classe » nomme une intention. Les notes citées décrivent qui vote quoi. Elles ne demandent pas ce que les électeurs pensent les uns des autres. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : La phrase de Thomas Piketty sur les années 2010-2020 dit « peut-être » pour un lien avec les plus hauts revenus et patrimoines. Cette fiche ne retient pas ce peut-être comme un résultat. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : les témoignages d\'étudiants sur leurs cours ne sont pas un recensement des bibliographies. Aucune série lue ne mesure la part d\'un bord politique dans les maquettes de sociologie. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : le sondage de 2012 mélange toutes les filières dans 805 réponses. 70 % est une case dont l\'effectif n\'est pas donné. Médecine, prépas et écoles de commerce figurent aussi de l\'autre côté du même article : l\'ingénierie n\'y est pas seule. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Dire qu\'une discipline a moins de valeur réelle qu\'une autre est une autre phrase. Elle n\'a pas d\'indicateur dans les tableaux cités ici. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'meritocratie-meme-depart': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « La méritocratie n\'existe pas, car on n\'a pas tous le même départ » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Parmi les personnes qui ont fini leurs études initiales en 2022, 2023 ou 2024, 60 % de celles dont le parent de référence est cadre ou profession intermédiaire ont un diplôme supérieur à bac+2. Cette part est de 27 % quand ce parent est employé ou ouvrier.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Parmi les personnes qui ont fini leurs études initiales en 2022, 2023 ou 2024, 60 % de celles dont le parent de référence est cadre ou profession intermédiaire ont un diplôme supérieur à bac+2. Cette part est de 27 % quand ce parent est employé ou ouvrier.',
        'Le même tableau donne 4 % et 16 % pour une sortie au plus au brevet, et 9 % des deux côtés au bac+2. Le départ, au sens du métier du parent, n\'est pas le même. La colonne n\'est pas un verrou.',
        'L\'école publique est gratuite, et l\'université publique a des droits publiés, 178 € en licence. Aucune des pages lues ne dit si un monde outillé par l\'intelligence artificielle permettrait à chacun d\'y arriver.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : le métier du parent est pris à la fin des études. Ce n\'est pas le foyer du premier jour d\'école, ni le revenu, ni le patrimoine. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 4 % et 27 % empêchent de lire le tableau comme une fermeture. Ils n\'en font pas non plus une égalité des résultats. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : ces chiffres ne disent pas si un monde outillé par l\'intelligence artificielle permettrait à chacun d\'y arriver. Aucune étude lue ne compare, sur toute une population, les parcours avec et sans cet outil. Cette étude reste à faire. En l\'attendant, ni l\'Insee ni Reech ne la remplacent. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : les réseaux sociaux sont un autre résultat que le diplôme. L\'enquête Reech ne dit pas qu\'ils sont ouverts à n\'importe qui, ni qu\'ils ont rapproché les 60 % et les 27 %. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 178 € ne sont pas le coût du logement. Ce coût n\'est pas ouvert ici. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'lisnard-enieme-macroniste': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Lisnard est un énième macroniste » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : David Lisnard est maire de Cannes et président de l\'Association des maires de France. Le 31 mars 2026, sur France 2, il quitte Les Républicains et annonce une candidature à la présidentielle.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'David Lisnard est maire de Cannes et président de l\'Association des maires de France. Le 31 mars 2026, sur France 2, il quitte Les Républicains et annonce une candidature à la présidentielle.',
        'Il motive ce départ par une phrase : « Je quitte LR parce que LR n\'a pas quitté, tout simplement, ses ambiguïtés et la macronie. » Il dit travailler sur un projet « libéral, sécuritaire, éducatif et scientifique » avec Nouvelle Énergie.',
        'Le 29 janvier 2025, encore présenté comme maire LR, il dit sur France Inter qu\'il ne voterait pas un budget qui augmente les prélèvements. Il n\'est pas député : cette phrase est une hypothèse, pas un vote à l\'Assemblée.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : deux dates ne comparent pas, mesure par mesure, son projet et ceux des gouvernements d\'Emmanuel Macron. « À l\'opposé sur toute la ligne » n\'est pas un indice publié. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : « Libéral » est le mot qu\'il choisit le 31 mars 2026. L\'Insee ne classe pas les élus sur une échelle du libéralisme. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : le 29 janvier 2025, « je ne voterais pas » n\'est pas un scrutin. Aucun relevé de votes à l\'Assemblée n\'est ouvert dans cette fiche. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : sa phrase sur « le pays qui a les plus gros prélèvements obligatoires » n\'est pas reprise ici comme un classement. Ce classement est une autre série. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'votants-rn-tous-racistes': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Tous les votants RN sont racistes » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Le mot « tous » est contredit par le baromètre de la CNCDH. Fin 2025, 29 % des proches du RN se disent « pas racistes du tout ». Dans l\'ensemble des personnes interrogées, cette réponse est à 64 %.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Le mot « tous » est contredit par le baromètre de la CNCDH. Fin 2025, 29 % des proches du RN se disent « pas racistes du tout ». Dans l\'ensemble des personnes interrogées, cette réponse est à 64 %.',
        'Le rapport appelle racisme affiché le fait de se dire « un peu » ou « plutôt » raciste. Cette réponse atteint 54 % chez les proches du RN, et 13 % chez les sympathisants LR-UDI. 54 % n\'est pas 100 %.',
        'L\'enquête porte sur des proches et des sympathisants déclarés, pas sur les listes d\'émargement. Se dire raciste, ou ne pas se le dire, n\'est pas la qualification pénale d\'un acte.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : proches et sympathisants ne sont pas les votants. Le rapport ne publie pas, dans les passages lus, l\'effectif du sous-groupe RN au sein des 1 013 personnes. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : la déclaration sur soi n\'est pas l\'article du code pénal qui vise une discrimination. Le rapport distingue d\'ailleurs les opinions recueillies et les passages à l\'acte. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Ipsos décrit cette vague comme menée à partir d\'un access panel. Les graphiques de la série portent la mention face-à-face. La fiche ne choisit pas un mode d\'enquête à la place de l\'autre. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : Le rapport écrit 20 % pour l\'ensemble, en détaillant 14 % et 4 %. La fiche reprend ces trois nombres tels qu\'ils sont imprimés, sans les recombiner. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'femmes-gagnent-10-pourcent': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Les femmes gagnent 10 % de moins que les hommes » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Un ordre de grandeur est détaché de son périmètre : on cite un pourcentage sans dire le dénominateur, l\'année, ni la définition, puis on le brandit comme preuve.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Les femmes gagnent moins que les hommes dans les trois mesures du secteur privé. Aucune de ces mesures n\'est 10 % en 2024.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Les femmes gagnent moins que les hommes dans les trois mesures du secteur privé. Aucune de ces mesures n\'est 10 % en 2024.',
        'Le revenu salarial annuel est inférieur de 21,8 %. À temps de travail égal, l\'écart net est de 14,0 %. Pour le même emploi dans le même établissement, il est de 3,6 %. En 2025, l\'écart à temps égal publié est de 12,8 %.',
        'Le temps partiel entre dans les 21,8 %, pas dans le passage de 14,0 % à 3,6 %. Aucune de ces pages ne mesure la part des femmes qui n\'oseraient pas demander une augmentation.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : la phrase « 10 % de moins » ne dit pas de quel écart elle parle. 21,8 %, 14,0 %, 12,8 % et 3,6 % répondent à quatre questions. Aucune n\'est 10 %. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : le 3,6 % n\'est pas l\'écart de base, et l\'Insee refuse d\'en faire une mesure stricte de discrimination. Le champ du calcul est une partie des établissements. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 26,6 % et 9,2 % décrivent les personnes en emploi. Les écarts de salaire décrivent le secteur privé. Les motifs de temps partiel viennent d\'une troisième publication. Les trois ne sont pas fondus en un seul pourcentage. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : aucune page lue ne publie la part des femmes qui n\'oseraient pas demander une augmentation. Cette phrase reste hors des séries. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : La fonction publique a d\'autres écarts. Cette fiche ne les ouvre pas. La phrase « 25 % de moins à travail égal » est une autre fiche, sur les mêmes trois mesures de 2024. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'assurance-payera-les-casses': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « On s\'en fout des casses, l\'assurance payera » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Payer la réparation ne recrée pas le bien détruit. Frédéric Bastiat, dans La vitre cassée (1850), compte trois personnages : celui qui paie, le vitrier qu\'on voit, et l\'autre producteur qu\'on ne voit pas, parce que l\'argent a déjà été dépensé.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Payer la réparation ne recrée pas le bien détruit. Frédéric Bastiat, dans La vitre cassée (1850), compte trois personnages : celui qui paie, le vitrier qu\'on voit, et l\'autre producteur qu\'on ne voit pas, parce que l\'argent a déjà été dépensé.',
        'L\'assurance est un contrat d\'indemnité. L\'article L121-1 du code des assurances plafonne l\'indemnité à la valeur de la chose et permet une franchise. L\'article L121-8 dit que l\'assureur ne répond pas des émeutes, sauf convention contraire.',
        'Quand la garantie joue, la dépense reste. France Assureurs, le 6 septembre 2023 : 15 600 sinistres déclarés après les violences de fin juin, pour 730 millions d\'euros. Si elle ne joue pas, l\'État peut être responsable dans les cas de l\'article L211-10, et une aide plafonnée existe pour certains indépendants. Aucun de ces versements n\'est une facture envoyée à chaque contribuable, ni une vitre recréée.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : Les 730 millions d\'euros sont le coût des sinistres déclarés aux assureurs. Ils ne comptent pas les dégâts non déclarés, les plafonds non atteints, ni le coût du maintien de l\'ordre. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : le montant des franchises n\'est pas publié dans ces communiqués. La fiche ne lui invente pas un chiffre. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : les six francs de Bastiat sont une fable chiffrée, pas une série de prix. Le chapitre ne mesure pas le produit intérieur brut, et cette fiche n\'ouvre pas les comptes nationaux. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : « On s\'en fout » décrit une indifférence. Aucune enquête lue ne la mesure. La phrase tombe sur l\'idée que le paiement efface la casse. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : « Tous les contribuables payent » n\'est pas une répartition publiée. Les primes sont celles des assurés. L\'aide de 6 000 € est une aide du CPSTI. Le versement de l\'article L211-10 est une charge publique, que l\'État peut redemander aux auteurs et à la commune. L\'annonce du 20 octobre 2026 mélange une charge d\'activité partielle, un prêt à rembourser, une aide de chambre de métiers et un forfait dont les plafonds ne sont pas publiés. La fiche ne divise aucun de ces euros par le nombre de contribuables. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'bruler-dette-banque-de-france': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Brûler la dette de la Banque de France ne coûterait rien, et personne ne s\'en apercevrait » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'L\'absolu (« aucun », « rien », « plus », « interdit », « ne peuvent pas ») sert d\'argument : une fois le mot posé, tout écart publié devient « exception », « biais », ou « sentiment », sans lire le tableau.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : En juin 2026, Jean-Luc Mélenchon dit qu\'il suffit de prendre la part qu\'il situe à la Banque de France, de « les foutre au feu », et que personne ne s\'apercevra que ça a disparu. Il parle de 18 %. Il dit ensuite que l\'opération ne coûterait rien à personne et ne serait qu\'un jeu d\'écriture. Le 23 août 2026, il demande à la BCE de mettre au congélateur les dettes des États, en commençant par celles de la période Covid.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'En juin 2026, Jean-Luc Mélenchon dit qu\'il suffit de prendre la part qu\'il situe à la Banque de France, de « les foutre au feu », et que personne ne s\'apercevra que ça a disparu. Il parle de 18 %. Il dit ensuite que l\'opération ne coûterait rien à personne et ne serait qu\'un jeu d\'écriture. Le 23 août 2026, il demande à la BCE de mettre au congélateur les dettes des États, en commençant par celles de la période Covid.',
        'La Banque de France, le 12 septembre 2026, publie un stock de dette publique détenu au titre de ses programmes d\'achats : 546 milliards d\'euros au 31 décembre 2025, 488 milliards au 30 juin 2026, en coût amorti. La baisse vient des titres arrivés à échéance. La page ne publie pas 18 %. Au 30 juin 2026, 58,4 % des titres de dette de long terme des administrations publiques sont détenus par des non-résidents. Cette part est hors de l\'opération décrite.',
        'L\'article 123 interdit à la Banque de France le crédit à l\'État et l\'achat direct de sa dette. Il n\'écrit pas l\'annulation de titres déjà au bilan. Le résultat de la Banque change déjà ce qui est versé à l\'État : −7,7 milliards d\'euros en 2024, +8,1 milliards en 2025, dont 7,7 servent à apurer la perte reportée. La fiche ne calcule pas le coût d\'un effacement.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : 18 % est le chiffre de la phrase rapportée. La note du 12 septembre 2026 publie 488 milliards d\'euros en coût amorti. Elle ne publie pas cette part. 2 921 milliards, dette négociable de l\'État au 31 octobre 2026, et 2 851 milliards, encours brut des titres de l\'État au 30 juin 2026, sont d\'autres périmètres. La fiche ne calcule aucun pourcentage à partir de ces encours. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 58,4 % portent sur les titres de dette de long terme des administrations publiques. 488 milliards portent sur la dette publique détenue dans deux programmes d\'achats. Les deux ne s\'additionnent pas, et le complément résident n\'est pas réparti ici entre assureurs, banques et Banque de France. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : −7,7 milliards et +8,1 milliards sont les résultats nets de 2024 et de 2025. 2,2 milliards sont le versement indiqué au titre de l\'exercice 2025. Aucun de ces montants n\'est le coût d\'un effacement qui n\'a pas eu lieu. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : l\'article 123 n\'écrit pas le mot annulation. La fiche ne dit pas qu\'un effacement serait juridiquement impossible, ni qu\'il serait autorisé. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Le congélateur du 23 août et le feu de juin sont deux formules. La fiche ne choisit pas laquelle est le programme. Elle dit ce que les comptes publiés mesurent déjà. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
    ],
  },
  'depense-revient-forcement': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « L\'argent dépensé en France revient forcément dans l\'économie française » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Le mot de choix (« il faut », « suffit », « devrait », « forcément ») est traité comme un résultat de mesure. On glisse d\'un constat partiel à une prescription, comme si le tableau votait.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : La phrase dit qu\'une dépense faite en France revient forcément dans l\'économie française. L\'Insee mesure autre chose : la part de la dépense qui est de la valeur ajoutée produite en France, et la part qui est importée. Le retour n\'est pas une série. La fuite, elle, dépend du produit.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'La phrase dit qu\'une dépense faite en France revient forcément dans l\'économie française. L\'Insee mesure autre chose : la part de la dépense qui est de la valeur ajoutée produite en France, et la part qui est importée. Le retour n\'est pas une série. La fuite, elle, dépend du produit.',
        'En 2015, 18,7 % de la consommation des ménages est importée. C\'est 64,1 % pour les biens manufacturés, 9,4 % pour les services, 6,7 % pour l\'administration publique, l\'enseignement, la santé et l\'action sociale.',
        'En 2019, autre objet, 78 % de la demande intérieure finale est de la valeur ajoutée française, et 22 % de la valeur ajoutée étrangère. Dans ce contenu importé, l\'Allemagne pèse 12,0 %, les États-Unis 11,8 %, la Chine 7,3 %. Ces parts ne sont pas des parts de toute la dépense.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : 2015 et 2019 ne sont pas une année 2026. La fiche n\'actualise pas ces parts. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 18,7 %, 64,1 %, 9,4 % et 6,7 % décrivent la consommation des ménages en 2015. 22 %, 38 %, 80 % et 96 % décrivent la demande intérieure finale en 2019. Les deux objets restent séparés. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : 12,0 %, 11,8 % et 7,3 % sont des parts du contenu importé de 2019. 13,0 %, 8,0 % et 7,7 % sont des parts du contenu importé de la consommation des ménages en 2015. Aucune n\'est une part de toute la dépense française. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : une fuite mesurée n\'est pas un retour nul. La fiche ne publie pas de multiplicateur, et elle ne dit pas qu\'une dépense de service public ou de construction sort comme une dépense de biens manufacturés. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : « Forcément » est une prévision. Ces tableaux mesurent des parts passées. Ils ne disent pas ce que rapporterait une dépense qui n\'a pas encore eu lieu. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'relance-keynesienne-tout-regler': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « La relance keynésienne va tout régler en France » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Le mot de choix (« tout », « suffit », « forcément ») est traité comme un résultat de mesure. On glisse d\'un mécanisme de demande à une solution complète, comme si le tableau votait — et comme si 1981–1983 n\'avait rien enseigné sur la contrainte extérieure.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : le multiplicateur dépend de l\'ouverture aux importations, de la composition de la dépense et du cadre monétaire. Ce n\'est pas une constante magique.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore — y compris dans des débats militants — qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'La phrase promet une relance budgétaire à la Keynes comme solution complète pour la France. Le modèle de manuel suppose souvent une économie assez fermée, où la demande supplémentaire reste chez soi.',
        'Dès 1981–82, une relance isolée a stimulé la croissance puis buté sur le déficit extérieur : l\'OFCE (1983) attribue environ la moitié de l\'aggravation 1982 à la politique ; mars 1983 ouvre le tournant de la rigueur. L\'Insee mesure encore des fuites vers l\'import (18,7 % de la conso. ménages en 2015).',
        'La littérature revue par l\'OFCE donne un multiplicateur moyen des dépenses publiques près de 0,8, avec une forte dispersion. Ce n\'est ni zéro, ni « tout régler ». France Relance a eu des effets mesurés positifs — ce n\'est pas la preuve d\'une baguette magique.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : 1981–1983 mélange stimulus réel et contrainte extérieure. La fiche refuse l\'absolu « tout régler », pas l\'idée qu\'une relance puisse soutenir l\'activité. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : la composition optimale d\'une relance (investissement, salaires, ciblage sectoriel) n\'est pas tranchée par « tout régler ». C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : 0,8 / 0,85 est une moyenne de littérature, pas le multiplicateur d\'une mesure précise de 2026. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : 18,7 % et 64,1 % décrivent 2015. Ce n\'est pas le taux de fuite d\'un plan de relance donné. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : l\'article 123 limite le financement monétaire direct. Il ne chiffre pas l\'effet d\'une relance financée par emprunt ou réallocation. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'relever-smic-trappe-bas-salaires': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Relever le SMIC crée une trappe à bas salaires » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'On part d\'un frein socio-fiscal documenté et on en fait une cause unique : toute hausse du minimum. Le vrai et le faux sont collés dans la même phrase.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : la zone de trappe décrite par les rapports porte surtout sur le retrait des allègements et de la prime d\'activité entre 1,2 et 2 SMIC — pas sur le seul curseur « relever le SMIC ».',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est nuancé : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Une partie du slogan touche juste : autour du SMIC, une zone de frein est documentée (hausses brutes qui rapportent peu en net, mobilité ralentie).',
        'Entre 1,2 et 2 SMIC, les taux marginaux effectifs atteignent souvent 75 à 80 % (retrait des allègements + dégressivité de la prime d\'activité). Le groupe d\'experts SMIC (2025) y voit un ralentissement de la mobilité salariale.',
        'La suite est fausse : ce n\'est pas « relever le SMIC » qui crée cette trappe. La pente des exonérations et du socio-fiscal crée le surcoût d\'une promotion — autre débat que la fiche « Il faut fortement augmenter le SMIC ».',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : faut-il un coup de pouce au SMIC au-delà de l\'indexation ? Le groupe d\'experts 2025 dit non pour l\'instant (ratio au médian, risques emploi). Ce n\'est pas tranché par l\'équation « hausse = trappe ». C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : comment reformer la pente des allègements (point de sortie à 2 SMIC, etc.) sans casser l\'emploi au voisinage du SMIC ? Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : Bozio-Wasmer souligne que la preuve causale des trappes reste délicate. Le frein de mobilité coïncide avec les TME élevés — corrélation documentée, causalités encore discutées. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : le reste à vivre d\'un salarié au SMIC dépend du ménage, du loyer et des aides locales. Les TME ne mesurent pas ce budget. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'taxe-zucman-californie-prouve': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « La Californie a déjà prouvé que la taxe Zucman ne marche pas » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Le fond (risque d\'anticipation / liquidité / charge cumulée d\'un 2 % annuel) est traité comme déjà mesuré en Californie. On glisse d\'une analogie plausible à une preuve, puis parfois à « 50 ans = nationalisé ».',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : Prop. 40 a été rejetée, jamais appliquée ; (0,98)^50 ≈ 36 %, pas zéro.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est nuancé : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Le fond du soupçon tient : taxer le stock des ultra-riches (Prop. 40 comme Zucman) peut déclencher anticipation, liquidité et menaces d\'exil. Un plancher annuel à 2 % peut, sur la durée, coûter plus qu\'un one-shot à 5 %.',
        'Le trop absolu, c\'est le « déjà prouvé ». Prop. 40 a été rejetée (~48–52) : pas de bilan d\'application. Menaces pré-vote ≠ fuite mesurée post-impôt.',
        '« Au bout de 50 ans c\'est nationalisé » est faux en arithmétique simple : sans croissance, ~(0,98)^50 ≈ 36 % du patrimoine initial reste — pas zéro. Charge lourde possible ≠ confiscation totale automatique.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : quel rendement net après comportements pour un plancher fortune français ? Les fourchettes de recettes divergent surtout là. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : un plafonnement constitutionnel compatible avec l\'objectif de plancher est-il concevable ? Le Conseil ne s\'est pas prononcé sur le texte 2025. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : l\'histoire française de l\'ISF (départs de redevables) est un meilleur précédent hexagonal que Prop. 40 non appliquée. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : le prélèvement de régularisation à 25 % (Manifeste de Paris, nov. 2026) est un autre objet que le plancher 2 %. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },



  'remettre-isf': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Dans le débat, « Il faut remettre l\'ISF » se défend encore avec des éléments de langage qui ferment la discussion avant d\'ouvrir les sources.',
        'Le mot de choix (« il faut », « c\'était bien », « forcément ») est traité comme un résultat de mesure. On glisse d\'un écart de recettes ISF/IFI à une prescription, comme si le tableau votait.',
        'Face aux séries, le raccourci consiste à passer à côté de ceci : les recettes, les départs et les retours de redevables sont mesurables ; le « faut remettre » ne l\'est pas.',
        'Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c\'est précisément parce qu\'ils circulent encore qu\'il faut les exposer pour les reconnaître en débat.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        '« Il faut remettre l\'ISF » traite un choix de politique fiscale comme s\'il sortait d\'un tableau. Les séries disent autre chose : ce que rapportait l\'ISF, ce que rapporte l\'IFI, et ce qui a bougé côté départs / retours de redevables.',
        'En 2017, dernière année d\'ISF, les recettes spontanées étaient d\'environ 4,2 milliards d\'euros. L\'IFI 2024 atteint 2,2 milliards pour près de 186 000 foyers (DGFiP). Le comité France Stratégie estimait le coût du passage à l\'IFI autour de 3,1 milliards en 2018.',
        'Depuis l\'IFI, les départs de redevables ont fortement baissé et les retours dépassent les départs — sur de petits effectifs. Ce n\'est ni « l\'ISF était forcément bien », ni la preuve qu\'il faut le remettre demain.',
      ],
    },
    anglesMorts: [
      'Angle encore ouvert : quel ISF (assiette, barème, plafonnement) et pour quel rendement net après comportements ? 4,2 Md € de 2017 n\'est pas le chiffre 2026. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : élargir l\'IFI, un autre impôt fortune, ou d\'autres outils — le slogan « remettre l\'ISF » ferme ces options. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
      'Angle encore ouvert : l\'effet sur le tissu productif des départs d\'actionnaires de référence (IPP / France Stratégie) n\'est pas le même objet que le rendement de l\'impôt. C\'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.',
      'Angle encore ouvert : le PFU et d\'autres réformes 2018 se mélangent aux effets ISF→IFI. L\'attribution causale reste partielle. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.',
    ],
  },
  'homeopathie-marche-mieux-placebo': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« L\'homéopathie marche mieux que le placebo, c\'est prouvé » vend un effet propre comme acquis et accuse souvent la médecine / Big Pharma de le cacher.',
        'Le ressenti « ça m\'a soigné » est transformé en méta-analyse. Le retard de soins pour une pathologie grave disparaît du cadre.',
        'En débat, ce raccourci évite la question HAS : y a-t-il des données suffisantes pour un remboursement — et pour un effet au-delà du placebo ?',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'HAS 2019 : efficacité insuffisante pour justifier le remboursement, après analyse de ~1 200 médicaments et >1 000 publications.',
        'NHMRC (Australie) : aucune condition de santé avec preuves fiables d\'efficacité. NHS : homéopathie hors prescriptions de routine.',
        'Placebo et guérison spontanée existent. Ce n\'est pas la preuve du slogan « mieux que le placebo, prouvé ».',
      ],
    },
    anglesMorts: [
      'Comment informer sans mépris un patient qui demande de l\'homéopathie, tout en ne retardant pas les soins recommandés ?',
      'Quelle place pour les approches non médicamenteuses validées (activité physique, etc.) que la HAS oppose au « tout médicament » ?',
      'Faut-il encore des essais de haute qualité sur des indications précises, ou le dossier institutionnel suffit-il à clore le remboursement ?',
      'Comment parler du placebo éthique sans le confondre avec une preuve de principe actif ?',
    ],
  },
  'osteopathie-soigne-mieux-medecine': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« L\'ostéo soigne mieux que la médecine classique » pose une hiérarchie générale sans essai de non-infériorité globale.',
        'Il fusionne soulagement subjectif, manipulations et « tout le corps » marketing en une victoire sur la médecine.',
        'En débat, ce raccourci évite Inserm 2012 et LC-OSTEO : rachis au mieux modeste ; vs placebo de manipulation, effet faible / non cliniquement pertinent.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Inserm 2012 : résultats inconstants sur le rachis ; au mieux intérêt modeste ; autres indications non concluantes ; risque cervical rare mais grave.',
        'LC-OSTEO (JAMA Intern Med 2021, n=400) : vs manipulations factices, pas d\'avantage cliniquement pertinent sur le retentissement de la lombalgie.',
        'NICE et guides lombalgie : panier de soins multimodal — pas « ostéo > médecine ».',
      ],
    },
    anglesMorts: [
      'Quelle place des manipulations manuelles dans une prise en charge multimodale de la lombalgie (activité, kiné, antalgie) ?',
      'Comment harmoniser formations et actes (ostéo exclusif vs professionnel de santé) pour la sécurité cervicale ?',
      'Quelles indications hors rachis mériteraient encore des essais robustes avant marketing ?',
      'Comment distinguer kinésithérapie, ostéopathie et rhumatologie dans l\'information au patient ?',
    ],
  },
  'tdah-gosses-capricieux': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« Les TDAH, ce sont juste des gosses capricieux, mal éduqués » transforme une catégorie clinique en faute parentale.',
        'Il efface héritabilité, critères multi-milieux et classifications OMS / APA au profit d\'un jugement moral.',
        'En débat, ce raccourci évite la HAS 2024 : trouble du neurodéveloppement, pas « caprice ».',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'HAS 2024 : TDAH = trouble du neurodéveloppement ; ~5 % enfants ; héritabilité >70 % ; critères CIM-11 / DSM-5-TR.',
        'OMS (CIM-11 6A05) et NICE NG87 : même cadre — diagnostic spécialisé, retentissement dans plusieurs milieux.',
        'Les PEHP aident à adapter l\'éducation au trouble ; ils ne prouvent pas que « mal éduquer » crée le TDAH.',
      ],
    },
    anglesMorts: [
      'Comment réduire le surdiagnostic sans nier le sous-diagnostic (notamment chez les filles) ?',
      'Quel accès réel aux médecins formés et aux aménagements scolaires hors grands centres ?',
      'Quelle place du méthylphénidate vs interventions non médicamenteuses selon l\'intensité ?',
      'Comment parler du rôle du milieu (prématurité, stress) sans retomber dans le slogan « c\'est la faute des parents » ?',
    ],
  },
  'autodiag-reseaux-ca-me-suffit': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« J\'ai vu les caractéristiques, ça me suffit » transforme une checklist virale en diagnostic.',
        'Il ferme la porte au parcours clinique et aux diagnostics différentiels.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'info.gouv : sensibiliser utile ; autodiag ≠ accompagnement.',
        'HAS/NICE : entretien, multi-milieux, comorbidités — pas un scroll.',
      ],
    },
    anglesMorts: [
      'Comment orienter vers le soin malgré la pénurie sans pathologiser tout le monde ?',
      'Quelle part des primo-consultations arrive déjà avec une étiquette réseaux ?',
    ],
  },
  'maintenant-tous-hpi-tdah-autiste': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« Maintenant tous les gosses sont HPI, TDAH, autiste » ironise une « épidémie d\'étiquettes » pour ridiculiser parents et diagnostics.',
        'Il fusionne HPI, TDAH et TSA comme si c\'était la même mode, et traite la hausse comme une blague.',
        'En débat, ce raccourci évite registres, DSM-5, boom psy / PCO et le mécanisme « plus de tests → plus de détection ».',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        '« Tous » est faux. Hausse TSA réelle (registres) + spectre DSM-5 + formes sans DI mieux vues.',
        'Corrélation d\'accès : psychologues DREES ×2,7 (2014→2024), méthylphénidate ×3,3, PCO ~90 000 — tendances parallèles, pas un r inventé.',
        'Hansen : ~60 % d\'une hausse DK liée au reporting. Le post-Covid accélère ; il n\'explique pas toute la courbe depuis les années 1990.',
      ],
    },
    anglesMorts: [
      'Peut-on publier une vraie corrélation SNDS (actes psy / bilans) ↔ primo-diagnostics TND par cohorte et département ?',
      'Quelle part post-2020 est rattrapage Covid vs réforme méthylphénidate 2021 vs vraie demande ?',
      'Faut-il séparer HPI (seuil QI) des TND médicaux dans le débat public ?',
      'Quel effet des réseaux / autodiagnostics sur la demande, distinct de la prévalence clinique validée ?',
    ],
  },
  'vitamines-tous-les-jours-forme': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« Il faut prendre des vitamines tous les jours pour être en forme » transforme une molécule vitale en ordonnance marketing.',
        'Il fusionne carence réelle, fatigue banale et rayon pharma.',
        'En débat, il évite Anses (assiette d\'abord) et le distinguo scorbut / « boost ».',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Vitamines essentielles ; carences historiques et mondiales documentées (ODS, OMS).',
        'Anses : pop. générale bien nourrie → compléments non nécessaires ; trop ≠ mieux.',
        'Vitamine C : scorbut, pas fatigue/cancer (NCI). e-penser aligne le même distinguo.',
      ],
    },
    anglesMorts: [
      'Comment mieux encadrer les allégations « immunité / forme » sur les compléments ?',
      'Quelle part des ~22 % d\'adultes Inca 3 prend vraiment un complément utile vs purement marketing ?',
      'Vitamine D / hiver : voir fiche dédiée — qui cible encore un dosage systématique en France ?',
    ],
  },
  'vitamine-d-hiver-complement-soleil': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« En hiver faut prendre de la vitamine D, y a plus de soleil, on te le répète partout » vend la gélule comme rituel d\'automne.',
        'Il transforme un vrai sujet soleil/latitude en file d\'attente pharmacie.',
        'En débat, il saute l\'assiette Anses (poissons gras, huile de foie de morue…) et HCSP (pas d\'autoprescription).',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Moins de soleil : vrai. Méthode : assiette (poissons gras…) → complément si besoin — pas laisser une carence.',
        'Une portion de hareng / sardines / c.à.c. d\'huile de foie de morue peut coller à la RNP du jour ; Inca 3 (~3 µg) dit surtout qu\'on mange peu de ces aliments.',
        'HCSP : éviter l\'autoprescription de masse ; pas de dépistage pop. générale.',
      ],
    },
    anglesMorts: [
      'Comment aligner pratique de ville (prescription hivernale) et reco HCSP sans alimenter le rayon « boost » ?',
      'Faut-il un message public France type NHS (10 µg/j hiver) sans glisser en autoprescription libre ?',
      'Comment faire remonter la conso de poissons gras sans que le marketing récupère le créneau ?',
    ],
  },
  'vitamine-c-boost-immunite-rhume': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« La vitamine C booste l\'immunité et soigne le rhume » vend une ampoule comme anti-rhume.',
        'Il recycle Pauling en argument d\'autorité.',
        'En débat, il évite Cochrane (incidence ≈ nulle) et le petit effet durée.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Cochrane : RR incidence 0,97 pop. générale ; −8/−14 % durée en prise régulière.',
        'Thérapie au premier symptôme : pas d\'effet constant. Stress extrême = exception.',
        'NCI : pas un traitement cancer. Scorbut = vraie indication.',
      ],
    },
    anglesMorts: [
      'Faut-il encore des RCT thérapeutiques bien dimensionnés au début des symptômes ?',
      'Comment parler du −8 % de durée sans nourrir le slogan « soigne » ?',
    ],
  },
  'jus-orange-matin-essentiel-forme': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Le marketing sous-entend : C du jus = énergie toute la journée.',
        'Il vend une boisson sucrée comme fruit « tonus durable ».',
        'En débat, il évite fibres / CG et Ameli (jus ≠ fruit).',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'C ≠ carburant. Jus = sucres libres concentrés, peu de fibres.',
        'IG/CG : orange croquée plus douce qu\'un verre. Repères : ≠ fruit, ~1 verre max.',
      ],
    },
    anglesMorts: [
      'Mesurer le « coup de barre » post-jus à jeun en vie réelle (CGM) ?',
      'Durcir le PNNS sur 100 % pur jus vs nectar ?',
    ],
  },
  'chatgpt-conscient-comprend': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« ChatGPT est conscient » transforme une illusion de conversation en preuve de vécu.',
        'Il anthropomorphise un prédicteur de texte.',
        'En débat, il évite Butlin/Long et le distinguo performance linguistique / conscience.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Butlin/Long 2023 : aucun système actuel n\'est un fort candidat pour la conscience.',
        'Haut-commissariat : l\'imaginaire de la machine consciente dépasse les outils déployés.',
        'Débat ouvert sur le futur — pas le slogan présent.',
      ],
    },
    anglesMorts: [
      'Quels indicateurs faudrait-il pour prendre au sérieux une conscience machine future ?',
      'Comment parler d\'éthique du « welfare » IA sans valider le slogan actuel ?',
      'Où s\'arrête la métaphore « comprend » en pédagogie grand public ?',
    ],
  },
  'ia-ne-hallucine-plus': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Il vend l\'infaillibilité marketing des nouveaux modèles.',
        'Il décourage la vérification humaine.',
        'En débat, il évite les papers OCDE qui listent encore les hallucinations.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'OCDE 2023–2024 : hallucinations et pollution informationnelle restent des risques centraux.',
        'Plausible ≠ vrai. Progrès ≠ fin des inventions crédibles.',
      ],
    },
    anglesMorts: [
      'Quels garde-fous (RAG, citations, refus) baissent vraiment le taux d\'erreur utile ?',
      'Comment mesurer la sur-confiance des utilisateurs non experts ?',
    ],
  },
  'ia-va-remplacer-humain': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Il passe de « certaines tâches » à « l\'humain » tout entier.',
        'Il recycle la peur luddite / SF en slogan total.',
        'En débat, il évite OIT/OCDE : exposition ≠ extinction.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'OIT : effet dominant = augmentation ; autom. potentielle limitée en part d\'emploi.',
        'OCDE : redéfinition des tâches et qualité de l\'emploi.',
        'Des métiers bougent — ce n\'est pas « remplacer l\'humain ».',
      ],
    },
    anglesMorts: [
      'Quel impact sur les embauches de juniors dans les métiers les plus exposés ?',
      'Comment former sans promettre ni l\'apocalypse ni le « rien ne change » ?',
    ],
  },
  'gratuit-vous-etes-le-produit': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Il résume le modèle pub/data en une punchline.',
        'Il devient faux quand on l\'applique à tout ce qui est gratuit.',
        'En débat, il évite CNIL/CEPD : cadre, consentement, alternatives.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'CNIL/LINC : gratuité → souvent monétisation attention/données.',
        'Contre-exemples : service public, dons, freemium, open source.',
        'CEPD : encadre consentir-ou-payer — le modèle existe, le droit aussi.',
      ],
    },
    anglesMorts: [
      'Publicité contextuelle vs comportementale : quel compromis viable ?',
      'Comment financer l\'info en ligne sans dark patterns ?',
    ],
  },
  'reseaux-rendent-tous-accro': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Il pathologise tout usage des réseaux.',
        'Il confond design captant et diagnostic clinique pour tous.',
        'En débat, il évite Anses (usage problématique) et OMS (gaming = minorité).',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Anses : pas d\'addiction réseaux dans les classifications.',
        'OMS gaming disorder : petite proportion.',
        'Risques santé mentale adolescents : réels — sans le « tous accro ».',
      ],
    },
    anglesMorts: [
      'Faut-il un diagnostic CIM dédié aux réseaux, ou le continuum usage problématique suffit-il ?',
      'Quelles obligations de design pour les mineurs (Anses) ?',
    ],
  },
  'plus-aucune-vie-privee-en-ligne': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Il transforme un malaise légitime en nihilisme « à quoi bon ».',
        'Il efface RGPD et CNIL.',
        'En débat, il fusionne pub ciblée, fuites et État dans un même « plus rien ».',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Tracking et risques : réels (CNIL).',
        'RGPD : droits et sanctions — incompatible avec « aucune » vie privée juridique.',
        'Imparfait ≠ nul.',
      ],
    },
    anglesMorts: [
      'Comment renforcer l\'effectivité du RGPD face aux géants ?',
      'Où séparer débat pub commerciale et débat renseignement d\'État ?',
    ],
  },
  'ia-hallucine-pas-confiance': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« L\'IA hallucine / dit n\'importe quoi / aucune confiance » fusionne risque réel et invalidation totale.',
        'Il traite toute sortie comme du bruit inutilisable.',
        'En débat, il évite le cadrage CNIL/OCDE : vérifier selon l\'enjeu.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Hallucinations et sur-confiance : documentés (CNIL, OCDE).',
        '« N\'importe quoi » est trop fort : souvent utile, parfois faux de façon convaincante.',
        'Règle : confiance calibrée + vérification — ni aveugle, ni rejet total.',
      ],
    },
    anglesMorts: [
      'Quels domaines doivent interdire l\'IA sans validation humaine obligatoire ?',
      'Comment enseigner la vérification sans tuer l\'adoption utile ?',
    ],
  },
  'ia-consomme-enormement-eau': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« L\'IA consomme énormément d\'eau » / « ça pompe le lac » dramatise sans échelle.',
        'Il colle une requête au totaux data centers mondiaux.',
        'En débat, il évite chasse d\'eau / douche et le distinguo ml vs Md L.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        '1 prompt (ml) ≪ 1 chasse (6–9 L) ≪ 1 douche courte (~35 L ADEME).',
        'AIE : ~560 Md L eau DC 2023 — vrai dossier d\'agrégat, pas le lac à chaque chat.',
        'Li et al. : empreinte réelle, variable, sous-déclarée.',
      ],
    },
    anglesMorts: [
      'Comment imposer un reporting scope 1+2 eau séparé pour les charges IA ?',
      'Faut-il localiser les entraînements hors bassins en stress hydrique ?',
    ],
  },
  'ia-moins-eau-que-viande-vache': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Le slogan steak ridiculise l\'inquiétude eau via un clash d\'unités.',
        'Il peut servir à nier tout enjeu eau de l\'IA.',
        'En débat, la calibration utile est chasse / douche.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        '1 prompt ≪ 1 chasse ≪ 1 douche (eau potable).',
        'Agrégat DC : toujours sur la table.',
        'Le chiffre bœuf : Ailleurs (arithmétique vs pédagogie).',
      ],
    },
    anglesMorts: [
      'Faut-il standardiser des repères « X prompts = 1 chasse » dans la com grand public ?',
      'Comment parler d\'eau bleue des DC sans minimiser l\'empreinte alimentaire ?',
    ],
  },
  'gras-sucres-bons-mauvais': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Binarise gras/sucres en équipe du mal vs du bien.',
        'Évite doses, types et qualité (OMS/Anses).',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Lipides et glucides utiles ; plafonds sucres libres / profils lipidiques.',
        'Qualité + quantité > listes noires TV.',
      ],
    },
    anglesMorts: ['Comment vulgariser oméga-3 / fibres sans nourrir un nouveau totem ?'],
  },
  'super-aliments-miracles': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Vend un ingrédient saisonnier comme assurance santé.',
        'Évite le PNNS / la diversité.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Pas de catégorie officielle superfood.',
        'Assiette variée > totem goji/spiruline.',
      ],
    },
    anglesMorts: ['Mieux encadrer les allégations « super-aliment » en rayon ?'],
  },
  'cures-detox-nettoient-organisme': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Promet un nettoyage post-fêtes par jus/bouillon.',
        'Floute « toxines » wellness vs médecine.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Inserm : foie/reins déjà efficaces.',
        'EFSA : allégations détox alimentaires rejetées.',
      ],
    },
    anglesMorts: ['Comment parler reprise alimentaire après fêtes sans le mot détox ?'],
  },
  'cinq-fruits-legumes-slogan-seul': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Ferme le dossier nutrition sur un slogan unique.',
        'Oublie portions, jus exclus, légumineuses.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        '5 portions 80–100 g : utile (Ameli/OMS).',
        'PNNS plus large : légumineuses, céréales, etc.',
      ],
    },
    anglesMorts: ['Mesurer si le public comprend « portion » vs « 5 fruits entiers » ?'],
  },
  'minceur-sante-regimes-express': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Assimile minceur magazine et santé.',
        'Vend la perte rapide comme réussite.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Anses : régimes express déséquilibrés / reprise.',
        'HAS/OMS : parcours, pas look TV.',
      ],
    },
    anglesMorts: ['Réguler les challenges minceur télé-réalité / influenceurs ?'],
  },
  'sans-gluten-lactose-toujours-plus-sain': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Transforme le logo « sans » en sésame santé.',
        'Ignore indication médicale vs mode.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Sans gluten : surtout cœliaque.',
        'Sans sucre ajouté ≠ sans sucres libres. Composition > logo.',
      ],
    },
    anglesMorts: ['Part réelle d\'achats « sans gluten » hors diagnostic en France ?'],
  },
  'fait-maison-seul-vertueux': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        'Oppose maison vertueux vs usine vicieuse.',
        'Ignore surgelés/bruts utiles et desserts maison gras/sucrés.',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Ameli/OMS : surgelés/conserves OK.',
        'Anses : pas de binaire NOVA pour éduquer.',
      ],
    },
    anglesMorts: ['Comment parler AUT sans diaboliser toute industrie alimentaire ?'],
  },
  'mauvais-cholesterol-mais-plus-bon-ca-va': {
    poncif: { label: 'Ce que fait dire le poncif', paragraphs: ['Le HDL rachète le LDL.', 'Ignore cibles selon risque global.'] },
    debunk: { label: 'Ce que tiennent les séries', paragraphs: ['LDL = cible ESC/Santé.fr.', 'HDL haut ≠ absolution.'] },
    anglesMorts: ['Place du non-HDL / apoB dans le discours grand public ?'],
  },
  'vin-french-paradoxe-bon-coeur': {
    poncif: { label: 'Ce que fait dire le poncif', paragraphs: ['Vend le rouge comme médicament cardiaque.', 'Recycle le French paradoxe.'] },
    debunk: { label: 'Ce que tiennent les séries', paragraphs: ['OMS : pas de seuil sûr.', 'Inserm : pas de bénéfice faible dose.'] },
    anglesMorts: ['Comment communiquer les repères SPF sans qu\'on les lise comme une invitation ?'],
  },
  'alcool-digestif-fait-digerer': {
    poncif: { label: 'Ce que fait dire le poncif', paragraphs: ['Le cognac « aide » après le repas.'] },
    debunk: { label: 'Ce que tiennent les séries', paragraphs: ['BMJ : vidange plus lente.', 'Ameli : irritation / gastrite.'] },
    anglesMorts: ['Effet culturel du mot digestif sur la conso post-repas ?'],
  },
  'peu-de-cigarettes-sans-danger': {
    poncif: { label: 'Ce que fait dire le poncif', paragraphs: ['1–4 cig. / soirée = anodin.'] },
    debunk: { label: 'Ce que tiennent les séries', paragraphs: ['TIS/HCL : ×3 infarctus.', 'Pas de seuil sûr.'] },
    anglesMorts: ['Mieux mesurer le tabagisme « social » weekend-only ?'],
  },
  'cigarette-detend-concentre': {
    poncif: { label: 'Ce que fait dire le poncif', paragraphs: ['Clope = calme / focus.'] },
    debunk: { label: 'Ce que tiennent les séries', paragraphs: ['Nicotine stimulante.', 'Calme = fin du manque.'] },
    anglesMorts: ['Pédagogie sevrage sur le craving vs stress réel ?'],
  },
  'tabac-rouler-plus-naturel-moins-nocif': {
    poncif: { label: 'Ce que fait dire le poncif', paragraphs: ['Sans additifs = moins toxique.'] },
    debunk: { label: 'Ce que tiennent les séries', paragraphs: ['HCL : souvent plus goudrons/CO.', 'Sans filtre.'] },
    anglesMorts: ['Évolution des compositions « sans additifs » industrielles ?'],
  },
  'sport-nettoie-poumons-tabac': {
    poncif: { label: 'Ce que fait dire le poncif', paragraphs: ['Le footing efface la clope.'] },
    debunk: { label: 'Ce que tiennent les séries', paragraphs: ['HCL : pas de compensation.', 'TIS : CO à l\'effort.'] },
    anglesMorts: ['Sport comme levier de sevrage sans mythe « nettoyage » ?'],
  },
  'nicotine-vape-meme-poison-combustion': {
    poncif: { label: 'Ce que fait dire le poncif', paragraphs: ['Amalgame nicotine / fumée / vape.'] },
    debunk: { label: 'Ce que tiennent les séries', paragraphs: ['Combustion = gros du risque.', 'Vape = sevrage fumeurs, pas anodine.'] },
    anglesMorts: ['Données long terme vape FR à renforcer ?'],
  },
  'trop-tard-arreter-tabac': {
    poncif: { label: 'Ce que fait dire le poncif', paragraphs: ['Après 30 ans, autant continuer.'] },
    debunk: { label: 'Ce que tiennent les séries', paragraphs: ['TIS : bénéfices dès 24 h.', 'À tout âge.'] },
    anglesMorts: ['Messages ciblés seniors fumeurs longue durée ?'],
  },
  'arreter-tabac-avant-30-poumons-neufs': {
    poncif: {
      label: 'Ce que fait dire le poncif',
      paragraphs: [
        '« Avant 30 = poumons comme neufs » promet un reset total.',
        'Peut servir à retarder l\'arrêt (« j\'ai jusqu\'à 29 »).',
      ],
    },
    debunk: {
      label: 'Ce que tiennent les séries',
      paragraphs: [
        'Doll–Peto/OMS : ~+10 ans ; quasi-annulation de l\'excès de mortalité.',
        'Ameli : cancer poumon ~2 % à 75 ans si arrêt à 30 — pas « zéro / comme neufs ».',
      ],
    },
    anglesMorts: [
      'Comment dire « arrête tôt » sans laisser croire qu\'avant 30 on peut fumer sans trace ?',
    ],
  },
};

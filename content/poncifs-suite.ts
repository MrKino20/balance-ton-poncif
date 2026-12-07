import type { Poncif } from "@/lib/types";

/**
 * Phrases ajoutées le 8 novembre 2026.
 * Même règle : la phrase tombe seulement dans le périmètre mesuré.
 */
export const PONCIFS_SUITE: Poncif[] = [
  {
    slug: "dechets-nucleaires",
    title: "On ne sait pas traiter les déchets nucléaires",
    themes: ["energie"],
    tags: ["déchets", "recyclage", "andra", "la hague"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Le recyclage décrit ici est celui du combustible usé traité à La Hague, en France. Ce n'est pas le régime de tous les pays nucléaires.",
    ],
    argumentaireCourt:
      "« On ne sait pas traiter les déchets nucléaires » est faux pour le procédé français. Orano et l'Andra : 96 % du contenu du combustible usé est récupérable. Les 4 % restants sont vitrifiés. Fin 2024, les déchets de haute activité : 4 717 m³.",
    reviewed: "2026-11-08",
    summary: [
      "En France, le combustible usé des réacteurs est retraité. L'Andra et Orano décrivent le même partage : environ 96 % du contenu est de l'uranium et du plutonium récupérables, 4 % sont des produits de fission et des actinides mineurs, coulés dans du verre.",
      "Fin 2024, l'inventaire national compte 4 717 m³ de déchets de haute activité. La part française des colis vitrifiés CSD-V issus de La Hague est de 3 956 m³.",
      "Ce volume n'est pas celui de tous les déchets radioactifs. Les déchets de très faible activité et de faible ou moyenne activité à vie courte se comptent en centaines de milliers de mètres cubes. « Minuscule » ne décrit que la haute activité.",
    ],
    figures: [
      { value: "96 %", label: "Contenu récupérable", detail: "Uranium et plutonium du combustible usé traité. Les 4 % restants sont vitrifiés." },
      { value: "4 717 m³", label: "Haute activité, fin 2024", detail: "Inventaire national Andra, tous colis HA. Pas le volume de tous les déchets radioactifs." },
      { value: "3 956 m³", label: "CSD-V français", detail: "Colis de déchets vitrifiés de La Hague, part française, fin 2024. Colis industriel d'environ 180 L." },
      { value: "Pas enfouis", label: "Aujourd'hui", detail: "Ces verres sont entreposés à La Hague. Cigéo n'est pas un stockage en service." },
    ],
    facts: [
      {
        heading: "Un procédé industriel, pas une inconnue",
        paragraphs: [
          "La page Andra sur les colis CSD-V d'Orano La Hague reprend le bilan matière du traitement : 96 % du contenu du combustible usé est récupérable, 4 % constituent les déchets ultimes de ce traitement, incorporés à du verre. Orano, exploitant de l'usine, décrit le même partage, y compris la réutilisation d'une partie du plutonium dans le combustible MOX.",
          "« On ne sait pas » ne correspond pas à une usine qui fonctionne. « Il ne reste plus rien » ne correspond pas non plus : les 4 % existent, ils sont radioactifs, et ils sont comptés.",
        ],
      },
      {
        heading: "Le volume qui est petit, et celui qui ne l'est pas",
        paragraphs: [
          "L'inventaire Andra, fin 2024, retient 4 717 m³ de déchets de haute activité au total, dont 3 956 m³ de CSD-V français produits à La Hague. Un colis industriel fait de l'ordre de 180 litres, pour environ 400 kg de verre.",
          "Orano indique que la haute activité représente moins de 200 m³ par an et 0,2 % du volume des déchets radioactifs, et que 90 % de ce volume est de faible ou de très faible activité. Ce 90 % est une donnée d'exploitant. Le volume total, lui, n'est pas celui d'une piscine : la fiche ne le réduit pas aux 4 717 m³.",
        ],
      },
    ],
    limits: [
      "Récupérer 96 % du contenu n'efface pas les 4 %. Le verre de haute activité reste à gérer sur des durées très longues.",
      "L'entreposage à La Hague n'est pas un stockage géologique. Cigéo n'est pas autorisé. Les premiers colis de haute activité n'y sont pas attendus avant les années 2080 si le stockage est autorisé.",
      "Le volume de haute activité ne dit rien de la radiotoxicité. Un petit volume peut être très radioactif. C'est le cas de ces verres.",
      "96 % et 4 % décrivent le contenu du combustible traité, pas 96 % de tous les déchets radioactifs produits par la filière.",
    ],
    sources: [
      {
        title: "Colis de déchets vitrifiés CSD-V, Orano La Hague",
        publisher: "Andra, Inventaire national",
        url: "https://inventaire.andra.fr/families/colis-de-dechets-vitrifies-csd-v-oranola-hague",
        date: "Inventaire fin 2024",
        note: "3 956 m³ de CSD-V français. 96 % récupérables, 4 % vitrifiés.",
      },
      {
        title: "Inventaire national des matières et déchets radioactifs",
        publisher: "Andra",
        url: "https://inventaire.andra.fr/inventaire",
        date: "Fin 2024",
        note: "4 717 m³ de déchets de haute activité.",
      },
      {
        title: "L'entreposage des déchets les plus radioactifs à La Hague",
        publisher: "Andra",
        url: "https://www.andra.fr/comment-sont-entreposes-les-dechets-les-plus-radioactifs-dans-les-coulisses-du-site-dorano-la-hague",
        date: "2024",
        note: "Les verres sont dans des puits ventilés. Le hall T7 accueille 3 600 colis, pour une capacité supérieure à 24 000.",
      },
      {
        title: "Déchets nucléaires et recyclage",
        publisher: "Orano",
        url: "https://www.orano.group/fr/idees-recues/dechets-nucleaires-recyclage",
        date: "Page exploitant",
        note: "Même partage 96 / 4. Haute activité : moins de 200 m³/an et 0,2 % du volume. Orano est l'exploitant, pas l'inventaire public.",
      },
    ],
    argumentaire:
      "« On ne sait pas traiter les déchets nucléaires » est faux pour le procédé utilisé en France. Andra et Orano : 96 % du contenu du combustible usé est de l'uranium et du plutonium récupérables, 4 % sont vitrifiés. Fin 2024, l'inventaire compte 4 717 m³ de haute activité, dont 3 956 m³ de colis vitrifiés français de La Hague. Ces verres sont entreposés, pas enfouis : Cigéo n'est pas en service. Le petit volume concerne la haute activité, pas l'ensemble des déchets radioactifs. Sources : inventaire Andra et page Orano.",
  },
  {
    slug: "nucleaire-recyclage-mensonge",
    title: "Le recyclage nucléaire, c'est un mensonge : en pratique presque rien n'est recyclé",
    themes: ["energie"],
    tags: ["nucléaire", "recyclage", "orano", "mox", "jdp", "la hague"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "Beaucoup de pays (ex. États-Unis) ne retraitent pas le combustible usé : cycle « ouvert », stockage direct. La France a un cycle avec retraitement à La Hague — ce n'est pas le régime mondial. Le Jury de déontologie publicitaire (2022) a jugé trompeuse une pub Orano « 96 % recyclable » collée au verre/plastique : le recyclage effectif actuel porte surtout sur ~1 % (plutonium → MOX).",
    ],
    argumentaireCourt:
      "Trop absolu. Oui : « 96 % recyclé comme le verre » est trompeur (JDP 2022) — l'uranium récupéré n'est pas tout réutilisé aujourd'hui ; mono-recyclage, pas boucle infinie. Non : « rien n'est recyclé / pur mensonge » est faux — le Pu est recyclé en MOX (~10 % de l'élec. nucléaire FR selon filière). Récupérable ≠ recyclé ≠ recyclage illimité.",
    reviewed: "2026-12-03",
    summary: [
      "Reportages (Sur le front / Complément d'enquête) et débats collent souvent « 96 % » et « on nous ment ». Deux raccourcis s'affrontent.",
      "Andra/Orano : ~96 % du contenu du combustible usé = U + Pu récupérables ; ~4 % déchets vitrifiés. Aujourd'hui, le recyclage industriel effectif, c'est surtout le plutonium en MOX (~1 % de la masse) ; l'uranium de retraitement est largement entreposé.",
      "JDP 2022 : pub « 96 % recyclable » façon verre/plastique = trompeuse. Mais nier tout recyclage efface Melox / 22 réacteurs moxés.",
    ],
    figures: [
      {
        value: "~96 %",
        label: "Récupérable (masse)",
        detail: "U (~95 %) + Pu (~1 %) séparables à La Hague. Mot-clé : récupérable — pas « déjà recyclé en électricité ».",
      },
      {
        value: "~1 %",
        label: "Recyclé en pratique (masse)",
        detail: "Ordre JDP / débat public : plutonium réutilisé en MOX. L'URT n'est pas massivement réinjecté aujourd'hui.",
      },
      {
        value: "~10 %",
        label: "Élec. nucléaire « recyclée »",
        detail: "Ordre de grandeur filière (SFEN/Orano) : part de l'électricité des centrales FR issue de matières recyclées (MOX).",
      },
      {
        value: "Mono",
        label: "Pas à l'infini",
        detail: "MOX usé : en général pas retraité aujourd'hui (ASNR). Multi-recyclage / RNR = perspectives, pas le parc actuel.",
      },
    ],
    facts: [
      {
        heading: "Ce que disent les reportages — et ce qu'ils collent",
        paragraphs: [
          "Hugo Clément (Sur le front, 2022) insiste surtout sur transports, piscines de La Hague, entreposage provisoire et calendrier de Bure/Cigéo — pas sur une démonstration chimique que « zéro atome n'est recyclé ». Complément d'enquête (2023) parle explicitement du « mythe du recyclage à l'infini » et du parcours de l'uranium de retraitement.",
          "Le slogan « on nous ment, en pratique ce n'est pas recyclable » mélange trois objets : (1) pub « 96 % » trop belle, (2) mono-recyclage réel du Pu, (3) absence de stockage définitif en service. Ce sont trois dossiers.",
        ],
      },
      {
        heading: "Récupérable ≠ recyclé (le nœud JDP)",
        paragraphs: [
          "À La Hague, le combustible UOX usé est traité : on sépare uranium et plutonium des ~4 % de produits de fission / actinides mineurs, vitrifiés (déchets HA). Andra et Orano convergent sur ce bilan matière.",
          "Le Jury de déontologie publicitaire (avis 625/20, 2022) a jugé trompeuse une campagne Orano qui mettait « 96 % du combustible usé est recyclable » au même niveau que verre et plastique. Motif : le recyclage effectif aujourd'hui concerne surtout ~1 % (plutonium → combustible MOX) ; le reste récupéré (uranium) est largement stocké sans réutilisation concrète massive.",
          "Donc : critiquer le « 96 % recyclé / comme le tri sélectif » = fondé. Transformer ça en « rien n'est recyclé, tout est mensonge » = faux. Melox fabrique du MOX ; ~22 réacteurs 900 MWe l'utilisent (ASNR/CNE).",
        ],
      },
      {
        heading: "Ce que le parc fait vraiment",
        paragraphs: [
          "Mono-recyclage : on recycle une fois le Pu du UOX usé. Le MOX irradié n'est en général pas retraité actuellement — il s'entrepose à La Hague (ASNR). Ce n'est pas un cycle fermé infini.",
          "L'uranium de retraitement (URT) peut être ré-enrichi (URE) ; la filière l'a fait à certaines périodes (y compris via l'étranger — sujet médiatique 2022-2023). Aujourd'hui, une grande part reste un stock de matière, pas un flux « recyclé chaque année à 95 % ».",
          "Les ~4 % vitrifiés restent des déchets de haute activité à gérer sur le très long terme (entreposage ; Cigéo projet, pas en service). Le recyclage réduit volume/radiotoxicité relative vs cycle ouvert, il n'efface pas le dossier déchets — voir fiche « On ne sait pas traiter les déchets nucléaires ».",
        ],
      },
    ],
    limits: [
      "Chiffres « 10 % de l'électricité » et « 1 % de la masse » sont des ordres de grandeur de débat public / filière — pas un inventaire Andra ligne à ligne.",
      "Politique URE / contrats internationaux évolue ; ne pas figer 2026 comme éternité.",
      "Sûreté des piscines et calendrier Cigéo : débats réels, distincts du taux de recyclage.",
      "Fiche informative.",
    ],
    lectures: [
      {
        label: "Ce que fait dire le poncif",
        paragraphs: [
          "Il transforme une critique juste du marketing « 96 % » en négation de tout retraitement/MOX.",
          "Il fusionne pub trompeuse, mono-recyclage et retard Cigéo en un seul « mensonge ».",
        ],
      },
      {
        label: "Ce que tiennent les séries",
        paragraphs: [
          "JDP : « 96 % recyclable » façon verre = trompeur. ASNR/Andra : traitement La Hague + MOX réels ; URT surtout stock ; MOX usé pas retraité en routine.",
          "Débat ouvert : multi-recyclage, RNR, densification des piscines — pas « tout est fake » ni « tout est recyclé ».",
        ],
      },
    ],
    chart: {
      title: "Combustible usé — ordres de grandeur (masse)",
      unit: "%",
      note: "Lecture qualitative du débat JDP / filière. Pas un bilan Andra exhaustif.",
      data: [
        { label: "Récupérable (U+Pu)", value: 96 },
        { label: "Déchets vitrifiés", value: 4 },
        { label: "Recyclé Pu→MOX (~)", value: 1 },
      ],
    },
    sources: [
      {
        title: "Avis JDP n°625/20 — ENERGIES (publicité Orano)",
        publisher: "Jury de déontologie publicitaire",
        url: "https://www.jdp-pub.org/avis/avis-jdp-n625-20-energies/",
        date: "6 mai 2022",
        note: "« 96 % recyclable » vs verre/plastique jugé trompeur ; recyclage effectif ~1 % (Pu).",
      },
      {
        title: "Colis de déchets vitrifiés CSD-V — bilan 96 / 4",
        publisher: "Andra",
        url: "https://inventaire.andra.fr/families/colis-de-dechets-vitrifies-csd-v-oranola-hague",
        date: "Inventaire",
        note: "96 % récupérables, 4 % vitrifiés — contenu du combustible traité.",
      },
      {
        title: "Les installations du cycle du combustible (rapport ASNR)",
        publisher: "ASNR",
        url: "https://www.asnr.fr/sites/asnr/files/2026-05/Chapitre-10_Rapport-ASNR-2025.pdf",
        date: "2025",
        note: "MOX usé non retraité en routine ; entreposage La Hague ; densification piscines.",
      },
      {
        title: "Vrai ou fake : les déchets nucléaires sont-ils recyclables ?",
        publisher: "franceinfo",
        url: "https://www.franceinfo.fr/environnement/energie/nucleaire/vrai-oufake-les-dechetsnucleaires-sont-ils-recyclables_4873675.html",
        date: "8 déc. 2021",
        note: "Découpe grand public du 96 % / 4 %.",
      },
      {
        title: "Retraitement du combustible",
        publisher: "SFEN",
        url: "https://www.sfen.org/academie-235/lecon/retraitement-du-combustible/",
        date: "Fiche filière",
        note: "Mono-recyclage ; ~10 % élec. nucléaire issue de matières recyclées (ordre filière).",
      },
    ],
    argumentaire:
      "« Le recyclage nucléaire, c'est un mensonge / presque rien n'est recyclé » est partiellement vrai. JDP 2022 : « 96 % recyclable » façon verre = trompeur ; recyclage effectif surtout Pu→MOX (~1 % masse). Andra : 96 % récupérable, 4 % vitrifiés. MOX réel (ASNR) ; URT surtout stock ; pas de boucle infinie. Ni pub Orano totale, ni négation totale. Sources : JDP, Andra, ASNR, franceinfo, SFEN.",
  },
  {
    slug: "dechets-enterres",
    title: "Enterrer les déchets nucléaires irradie la planète",
    themes: ["energie", "environnement"],
    tags: ["cigéo", "radiation", "sous-sol", "andra"],
    verdict: "faux",
    solidity: 2,
    international: [
      "L'exposition moyenne citée est celle de la France métropolitaine, bilan IRSN repris par l'ASNR. La contrainte de dose de 0,25 mSv par an est celle des centres de stockage de l'Andra, pas une mesure de Cigéo en exploitation.",
    ],
    argumentaireCourt:
      "« Enterrer les déchets irradie la planète » est faux pour le rayonnement direct. Quelques mètres de roche arrêtent le gamma. Le colis reste radioactif. Le risque étudié est l'eau. Cigéo n'est pas en service.",
    reviewed: "2026-11-08",
    summary: [
      "Le sous-sol est déjà radioactif. Le bilan IRSN, toujours cité par l'Andra et l'ASNR, retient une exposition moyenne de 4,5 mSv par an en France métropolitaine, dont 2,9 mSv d'origine naturelle.",
      "Un colis de haute activité émet fortement. Ce n'est pas « aucune radiation sous terre ». Quelques mètres de roche suffisent à arrêter le rayonnement gamma direct. À la profondeur visée par Cigéo, de l'ordre de 500 m d'argile, ce rayonnement n'atteint pas la surface.",
      "La sûreté étudiée porte sur l'eau : quelques radionucléides solubles qui migreraient très lentement dans l'argile. Ce n'est pas un sol rendu radioactif par des rayons qui le traverseraient. Cigéo n'est pas autorisé. Les doses citées par l'Andra, de l'ordre de 0,001 à 0,01 mSv par an selon le dossier, sont des calculs, pas des mesures d'un site en service.",
    ],
    figures: [
      { value: "2,9 mSv", label: "Exposition naturelle", detail: "Sur 4,5 mSv/an en moyenne, France métropolitaine. Bilan IRSN. Radon environ 1,5 mSv." },
      { value: "0,25 mSv", label: "Contrainte par centre", detail: "Andra, dose ajoutée maximale retenue pour un centre de stockage. La limite publique toutes activités nucléaires est de 1 mSv/an." },
      { value: "0,001 mSv", label: "Estimation à Bure", detail: "Note de DUP Andra, 2020 : exposition atmosphérique maximale en fonctionnement, de l'ordre de 0,001 mSv/an. Un dossier antérieur parlait de 0,01. Calculs, pas mesures." },
      { value: "0,02 mSv", label: "Installations nucléaires", detail: "Ordre de grandeur de l'exposition moyenne liée aux installations, dans le même bilan. Moins de 1 % du total." },
    ],
    facts: [
      {
        heading: "Le sol est déjà une source",
        paragraphs: [
          "L'exposition moyenne en France métropolitaine est de 4,5 mSv par an dans le bilan IRSN de 2015, toujours utilisé par l'ASNR. Environ 2,9 mSv sont naturels : radon (environ 1,5 mSv), rayonnement du sol, ingestion, rayonnement cosmique. Le médical est de l'ordre de 1,5 à 1,6 mSv. Les installations nucléaires comptent pour environ 0,02 mSv, moins de 1 %.",
          "Cette radioactivité naturelle ne rend pas un colis de haute activité anodin. Elle montre seulement que « la planète souterraine n'émet rien » est faux, et que « enfouir irradie le sol comme une source nouvelle à la surface » ne décrit pas le rayonnement direct.",
        ],
      },
      {
        heading: "Ce que la roche arrête, et ce qu'elle n'annule pas",
        paragraphs: [
          "Le verre de haute activité est fortement radioactif. Dire qu'il n'émet aucune radiation une fois sous terre est faux. Dire que cette émission traverse des centaines de mètres d'argile et irradie la surface est faux aussi : quelques mètres de roche arrêtent le gamma direct. La profondeur retenue pour Cigéo est de l'ordre de 500 m dans l'argile du Callovo-Oxfordien.",
          "Le scénario de sûreté n'est pas un rayonnement qui perce le sol. C'est, sur de très longues durées, une eau qui atteindrait les colis, dissoudrait des radionucléides et les transporterait. Ce scénario est un modèle. Il n'est pas une mesure d'un stockage de haute activité en fonctionnement, puisqu'il n'y en a pas.",
          "La contrainte retenue par l'Andra pour chaque centre de stockage est de 0,25 mSv par an, plus basse que la référence internationale de 0,3 mSv. La limite pour le public, toutes activités nucléaires confondues, hors naturel et hors médical, est de 1 mSv par an. L'Andra compare 0,25 mSv à l'irradiation due aux radionucléides déjà présents dans le corps. Dans la note de synthèse de la DUP, l'exposition atmosphérique maximale estimée à Bure en fonctionnement est de l'ordre de 0,001 mSv par an. Un document du débat public retenait environ 0,01 mSv par an sur des hypothèses pessimistes. Après fermeture, la même note place l'exposition de long terme sous 0,02 mSv par an dans les scénarios étudiés. Ce sont des calculs de dossier. La couche citée est le Callovo-Oxfordien, à 500 mètres.",
        ],
      },
    ],
    limits: [
      "Le colis émet. La roche empêche ce rayonnement direct d'atteindre la surface. Les deux phrases sont vraies ensemble.",
      "Cigéo n'est pas autorisé. Aujourd'hui les verres sont à La Hague, dans des puits ventilés, pas à 500 m sous terre. Les colis de moyenne activité à vie longue sont envisagés vers les années 2040, la haute activité vers les années 2080, si le stockage est autorisé.",
      "0,001 et 0,01 mSv par an ne sont pas des doses mesurées sur un site ouvert. Deux dossiers ne donnent pas le même ordre de grandeur. Un modèle peut être révisé.",
      "La radioactivité naturelle du granite ou du radon n'est pas un argument pour dire que le déchet concentré est « rien ». La fiche ne fait pas cette équivalence.",
      "Le volume des déchets de faible activité est grand. Cette fiche porte sur le rayonnement d'un stockage profond de haute activité, pas sur l'emprise de tous les centres de surface.",
    ],
    sources: [
      {
        title: "L'exposition de la population française à la radioactivité",
        publisher: "ASNR, bilan IRSN",
        url: "https://recherche-expertise.asnr.fr/actualites/lexposition-population-francaise-radioactivite",
        date: "Bilan repris par l'ASNR",
        note: "4,5 mSv/an en métropole, dont 2,9 mSv naturels. Examens médicaux : 1,6 mSv. Rejets des centrales, essais et accidents : de l'ordre de 0,02 mSv.",
      },
      {
        title: "Colis de déchets vitrifiés et inventaire",
        publisher: "Andra",
        url: "https://inventaire.andra.fr/inventaire",
        date: "Fin 2024",
        note: "Les colis de haute activité sont inventoriés comme entreposés, pas comme stockés en couche géologique.",
      },
      {
        title: "Entreposage des déchets les plus radioactifs",
        publisher: "Andra",
        url: "https://www.andra.fr/comment-sont-entreposes-les-dechets-les-plus-radioactifs-dans-les-coulisses-du-site-dorano-la-hague",
        date: "2024",
        note: "Site actuel : La Hague. Le stockage profond reste un projet.",
      },
      {
        title: "Note de synthèse de la demande de DUP de Cigéo",
        publisher: "Andra",
        url: "https://www.andra.fr/sites/default/files/2020-11/DUP_Cigeo_note_de_synthese.pdf",
        date: "Novembre 2020",
        note: "Callovo-Oxfordien à 500 m. Exposition atmosphérique estimée à Bure : de l'ordre de 0,001 mSv/an. Contrainte de 0,25 mSv/an. Long terme étudié : sous 0,02 mSv/an. Dossier, pas un site en service.",
      },
      {
        title: "Geological Disposal Facilities for Radioactive Waste (SSG-14)",
        publisher: "AIEA",
        url: "https://www.iaea.org/publications/8420/geological-disposal-facilities-for-radioactive-waste",
        date: "Guide de sûreté",
        note: "Confinement et isolation de la biosphère : objectif de protection, pas d'irradiation planétaire.",
      },
    ],
    argumentaire:
      "« Enterrer les déchets nucléaires irradie la planète » est faux pour le rayonnement direct. Le colis de haute activité émet, et quelques mètres de roche arrêtent le gamma. L'Andra situe la couche du Callovo-Oxfordien à 500 m. Le sous-sol est déjà une source : bilan IRSN, 2,9 mSv naturels sur 4,5 mSv par an en moyenne. Le risque étudié est la migration lente de quelques radionucléides solubles, pas un rayon qui traverse l'argile. Cigéo n'est pas en service. Note de DUP : de l'ordre de 0,001 mSv/an à Bure en fonctionnement, contrainte 0,25 mSv/an, limite publique 1 mSv/an. Un dossier plus ancien parlait de 0,01. Ce sont des calculs. Sources : ASNR/IRSN, Andra.",
  },
  {
    slug: "reacteur-bombe",
    title: "Une centrale nucléaire peut exploser comme une bombe atomique",
    themes: ["energie"],
    tags: ["sûreté", "uranium", "réacteur"],
    verdict: "faux",
    solidity: 2,
    international: [
      "La distinction vaut pour les réacteurs électrogènes à eau, dont les réacteurs français. Elle ne décrit pas la conception d'une arme, qui est un autre objet.",
    ],
    argumentaireCourt:
      "« Une centrale peut exploser comme une bombe atomique » est faux. Le combustible d'un réacteur à eau est enrichi à quelques pour cent. Une arme est un autre objet. Tchernobyl n'a pas été une bombe.",
    reviewed: "2026-11-08",
    summary: [
      "Le combustible d'un réacteur à eau sous pression est de l'uranium enrichi à quelques pour cent en uranium 235. Une arme nucléaire utilise une matière et une géométrie prévues pour qu'une réaction en chaîne diverge en une explosion.",
      "Un réacteur peut connaître une fusion du cœur, une explosion de vapeur ou un rejet radioactif. Ce n'est pas une explosion atomique. L'accident de Tchernobyl, en 1986, a été une excursion de puissance suivie d'une explosion qui a détruit le bâtiment : pas une bombe.",
      "La phrase tombe sur la nature de l'explosion. Elle ne dit rien de la gravité d'un accident de réacteur, qui peut être majeure sans être une arme.",
    ],
    figures: [
      { value: "Quelques %", label: "Uranium 235 du combustible", detail: "Ordre de grandeur d'un combustible de réacteur à eau. Pas le seuil d'une matière d'arme." },
      { value: "Autre objet", label: "Une arme", detail: "Enrichissement et géométrie sans rapport avec un cœur de réacteur électrogène." },
      { value: "1986", label: "Tchernobyl", detail: "Explosion et incendie, destruction du réacteur, rejets. Pas une explosion nucléaire d'arme." },
    ],
    facts: [
      {
        heading: "Deux physiques, deux objets",
        paragraphs: [
          "Dans un réacteur à eau, la réaction en chaîne est entretenue, ralentie et pilotée. Le combustible n'a pas la composition d'une charge militaire. L'uranium naturel contient environ 0,7 % d'uranium 235. Le combustible des réacteurs à eau français est enrichi à quelques pour cent. Une arme exige un matériau d'un autre ordre et un assemblage conçu pour exploser.",
          "Le cœur ne peut pas se reconfigurer en une telle charge. Les accidents étudiés par l'autorité de sûreté sont la perte de refroidissement, la fusion du combustible, l'explosion d'hydrogène ou de vapeur, et les rejets. Aucun de ces accidents n'est une bombe atomique.",
        ],
      },
    ],
    limits: [
      "Faux pour « comme une bombe » ne veut pas dire « un accident est anodin ». Fusion du cœur et rejets sont des risques réels, avec des conséquences sanitaires et territoriales.",
      "La fiche ne donne pas un pourcentage d'enrichissement militaire : les ordres de grandeur suffisent, et les valeurs exactes dépendent de l'arme.",
      "D'autres filières que les réacteurs à eau existent dans le monde. La phrase vise les centrales électrogènes du type discuté en France.",
    ],
    sources: [
      {
        title: "L'énergie nucléaire en 14 questions",
        publisher: "CEA",
        url: "https://www.cea.fr/comprendre/Pages/energies/nucleaire/faq-nucleaire.aspx",
        date: "Page de référence",
        note: "Combustible des réacteurs à eau : uranium enrichi entre 3 et 5 %. La réaction est pilotée.",
      },
      {
        title: "La sûreté des centrales nucléaires",
        publisher: "ASNR",
        url: "https://reglementation-controle.asnr.fr/information/dossiers-pedagogiques/la-surete-des-centrales-nucleaires",
        date: "Dossier pédagogique",
        note: "L'accident grave décrit est une perte de refroidissement, puis une fusion du combustible et des rejets. Ce n'est pas une charge militaire.",
      },
    ],
    argumentaire:
      "« Une centrale nucléaire peut exploser comme une bombe atomique » est faux. Le combustible d'un réacteur à eau est enrichi à quelques pour cent en uranium 235, et la réaction est pilotée. Une arme est un autre objet. Un accident peut être une fusion du cœur, une explosion de vapeur ou d'hydrogène, et un rejet : Tchernobyl en est un exemple, pas une bombe. Cela ne rend pas l'accident bénin. Sources : CEA, ASNR.",
  },
  {
    slug: "eolien-solaire-rien",
    title: "L'éolien et le solaire ne produisent rien",
    themes: ["energie"],
    tags: ["rte", "éolien", "solaire"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Parts dans la production d'électricité de la France métropolitaine en 2025, pas dans toute l'énergie, et pas un classement européen.",
    ],
    argumentaireCourt:
      "« L'éolien et le solaire ne produisent rien » est faux. RTE, 2025 : éolien 49,6 TWh, soit 9,1 % de l'électricité métropolitaine. Solaire 32,9 TWh, soit 6,0 %. Ce n'est pas la base du mix.",
    reviewed: "2026-11-08",
    summary: [
      "En 2025, l'éolien a produit 49,6 TWh en France métropolitaine, soit 9,1 % des 547,5 TWh. Le solaire a produit 32,9 TWh, soit 6,0 %.",
      "Ensemble, environ 15 % de l'électricité de l'année. Ce n'est pas rien. Ce n'est pas non plus la base du mix : le nucléaire est à 68,1 %, l'hydraulique à 11,4 %.",
      "Une heure sans vent ni soleil ne produit pas la moyenne annuelle. La phrase « rien » tombe. La phrase « ils suffisent seuls » n'est pas celle-ci.",
    ],
    figures: [
      { value: "9,1 %", label: "Éolien, 2025", detail: "49,6 TWh, terrestre et en mer. RTE, France métropolitaine." },
      { value: "6,0 %", label: "Solaire, 2025", detail: "32,9 TWh." },
      { value: "68,1 %", label: "Nucléaire, pour situer", detail: "373,0 TWh. L'éolien et le solaire ne le remplacent pas dans ce bilan." },
    ],
    facts: [
      {
        heading: "La production publiée",
        paragraphs: [
          "Le bilan électrique 2025 de RTE compte l'éolien et le solaire dans la production, avec les volumes ci-dessus. Une production nulle ne serait pas une ligne du bilan.",
          "La production varie avec la météo et l'heure. Le pourcentage annuel ne dit pas qu'il y a 9,1 % d'éolien à chaque instant. Il dit que, sur l'année, la production n'est pas nulle.",
        ],
      },
    ],
    limits: [
      "Produire 15 % de l'électricité de l'année n'est pas produire à la demande, ni couvrir une pointe d'hiver sans vent.",
      "Ce n'est pas 15 % de toute l'énergie : transports et chaleur sont en dehors.",
      "Le périmètre SDES n'est pas celui de RTE. On ne moyenne pas les deux totaux. Les parts citées sont celles de RTE.",
    ],
    chart: {
      title: "Part de la production électrique, 2025",
      unit: "%",
      note: "RTE, bilan électrique 2025, France métropolitaine. Le reste du mix n'est pas sur le graphique.",
      data: [
        { label: "Éolien", value: 9.1 },
        { label: "Solaire", value: 6 },
        { label: "Nucléaire", value: 68.1 },
      ],
    },
    sources: [
      {
        title: "Bilan électrique 2025 — production",
        publisher: "RTE",
        url: "https://analysesetdonnees.rte-france.com/bilan-electrique-2025/production",
        date: "Année 2025",
        note: "Éolien 49,6 TWh (9,1 %), solaire 32,9 TWh (6,0 %), total 547,5 TWh.",
      },
    ],
    argumentaire:
      "« L'éolien et le solaire ne produisent rien » est faux. RTE, 2025, France métropolitaine : 49,6 TWh d'éolien, soit 9,1 %, et 32,9 TWh de solaire, soit 6,0 %. Ce n'est pas la base du mix, qui reste nucléaire à 68,1 %. C'est une production annuelle, pas une puissance garantie à chaque heure. Source : bilan électrique RTE 2025.",
  },
  {
    slug: "sortie-nucleaire-100",
    title: "Sortir du nucléaire pour faire 100 % de renouvelable, c'est mieux",
    themes: ["energie", "environnement"],
    tags: ["allemagne", "charbon", "rte", "co2"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "Le mix allemand cité est celui de l'électricité en 2024, chapitre Europe du bilan RTE. Le mix français est celui de 2025. Les deux années ne sont pas fondues en une moyenne. « Mieux » n'est pas une mesure.",
    ],
    argumentaireCourt:
      "L'Allemagne n'est pas à 100 % renouvelable. RTE, 2024 : charbon ~20 % de l'électricité, nucléaire à 0. France, 2025 : 19,6 gCO2eq/kWh. Fermer du bas-carbone sans le remplacer laisse le fossile. RTE ne dit pas le 100 % impossible.",
    reviewed: "2026-11-08",
    summary: [
      "L'Allemagne a arrêté ses derniers réacteurs le 15 avril 2023. En 2024, première année pleine sans nucléaire, le charbon représente encore environ 20 % de sa production d'électricité, après 24 % en 2023. L'éolien est la première source, à 28 %, le solaire à 15 %. Ce n'est pas 100 % de renouvelable.",
      "En France, en 2025, l'électricité produite est à 95,2 % bas-carbone et à 19,6 gCO2eq/kWh. Le charbon pèse 0,1 %. Retirer une production déjà bas-carbone sans la remplacer par une autre production bas-carbone laisse la place au charbon, au gaz ou aux imports.",
      "RTE ne conclut pas qu'un mix 100 % renouvelable est impossible. Dans Futurs énergétiques 2050, ce scénario est compatible avec la neutralité carbone sous des conditions que RTE juge très lourdes, et plus coûteux, dans le cas central, que des scénarios qui gardent un parc nucléaire d'au moins 40 GW.",
    ],
    figures: [
      { value: "~20 %", label: "Charbon, Allemagne", detail: "Part de la production électrique en 2024, chapitre Europe de RTE. 24 % en 2023. Nucléaire : 0." },
      { value: "19,6 g", label: "CO₂ de l'électricité française", detail: "gCO2eq/kWh, intensité de la production, 2025. RTE. Consommation : 20,0 g." },
      { value: "95,2 %", label: "Bas-carbone, France", detail: "Nucléaire et renouvelables ensemble, électricité, 2025. Pas 95 % de toute l'énergie." },
      { value: "Pas 100 %", label: "Renouvelable allemand", detail: "Éolien 28 % et solaire 15 % de la production électrique 2024. Le reste n'est pas que du renouvelable." },
    ],
    facts: [
      {
        heading: "Ce que l'Allemagne a fait, et ce qu'elle n'a pas fait",
        paragraphs: [
          "Les derniers réacteurs allemands ont été arrêtés le 15 avril 2023. Le chapitre Europe du bilan électrique RTE indique qu'en 2024, première année complète sans nucléaire, l'éolien reste la première source, à 28 % (111 TWh terrestres et 26 TWh en mer), et le solaire 72 TWh, soit 15 %. La part du charbon est « désormais 20 % contre 24 % en 2023 ». Elle a été divisée par rapport à 2018 environ de moitié, selon le même chapitre. La sortie du charbon vise 2038.",
          "L'Allemagne n'a donc pas atteint 100 % de renouvelable. Elle n'a pas non plus « repris » le charbon comme une remontée durable après l'arrêt du nucléaire : la part publiée baisse entre 2023 et 2024. En 2022, pendant la crise du gaz, des centrales au charbon ont été rappelées sur le marché. Cette remise en service est celle de la pénurie de gaz. Elle coïncide avec la fin du nucléaire. Elle n'en est pas, à elle seule, la démonstration causale, et la fiche ne lui attribue pas un volume que RTE ne publie pas dans ce chapitre.",
          "Le point mesuré est ailleurs. Fermer le nucléaire a retiré une production bas-carbone alors que le charbon et le gaz étaient encore dans le mix. Le gestionnaire de réseau français note aussi que l'Allemagne est importatrice nette, et que le solde français vers l'Allemagne a été de 33 TWh en 2024, soit 7 % de la consommation allemande. La France était, la même année, le premier exportateur net d'Europe, à 89 TWh.",
        ],
      },
      {
        heading: "Mieux que rien, sur le carbone de l'électricité",
        paragraphs: [
          "En 2025, RTE mesure 10,9 MtCO2eq d'émissions directes de la production électrique française, et une intensité de 19,6 gCO2eq/kWh pour la production, 20,0 g pour la consommation. La moyenne qu'il retient pour l'Europe élargie est de 178 gCO2eq/kWh. Le charbon français est à 0,7 TWh, soit 0,1 %. Le nucléaire est à 68,1 %, les renouvelables font le complément jusqu'à 95,2 % de bas-carbone.",
          "Prolonger des réacteurs déjà bas-carbone évite de remplacer leurs kilowattheures par du charbon, du gaz ou des imports plus carbonés. C'est le sens de l'enseignement de RTE pour 2030, dans Futurs énergétiques 2050 : développer les renouvelables le plus rapidement possible et prolonger les réacteurs existants, afin de maximiser la production bas-carbone. « Mieux que rien » veut dire cela : mieux qu'une fermeture sans équivalent bas-carbone. Cela ne veut pas dire que l'éolien ou le solaire seraient du carbone. Leurs émissions directes sont très basses. Le problème est de retirer le nucléaire avant que le reste du système tienne sans fossile.",
        ],
      },
      {
        heading: "Le 100 % renouvelable dans les scénarios, pas dans les faits allemands",
        paragraphs: [
          "Futurs énergétiques 2050 construit un scénario M0 : 100 % renouvelable en 2050, avec sortie du nucléaire. RTE le présente comme compatible avec la neutralité carbone, à condition de pousser le solaire, l'éolien et les énergies marines à des rythmes qui dépassent les meilleures performances européennes, et de mobiliser un bouquet de flexibilités très important : stockage, pilotage de la demande, batteries, interconnexions, et centrales thermiques utilisant des combustibles décarbonés. Le rapport écrit que ces rythmes semblent aujourd'hui difficilement atteignables.",
          "Sur le coût complet, production, réseaux et flexibilités, RTE conclut avec un bon niveau de confiance que des scénarios gardant un parc nucléaire d'au moins 40 GW en 2050 (N2 et N03) peuvent conduire à des coûts plus bas pour la collectivité qu'un scénario 100 % renouvelable de grands parcs. Dans le cas de référence, l'écart entre M23 et N2 est de l'ordre de 10 milliards d'euros par an. RTE ajoute que les incertitudes sont majeures. Si le coût de financement du nouveau nucléaire dépasse de trois points celui des renouvelables, le coût rejoint celui du meilleur scénario 100 % de l'étude, M23.",
          "« Pas viable » est donc plus catégorique que RTE. « C'est mieux, et l'Allemagne le prouve » l'est aussi : l'Allemagne n'est pas à 100 %, son électricité compte encore environ un cinquième de charbon, et le scénario français sans nucléaire n'est ni le moins coûteux ni le moins exigeant dans l'étude.",
        ],
      },
    ],
    limits: [
      "La baisse de la part du charbon allemand est réelle. Cette fiche ne dit pas que les renouvelables allemands n'ont servi à rien, ni que le charbon a augmenté après 2023.",
      "« Mieux » peut viser le prix, l'occupation des sols, l'indépendance ou les déchets. La comparaison ici est le carbone de l'électricité et le coût complet des scénarios RTE. Elle ne tranche pas les autres critères.",
      "L'électricité n'est pas toute l'énergie. Le chauffage et les transports restent largement fossiles des deux côtés du Rhin.",
      "19,6 g est une moyenne annuelle 2025. RTE signale des heures plus hautes. L'année 2022, marquée par les arrêts de réacteurs, n'avait pas cette intensité.",
      "Les scénarios de 2021 ne sont pas une prévision. Leurs coûts peuvent bouger avec le financement, l'éolien en mer et les gaz verts. L'avantage du nucléaire neuf disparaît dans certaines variantes que RTE publie lui-même.",
      "Ne pas lire 19,6 g français et une intensité allemande ancienne dans la même phrase. Cette fiche ne publie pas un nombre de grammes allemands qu'elle n'a pas repris d'une série primaire de la même année.",
    ],
    chart: {
      title: "Charbon et nucléaire dans l'électricité",
      unit: "%",
      note: "France : RTE, bilan 2025. Allemagne : RTE, chapitre Europe du bilan 2024. Deux années, deux pays. Le 0 allemand est l'absence de nucléaire sur l'année 2024.",
      data: [
        { label: "FR charbon", value: 0.1 },
        { label: "DE charbon", value: 20 },
        { label: "FR nucléaire", value: 68.1 },
        { label: "DE nucléaire", value: 0 },
      ],
    },
    sources: [
      {
        title: "Bilan électrique 2024, chapitre Europe",
        publisher: "RTE",
        url: "https://assets.rte-france.com/analyse-et-donnees/2025-03/BE2024%20-%20Chapitre%20Europe.pdf",
        date: "2024",
        note: "Nucléaire allemand à zéro sur l'année, charbon environ 20 % contre 24 % en 2023, éolien 28 %, solaire 15 %, solde vers l'Allemagne 33 TWh.",
      },
      {
        title: "Bilan électrique 2025 — émissions",
        publisher: "RTE",
        url: "https://analysesetdonnees.rte-france.com/bilan-electrique-2025/emissions",
        date: "Année 2025",
        note: "10,9 MtCO2eq, 19,6 gCO2eq/kWh à la production, 20,0 g à la consommation.",
      },
      {
        title: "Bilan électrique 2025 — production",
        publisher: "RTE",
        url: "https://analysesetdonnees.rte-france.com/bilan-electrique-2025/production",
        date: "Année 2025",
        note: "95,2 % bas-carbone, charbon 0,1 %, nucléaire 68,1 %.",
      },
      {
        title: "Futurs énergétiques 2050, principaux résultats",
        publisher: "RTE",
        url: "https://assets.rte-france.com/prod/public/2021-12/Futurs-Energetiques-2050-principaux-resultats.pdf",
        date: "Octobre 2021",
        note: "M0 décrit comme très exigeant. Parc d'au moins 40 GW moins coûteux, dans le cas central, qu'un 100 % de grands parcs. Écart M23–N2 d'environ 10 Md€/an. Variante de financement où l'écart s'annule.",
      },
    ],
    argumentaire:
      "« Sortir du nucléaire pour faire 100 % de renouvelable, c'est mieux » est trop catégorique. L'Allemagne a fermé ses derniers réacteurs le 15 avril 2023 et n'est pas à 100 % renouvelable : RTE, électricité 2024, charbon encore environ 20 %, éolien 28 %, solaire 15 %. La part du charbon a baissé depuis 2023. Le rappel de centrales en 2022 est celui de la crise du gaz, pas une preuve que l'arrêt du nucléaire a, à lui seul, fait revenir le charbon. Ce qui est mesuré : retirer une production bas-carbone sans la remplacer laisse le fossile et les imports. France, 2025 : 19,6 gCO2eq/kWh et 95,2 % bas-carbone. RTE, Futurs énergétiques 2050, ne dit pas le 100 % impossible. Il le juge plus coûteux, dans le cas central, qu'un parc nucléaire d'au moins 40 GW, et conditionné à des rythmes qu'il qualifie de difficilement atteignables. Sources : RTE, bilans 2024 et 2025, Futurs énergétiques 2050.",
  },
  {
    slug: "foret-disparait",
    title: "La forêt française disparaît",
    themes: ["environnement"],
    tags: ["ign", "forêt", "surface"],
    verdict: "faux",
    solidity: 1,
    international: ["Surface de la forêt de France métropolitaine, inventaire forestier national de l'IGN. Pas un stock de carbone, pas la forêt tropicale."],
    argumentaireCourt:
      "« La forêt française disparaît » est faux pour la surface. IGN : 17,6 millions d'hectares, en hausse d'environ 90 000 ha par an. La mortalité a doublé en dix ans. Une surface qui monte n'est pas une forêt en bonne santé.",
    reviewed: "2026-11-08",
    summary: [
      "L'IGN compte 17,6 millions d'hectares de forêt en France métropolitaine. La surface augmente d'environ 90 000 hectares par an, et d'environ 900 000 hectares en dix ans.",
      "Elle est proche du double de celle du début du XXe siècle. « Disparaît » et « recule » ne décrivent pas cette série.",
      "La santé des arbres est une autre série : l'IGN indique que la mortalité a doublé en dix ans. Une forêt plus étendue peut être une forêt plus fragile.",
    ],
    figures: [
      { value: "17,6 Mha", label: "Forêt métropolitaine", detail: "IGN, inventaire forestier. Le mémento 2024 arrondissait à 17,5 Mha, soit environ 32 % du territoire." },
      { value: "+90 000 ha", label: "Par an", detail: "Ordre de grandeur de l'extension annuelle publié par l'IGN." },
      { value: "×2", label: "Mortalité en dix ans", detail: "Les arbres meurent davantage. Ce n'est pas une baisse de surface." },
    ],
    facts: [
      {
        heading: "La surface et les arbres ne racontent pas la même chose",
        paragraphs: [
          "Les derniers résultats publiés par l'IGN sur l'inventaire forestier national décrivent une surface en extension et, en même temps, une dégradation de la santé des arbres. La mortalité a doublé en dix ans. Sécheresses, parasites et dépérissements sont dans cette seconde série.",
          "On ne conclut pas d'une hausse d'hectares que la forêt va bien. On ne conclut pas d'arbres qui meurent que la superficie disparaît.",
        ],
      },
    ],
    limits: [
      "La surface boisée n'est pas le puits de carbone, ni la biodiversité, ni la qualité des peuplements.",
      "Une plantation qui remplace une forêt ancienne n'est pas « la même forêt ». L'IGN mesure des hectares et l'état des arbres, pas un jugement sur le paysage.",
      "17,5 et 17,6 millions d'hectares sont deux arrondis de publications IGN. On ne les oppose pas.",
    ],
    sources: [
      {
        title: "Inventaire forestier national : surface en extension, santé des arbres qui se dégrade",
        publisher: "IGN",
        url: "https://www.ign.fr/mag/derniers-resultats-de-linventaire-forestier-national-surface-en-extension-sante-des-arbres-qui-se-degrade-et-autres-faits-marquants",
        date: "2024",
        note: "17,6 millions d'hectares, environ +90 000 ha/an, mortalité doublée en dix ans.",
      },
      {
        title: "Global Forest Resources Assessment 2020",
        publisher: "FAO",
        url: "https://www.fao.org/forest-resources-assessment/en/",
        date: "2020",
        note: "Déforestation mondiale ≈ 10 Mha/an (2015–2020). Constat global ≠ disparition de la forêt française.",
      },
    ],
    argumentaire:
      "« La forêt française disparaît » est faux pour la surface. IGN : 17,6 millions d'hectares en métropole, environ 90 000 hectares de plus par an, près du double du début du XXe siècle. La mortalité des arbres a doublé en dix ans : la surface qui augmente ne dit pas que les arbres vont bien. Source : IGN, inventaire forestier national.",
  },
  {
    slug: "patrimoine-1-pourcent",
    title: "Les 1 % détiennent 99 % du patrimoine",
    themes: ["economie"],
    tags: ["insee", "patrimoine", "inégalités"],
    verdict: "faux",
    solidity: 1,
    international: ["France hors Mayotte, ménages en logement ordinaire, patrimoine brut, début 2024. Pas un classement mondial."],
    argumentaireCourt:
      "« Les 1 % détiennent 99 % du patrimoine » est faux. Insee, début 2024 : le 1 % le plus riche détient 15,4 % du patrimoine brut. Les 10 % en détiennent 47,9 %. L'inégalité est grande. 99 % ne l'est pas.",
    reviewed: "2026-11-08",
    summary: [
      "Au début 2024, en France hors Mayotte, le 1 % des ménages les plus fortunés détient 15,4 % du patrimoine brut. Les 10 % en détiennent 47,9 %. Les 50 % en détiennent 92,8 %.",
      "La concentration est réelle : la moitié des ménages possède moins de 8 % du patrimoine brut. Elle n'est pas de 99 % pour le seul 1 % du haut.",
    ],
    figures: [
      { value: "15,4 %", label: "Part du top 1 %", detail: "Patrimoine brut, début 2024. Insee." },
      { value: "47,9 %", label: "Part du top 10 %", detail: "Même source, même champ." },
      { value: "92,8 %", label: "Part de la moitié supérieure", detail: "Les 50 % les mieux dotés. Le reste des ménages détient donc environ 7 %." },
    ],
    facts: [
      {
        heading: "Le chiffre, et ce qu'il laisse entier",
        paragraphs: [
          "L'Insee publie cette répartition dans ses séries sur le patrimoine des ménages et dans le Focus n° 371. Le champ est la France hors Mayotte, les ménages en logement ordinaire, le patrimoine brut.",
          "15,4 % n'est pas une répartition égalitaire. C'est un ordre de grandeur dix fois plus faible que 99 %. Remplacer l'un par l'autre change la phrase, pas seulement le ton.",
        ],
      },
    ],
    limits: [
      "Le patrimoine brut n'est pas le patrimoine net de dettes, ni le revenu, ni l'héritage d'une année.",
      "Le haut de la distribution est difficile à mesurer. L'Insee le dit. Une révision de méthode peut bouger 15,4 %. Elle ne le transforme pas en 99 %.",
      "Mayotte est hors champ. Le logement ordinaire aussi : les personnes en communauté ne sont pas dans cette série.",
    ],
    chart: {
      title: "Part du patrimoine brut, début 2024",
      unit: "%",
      note: "Insee, France hors Mayotte, ménages en logement ordinaire. Parts cumulées du haut de la distribution, pas trois groupes qui s'additionnent.",
      data: [
        { label: "Top 1 %", value: 15.4 },
        { label: "Top 10 %", value: 47.9 },
        { label: "Top 50 %", value: 92.8 },
      ],
    },
    sources: [
      {
        title: "Patrimoine des ménages",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2502915",
        date: "Début 2024",
        note: "1 % : 15,4 % du patrimoine brut. 10 % : 47,9 %. 50 % : 92,8 %.",
      },
      {
        title: "Focus n° 371",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8672665",
        date: "2024",
        note: "Même répartition, avec le commentaire de l'Insee sur la concentration.",
      },
      {
        title: "Inequalities in household wealth across OECD countries",
        publisher: "OCDE, Wealth Distribution Database",
        url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2018/06/inequalities-in-household-wealth-across-oecd-countries_a91f464f/7e1bf673-en.pdf",
        date: "≈ 2015 / publié 2018",
        note: "France : top 1 % ≈ 18,6 % du patrimoine net des ménages — pas 99 %.",
      },
    ],
    argumentaire:
      "« Les 1 % détiennent 99 % du patrimoine » est faux. Insee, début 2024, France hors Mayotte : le top 1 % détient 15,4 % du patrimoine brut, le top 10 % 47,9 %, la moitié supérieure 92,8 %. L'inégalité reste large. 99 % n'est pas la mesure. Sources : insee.fr, séries de patrimoine et Focus n° 371.",
  },
  {
    slug: "rsa-smic",
    title: "Le RSA rapporte plus que le SMIC",
    themes: ["travail", "fiscalite"],
    tags: ["rsa", "smic", "caf"],
    verdict: "faux",
    solidity: 1,
    international: ["Barèmes français. RSA et prime d'activité au 1er avril 2026, SMIC net au 1er juin 2026, prime de Noël 2025. Pas une comparaison européenne."],
    argumentaireCourt:
      "Personne seule : environ 586 € côté RSA, prime de Noël comprise, contre environ 1 632 € pour un SMIC et sa prime d'activité. L'ARS n'est pas réservée au RSA. Un billet de musée à 22 € ne ferme pas l'écart.",
    reviewed: "2026-11-08",
    summary: [
      "Pour une personne seule, le RSA est de 651,69 € au 1er avril 2026. S'il y a une aide au logement, ou pas de charge de logement, le forfait logement en retire 78,20 €, soit 573,49 €. La prime de Noël 2025 ajoute 152,45 € une fois l'an, soit 12,70 € par mois. Le total lissé est d'environ 586 €.",
      "Le SMIC net indicatif pour 35 heures est de 1 477,93 € au 1er juin 2026. La prime d'activité s'y ajoute. Avec la formule publiée par Service-public, le revenu professionnel pris égal à ce net, une bonification proportionnelle et le forfait logement d'une personne, le cas-type donne 154,28 € de prime, soit environ 1 632 € au total.",
      "Avec un enfant, les deux barèmes montent. L'écart mensuel reste d'environ 1 000 € dans les cas-types ci-dessous. L'allocation de rentrée scolaire et les allocations familiales ne sont pas une rente du seul RSA : la première est ouverte sous un plafond que le SMIC ne dépasse pas, les secondes réduisent le RSA puisqu'elles comptent dans ses ressources.",
    ],
    figures: [
      { value: "586 €", label: "RSA, personne seule", detail: "573,49 € après forfait logement, plus 152,45 € de prime de Noël lissés sur douze mois." },
      { value: "1 632 €", label: "SMIC et prime d'activité", detail: "Cas-type, une personne, même forfait logement. 1 477,93 € de net et 154,28 € de prime calculée." },
      { value: "1 000 €", label: "Écart qui reste", detail: "Ordre de grandeur, avec ou sans forfait logement, avec un enfant ou sans. Le musée et la prime de rentrée ne le ferment pas." },
      { value: "22 €", label: "Un billet du Louvre", detail: "Gratuit pour les minima sociaux. Aussi gratuit pour les moins de 26 ans résidents de l'EEE, et un soir par mois pour tous." },
    ],
    chart: {
      title: "Revenu mensuel, RSA contre un SMIC, 2026",
      unit: "€ par mois",
      note: "Forfait logement retiré des deux côtés. Prime de Noël 2025 lissée sur 12 mois, côté RSA seulement. Prime d'activité : cas-type, revenu professionnel égal au net SMIC de 1 477,93 €, bonification proportionnelle entre 726,29 € et 1 698,78 €. « Enfant < 3 » utilise le RSA majoré et la prime d'activité majorée. Pas l'APL, qui dépend du loyer. Pas l'ARS : elle est ouverte des deux côtés sous plafond.",
      data: [
        { label: "RSA seul", value: 586 },
        { label: "SMIC seul", value: 1632 },
        { label: "RSA, 1 enfant", value: 840 },
        { label: "SMIC, 1 enfant", value: 1875 },
        { label: "RSA, enfant < 3", value: 978 },
        { label: "SMIC, enfant < 3", value: 2010 },
      ],
    },
    facts: [
      {
        heading: "Ce qui s'ajoute vraiment au RSA, et ce qui s'ajoute au SMIC",
        paragraphs: [
          "Le RSA est un différentiel. Les prestations familiales comptent dans ses ressources et le diminuent. Service-public le montre sur un couple avec deux enfants qui touche une aide au logement et les allocations familiales : 1 368,55 € de barème, moins 152,25 € d'allocations familiales, moins 193,55 € de forfait logement, soit 1 022,75 € versés. Ajouter les allocations familiales au barème plein les compte deux fois.",
          "La prime de Noël, elle, s'ajoute. En 2025, elle est de 152,45 € pour une personne seule au RSA, de 228,68 € avec un enfant, de 320,15 € pour un couple avec deux enfants. Un salarié au SMIC qui n'est pas au RSA, à l'ASS ou à l'AER ne la reçoit pas. Lissée, la prime d'une personne seule pèse 12,70 € par mois.",
          "La prime d'activité est l'aide du travailleur. Service-public écrit : montant forfaitaire, plus 59,85 % des revenus professionnels, plus les bonifications, moins les ressources du foyer. Pour une personne seule, le forfait est de 638,28 €. La bonification est due au-dessus de 726,29 € et atteint 240,63 € au-dessus de 1 698,78 €. Le barème de la CAF retire en outre un forfait logement de 76,59 € pour une personne lorsqu'il y a une aide au logement ou pas de charge de logement. En prenant 1 477,93 € comme revenu professionnel, et une montée proportionnelle de la bonification, celle-ci vaut 185,98 € et la prime vaut 154,28 €. Ce n'est pas une notification de la CAF. C'est le cas-type de la formule publiée. Sans le forfait logement, la même formule donne 230,87 € de prime : le total passe d'environ 1 632 € à environ 1 709 €. L'écart avec le RSA reste d'un peu plus de 1 000 €.",
        ],
      },
      {
        heading: "Parent seul, couple, enfant de moins de trois ans",
        paragraphs: [
          "Sans la majoration, une personne seule avec un enfant a un RSA de 977,54 €, moins 156,41 € de forfait logement, soit 821,13 €. La prime de Noël lissée ajoute 19,06 €, soit environ 840 €. Du côté du SMIC, le forfait de prime d'activité est de 957,42 € et le forfait logement de la CAF est de 153,19 €. Le même cas-type donne 396,82 € de prime, soit environ 1 875 € avec le salaire. L'écart reste d'environ 1 035 €.",
          "La majoration de parent isolé dure jusqu'aux trois ans du plus jeune enfant, ou douze mois dans les dix-huit mois qui suivent la séparation si l'enfant a déjà trois ans. Le RSA majoré avec un enfant est de 1 115,80 €, soit 959,39 € après forfait logement, et environ 978 € avec la prime de Noël. La prime d'activité majorée a un forfait de 1 092,84 €. Le cas-type donne 532,24 € de prime, soit environ 2 010 € avec le SMIC. Le foyer au RSA se rapproche en proportion. Il reste à peu près à la moitié.",
          "Pour le couple avec deux enfants, le chiffre du RSA après allocations familiales et forfait logement est celui de Service-public : 1 022,75 €. La prime de Noël 2025 de ce foyer est de 320,15 €, soit 26,68 € par mois. Le cas-type du SMIC, un seul salaire, ajoute la prime d'activité calculée avec le forfait de 1 340,39 €, les 152,25 € d'allocations familiales dans les ressources, et le forfait logement de 189,57 € : 591,16 € de prime. Salaire, allocations familiales et prime font environ 2 221 €. L'écart dépasse 1 100 €.",
        ],
      },
      {
        heading: "Rentrée scolaire, santé, musées",
        paragraphs: [
          "L'allocation de rentrée scolaire 2026 est de 426,87 € par enfant de 6 à 10 ans, 450,41 € de 11 à 14 ans, 466,02 € de 15 à 18 ans. Le plafond pour un enfant est de 28 956 €. Le SMIC net annuel indicatif est de 17 735,19 €. Un parent au SMIC avec un enfant passe sous ce plafond, comme un parent au RSA. L'ajouter au seul RSA décrit une aide que les deux foyers peuvent toucher. Si elle est comptée dans les ressources du RSA, elle le diminue, et le foyer au SMIC la conserve.",
          "La complémentaire santé solidaire est gratuite et automatique pour le bénéficiaire du RSA. Au 1er avril 2026, en métropole, le plafond sans participation est de 10 421 € pour une personne et de 15 632 € pour deux. Le plafond avec participation, au plus 1 € par jour et par personne, est de 14 069 € pour une personne et de 21 103 € pour deux. Le SMIC net annuel de 17 735 € dépasse le plafond avec participation d'une personne seule. Cette fiche ne donne pas le prix d'une mutuelle privée : elle n'en a pas ouvert le tarif.",
          "Au Louvre, le billet est de 22 € pour un résident de l'Espace économique européen, et gratuit pour les bénéficiaires de minima sociaux. Il est aussi gratuit pour les moins de 18 ans, pour les 18-25 ans résidents de l'Espace économique européen, pour les demandeurs d'emploi, et pour tout le monde le premier vendredi du mois après 18 heures, hors juillet et août, ainsi que le 14 juillet. Un écart d'environ 1 000 € par mois représente quarante-cinq billets à 22 €. La gratuité est réelle. Elle n'est pas un salaire.",
        ],
      },
    ],
    limits: [
      "154,28 €, 396,82 €, 532,24 € et 591,16 € sont des cas-types de la formule de Service-public, pas des notifications de la CAF. Le revenu professionnel est posé égal au net indicatif de 1 477,93 €. Si le montant net social du bulletin diffère, la prime diffère. La bonification est posée proportionnelle entre 726,29 € et 1 698,78 €. Service-public la dit croissante entre ces bornes, et constante au-dessus.",
      "L'aide personnalisée au logement n'est pas dans ces totaux. À loyer égal, le foyer au RSA en reçoit davantage. Le montant dépend du loyer, de la zone et de la composition. Cette fiche ne choisit pas un loyer.",
      "La majoration parent isolé n'est pas le droit permanent de tout parent seul. Passé les trois ans du plus jeune, ou les douze mois après une séparation, le barème redescend.",
      "Un foyer isolé avec plusieurs enfants a un barème de RSA plus haut. Cette fiche ne le pose pas en face d'un seul SMIC pour conclure qu'un salaire est inutile : le même foyer, s'il a ce SMIC, ouvre aussi une prime d'activité plus haute. Les deux colonnes du graphique montent ensemble.",
      "Le SMIC net est indicatif. Le prélèvement à la source, une mutuelle d'entreprise et des tickets-restaurant changent le net à payer. Ils ne sont pas simulés.",
    ],
    sources: [
      {
        title: "Montant du RSA",
        publisher: "Service-public",
        url: "https://www.service-public.fr/particuliers/vosdroits/F19778",
        date: "1er avril 2026",
        note: "Personne seule : 651,69 €. Un enfant : 977,54 €, ou 1 115,80 € si la majoration s'applique. Exemple publié : couple, deux enfants, 1 022,75 € après allocations familiales et forfait logement.",
      },
      {
        title: "Salaire minimum de croissance",
        publisher: "Service-public",
        url: "https://www.service-public.fr/particuliers/vosdroits/F2300",
        date: "1er juin 2026",
        note: "Net indicatif 1 477,93 € par mois, 17 735,19 € par an. Brut mensuel : 1 867,02 €.",
      },
      {
        title: "Prime d'activité, salarié ou fonctionnaire",
        publisher: "Service-public",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2882",
        date: "Barème au 1er avril 2026",
        note: "Formule : forfait + 59,85 % des revenus professionnels + bonifications − ressources. Bonification jusqu'à 240,63 € au-dessus de 1 698,78 €. Majoration parent isolé, un enfant : forfait 1 092,84 €.",
      },
      {
        title: "Barème de la prime d'activité",
        publisher: "Caisse d'allocations familiales",
        url: "https://www.caf.fr/professionnels/offres-et-services/accompagnement-des-allocataires/bareme-prime-d-activite",
        date: "1er avril 2026",
        note: "Forfait logement : 76,59 € pour une personne, 153,19 € pour deux, 189,57 € à partir de trois.",
      },
      {
        title: "Prime de Noël",
        publisher: "Service-public",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1325",
        date: "Versement de décembre 2025",
        note: "RSA, ASS ou AER. Personne seule : 152,45 €. Un enfant, personne seule : 228,68 €. Couple, deux enfants : 320,15 €.",
      },
      {
        title: "Barème de l'allocation de rentrée scolaire",
        publisher: "Caisse d'allocations familiales",
        url: "https://www.caf.fr/professionnels/offres-et-services/accompagnement-des-allocataires/bareme-allocation-de-rentree-scolaire",
        date: "Rentrée 2026",
        note: "426,87 € de 6 à 10 ans. Plafond, un enfant : 28 956 €.",
      },
      {
        title: "Plafonds de la complémentaire santé solidaire",
        publisher: "Assurance maladie",
        url: "https://www.ameli.fr/assure/droits-demarches/difficultes-acces-droits-soins/complementaire-sante/complementaire-sante-beneficiaires",
        date: "1er avril 2026",
        note: "Gratuite et automatique avec le RSA. Une personne : 10 421 € sans participation, 14 069 € avec. Deux personnes : 15 632 € et 21 103 €.",
      },
      {
        title: "Horaires et tarifs",
        publisher: "Musée du Louvre",
        url: "https://www.louvre.fr/visiter/horaires-tarifs",
        date: "Page consultée en novembre 2026",
        note: "Billet : 22 € pour un résident de l'Espace économique européen. Gratuité pour les minima sociaux, les moins de 26 ans dans les cas publiés, et un soir par mois pour tous.",
      },
      {
        title: "Minimum wage statistics (Kaitz)",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Minimum_wage_statistics",
        date: "2024",
        note: "SMIC français > 60 % du médian brut — parmi les ratios UE les plus hauts. ≠ barème RSA.",
      },
    ],
    argumentaire:
      "« Le RSA rapporte plus que le SMIC » est faux, y compris quand on ajoute les aides qui s'ajoutent vraiment. Personne seule, avril et juin 2026 : 573,49 € de RSA après forfait logement, plus 12,70 € de prime de Noël lissée, contre 1 477,93 € de SMIC net et 154,28 € de prime d'activité dans le cas-type de la formule publiée, soit environ 1 632 €. Avec un enfant, les deux côtés montent et l'écart reste d'environ 1 000 €. La majoration pour un enfant de moins de trois ans laisse le foyer au RSA autour de 978 €, contre environ 2 010 € du côté du SMIC. L'allocation de rentrée scolaire est ouverte sous un plafond de 28 956 € pour un enfant, que le SMIC net annuel de 17 735 € ne dépasse pas. Les allocations familiales comptent dans les ressources du RSA. Au Louvre, le billet gratuit pour un minimum social coûte 22 € aux autres résidents européens de plus de 25 ans. Sources : Service-public, CAF, Assurance maladie, musée du Louvre.",
  },
  {
    slug: "licenciement-interdit",
    title: "On ne peut pas licencier en France",
    themes: ["travail"],
    tags: ["licenciement", "code du travail"],
    verdict: "faux",
    solidity: 1,
    international: [
      "OCDE, indicateurs EPL : la France a une protection de l'emploi relativement élevée pour les CDI. Un indice de « strictness » décrit procédures et coûts — pas une interdiction de licencier.",
    ],
    argumentaireCourt:
      "« On ne peut pas licencier en France » est faux. Le licenciement pour motif personnel, le licenciement économique et la rupture conventionnelle existent. La procédure est encadrée. Encadré n'est pas interdit.",
    reviewed: "2026-11-08",
    summary: [
      "Le code du travail organise le licenciement pour motif personnel, qui doit reposer sur une cause réelle et sérieuse, et le licenciement économique.",
      "La rupture conventionnelle est un troisième mode de fin de contrat à durée indéterminée, homologué, distinct du licenciement.",
      "Des délais, un entretien, une motivation et, dans certains cas, un plan de sauvegarde de l'emploi rendent l'acte plus long que dans d'autres droits. Ils ne le suppriment pas.",
    ],
    figures: [
      { value: "Motif personnel", label: "Cause réelle et sérieuse", detail: "Le licenciement doit être justifié. Un licenciement sans cause peut être jugé sans cause réelle et sérieuse." },
      { value: "Motif économique", label: "Procédure prévue", detail: "Service-public décrit le licenciement économique, y compris ses seuils et ses obligations." },
      { value: "Pas un droit de virer", label: "L'autre bord de la phrase", detail: "L'existence de la procédure ne dit pas qu'elle est simple, ni qu'elle est rarement annulée." },
    ],
    facts: [
      {
        heading: "Une procédure n'est pas une interdiction",
        paragraphs: [
          "Service-public publie la marche à suivre du licenciement économique : motif, ordre des licenciements, entretien, notification, et, au-delà de certains seuils, obligations supplémentaires. Une page administrative qui explique comment licencier ne décrit pas un acte interdit.",
          "Le motif personnel est l'autre voie légale : faute, insuffisance, ou un autre motif inhérent à la personne, à condition qu'il soit réel et sérieux. Un juge peut donner tort à l'employeur. Ce contrôle suppose que le licenciement a eu lieu, ou a été tenté. Il n'en est pas l'interdiction générale.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas que licencier est facile, rapide ou peu coûteux. Elle dit que « impossible » et « interdit » sont faux.",
      "Les salariés protégés, les seuils d'un plan social et les conventions d'entreprise ajoutent des règles. Ces règles sont des conditions, pas une interdiction de principe.",
      "Aucun chiffre de cette fiche ne mesure le nombre de licenciements jugés sans cause réelle et sérieuse.",
    ],
    sources: [
      {
        title: "Strictness of employment protection legislation",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/data/indicators/strictness-of-employment-protection-legislation.html",
        date: "Série EPL",
      },
      {
        title: "Licenciement économique",
        publisher: "Service-public, entreprendre",
        url: "https://entreprendre.service-public.gouv.fr/vosdroits/F24648",
        date: "Page en vigueur",
        note: "La procédure existe et est décrite pas à pas.",
      },
      {
        title: "Licenciement pour motif personnel",
        publisher: "Service-public",
        url: "https://www.service-public.fr/particuliers/vosdroits/F2839",
        date: "Page en vigueur",
        note: "Cause réelle et sérieuse. Le contrôle du juge n'est pas une interdiction.",
      },
    ],
    argumentaire:
      "« On ne peut pas licencier en France » est faux. Le licenciement pour motif personnel, le licenciement économique et la rupture conventionnelle sont prévus. Le premier exige une cause réelle et sérieuse. Le second a une procédure publiée par Service-public. Un juge peut sanctionner un licenciement mal fondé. C'est un encadrement, pas une interdiction. Sources : service-public, F24648 et F2839.",
  },
  {
    slug: "heures-sup-interdites",
    title: "Les heures supplémentaires sont interdites depuis les 35 heures",
    themes: ["travail"],
    tags: ["35 heures", "heures supplémentaires", "code du travail"],
    verdict: "faux",
    solidity: 1,
    international: ["Code du travail français, durée légale de 35 heures. Pas la durée effectivement travaillée."],
    argumentaireCourt:
      "« Les heures supplémentaires sont interdites depuis les 35 heures » est faux. À défaut d'accord, le code du travail prévoit +25 % pour les 8 premières heures au-delà de 35, puis +50 %. Un accord peut fixer un taux d'au moins 10 %.",
    reviewed: "2026-11-08",
    summary: [
      "La durée légale est de 35 heures par semaine. Les heures faites au-delà, à la demande de l'employeur, sont des heures supplémentaires. Elles ne sont pas interdites.",
      "Sans accord, la majoration est de 25 % pour les huit premières heures, puis de 50 %. Un accord d'entreprise ou de branche peut prévoir un autre taux, au minimum 10 %.",
      "35 heures est un seuil de déclenchement et de majoration, pas un plafond pénal qui interdirait de travailler davantage.",
    ],
    figures: [
      { value: "+25 %", label: "Huit premières heures", detail: "Au-delà de 35 h, à défaut d'accord. Article L3121-36." },
      { value: "+50 %", label: "Heures suivantes", detail: "Même article, toujours à défaut d'accord." },
      { value: "10 %", label: "Plancher d'un accord", detail: "Une convention peut baisser le taux, pas en dessous de 10 %." },
    ],
    facts: [
      {
        heading: "Le code prévoit les heures qu'il est censé interdire",
        paragraphs: [
          "L'article L3121-36 du code du travail fixe les majorations. Service-public le reprend : les heures supplémentaires sont accomplies au-delà de la durée légale, elles ouvrent droit à une majoration de salaire ou, dans les conditions prévues, à un repos compensateur.",
          "L'employeur ne peut pas les imposer au-delà des durées maximales, quotidienne et hebdomadaire. Un plafond n'est pas une interdiction de la première heure au-delà de 35.",
        ],
      },
    ],
    limits: [
      "Le salarié ne décide pas seul de faire des heures supplémentaires rémunérées. C'est l'employeur qui les demande, dans la limite des durées maximales.",
      "Des forfaits en jours, dans les conditions légales, comptent autrement que l'heure. Cette fiche porte sur la durée hebdomadaire de droit commun.",
      "Une majoration légale n'est pas le taux réellement payé dans chaque entreprise : l'accord peut être à 10 %, et des heures peuvent être non déclarées. Le non-paiement est une infraction, pas la règle écrite.",
    ],
    sources: [
      {
        title: "Heures supplémentaires",
        publisher: "Service-public",
        url: "https://www.service-public.fr/particuliers/vosdroits/F2391",
        date: "Page en vigueur",
        note: "Majoration de 25 % puis 50 % à défaut d'accord. Plancher conventionnel de 10 %.",
      },
    ],
    argumentaire:
      "« Les heures supplémentaires sont interdites depuis les 35 heures » est faux. Le code du travail, article L3121-36, les rémunère : +25 % pour les huit premières heures au-delà de 35, puis +50 %, sauf accord qui ne peut pas descendre sous 10 %. Il existe des durées maximales. Elles limitent, elles n'interdisent pas la première heure supplémentaire. Source : service-public, F2391.",
  },
  {
    slug: "succession-60",
    title: "On paie 60 % de droits de succession dès le premier euro",
    themes: ["fiscalite"],
    tags: ["succession", "enfants", "abattement"],
    verdict: "faux",
    solidity: 1,
    international: [
      "OCDE Inheritance Taxation : en ligne directe, abattements élevés ou exonérations sont fréquents ; les taux très hauts visent souvent des liens éloignés. Cadre contraire à « 60 % dès le premier euro » pour un enfant.",
    ],
    argumentaireCourt:
      "« 60 % dès le premier euro » est faux pour un enfant. Abattement de 100 000 € par parent, puis jusqu'à 45 % au-delà de 1 805 677 € taxables. 60 %, c'est après 1 594 €, hors ligne directe.",
    reviewed: "2026-11-08",
    summary: [
      "En ligne directe, chaque enfant bénéficie d'un abattement de 100 000 € sur la part reçue de chaque parent. En dessous, il n'y a pas de droits. Au-dessus, le barème est progressif. Le taux le plus haut, 45 %, ne s'applique qu'à la fraction supérieure à 1 805 677 € de part taxable, après abattement.",
      "Le taux de 60 % existe. Il s'applique aux parents au-delà du 4e degré et aux personnes non parentes, après un abattement de 1 594 €. Ce n'est pas le barème des enfants.",
    ],
    figures: [
      { value: "100 000 €", label: "Abattement enfant", detail: "Par parent et par enfant. En ligne directe. Renouvelable tous les quinze ans pour les donations, selon les règles en vigueur." },
      { value: "45 %", label: "Taux marginal maximal, enfants", detail: "Au-delà de 1 805 677 € de part taxable après abattement. Pas 60 %, et pas sur le premier euro." },
      { value: "60 %", label: "Autres personnes", detail: "Au-delà du 4e degré, ou sans lien de parenté, après 1 594 € d'abattement." },
    ],
    facts: [
      {
        heading: "Deux barèmes que la phrase mélange",
        paragraphs: [
          "Service-public publie l'abattement de 100 000 € et le barème progressif en ligne directe. Le premier euro reçu par un enfant n'est pas taxé à 60 %, ni à 45 %, ni à 5 % : il est dans l'abattement, tant que les 100 000 € ne sont pas dépassés, compte tenu des donations des quinze années précédentes.",
          "Le taux unique de 60 % est réservé aux successions entre parents très éloignés ou entre personnes sans lien de parenté. L'abattement y est de 1 594 €. Appliquer ce taux à un enfant, c'est citer la mauvaise ligne du barème.",
        ],
      },
    ],
    limits: [
      "Au-delà de 100 000 €, des droits sont dus. Ils commencent à 5 % sur la première tranche taxable, pas à zéro pour toujours.",
      "L'abattement peut avoir été entamé par des donations de moins de quinze ans. « Dès le premier euro » redevient faux : ce sont les euros au-delà du reliquat d'abattement.",
      "Assurance-vie et autres régimes particuliers ont leurs propres seuils. Cette fiche porte sur le barème des successions en ligne directe, pas sur tous les transferts.",
      "45 % est un taux marginal, pas un taux moyen sur toute la succession.",
    ],
    sources: [
      {
        title: "Inheritance Taxation in OECD Countries",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/inheritance-taxation-in-oecd-countries_e2879a7d-en.html",
        date: "2021",
      },
      {
        title: "Droits de succession, barème et abattements",
        publisher: "Service-public",
        url: "https://www.service-public.fr/particuliers/vosdroits/F35794",
        date: "Barème en vigueur",
        note: "100 000 € en ligne directe. 45 % au-delà de 1 805 677 €. 60 % hors parenté proche, après 1 594 €.",
      },
      {
        title: "Actualité sur les droits de succession",
        publisher: "Service-public",
        url: "https://www.service-public.fr/particuliers/actualites/A18843",
        date: "Page d'actualité",
        note: "Rappel du même barème.",
      },
    ],
    argumentaire:
      "« On paie 60 % de droits de succession dès le premier euro » est faux pour un enfant. Abattement de 100 000 € par parent, puis un barème progressif dont le taux le plus haut est 45 %, seulement au-delà de 1 805 677 € de part taxable. Le taux de 60 % vise les parents au-delà du 4e degré et les personnes non parentes, après 1 594 €. Source : service-public, F35794.",
  },
  {
    slug: "universite-etats-unis",
    title: "L'université française coûte aussi cher qu'aux États-Unis",
    themes: ["education"],
    tags: ["frais d'inscription", "licence", "université"],
    verdict: "faux",
    solidity: 1,
    international: [
      "Les droits cités sont les droits nationaux des universités publiques françaises pour 2026-2027. Aucun campus américain n'est chiffré ici : la phrase tombe déjà sur le montant français, qui n'est pas celui d'une scolarité américaine.",
    ],
    argumentaireCourt:
      "« Aussi cher qu'aux États-Unis » est faux pour les droits publics. Rentrée 2026-2027 : licence 178 €, master 255 €, doctorat 398 €. Hors logement. Des étudiants hors UE paient plus.",
    reviewed: "2026-11-08",
    summary: [
      "Pour l'année 2026-2027, les droits d'inscription nationaux dans une université publique sont de 178 € en licence, 255 € en master et 398 € en doctorat.",
      "Ces montants ne sont pas une année d'université américaine. La fiche ne choisit pas un campus des États-Unis pour le prouver : 178 € ne sont pas le prix dont parle la phrase.",
      "Le logement, la vie quotidienne et certaines écoles ne sont pas dans ces 178 €. Des étudiants extracommunautaires, à la première inscription, peuvent relever de droits différenciés beaucoup plus hauts.",
    ],
    figures: [
      { value: "178 €", label: "Licence", detail: "Droits nationaux, université publique, 2026-2027." },
      { value: "255 €", label: "Master", detail: "Même année, taux plein national." },
      { value: "398 €", label: "Doctorat", detail: "Même année. Les écoles d'ingénieurs publiques peuvent être à 630 € ou à 2 620 €." },
    ],
    facts: [
      {
        heading: "Le tarif publié",
        paragraphs: [
          "Service-public fixe, pour 2026-2027, 178 € en licence, 255 € en master et 398 € en doctorat, au taux plein des formations nationales. Des exonérations et des droits réduits existent, notamment pour les boursiers.",
          "Certaines formations d'ingénieur relèvent d'un autre montant, 630 € ou 2 620 € selon le cas publié sur la même famille de pages. Même 2 620 € ne sont pas le prix d'une année dans une université américaine privée, ni dans la plupart des universités publiques américaines. La fiche ne substitue pas un chiffre américain qu'elle n'a pas arrêté sur un établissement.",
        ],
      },
    ],
    limits: [
      "Les droits d'inscription ne sont pas le coût de la vie étudiante. Le loyer peut dépasser largement 178 € par mois.",
      "Les étudiants extracommunautaires qui s'inscrivent pour la première fois dans une formation concernée peuvent payer des droits différenciés, de plusieurs milliers d'euros. La phrase sur « l'université française » au taux national ne les décrit pas, et cette fiche ne les fait pas disparaître.",
      "Les établissements privés ne sont pas au tarif de 178 €.",
    ],
    sources: [
      {
        title: "Frais d'inscription dans l'enseignement supérieur",
        publisher: "Service-public",
        url: "https://www.service-public.fr/particuliers/vosdroits/F2865",
        date: "Année 2026-2027",
        note: "Licence 178 €, master 255 €, doctorat 398 €.",
      },
      {
        title: "Actualité des frais d'inscription 2026-2027",
        publisher: "Service-public",
        url: "https://www.service-public.fr/particuliers/actualites/A17481",
        date: "2026",
        note: "Mêmes montants nationaux.",
      },
    ],
    argumentaire:
      "« L'université française coûte aussi cher qu'aux États-Unis » est faux pour les droits des universités publiques. Année 2026-2027 : 178 € en licence, 255 € en master, 398 € en doctorat. Le logement et les établissements privés sont un autre coût. Des droits plus élevés existent pour une partie des étudiants hors Union européenne. Aucun de ces montants n'est une scolarité américaine. Source : service-public, F2865.",
  },
  {
    slug: "pisa-derniere",
    title: "La France est dernière au classement PISA",
    themes: ["education"],
    tags: ["pisa", "ocde", "maths"],
    verdict: "faux",
    solidity: 2,
    international: [
      "PISA 2022, mathématiques, élèves de 15 ans. La France est dans la moyenne de l'OCDE. Le rang exact parmi les pays de l'OCDE n'est pas un numéro unique : les intervalles de confiance se recouvrent.",
    ],
    argumentaireCourt:
      "« La France est dernière à PISA » est faux. PISA 2022, mathématiques : 474 points, moyenne OCDE 472. Le rang se situe environ entre la 15e et la 29e place de l'OCDE, pas la dernière. Le score a fortement baissé depuis 2018.",
    reviewed: "2026-11-08",
    summary: [
      "En mathématiques, PISA 2022 donne 474 points à la France. La moyenne des pays de l'OCDE est de 472.",
      "Compte tenu des intervalles de confiance, la note pays de l'OCDE place la France dans une fourchette d'environ la 15e à la 29e position parmi les pays de l'OCDE. Ce n'est pas la dernière.",
      "Être dans la moyenne n'est pas être en tête. Le score français a baissé d'une vingtaine de points depuis 2018. La phrase « dernière » tombe. La phrase « rien à signaler » tomberait aussi.",
    ],
    figures: [
      { value: "474", label: "Mathématiques, France", detail: "PISA 2022. Moyenne OCDE : 472." },
      { value: "15e–29e", label: "Fourchette OCDE", detail: "Pays de l'OCDE, pas le monde entier. Les ex æquo statistiques empêchent un rang unique." },
      { value: "−21 pts", label: "Depuis 2018", detail: "Ordre de grandeur de la baisse en mathématiques. 2018 : 495 points." },
    ],
    facts: [
      {
        heading: "Moyenne n'est pas dernier, ni premier",
        paragraphs: [
          "La note par pays de l'OCDE pour la France, PISA 2022, situe le score de mathématiques au niveau de la moyenne de l'OCDE. L'écart d'un ou deux points avec 472 n'est pas une dernière place.",
          "Le classement affiché comme un numéro unique est plus précis que l'enquête. Plusieurs pays ne sont pas distinguables statistiquement. D'où une fourchette, pas une 15e place sèche, et pas une dernière place.",
          "La baisse depuis 2018 est grande, de l'ordre de 21 points en mathématiques. Elle est partagée par une grande partie des pays de l'OCDE après la période de fermeture des écoles. Elle ne fait pas de la France le dernier pays de l'enquête.",
        ],
      },
    ],
    limits: [
      "PISA mesure des compétences d'élèves de 15 ans sur un test standardisé. Ce n'est pas le bac, ni le budget de l'éducation, ni la valeur des enseignants.",
      "La France n'est pas en tête. Les écarts selon le milieu social y sont larges. La note pays le signale. Cette fiche ne les transforme pas en « dernière place ».",
      "Le rang mondial et le rang OCDE ne sont pas le même dénominateur. « Dernière au monde » serait encore plus faux. La phrase courante vise le classement dont on parle, celui de l'OCDE.",
    ],
    sources: [
      {
        title: "PISA 2022, résultats, volume I",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/pisa-2022-results-volume-i_53f23881-en.html",
        date: "2023",
        note: "Mathématiques : France 474, moyenne OCDE 472.",
      },
    ],
    argumentaire:
      "« La France est dernière au classement PISA » est faux. PISA 2022, mathématiques : 474 points, moyenne de l'OCDE 472. La fourchette de rang parmi les pays de l'OCDE va environ de la 15e à la 29e place. Le score a baissé d'une vingtaine de points depuis 2018. Être dans la moyenne, en baisse, n'est pas être dernier ni premier. Source : OCDE, PISA 2022.",
  },
  {
    slug: "francais-travaillent-moins",
    title: "Les Français sont ceux qui travaillent le moins au monde",
    themes: ["travail"],
    tags: ["ocde", "durée du travail", "heures"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Série OCDE des heures travaillées par personne ayant un emploi, année 2024. L'OCDE indique que cette série compare mal les niveaux entre pays, à cause des méthodes, et qu'elle est plus solide pour suivre une évolution. « Au monde » dépasse en plus le champ de l'OCDE.",
    ],
    argumentaireCourt:
      "« Les Français travaillent le moins au monde » est faux pour les heures par personne en emploi. OCDE 2024 : France ~1 513 h, Allemagne ~1 345 h. Les comparaisons de niveau sont fragiles. Les heures par habitant sont un autre chiffre.",
    reviewed: "2026-11-08",
    summary: [
      "Dans la série OCDE des heures annuelles par personne ayant un emploi, la France est autour de 1 513 heures en 2024. L'Allemagne est autour de 1 345 heures. La France n'est pas le dernier pays de cette série.",
      "L'OCDE prévient que les écarts de méthode rendent les comparaisons de niveau fragiles. Elles servent mieux à regarder l'évolution d'un pays. L'ordre de grandeur, lui, suffit à écarter « le moins au monde ».",
      "Les heures par habitant, elles, sont plus basses lorsque moins de personnes travaillent. Ce n'est pas la même phrase. Cette fiche ne mélange pas les deux.",
    ],
    figures: [
      { value: "~1 513 h", label: "France, 2024", detail: "Heures annuelles par personne en emploi. Série OCDE, ordre de grandeur." },
      { value: "~1 345 h", label: "Allemagne, 2024", detail: "Même série, même définition. Plus bas que la France." },
      { value: "Pas le monde", label: "Champ OCDE", detail: "La série ne couvre pas tous les pays. « Au monde » est déjà trop large." },
    ],
    facts: [
      {
        heading: "Par personne en emploi, la France n'est pas dernière",
        paragraphs: [
          "L'indicateur OCDE « heures travaillées » compte les heures des personnes qui ont un emploi, pas les heures de chaque habitant. Sur cette définition, l'Allemagne est plus basse que la France dans la compilation 2024 de la série. D'autres pays de l'OCDE sont plus hauts.",
          "L'avertissement de l'OCDE reste : les sources nationales ne mesurent pas la durée exactement de la même façon. Un écart de quelques heures ne se commente pas. Un écart qui place plusieurs pays sous la France, et la France loin d'une dernière place mondiale, se commente.",
        ],
      },
    ],
    limits: [
      "Heures par emploi et heures par habitant ne se contredisent pas. Si moins de personnes sont en emploi, chaque habitant travaille moins d'heures en moyenne même lorsque ceux qui travaillent ne sont pas les derniers. Cette fiche ne publie pas un nombre d'heures par habitant.",
      "Congés, temps partiel et indépendants entrent dans la série selon des conventions nationales. C'est précisément la raison de l'avertissement de l'OCDE.",
      "« Au monde » inclut des pays hors OCDE, dont la durée n'est pas dans ce tableau.",
    ],
    chart: {
      title: "Heures annuelles par personne en emploi, 2024",
      unit: "h",
      note: "Série OCDE, ordres de grandeur. L'OCDE juge cette comparaison de niveaux fragile. Elle suffit à montrer que la France n'est pas sous l'Allemagne.",
      data: [
        { label: "Allemagne", value: 1345 },
        { label: "France", value: 1513 },
      ],
    },
    sources: [
      {
        title: "Heures travaillées",
        publisher: "OCDE",
        url: "https://www.oecd.org/fr/data/indicators/hours-worked.html",
        date: "Série 2024",
        note: "Heures annuelles par personne ayant un emploi. L'OCDE signale la limite des comparaisons de niveau.",
      },
    ],
    argumentaire:
      "« Les Français sont ceux qui travaillent le moins au monde » est faux pour les heures par personne en emploi. Série OCDE 2024 : France environ 1 513 heures, Allemagne environ 1 345. L'OCDE prévient que les niveaux se comparent mal d'un pays à l'autre. L'ordre de grandeur écarte quand même la dernière place. Les heures par habitant sont un autre indicateur, que cette fiche ne mélange pas. « Au monde » dépasse le champ de l'OCDE. Source : OCDE, heures travaillées.",
  },
  {
    slug: "jeune-sur-quatre",
    title: "Un jeune sur quatre est au chômage",
    themes: ["travail"],
    tags: ["chômage", "jeunes", "insee"],
    verdict: "faux",
    solidity: 1,
    international: ["France, moyenne 2025, âge 15-24 ans. Définition BIT du chômage. Pas un classement européen."],
    argumentaireCourt:
      "« Un jeune sur quatre est au chômage » est faux. Insee, moyenne 2025 : le taux des 15-24 ans est de 19,8 % des actifs, pas des jeunes. La part de tous les 15-24 ans au chômage est de 8,5 %. Le 4e trimestre 2025, le taux était de 21,5 %.",
    reviewed: "2026-11-08",
    summary: [
      "En moyenne en 2025, le taux de chômage des 15-24 ans est de 19,8 % des actifs de cet âge, soit 678 000 personnes. Un actif sur cinq, pas un jeune sur quatre.",
      "Rapporté à tous les jeunes de 15 à 24 ans, chômeurs compris ou non dans la population active, la part au chômage est de 8,5 %. Les lycéens et étudiants qui ne cherchent pas d'emploi ne sont pas dans le dénominateur du taux.",
      "Le halo autour du chômage représente 7,4 % de la classe d'âge. Chômage et halo ensemble : 15,9 % des 15-24 ans souhaitent travailler sans tous entrer dans le chômage au sens du BIT. Ce n'est toujours pas un sur quatre.",
    ],
    figures: [
      { value: "19,8 %", label: "Taux, moyenne 2025", detail: "Des actifs de 15-24 ans. 678 000 personnes. 4e trimestre 2025 : 21,5 %." },
      { value: "8,5 %", label: "Part de la classe d'âge", detail: "Jeunes de 15-24 ans au chômage, parmi tous les jeunes de cet âge." },
      { value: "15,9 %", label: "Chômage + halo", detail: "8,5 % et 7,4 % de halo. Veulent travailler, pas tous chômeurs au sens du BIT." },
    ],
    facts: [
      {
        heading: "Le taux n'est pas la part des jeunes",
        paragraphs: [
          "L'Insee publie les deux. Le taux divise les chômeurs par les actifs : en emploi ou au chômage. Un étudiant sans recherche d'emploi n'y est pas. 19,8 % des actifs de 15-24 ans, en moyenne 2025, est proche d'un actif jeune sur cinq. Au quatrième trimestre 2025, 21,5 % se rapproche d'un sur cinq, pas d'un sur quatre.",
          "8,5 % de l'ensemble des 15-24 ans, c'est environ un jeune sur douze au chômage au sens du BIT. La phrase « un jeune sur quatre » mélange les deux quotients, et elle est trop haute pour chacun d'eux sur l'année 2025.",
        ],
      },
    ],
    limits: [
      "19,8 % des actifs jeunes est un taux élevé. Cette fiche ne le transforme pas en bonne nouvelle. Elle dit que « un sur quatre » n'est pas la mesure.",
      "Le halo, 7,4 %, compte des jeunes qui souhaitent travailler sans remplir tous les critères du chômage BIT. Les additionner aux 8,5 % est légitime pour dire « veulent travailler ». Le total, 15,9 %, n'est pas 25 %.",
      "Un trimestre n'est pas l'année. 21,5 % au quatrième trimestre 2025 ne remplace pas la moyenne annuelle de 19,8 %.",
    ],
    chart: {
      title: "15-24 ans, moyenne 2025",
      unit: "%",
      note: "Insee. Le taux a pour dénominateur les actifs. La part a pour dénominateur tous les jeunes de 15 à 24 ans. On ne les additionne pas.",
      data: [
        { label: "Taux des actifs", value: 19.8 },
        { label: "Part des 15-24", value: 8.5 },
      ],
    },
    sources: [
      {
        title: "Chômage au sens du BIT, moyenne 2025",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8901327",
        date: "Moyenne 2025",
        note: "15-24 ans : taux 19,8 %, 678 000 chômeurs. Part dans la classe d'âge : 8,5 %. Halo : 7,4 %.",
      },
      {
        title: "Taux de chômage",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2417491",
        date: "Séries",
        note: "4e trimestre 2025 : 21,5 % pour les 15-24 ans.",
      },
      {
        title: "Regards sur l'éducation 2024 — note France (NEET)",
        publisher: "OCDE",
        url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2024/09/education-at-a-glance-2024-country-notes_532eb29d/france_f7565e23/8c196d74-fr.pdf",
        date: "2023 / publié 2024",
        note: "NEET 18–24 ans : 16,1 % en France (moyenne OCDE 13,8 %). Pas « un jeune sur quatre au chômage ».",
      },
    ],
    argumentaire:
      "« Un jeune sur quatre est au chômage » est faux. Insee, moyenne 2025 : 19,8 % des actifs de 15 à 24 ans sont au chômage, soit 678 000 personnes. Parmi tous les jeunes de cet âge, la part est de 8,5 %. Avec le halo, 7,4 %, on arrive à 15,9 % qui souhaitent travailler sans tous être chômeurs au sens du BIT. Le 4e trimestre 2025, le taux était de 21,5 %. Le taux est élevé. Un sur quatre ne le décrit pas. Sources : Insee.",
  },
  {
    slug: "delinquance-cachee",
    title: "Les chiffres de la délinquance sont cachés",
    themes: ["securite"],
    tags: ["ssmisi", "statistiques", "ministère de l'intérieur"],
    verdict: "faux",
    solidity: 1,
    international: ["Publications du SSMSI pour la France. Le chiffre caché des faits non déclarés est une autre question, traitée par les enquêtes de victimation, qui sont publiques elles aussi."],
    argumentaireCourt:
      "« Les chiffres de la délinquance sont cachés » est faux. Le SSMSI publie le bilan annuel des faits enregistrés et les enquêtes de victimation. Tout n'est pas enregistré. Ce n'est pas un secret.",
    reviewed: "2026-11-08",
    summary: [
      "Le Service statistique ministériel de la sécurité intérieure publie le bilan annuel « Insécurité et délinquance », département par département, et le communiqué qui l'accompagne.",
      "L'enquête Vécu et ressenti en matière de sécurité est publique aussi. Elle mesure ce que les personnes déclarent, y compris des faits non portés à la police.",
      "Une partie des infractions n'est ni plainte ni enregistrée. C'est un biais connu, discuté dans ces publications. Ce n'est pas une série tenue secrète.",
    ],
    figures: [
      { value: "Bilan 2024", label: "Publié", detail: "Faits enregistrés, victimes, mis en cause. PDF du SSMSI en téléchargement." },
      { value: "VRS 2024", label: "Enquête publique", detail: "Victimation portant sur 2023, et sentiment d'insécurité en 2024." },
      { value: "Pas tout", label: "Ce qui manque", detail: "Les faits sans plainte ne sont pas dans le bilan policier. L'enquête sert à les estimer, pas à les cacher." },
    ],
    facts: [
      {
        heading: "Publié n'est pas exhaustif",
        paragraphs: [
          "Le bilan 2024 est téléchargeable sur le site du ministère de l'Intérieur. Il donne, entre autres, 976 victimes d'homicide et 4 290 victimes de tentative d'homicide. Le communiqué de presse du 10 juillet 2025 présente cette publication.",
          "L'absence d'un fait dans ce bilan veut souvent dire qu'il n'a pas été porté à la connaissance de la police, ou qu'il a été qualifié autrement. Les enquêtes de victimation existent pour cela, et elles sont publiées. Confondre sous-déclaration et secret inverse le travail statistique.",
        ],
      },
    ],
    limits: [
      "Tous les tableaux ne sont pas dans le communiqué de presse. Le détail est dans le bilan et dans les bases mises en ligne. « Pas dans un tweet » n'est pas « caché ».",
      "La sous-déclaration existe, surtout pour certaines violences. La dire, c'est lire l'enquête. Ce n'est pas accuser une série publiée d'être secrète.",
      "Cette fiche ne reprend pas les parts de mis en cause selon la nationalité. Elles sont dans une autre fiche, avec leurs limites.",
    ],
    sources: [
      {
        title: "Insécurité et délinquance en 2024, bilan statistique",
        publisher: "SSMSI, ministère de l'Intérieur",
        url: "https://statistiques.interieur.gouv.fr/ssmsi/files/ssmsi/2025-07/SSMSI-BA2024.pdf",
        date: "Année 2024",
        note: "Publication annuelle des faits enregistrés.",
      },
      {
        title: "Communiqué du bilan 2024",
        publisher: "Ministère de l'Intérieur",
        url: "https://www.interieur.gouv.fr/actualites/communiques-de-presse/insecurite-et-delinquance-en-2024-bilan-statistique-et-atlas-departemental-de-delinquance",
        date: "10 juillet 2025",
        note: "Annonce publique du bilan et de l'atlas départemental.",
      },
      {
        title: "Crime statistics",
        publisher: "Eurostat",
        url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Crime_statistics",
        date: "Cadre ICCS",
        note: "Statistiques de criminalité publiées au niveau UE — pas un « secret ».",
      },
    ],
    argumentaire:
      "« Les chiffres de la délinquance sont cachés » est faux. Le SSMSI publie le bilan annuel des faits enregistrés et les enquêtes de victimation. Bilan 2024 : 976 victimes d'homicide, parmi d'autres séries. Une partie des faits n'est pas déclarée. C'est mesuré par l'enquête, pas tenu secret. Source : ministère de l'Intérieur, SSMSI-BA2024.",
  },
  {
    slug: "carte-qi",
    title: "La carte des QI montre qu'ailleurs, les gens sont moins intelligents",
    themes: ["education", "societe"],
    tags: ["qi", "tests", "flynn"],
    verdict: "trop-categorique",
    solidity: 4,
    international: [
      "Les chiffres cités comparent des échantillons d'Afrique subsaharienne à des normes britanniques. Ce n'est pas une carte officielle française, ni une mesure de chaque pays du monde.",
    ],
    argumentaireCourt:
      "La carte qui met l'Afrique subsaharienne sous 70 ne tient pas : revue systématique, environ 82 aux normes britanniques, pas 100. Les scores montent d'environ 3 points par décennie, y compris aux matrices. Une moyenne n'est pas une personne.",
    reviewed: "2026-11-08",
    lectures: [
      {
        label: "La lecture de la carte",
        paragraphs: [
          "Elle prend une moyenne d'échantillon et elle en fait l'intelligence des gens d'un pays. Les chiffres lus comparent des échantillons d'Afrique subsaharienne à des normes britanniques. Ce n'est pas une carte officielle, et une moyenne n'est pas une personne.",
        ],
      },
      {
        label: "Ce que les revues mesurent",
        paragraphs: [
          "La revue systématique citée place ces échantillons autour de 82 aux normes britanniques, pas sous 70, et pas à 100. Les scores montent d'environ 3 points par décennie, y compris aux matrices. Aucun de ces textes ne classe des peuples.",
        ],
      },
    ],
    summary: [
      "Les cartes de QI national les plus reprises s'appuient sur les compilations de Lynn et Vanhanen. Pour l'Afrique subsaharienne, elles concluaient à une moyenne inférieure à 70.",
      "Une revue systématique des tests publiés (Wicherts, Dolan et van der Maas, 2010) obtient environ 82 aux normes britanniques, et environ 78 à 80 sur les matrices de Raven. 82 n'est pas 70. 82 n'est pas 100.",
      "Un score n'est pas un cerveau, ni une personne. Les moyennes de tests bougent : le rapport de l'American Psychological Association de 1996 retient environ 3 points de QI par décennie dans les pays industrialisés. Les plus forts gains portent sur des épreuves conçues pour limiter la charge culturelle, dont les matrices de Raven.",
    ],
    figures: [
      { value: "< 70", label: "Estimation Lynn", detail: "Moyenne retenue pour l'Afrique subsaharienne dans ses revues, avant tri systématique des échantillons." },
      { value: "~ 82", label: "Revue systématique", detail: "Même zone, normes britanniques, tests hors Raven. Raven : environ 78 (RU) ou 80 (États-Unis)." },
      { value: "~ 3 pts", label: "Par décennie", detail: "Effet Flynn, rapport APA 1996, pays industrialisés. Une méta-analyse ultérieure trouve 2,31 points." },
      { value: "Pas une personne", label: "La moyenne", detail: "L'écart des scores à l'intérieur d'un groupe dépasse l'écart entre les moyennes de groupes." },
    ],
    facts: [
      {
        heading: "La carte reprend une compilation, pas un recensement",
        paragraphs: [
          "Il n'existe pas de carte officielle des QI du monde. Les planisphères qui circulent reprennent des compilations, au premier rang celles de Richard Lynn et Tatu Vanhanen. Pour l'Afrique subsaharienne, ces compilations plaçaient la moyenne sous 70.",
          "Wicherts, Dolan et van der Maas ont repris les études publiées avec des critères d'inclusion explicites. Hors matrices de Raven, la moyenne est d'environ 82 aux normes du Royaume-Uni. Sur les matrices, environ 78 (normes britanniques) ou 80 (normes américaines). Leur réponse à Lynn et Meisenberg ajoute que le tri de ces derniers suivait le QI de l'échantillon plutôt que la qualité de l'échantillonnage : les échantillons au-dessus de 75 étaient écartés comme non représentatifs à cause de leur score.",
          "La revue ne dit pas que la moyenne mesurée est égale à la norme britannique de 100. Elle dit que le nombre le plus cité est trop bas, que les échantillons sont hétérogènes, et qu'il reste à étudier le biais de mesure des tests occidentaux. L'effet Flynn, le décalage des normes dans le temps, doit être lu avec ce 82.",
        ],
      },
      {
        heading: "Un score n'est pas toute l'intelligence, ni seulement de la culture générale",
        paragraphs: [
          "Les batteries comme la WAIS mêlent des épreuves de vocabulaire et de connaissances, très sensibles à ce qui a été enseigné, et des épreuves de raisonnement. Le rapport de l'APA rappelle que la taille du vocabulaire est apprise, et pourtant fortement héritable dans une société où les mots sont disponibles pour tout le monde. Héritable, ici, décrit les différences entre personnes dans un même milieu. Cela ne dit pas la cause d'un écart de moyennes entre deux milieux.",
          "L'environnement pèse. Le même rapport cite la malnutrition, le plomb, l'alcool pendant la grossesse, et le fait que des groupes occidentalisés réussissent mieux les tests psychométriques, y compris ceux dessinés pour être « culture-fair », que des membres de sociétés traditionnelles. Il cite aussi l'inverse sur des tâches locales : estimer des quantités de riz, mémoriser des récits. Une épreuve mesure ce qu'elle demande. Elle ne dit pas qu'un cerveau serait d'une autre espèce.",
          "Les plus fortes hausses de scores, dans les pays industrialisés, portent justement sur des tests non verbaux conçus pour réduire la culture scolaire, au premier rang les matrices de Raven. « Ce n'est que de la culture générale, donc le potentiel est le même » ne décrit pas ces hausses. « Le score est fixe et biologique » ne les décrit pas non plus : environ 3 points par décennie selon l'APA, 2,31 points dans une méta-analyse plus tardive des batteries individuelles. Le pool génétique ne bouge pas à cette vitesse.",
        ],
      },
      {
        heading: "Ce que la moyenne ne dit pas de la personne suivante",
        paragraphs: [
          "L'APA écrit que la moyenne d'un groupe n'a pas de conséquence directe pour un individu. L'étendue des scores à l'intérieur d'un groupe est plus large que les écarts de moyennes entre groupes. La variance liée aux différences individuelles dépasse celle liée à l'appartenance au groupe.",
          "Le même texte dit que les écarts de moyennes entre groupes restent un sujet de débat, et qu'une héritabilité élevée à l'intérieur d'un groupe ne donne pas la cause de l'écart entre groupes. Cette fiche ne la choisit pas.",
        ],
      },
    ],
    limits: [
      "Environ 82 n'est pas 100. La revue systématique ne conclut pas à l'égalité des moyennes.",
      "« Tous les humains ont le même cerveau » est vrai du plan de l'espèce. Ce n'est pas une mesure d'égalité des scores, ni une preuve que les écarts de moyenne n'ont aucune composante génétique. Cette cause n'est pas tranchée.",
      "Une partie des items est chargée de connaissances et peut pénaliser qui n'a pas rencontré ces références. Une autre partie vise le raisonnement. Les deux bougent avec la scolarité, la santé et la familiarité avec le test. Réduire le QI à la culture générale est trop catégorique, dans l'autre sens.",
      "La correction chiffrée porte sur l'estimation d'Afrique subsaharienne, la plus utilisée pour dire « sous 70 ». Elle ne recalcule pas chaque case des cartes virales.",
      "Le rapport de l'APA date de 1996. Il est cité pour ce qu'il établissait déjà, pas comme une clôture du débat.",
    ],
    chart: {
      title: "Afrique subsaharienne, normes britanniques",
      unit: "points",
      note: "70 : ordre de grandeur de l'estimation Lynn, qui disait inférieur à 70. 82 : revue Wicherts, Dolan, van der Maas, 2010, hors Raven. 100 : norme des tests, pas une moyenne mesurée dans la même étude.",
      data: [
        { label: "Lynn", value: 70 },
        { label: "Revue 2010", value: 82 },
        { label: "Norme", value: 100 },
      ],
    },
    sources: [
      {
        title: "A systematic literature review of the average IQ of sub-Saharan Africans",
        publisher: "Wicherts, Dolan et van der Maas, Intelligence",
        url: "https://doi.org/10.1016/j.intell.2009.05.002",
        date: "2010",
        note: "Environ 82 aux normes britanniques, contre une estimation inférieure à 70. Raven traité à part : environ 78 ou 80.",
      },
      {
        title: "Intelligence: Knowns and Unknowns",
        publisher: "American Psychological Association",
        url: "https://doi.org/10.1037/0003-066x.51.2.77",
        date: "1996",
        note: "Environ 3 points par décennie. Les plus forts gains sont sur des tests conçus pour limiter la culture, dont les matrices de Raven. La moyenne d'un groupe ne classe pas la personne.",
      },
      {
        title: "The Flynn effect: a meta-analysis",
        publisher: "Trahan, Stuebing, Fletcher et Hiscock",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4152423/",
        date: "2014",
        note: "2,31 points de score standard par décennie sur 285 études de batteries individuelles.",
      },
    ],
    argumentaire:
      "« La carte des QI montre qu'ailleurs, les gens sont moins intelligents » est trop catégorique. Les cartes virales reprennent surtout Lynn et Vanhanen, qui plaçaient l'Afrique subsaharienne sous 70. La revue systématique de Wicherts, Dolan et van der Maas (2010) trouve environ 82 aux normes britanniques, et environ 78 à 80 sur les matrices de Raven. 82 n'est pas 70, et ce n'est pas 100. Les scores montent d'environ 3 points par décennie dans les pays industrialisés, y compris sur des tests non verbaux. Une moyenne ne décrit pas la personne suivante, et la cause des écarts de moyennes entre groupes n'est pas tranchée. Sources : Intelligence, 2010 ; APA, 1996.",
  },
  {
    slug: "total-profits-france",
    title: "Total fait ses profits en France, l'État devrait tout prendre",
    themes: ["economie", "fiscalite"],
    tags: ["totalenergies", "carburant", "ticpe"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "Le résultat net de 15,8 milliards de dollars est celui du groupe, dans environ 120 pays. Ce n'est pas le bénéfice des stations françaises.",
    ],
    argumentaireCourt:
      "Groupe TotalEnergies, 2024 : résultat net 15,8 G$, mondial. Plafond commercial 1,99 €/L en 2024. Filiale Marketing Services : −287 M€ d'exploitation, +598 M€ au net. Environ 60 % du litre : taxes payées par l'automobiliste.",
    reviewed: "2026-11-08",
    summary: [
      "En 2024, TotalEnergies publie un résultat net de 15,8 milliards de dollars, soit 14,6 milliards d'euros, et un résultat net ajusté de 18,3 milliards de dollars. C'est le groupe, pas la France.",
      "Le plafond de 1,99 € le litre d'essence et de gazole, dans les stations de la marque, est un engagement commercial annoncé pour toute l'année 2024. C'est un prix maximum, pas un gel de toutes les marges du groupe.",
      "La société française TotalEnergies Marketing Services perd de l'exploitation en 2024 (−286,7 millions d'euros) et dégage un bénéfice net (+598,2 millions), tiré par les dividendes de ses participations. « Aucun bénéfice en France » et « l'État prend tout » ne décrivent ni ce périmètre, ni le groupe.",
    ],
    figures: [
      { value: "15,8 G$", label: "Résultat net du groupe", detail: "2024, part TotalEnergies, normes IFRS. Ajusté : 18,3 G$. Communiqué de résultats." },
      { value: "1,99 €/L", label: "Plafond annoncé", detail: "Essence et gazole, stations de la marque, engagement pour l'année 2024. Pas un prix imposé par l'État." },
      { value: "−287 M€", label: "Exploitation, une filiale", detail: "TotalEnergies Marketing Services, comptes 2024. Résultat net de cette société : +598 M€." },
      { value: "49,3 G$", label: "Ventes en France, pas le bénéfice", detail: "2024, ventes externes hors ventes entre secteurs. Factbook. Le bénéfice de cette zone n'est pas publié." },
      { value: "~ 60 %", label: "Taxes dans le prix à la pompe", detail: "Ordre de grandeur du ministère, TICPE et TVA. Payées par l'acheteur, pas prélevées sur le bénéfice du groupe." },
    ],
    facts: [
      {
        heading: "Le bénéfice publié n'est pas français",
        paragraphs: [
          "Le communiqué de résultats du 5 février 2025 donne, pour 2024, un résultat net de 15,8 milliards de dollars (14,6 milliards d'euros) et un résultat net ajusté de 18,3 milliards. Le secteur Marketing & Services, monde entier, a un résultat opérationnel net ajusté de 1,36 milliard de dollars. Le factbook 2024 donne les ventes externes par zone : 49,3 milliards de dollars comptés en France, sur 214,6 milliards pour le groupe. C'est un chiffre d'affaires, avant achats, marges et accises. Le bénéfice de la zone France n'y figure pas.",
          "La société TotalEnergies Marketing Services, qui porte une partie de l'activité commerciale en France, publie pour 2024 un résultat d'exploitation de −286,7 millions d'euros et un résultat net de +598,2 millions. L'écart vient du résultat financier, dont 1 074,6 millions de produits de participation. Perdre de l'exploitation sur ce périmètre n'est pas « le groupe ne gagne rien en France », et gagner 598 millions n'est pas « l'État a tout pris ».",
        ],
      },
      {
        heading: "Le plafond et la taxe à la pompe sont deux autres objets",
        paragraphs: [
          "Le communiqué du 6 février 2024 dit que le plafond de 1,99 € le litre d'essence et de gazole est maintenu dans l'ensemble des stations de la marque pour toute l'année 2024. La réponse du ministère à la question écrite n° 3460 le confirme comme un engagement de l'entreprise jusqu'à la fin de 2024. Un plafond ne s'applique que lorsque le prix de marché serait au-dessus. Ce n'est pas un gel de tous les tarifs, ni la preuve que la distribution est à perte sur chaque litre.",
          "Le ministère de l'Économie écrit que les taxes comptent approximativement pour 60 % du prix de l'essence et du gazole à la pompe. Ce sont la TICPE et la TVA, payées par la personne qui fait le plein. Les ajouter au bénéfice du groupe, ou les lire comme une confiscation de ce bénéfice, mélange le prix d'un litre et le compte de résultat mondial.",
          "Le même communiqué de février 2024, qui parle de l'exercice 2023, annonce 320 millions d'euros d'impôt sur les bénéfices et de taxe de solidarité sur l'électricité en France, et plus de 2 milliards en ajoutant les autres impôts, taxes et cotisations patronales. C'est un chiffre de l'entreprise, pas un avis de la DGFiP. Il suffit à écarter « aucun bénéfice imposable en France » pour 2023, et il ne suffit pas à dire que l'État a pris les 15,8 milliards de 2024.",
        ],
      },
    ],
    limits: [
      "« Il devrait payer » est un choix de politique fiscale. Cette fiche ne dit pas quel taux serait juste.",
      "Les comptes de Marketing Services ne sont pas le résultat de toutes les sociétés françaises du groupe. Le raffinage, l'électricité et le gaz sont d'autres périmètres. Le communiqué de 2024 rappelle que les raffineries françaises ont été fortement déficitaires jusqu'en 2021.",
      "Le plafond cité vaut pour 2024. Cette fiche ne dit pas s'il a été prolongé ensuite.",
      "320 millions et 2 milliards sont des montants déclarés par l'entreprise pour 2023. Ils mélangent, dans le second, l'impôt sur les bénéfices et des cotisations. On ne les soustrait pas du résultat net mondial de 2024.",
      "Environ 60 % est l'ordre de grandeur du ministère pour le prix à la pompe. Ce n'est pas le taux de l'impôt sur les sociétés.",
      "49,3 milliards de dollars sont des ventes externes comptées en France en 2024. Une partie est de l'accise reversée. Ce n'est pas un bénéfice, et on ne le divise pas par le résultat mondial pour en fabriquer un.",
    ],
    sources: [
      {
        title: "Résultats du quatrième trimestre et de l'année 2024",
        publisher: "TotalEnergies",
        url: "https://totalenergies.com/system/files/documents/totalenergies_cp-resultats-t4-2024_2025_fr.pdf",
        date: "5 février 2025",
        note: "Résultat net 15,8 G$ (14,6 G€). Ajusté : 18,3 G$. Marketing & Services, monde : 1,36 G$ de résultat opérationnel net ajusté.",
      },
      {
        title: "Comptes sociaux 2024, TotalEnergies Marketing Services",
        publisher: "Dépôt au greffe, via Pappers",
        url: "https://www.pappers.fr/entreprise/totalenergies-marketing-services-542034921/comptes/TOTALENERGIES%20MARKETING%20SERVICES%20-%20Comptes%20sociaux%202024%2013-08-2025.pdf",
        date: "Exercice 2024",
        note: "Exploitation −286,7 M€. Résultat net +598,2 M€. Produits de participation : 1 074,6 M€.",
      },
      {
        title: "Contributions et engagements en France",
        publisher: "TotalEnergies",
        url: "https://totalenergies.com/newsroom/france-totalenergies-detaille-ses-contributions-et-engagements/?lang=fra",
        date: "6 février 2024",
        note: "Plafond 1,99 €/L pour 2024. 320 M€ d'impôt sur les bénéfices et de taxe de solidarité sur l'électricité au titre de 2023, chiffre d'entreprise.",
      },
      {
        title: "Factbook 2024",
        publisher: "TotalEnergies",
        url: "https://totalenergies.com/sites/g/files/nytnzq121/files/documents/totalenergies_factbook-2024_2025_en.pdf",
        date: "2025",
        note: "Ventes externes par zone : France 49 269 millions de dollars en 2024. Pas un résultat.",
      },
      {
        title: "Les prix des carburants en France",
        publisher: "Ministère de l'Économie",
        url: "https://www.economie.gouv.fr/cedef/prix-carburants",
        date: "Page en vigueur",
        note: "Les taxes comptent approximativement pour 60 % du prix de l'essence et du gazole à la pompe.",
      },
      {
        title: "Réponse à la question écrite n° 3460",
        publisher: "Ministère de l'Économie, Assemblée nationale",
        url: "https://questions.assemblee-nationale.fr/q17/17-3460QE.htm",
        date: "2024",
        note: "Le plafond de 1,99 €/L est décrit comme un engagement de l'entreprise jusqu'à la fin de 2024.",
      },
    ],
    argumentaire:
      "« Total fait ses profits en France, l'État devrait tout prendre » est trop catégorique. En 2024, le résultat net du groupe est de 15,8 milliards de dollars, soit 14,6 milliards d'euros : c'est mondial. Le plafond de 1,99 € le litre est un engagement commercial pour 2024, pas la preuve que la France confisque le bénéfice. La société Marketing Services perd 286,7 millions d'exploitation et gagne 598,2 millions au net, via ses participations. Les taxes d'environ 60 % du prix à la pompe sont payées par l'automobiliste. « Il devrait payer » est un choix, pas une mesure. Sources : communiqué de résultats TotalEnergies 2024, comptes de Marketing Services, economie.gouv.fr.",
  },
  {
    slug: "ce-sont-des-fascistes",
    title: "Ce sont des fascistes",
    themes: ["societe"],
    tags: ["fascisme", "dictionnaire", "histoire"],
    verdict: "trop-categorique",
    solidity: 4,
    international: [
      "Le sens historique vise l'Italie de 1922 à 1943, et des régimes que les dictionnaires rapprochent de ce modèle. Ce n'est pas un indicateur statistique français.",
    ],
    argumentaireCourt:
      "« Ce sont des fascistes » dépasse le mot. L'Académie : mouvement italien, 1919, régime de 1922 à 1943, puis une doctrine qui s'en inspire. Le Robert marque « par extension ». Ce n'est pas une mesure.",
    reviewed: "2026-11-08",
    lectures: [
      {
        label: "La lecture du mot élargi",
        paragraphs: [
          "Elle s'appuie sur le sens « par extension » que le Robert marque. Pour elle, le mot nomme une doctrine totalitaire et nationaliste, pas seulement l'Italie de 1922 à 1943. Le dictionnaire ne désigne pas les personnes visées par la phrase.",
        ],
      },
      {
        label: "La lecture du sens historique",
        paragraphs: [
          "Elle s'arrête au mouvement fondé en 1919 et au régime italien de 1922 à 1943. Pour elle, coller le mot à un groupe d'aujourd'hui dépasse ce que les dictionnaires constatent. Le sens élargi existe. Il n'est pas une mesure.",
        ],
      },
    ],
    summary: [
      "Le Dictionnaire de l'Académie française donne deux sens. Le premier est historique : le mouvement fondé en 1919 par Mussolini, et le régime de l'État italien de 1922 à 1943.",
      "Le second sens est politique : une doctrine ou un régime totalitaire et nationaliste, comparable au fascisme italien ou qui s'en inspire. L'Académie donne comme exemples les fascismes espagnol, portugais et hongrois.",
      "Le Robert ajoute un sens « par extension » : une attitude politique réactionnaire et autoritaire. Cet élargissement est dans le dictionnaire. Il n'est pas une catégorie mesurée, et il ne s'applique pas tout seul à toute personne que l'on combat.",
    ],
    figures: [
      { value: "1919", label: "Fondation du mouvement", detail: "Sens historique de l'Académie. Mussolini. Emblème : le faisceau des licteurs." },
      { value: "1922–1943", label: "Régime italien", detail: "Second volet du même sens : le régime politique de l'État italien." },
      { value: "Par extension", label: "Sens du Robert", detail: "Attitude réactionnaire et autoritaire. Le dictionnaire marque l'élargissement. Il ne le transforme pas en fait." },
    ],
    facts: [
      {
        heading: "Un mot défini, et un emploi qui déborde",
        paragraphs: [
          "L'article de l'Académie, neuvième édition, sépare l'histoire et la politique. Au sens historique, fascisme nomme un mouvement, une doctrine et un régime datés, en Italie. Au sens politique, le mot suppose une doctrine ou un régime d'inspiration totalitaire et nationaliste, comparable à ce modèle ou qui s'en inspire.",
          "Employer le mot comme synonyme de « adversaire », ou de toute position que l'on juge autoritaire, c'est passer au sens que Le Robert classe « par extension ». Le dictionnaire enregistre cet usage. L'enregistrer n'est pas démontrer que la personne visée dirige un régime totalitaire, ni qu'elle reprend la doctrine italienne de 1922.",
          "Aucun tableau de l'Insee, du ministère de l'Intérieur ou de la justice ne compte des « fascistes » comme il compte des revenus ou des infractions. La phrase est une qualification. Elle n'est pas une mesure.",
        ],
      },
    ],
    limits: [
      "Le sens 2 de l'Académie existe. Cette fiche ne dit pas qu'aucun mouvement actuel n'y entre. Elle dit que le mot, lancé seul, ne fait pas la démonstration.",
      "Les historiens ne s'accordent pas sur les frontières du second sens. Cette fiche ne choisit pas une définition savante contre une autre.",
      "Dissoudre une association, ou condamner un propos, est une décision de droit sur des faits précis. Ce n'est pas une définition du mot, et cette fiche n'en recense aucune.",
      "Nazisme et fascisme italien ne sont pas le même régime. Les dictionnaires les rapprochent parfois. Les confondre dans l'insulte ne les rend pas interchangeables.",
    ],
    sources: [
      {
        title: "Fascisme",
        publisher: "Dictionnaire de l'Académie française, 9e édition",
        url: "https://www.dictionnaire-academie.fr/article/A9F0262",
        date: "9e édition",
        note: "Sens historique : 1919, régime italien 1922-1943. Sens politique : doctrine ou régime totalitaire et nationaliste qui s'en inspire.",
      },
      {
        title: "Fascisme",
        publisher: "Le Robert",
        url: "https://dictionnaire.lerobert.com/definition/fascisme",
        date: "Édition en ligne",
        note: "Sens historique, sens de régime du même type, et sens marqué « par extension ».",
      },
    ],
    argumentaire:
      "« Ce sont des fascistes » est trop catégorique. L'Académie française définit d'abord le mouvement italien fondé en 1919 et le régime de 1922 à 1943, puis une doctrine ou un régime totalitaire et nationaliste qui s'en inspire. Le Robert ajoute un sens « par extension », pour une attitude autoritaire. Cet élargissement est un usage, pas une mesure. Aucune statistique publique ne compte des fascistes. Le mot, employé seul, ne démontre pas que la personne visée relève du sens historique. Sources : Académie française, Le Robert.",
  },
  {
    slug: "vrai-communisme",
    title: "On n'a jamais essayé le vrai communisme",
    themes: ["societe"],
    tags: ["marx", "urss", "chine"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "Chine, résolution du Parti du 27 juin 1981. Cambodge, Chambre extraordinaire, 17 avril 1975–janvier 1979. URSS, Constitution de 1977. Aucun de ces textes n'est un recensement mondial, ni une part de doctrine en pourcentage.",
    ],
    argumentaireCourt:
      "L'essai est écrit : URSS 1977 et la Chine se disent socialistes. En 1981, le Parti chinois juge la Révolution culturelle une catastrophe. Cambodge, 1975-1979 : dirigeants condamnés. Aucun texte ne dit « 98 % ».",
    reviewed: "2026-11-08",
    lectures: [
      {
        label: "La lecture du vrai communisme",
        paragraphs: [
          "Elle dit que les régimes qui se sont dits communistes n'étaient pas le projet, donc que l'essai n'a pas eu lieu. Les textes lus montrent des États qui se déclarent socialistes, une résolution chinoise de 1981 qui juge la Révolution culturelle une catastrophe, et des condamnations au Cambodge. Ils ne disent pas qu'aucun essai n'a existé.",
        ],
      },
      {
        label: "Ce que les textes déclarent",
        paragraphs: [
          "La Constitution soviétique de 1977 et les textes chinois se disent socialistes. Ce n'est pas un pourcentage de doctrine. « Jamais » est plus absolu que ces déclarations, et « le vrai » n'est pas une ligne de ces documents.",
        ],
      },
    ],
    summary: [
      "Dans la Critique du programme de Gotha, en 1875, Marx distingue une première phase de la société communiste, encore marquée par le droit bourgeois, et une phase supérieure. La formule « de chacun selon ses capacités, à chacun selon ses besoins » est réservée à cette phase supérieure.",
      "La Constitution soviétique du 7 octobre 1977 appelle l'État alors en place un État socialiste, et fixe comme but suprême la construction d'une société communiste sans classes. L'article 6 confie au Parti communiste la direction de la lutte pour la victoire du communisme. Le but n'est pas décrit comme atteint.",
      "La Constitution de la République populaire de Chine, amendée en 2018, dit que le pays restera longtemps dans le stade primaire du socialisme, et que la direction du Parti communiste est le trait définissant du socialisme à la chinoise. « Jamais essayé » efface ces régimes. « Achevé tel que Marx décrit la phase supérieure » est une autre phrase, que ces constitutions ne prétendent pas.",
      "L'essai a un bilan, écrit par les mêmes partis ou par un tribunal. Le 27 juin 1981, le Parti communiste chinois juge que la Révolution culturelle a été le plus grave revers depuis 1949 et une catastrophe, et que le Grand Bond en avant a causé, avec d'autres facteurs, de lourdes pertes entre 1959 et 1961. Au Cambodge, la Chambre extraordinaire a condamné les dirigeants pour des crimes commis du 17 avril 1975 à janvier 1979 dans la mise en œuvre de politiques visant à construire le socialisme. Aucun de ces textes ne dit « 98 % de la doctrine ».",
    ],
    figures: [
      { value: "1977", label: "URSS, but non atteint", detail: "État socialiste. But suprême : bâtir une société communiste sans classes. L'Union a cessé d'exister en décembre 1991, sans occupation étrangère." },
      { value: "1981", label: "Le Parti chinois juge", detail: "Révolution culturelle : plus grave revers depuis 1949, catastrophe. Grand Bond : lourdes pertes, 1959-1961." },
      { value: "1,9 million", label: "Morts en excès, Cambodge", detail: "Médiane de Heuveline, 1975-1979. Intervalle à 95 % : environ 1,2 à 2,8 millions. Pas un décompte nominatif." },
      { value: "Pas 98 %", label: "Aucun texte", detail: "Ni Marx, ni les constitutions, ni le tribunal ne mesurent une part de doctrine réalisée." },
    ],
    facts: [
      {
        heading: "Le texte qui sert à dire « pas le vrai »",
        paragraphs: [
          "Marx, dans la Critique du programme de Gotha, écrit que les défauts qu'il décrit sont inévitables dans la première phase de la société communiste, telle qu'elle sort d'une longue gestation hors de la société capitaliste. Il place ensuite, et ensuite seulement, la phase supérieure : quand la subordination à la division du travail a disparu, quand le travail est devenu le premier besoin, quand les sources de la richesse collective jaillissent en abondance. Alors la société peut écrire « de chacun selon ses capacités, à chacun selon ses besoins ».",
          "Cette phase supérieure est un horizon du texte, pas un pays. S'en servir pour dire qu'aucun gouvernement communiste n'a existé, c'est changer l'objet. Le texte de 1875 ne dit pas qu'une première phase ne compte pas.",
        ],
      },
      {
        heading: "Ce que les régimes ont écrit sur eux-mêmes",
        paragraphs: [
          "Le préambule de la Constitution soviétique du 7 octobre 1977 fixe comme but suprême de l'État soviétique la construction d'une société communiste sans classes. Il appelle les tâches en cours celles de l'État socialiste du peuple tout entier : créer la base matérielle et technique du communisme, perfectionner les rapports sociaux socialistes et les transformer en rapports communistes. L'article 6, dans le texte de 1977, fait du Parti communiste de l'Union soviétique la force qui dirige et oriente la société, et qui donne un caractère planifié à la lutte pour la victoire du communisme. Un parti au pouvoir qui écrit qu'il lutte pour la victoire du communisme n'écrit pas qu'il n'essaie pas. Il écrit qu'il n'a pas fini.",
          "La Constitution chinoise, dans la version amendée le 11 mars 2018 et publiée en anglais par le gouvernement, dit au préambule que le pays restera longtemps dans le stade primaire du socialisme. L'article 1 qualifie la République populaire de Chine d'État socialiste, et la direction du Parti communiste chinois de trait définissant du socialisme à caractéristiques chinoises. Le mot employé pour le régime en place est socialisme. Le communisme comme stade achevé n'est pas déclaré réalisé.",
        ],
      },
      {
        heading: "L'essai a été mené, et des bilans officiels le disent désastreux",
        paragraphs: [
          "Aucun document ne mesure « 98 % de la doctrine ». Cette part n'existe pas. Ce qui existe, c'est un pouvoir exercé au nom de cette doctrine, puis des textes qui en tirent un bilan.",
          "Le 27 juin 1981, le Comité central du Parti communiste chinois adopte une résolution sur son histoire depuis 1949. Elle dit que le Grand Bond en avant et le mouvement des communes populaires ont été lancés sans enquête sérieuse ni essai préalable, et qu'un « vent communiste » s'est répandu. Les graves difficultés de 1959 à 1961 et les lourdes pertes pour le pays et le peuple sont attribuées principalement aux erreurs du Grand Bond et de la lutte contre l'« opportunisme de droite », auxquelles s'ajoutent une suite de calamités naturelles et la rupture des contrats par le gouvernement soviétique. La même résolution dit que la Révolution culturelle, de mai 1966 à octobre 1976, a causé le plus grave revers et les plus lourdes pertes subis par le Parti, l'État et le peuple depuis la fondation de la République, qu'elle a mené au désordre intérieur et apporté une catastrophe. Le Parti qui a dirigé ces politiques les juge lui-même ainsi. Il ne dit pas qu'elles n'ont pas eu lieu.",
          "Au Cambodge, le Parti communiste du Kampuchéa tient le pays du 17 avril 1975 à janvier 1979. Le résumé du jugement de la Chambre extraordinaire des tribunaux cambodgiens, dans le dossier 002/02, déclare Nuon Chea et Khieu Samphan coupables de crimes commis sur cette période, dont des crimes contre l'humanité, dans le cadre d'une attaque menée pour appliquer les politiques du Parti visant à construire le socialisme. Patrick Heuveline, dans une reconstruction démographique publiée en 2015, donne une médiane de 1,9 million de morts en excès pour 1975-1979, soit environ 21 % de la population exposée, avec un intervalle de simulation à 95 % d'environ 1,2 à 2,8 millions. La médiane des morts violentes est d'environ 1,1 million. Ce sont des ordres de grandeur, pas un registre nominatif.",
          "Ces bilans ne dépendent pas d'une armée américaine qui administrerait le pays pendant les faits. L'Union soviétique cesse d'exister en décembre 1991 par la décision de ses propres institutions, sans occupation. Les bombardements américains au Cambodge s'arrêtent en 1973, avant la prise de Phnom Penh le 17 avril 1975. Ils font partie de la guerre d'avant le régime. Ils ne dirigent pas les coopératives, les évacuations et les centres de sécurité jugés pour 1975-1979.",
        ],
      },
    ],
    limits: [
      "« Vrai » n'est pas une mesure. Sous la définition de la phase supérieure de 1875, l'achèvement n'est pas revendiqué. Sous la définition d'un État dirigé par un parti qui dit appliquer cette doctrine, l'essai a duré des décennies. Aucun texte ne convertit cet écart en « 98 % ».",
      "Le Parti chinois de 1981 ne publie pas un nombre de morts pour 1959-1961. Il publie « de lourdes pertes ». Les estimations démographiques de la famine existent, elles divergent, et cette fiche ne choisit pas un total qu'elle n'a pas arrêté sur une source unique.",
      "1,9 million est une médiane de simulation, pas le chiffre du tribunal. L'intervalle va d'environ 1,2 à 2,8 millions. Le tribunal juge des crimes et des responsabilités. Il ne certifie pas cette médiane.",
      "« Sans aucune ingérence américaine » dépasse ce qui est établi. Les bombardements au Cambodge s'arrêtent en 1973. Ils précèdent le régime jugé. Ils ne l'administrent pas. Cette fiche ne dit pas que les États-Unis n'ont joué aucun rôle dans la guerre d'avant 1975.",
      "La croissance chinoise après 1978, sous un parti qui se dit toujours communiste et qui a introduit une économie de marché, n'est pas le bilan du Grand Bond ni celui du Kampuchéa démocratique. Cette fiche ne les additionne pas.",
      "L'article 6 soviétique de 1977 a été réécrit en mars 1990. Le préambule cité est celui du texte adopté en 1977.",
      "La traduction française du préambule soviétique et de la résolution de 1981 suit des textes russe et anglais. Ce ne sont pas des lois françaises.",
    ],
    sources: [
      {
        title: "Critique du programme de Gotha",
        publisher: "Karl Marx, 1875, traduction reproduite par les Classiques des sciences sociales",
        url: "https://classiques.uqam.ca/classiques/Engels_Marx/critique_progr_gotha/critique_progr_gotha_tdm.html",
        date: "1875",
        note: "Première phase et phase supérieure. La formule des besoins est réservée à la seconde.",
      },
      {
        title: "Constitution de l'URSS du 7 octobre 1977",
        publisher: "Texte russe, Garant",
        url: "https://constitution.garant.ru/history/ussr-rsfsr/1977/red_1977/5478732/",
        date: "7 octobre 1977",
        note: "But suprême : société communiste sans classes. Article 6 : le Parti dirige la lutte pour la victoire du communisme.",
      },
      {
        title: "Constitution de la République populaire de Chine",
        publisher: "Gouvernement chinois, version anglaise officielle",
        url: "https://english.www.gov.cn/archive/lawsregulations/201911/20/content_WS5ed8856ec6d0b3f0e9499913.html",
        date: "Amendée en 2018, page de 2019",
        note: "Stade primaire du socialisme, appelé à durer. Article 1 : État socialiste, direction du Parti communiste.",
      },
      {
        title: "Résolution sur certaines questions de l'histoire du Parti depuis 1949",
        publisher: "Comité central du Parti communiste chinois, Beijing Review",
        url: "https://digitalarchive.umd.edu/document/96039/download",
        date: "27 juin 1981",
        note: "Grand Bond : lourdes pertes, 1959-1961. Révolution culturelle : plus grave revers depuis 1949, catastrophe.",
      },
      {
        title: "Résumé du jugement, dossier 002/02",
        publisher: "Chambres extraordinaires au sein des tribunaux cambodgiens",
        url: "https://www.eccc.gov.kh/sites/default/files/documents/E465_5_EN.PDF",
        date: "2018",
        note: "Nuon Chea et Khieu Samphan coupables de crimes commis du 17 avril 1975 à janvier 1979, dans des politiques visant à construire le socialisme.",
      },
      {
        title: "The Boundaries of Genocide: Quantifying the Uncertainty of the Death Toll During the Pol Pot Regime",
        publisher: "Patrick Heuveline, Population Studies",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4562795/",
        date: "2015",
        note: "Médiane : 1,9 million de morts en excès, 1975-1979. Intervalle à 95 % : environ 1,2 à 2,8 millions.",
      },
    ],
    argumentaire:
      "« On n'a jamais essayé le vrai communisme » est trop catégorique. Marx, en 1875, réserve « de chacun selon ses capacités, à chacun selon ses besoins » à une phase supérieure. L'URSS de 1977 et la Chine de 2018 se disent socialistes et donnent le communisme comme but. L'essai est donc écrit, l'achèvement ne l'est pas. Aucun texte ne mesure « 98 % » de la doctrine. Le Parti chinois, le 27 juin 1981, juge le Grand Bond responsable de lourdes pertes entre 1959 et 1961, et la Révolution culturelle une catastrophe, le plus grave revers depuis 1949. Au Cambodge, de 1975 à 1979, la Chambre extraordinaire a condamné les dirigeants pour des crimes commis en appliquant des politiques de construction du socialisme. Heuveline donne une médiane de 1,9 million de morts en excès, entre environ 1,2 et 2,8 millions. Les bombardements américains s'arrêtent en 1973. Ils ne dirigent pas ce régime. Sources : Marx 1875, Constitutions soviétique et chinoise, résolution du Parti chinois de 1981, CETC, Heuveline 2015.",
  },
  {
    slug: "equateur-annule-dette",
    title: "L'Équateur a annulé sa dette, la France peut faire pareil",
    themes: ["economie", "fiscalite"],
    tags: ["equateur", "dette", "euro"],
    verdict: "faux",
    solidity: 2,
    international: [
      "L'opération de 2008-2009 et l'échange de 2020 sont équatoriens. L'Équateur a le dollar des États-Unis pour monnaie depuis le 10 janvier 2000. Le stock et les détenteurs cités ensuite sont ceux de la France.",
    ],
    argumentaireCourt:
      "L'Équateur n'a pas annulé sa dette : défaut en 2008 sur 3,2 Md$, rachat de 91 % à 35 cents, puis échange d'environ 17,4 Md$ en 2020. L'article 123 interdit à la Banque de France d'effacer le stock. Il n'interdit pas un défaut.",
    reviewed: "2026-11-08",
    summary: [
      "L'épisode cité pour cette phrase est équatorien, pas une annulation générale en Amérique latine. En 2008, l'Équateur cesse de payer 3,2 milliards de dollars d'obligations arrivant en 2012 et en 2030. En 2009, il en rachète 91 % à 35 cents pour un dollar. Les créanciers qui vendent sont payés. La créance n'est pas déclarée inexistante.",
      "Le même pays réemprunte. Le FMI écrit qu'il retrouve l'accès au marché en 2014. En 2020, il échange environ 17,4 milliards de dollars d'obligations contre de nouveaux titres. L'évaluation du FMI publiée en 2023 constate que cet accès au marché n'est pas rétabli.",
      "En France, au 31 octobre 2026, l'encours de la dette négociable de l'État est de 2 921 milliards d'euros. L'article 123 du traité interdit à la Banque de France et à la BCE d'accorder un crédit à l'État ou d'acheter sa dette directement auprès de lui. Il n'écrit pas qu'un défaut est juridiquement impossible. Un défaut n'efface pas le stock : il cesse de le payer.",
    ],
    figures: [
      { value: "35 cents", label: "Rachat, Équateur, 2009", detail: "91 % des obligations 2012 et 2030, dont le nominal faisait 3,2 Md$. Le prix est celui d'un titre déjà en défaut." },
      { value: "17,4 Md$", label: "Échange de 2020", detail: "Obligations visées par l'échange. De nouveaux titres les remplacent. Dette étrangère, pas française." },
      { value: "2 921 Md€", label: "Dette négociable, France", detail: "Encours au 31 octobre 2026, Agence France Trésor. Autre périmètre que la dette au sens de Maastricht." },
      { value: "58,4 %", label: "Non-résidents", detail: "Part dans les titres de dette de long terme des administrations publiques, au 30 juin 2026. Le complément est résident." },
    ],
    facts: [
      {
        heading: "Ce qui a été fait à Quito",
        paragraphs: [
          "Reuters rapporte, le 11 juin 2009, que l'Équateur a racheté 91 % de ses obligations en défaut, après avoir refusé de payer 3,2 milliards de dollars de titres arrivant en 2012 et en 2030. L'enchère fixe le prix à 35 cents pour un dollar. Le gouvernement renouvelle alors la menace de s'en prendre à d'autres dettes qu'il dit illégales. Menacer et racheter ne sont pas une annulation de l'ensemble de la dette publique.",
          "Le FMI, dans l'évaluation publiée en 2023 de son programme de 2020, écrit que l'Équateur a fait défaut sur ses obligations internationales en 2008 et a retrouvé l'accès au marché en 2014. Le même rapport décrit l'échange de 2020 : environ 17,4 milliards de dollars d'obligations, conclus le 31 août 2020, la grande majorité des porteurs y participant. De nouveaux titres sont émis. Le défaut de 2008 n'a donc pas clos l'histoire. Il l'a rouverte, à un prix.",
          "L'Équateur n'avait pas, à cette date, une banque centrale capable de créer sa propre monnaie. Le FMI rappelle qu'il a adopté le dollar des États-Unis le 10 janvier 2000. Le défaut a eu lieu sans planche nationale.",
        ],
      },
      {
        heading: "Ce que le traité ferme, et ce qu'il ne ferme pas",
        paragraphs: [
          "L'article 123 du traité sur le fonctionnement de l'Union européenne interdit à la Banque centrale européenne et aux banques centrales nationales d'accorder des découverts ou tout autre crédit à l'État, et d'acheter directement auprès de lui ses titres de dette. La Banque de France ne peut pas effacer les 2 921 milliards en inscrivant un crédit au Trésor. Cette porte-là est fermée.",
          "Le même article ne dit pas qu'un État membre n'a pas le droit de cesser de payer. Cesser de payer est un défaut. Au 30 juin 2026, la Banque de France mesure que les non-résidents détiennent 58,4 % des titres de dette de long terme émis par les administrations publiques françaises. Ce n'est pas le même périmètre que l'encours négociable de l'Agence France Trésor, et les deux chiffres ne s'additionnent pas. Le complément de ces 58,4 % est détenu par des résidents. Un arrêt de paiement touche les deux.",
          "Le marché, dans cette phrase, n'est pas une interdiction écrite. C'est le prix des titres qui restent et des titres que l'État veut émettre ensuite. L'Équateur, après 2008, a de nouveau emprunté. L'évaluation du FMI en 2023 constate que l'accès au marché n'était toujours pas rétabli. « Impossible » va plus loin que l'article 123. « On annule, et c'est fini » va plus loin que le rachat de 2009.",
        ],
      },
    ],
    limits: [
      "Le Venezuela est parfois mis à la place de l'Équateur. En 2007, Caracas annonce avoir payé ce qui restait dû à la Banque mondiale, et ne plus rien devoir au FMI : c'est un remboursement. À partir de 2017, le pays cesse des paiements d'obligations. En octobre 2025, un juge de New York condamne la compagnie pétrolière publique à verser 2,86 milliards de dollars à des porteurs. La créance est jugée, pas annulée.",
      "35 cents et 91 % portent sur les obligations 2012 et 2030, pas sur toute la dette publique équatorienne. 17,4 milliards de dollars portent sur l'échange obligataire de 2020, pas sur les prêts bilatéraux.",
      "2 921 milliards d'euros sont la dette négociable de l'État au 31 octobre 2026. 2 851 milliards, dans la statistique de la Banque de France, sont l'encours brut des titres de dette de l'État au 30 juin 2026, non consolidé. Ce ne sont pas deux mesures du même objet au même jour.",
      "58,4 % sont la part des non-résidents dans les titres de dette de long terme des administrations publiques, pas dans chaque OAT. Cette fiche ne répartit pas le solde résident entre assureurs, banques et Banque de France.",
      "Cette fiche ne dit pas si un défaut serait souhaitable. Elle dit ce que l'Équateur a fait, et quelle porte l'article 123 ferme.",
    ],
    sources: [
      {
        title: "Ecuador buys back most debt",
        publisher: "Reuters",
        url: "https://www.reuters.com/article/markets/us/ecuador-buys-back-most-debt-rekindles-threats-idUSN11523732/",
        date: "11 juin 2009",
        note: "Rachat de 91 % des obligations en défaut. Nominal 2012 et 2030 : 3,2 Md$. Prix : 35 cents.",
      },
      {
        title: "Ex-post evaluation of exceptional access under the 2020 Extended Fund Facility",
        publisher: "Fonds monétaire international, rapport pays 23/381",
        url: "https://www.imf.org/en/publications/cr/issues/2023/12/04/ecuador-ex-post-evaluation-of-exceptional-access-under-the-2020-extended-fund-facility-541992",
        date: "4 décembre 2023",
        note: "Dollarisation le 10 janvier 2000. Défaut de 2008, retour au marché en 2014. Échange d'environ 17,4 Md$ conclu le 31 août 2020. Accès au marché non rétabli à la date du rapport.",
      },
      {
        title: "Article 123",
        publisher: "Traité sur le fonctionnement de l'Union européenne",
        url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A12016E123",
        date: "Version consolidée",
        note: "Interdiction des découverts et de l'achat direct de titres de dette publique par la BCE et les banques centrales nationales.",
      },
      {
        title: "Page d'accueil, chiffres clefs",
        publisher: "Agence France Trésor",
        url: "https://www.aft.gouv.fr/fr",
        date: "31 octobre 2026",
        note: "Encours de la dette négociable de l'État : 2 921 milliards d'euros.",
      },
      {
        title: "Émission et détention de titres français, deuxième trimestre 2026",
        publisher: "Banque de France",
        url: "https://www.banque-france.fr/fr/statistiques/credit/emission-et-detention-de-titres-francais-2026-q2",
        date: "13 octobre 2026",
        note: "Au 30 juin 2026, 58,4 % des titres de dette de long terme des administrations publiques sont détenus par des non-résidents. Encours brut des titres de l'État : 2 851 milliards, autre date, autre périmètre.",
      },
      {
        title: "Chávez pulling Venezuela out of World Bank and IMF",
        publisher: "The New York Times",
        url: "https://www.nytimes.com/2007/05/01/world/americas/01iht-venez.1.5513389.html",
        date: "1er mai 2007",
        note: "Le retrait annoncé suit le remboursement des dettes envers ces deux institutions. Ce n'est pas une remise imposée aux porteurs d'obligations.",
      },
      {
        title: "New York judge says Venezuela's PDVSA must pay $2.86 billion to bondholders",
        publisher: "Reuters",
        url: "https://www.reuters.com/legal/legalindustry/new-york-judge-says-venezuelas-pdvsa-must-pay-286-billion-bondholders-2025-10-17/",
        date: "17 octobre 2025",
        note: "Condamnation au paiement d'obligations en défaut. La créance n'est pas éteinte.",
      },
    ],
    argumentaire:
      "« L'Équateur a annulé sa dette, la France peut faire pareil » est faux. En 2008, l'Équateur cesse de payer 3,2 milliards de dollars d'obligations. En 2009, il en rachète 91 % à 35 cents. Le FMI écrit qu'il retrouve le marché en 2014, puis qu'en 2020 il échange environ 17,4 milliards de dollars de titres, et que l'accès au marché n'est pas rétabli dans l'évaluation de 2023. Le pays est dollarisé depuis 2000 : le défaut n'a pas eu besoin d'une planche nationale. En France, l'article 123 interdit à la Banque de France d'effacer le stock par un crédit ou un achat à l'émission. Il n'interdit pas un défaut. Au 31 octobre 2026, la dette négociable de l'État est de 2 921 milliards d'euros. Au 30 juin 2026, 58,4 % des titres de dette de long terme des administrations publiques sont détenus hors de France. Un défaut toucherait aussi le complément, résident. Sources : Reuters 2009, FMI 2023, article 123, Agence France Trésor, Banque de France.",
  },
  {
    slug: "plafonnement-loyers",
    title: "Si tout est trop cher, il suffit de plafonner les loyers",
    themes: ["economie"],
    tags: ["loyers", "logement"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "Le sondage de 1992 et l'étude de San Francisco sont américains. Le gel de 2020 et l'arrêt de 2021 sont berlinois et allemands. Le loyer de référence majoré est le dispositif français, et ce n'est pas un gel.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). Un plafond baisse le loyer couvert et, dans les études, réduit l'offre locative. Sondage 1992 : 93,5 % d'accord. San Francisco : offre locative −15 %. En France, le plafond est un loyer médian plus 20 %, pas un gel.",
    reviewed: "2026-11-08",
    summary: [
      "La phrase traite le plafond comme la réponse à des loyers trop chers. Les études d'un plafond dur mesurent autre chose : le loyer des logements couverts baisse, et la quantité de logements proposés à la location se réduit.",
      "En 1992, l'American Economic Review publie un sondage d'économistes. La phrase « un plafond de loyers réduit la quantité et la qualité des logements disponibles » recueille le plus fort accord des quarante questions : 93,5 %, avec ou sans réserves. À San Francisco, une extension du contrôle en 1994 réduit de 15 % l'offre locative des immeubles concernés. Les locataires déjà en place bougent moins. Les loyers de marché, ensuite, ont de fortes chances d'avoir augmenté.",
      "Le dispositif français n'est pas ce gel. Dans les communes dotées d'un arrêté, le loyer de base d'un nouveau bail ne peut pas dépasser le loyer de référence majoré, fixé à 20 % au-dessus du loyer médian observé. Un complément de loyer reste possible. Le Sénat rappelle que l'expérimentation court jusqu'au 23 novembre 2026, et résume un rapport d'évaluation par des effets ambivalents.",
    ],
    figures: [
      { value: "93,5 %", label: "D'accord, avec ou sans réserves", detail: "Sondage publié en 1992. La phrase : un plafond réduit la quantité et la qualité des logements disponibles." },
      { value: "−15 %", label: "Offre locative, San Francisco", detail: "Immeubles touchés par l'extension de 1994. Ventes aux occupants et reconstructions. Étude étrangère." },
      { value: "+20 %", label: "Plafond français", detail: "Loyer de référence majoré, au-dessus du loyer médian. Ce n'est pas un gel de tous les loyers." },
    ],
    facts: [
      {
        heading: "Ce que les études mesurent",
        paragraphs: [
          "Richard Arnott, dans le Journal of Economic Perspectives de 1995, rapporte le sondage d'Alston, Kearl et Vaughan publié par l'American Economic Review en 1992. Sur « un plafond de loyers réduit la quantité et la qualité des logements disponibles », l'accord avec ou sans réserves est de 93,5 %. C'est le plus fort consensus des quarante phrases du sondage. Arnott note, dans le même article, un courant plus nuancé : peu d'économistes du logement défendent les contrôles, mais plusieurs jugent qu'un dispositif bien dessiné peut être utile. Le consensus porte sur le plafond. Il ne tranche pas chaque règle ultérieure.",
          "Le 7 février 2012, le panel d'économistes de l'université de Chicago est interrogé sur une autre phrase : les ordonnances qui limitent les hausses de loyer à New York et à San Francisco ont-elles, en trente ans, amélioré la quantité et la qualité du logement locatif largement abordable ? Les votes publiés sont très majoritairement en désaccord. Un accord est enregistré.",
          "Rebecca Diamond, Tim McQuade et Franklin Qian, dans l'American Economic Review de 2019, suivent l'extension du contrôle à San Francisco en 1994. Les locataires couverts sont moins mobiles, d'environ 20 %, et moins souvent poussés hors de la ville. Les propriétaires concernés réduisent de 15 % l'offre locative, en vendant à des occupants ou en reconstruisant. Les auteurs concluent que la baisse de l'offre locative a vraisemblablement poussé les loyers de marché à la hausse, à rebours du but de la loi.",
          "À Berlin, un gel des loyers entre en vigueur en 2020. Anja Hahn, Konstantin Kholodilin, Sofie Waltl et Marco Fongoni, dans Management Science en 2024, mesurent une baisse des loyers annoncés et une baisse significative du nombre de logements proposés à la location. Le 25 mars 2021, la Cour constitutionnelle fédérale déclare la loi berlinoise contraire à la Loi fondamentale et nulle, parce que le Land n'avait pas la compétence pour fixer ces loyers : le droit civil des loyers est déjà réglé par la loi fédérale. L'arrêt ne dit pas que le gel est une mauvaise politique. Il dit qu'il est hors de la compétence du Land.",
        ],
      },
      {
        heading: "Le plafond français n'est pas ce gel",
        paragraphs: [
          "Service-public distingue deux règles. Dans la plupart des communes en zone tendue, c'est l'évolution du loyer qui est encadrée lors d'une relocation ou d'un renouvellement. Un décret du 20 juillet 2026 prolonge ce cadre jusqu'au 31 juillet 2027. Dans certaines communes, dont Paris, un second dispositif plafonne le niveau : le loyer de base, hors charges et hors complément de loyer, ne dépasse pas le loyer de référence majoré, supérieur de 20 % au loyer médian. Un logement aux caractéristiques particulières peut porter un complément, au-delà de ce plafond.",
          "Le Sénat, sur la page de la proposition de loi examinée à l'automne 2026, rappelle que ce second dispositif est une expérimentation, en place dans 9 territoires et 70 communes, et qu'elle court jusqu'au 23 novembre 2026. Il résume le rapport d'évaluation remis dans l'été par une formule : des effets ambivalents. Cette fiche ne transforme pas ce résumé en une baisse de 15 %. Ce chiffre est celui de San Francisco, pas celui de Paris.",
        ],
      },
    ],
    limits: [
      "93,5 % portent sur une phrase de 1990, posée à des économistes américains, publiée en 1992. Ce n'est pas un vote des économistes français en 2026, ni une mesure des loyers parisiens.",
      "−15 % et −20 % sont ceux de San Francisco après 1994. Les loyers annoncés en baisse et l'offre en baisse sont ceux de Berlin en 2020-2021. Les deux études sont étrangères.",
      "L'arrêt allemand du 25 mars 2021 annule le gel pour une raison de compétence, pas pour une raison d'effet économique.",
      "Le loyer de référence majoré laisse passer les loyers jusqu'à 20 % au-dessus de la médiane, et un complément au-delà. Il ne gèle pas le bail en cours qui n'est ni renouvelé ni reloué.",
      "« Trop cher » n'est pas une mesure. Cette fiche ne dit pas quel loyer serait le bon. Elle dit ce qu'un plafond change, et ce qu'il ne remplace pas.",
    ],
    sources: [
      {
        title: "Time for Revisionism on Rent Control?",
        publisher: "Richard Arnott, Journal of Economic Perspectives",
        url: "https://www.aeaweb.org/articles?id=10.1257/jep.9.1.99",
        date: "1995",
        note: "Rapporte 93,5 % d'accord, avec ou sans réserves, sur la phrase du sondage d'Alston, Kearl et Vaughan, American Economic Review, 1992. Note aussi le débat sur les dispositifs plus souples.",
      },
      {
        title: "Rent Control",
        publisher: "Clark Center Forum, université de Chicago",
        url: "https://kentclarkcenter.org/surveys/rent-control/",
        date: "7 février 2012",
        note: "La phrase sur un effet positif à New York et à San Francisco recueille un désaccord très majoritaire. Un accord est publié.",
      },
      {
        title: "The Effects of Rent Control Expansion on Tenants, Landlords, and Inequality: Evidence from San Francisco",
        publisher: "Rebecca Diamond, Tim McQuade et Franklin Qian, American Economic Review",
        url: "https://www.aeaweb.org/articles?id=10.1257/aer.20181289",
        date: "2019",
        note: "Mobilité des locataires couverts d'environ −20 %. Offre locative des immeubles concernés : −15 %.",
      },
      {
        title: "Forward to the Past: Short-Term Effects of the Rent Freeze in Berlin",
        publisher: "Anja M. Hahn, Konstantin A. Kholodilin, Sofie R. Waltl et Marco Fongoni, Management Science",
        url: "https://pubsonline.informs.org/doi/10.1287/mnsc.2023.4775",
        date: "2024",
        note: "Gel berlinois de 2020 : loyers annoncés en baisse, nombre de logements proposés à la location en baisse significative.",
      },
      {
        title: "Le gel des loyers berlinois est nul",
        publisher: "Cour constitutionnelle fédérale allemande, communiqué 28/2021",
        url: "https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/DE/2021/bvg21-028.html",
        date: "15 avril 2021, décision du 25 mars 2021",
        note: "Nullité pour défaut de compétence du Land. Le droit fédéral des loyers occupe déjà le terrain.",
      },
      {
        title: "Encadrement des loyers en zone tendue",
        publisher: "Service-public",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1314",
        date: "Page consultée en 2026",
        note: "Deux dispositifs. Le niveau est plafonné, dans les communes dotées d'un arrêté, par le loyer de référence majoré.",
      },
      {
        title: "Le plafonnement des hausses est prolongé jusqu'au 31 juillet 2027",
        publisher: "Service-public",
        url: "https://www.service-public.gouv.fr/particuliers/actualites/A17566",
        date: "27 juillet 2026",
        note: "Loyer de référence majoré : +20 % par rapport au loyer médian. Loyer de référence minoré : −30 %. Décret du 20 juillet 2026 pour l'évolution des loyers en zone tendue.",
      },
      {
        title: "Proposition de loi pour retrouver la confiance et l'équilibre dans les rapports locatifs",
        publisher: "Sénat, la loi en clair",
        url: "https://www.senat.fr/travaux-parlementaires/textes-legislatifs/la-loi-en-clair/proposition-de-loi-pour-retrouver-la-confiance-et-lequilibre-dans-les-rapports-locatifs.html",
        date: "Page de l'automne 2026",
        note: "Expérimentation dans 9 territoires et 70 communes, jusqu'au 23 novembre 2026. Le Sénat résume le rapport d'évaluation de l'été par des effets ambivalents.",
      },
    ],
    argumentaire:
      "« Si tout est trop cher, il suffit de plafonner les loyers » est partiellement vrai (trop absolu). Un plafond baisse le loyer des logements couverts. Les études mesurent en même temps une offre locative plus faible. Le sondage publié en 1992 donne 93,5 % d'accord, avec ou sans réserves, à la phrase « un plafond réduit la quantité et la qualité des logements disponibles ». À San Francisco, l'extension de 1994 réduit de 15 % l'offre locative des immeubles concernés. À Berlin, le gel de 2020 baisse les loyers annoncés et le nombre de logements proposés. La Cour constitutionnelle allemande l'annule en 2021 pour une raison de compétence, pas d'effet. En France, le plafond des communes concernées est un loyer médian plus 20 %, avec un complément possible. Ce n'est pas un gel, et le chiffre de San Francisco n'est pas celui de Paris. Sources : Arnott 1995, Clark Center 2012, Diamond, McQuade et Qian 2019, Hahn, Kholodilin, Waltl et Fongoni 2024, Cour constitutionnelle allemande, Service-public, Sénat.",
  },
  {
    slug: "manifestations-violence",
    title: "Les manifestations nécessitent la violence",
    themes: ["societe"],
    tags: ["manifestation", "ordre public"],
    verdict: "faux",
    solidity: 1,
    international: [
      "ONU (PIDCP art. 21) / OSCE : droit de réunion pacifique. Aucun instrument ne pose la violence comme condition nécessaire d'une manifestation légitime.",
    ],
    argumentaireCourt:
      "Une manifestation se déclare. Le dossier demande la sécurité des personnes et des biens, et la remise en état de la voie. Le préfet peut interdire le port d'objets pouvant servir d'arme. La violence n'est pas une condition.",
    reviewed: "2026-11-08",
    summary: [
      "Sur la voie publique, une manifestation se déclare à la mairie ou à la préfecture, entre 3 et 15 jours francs avant la date. Le dossier décrit l'objet, le lieu, l'horaire, l'itinéraire et les dispositifs de sécurité. L'autorité vérifie la sécurité des personnes et des biens, et la remise en état de la voie publique.",
      "Le maire ou le préfet peut interdire la manifestation si elle est de nature à troubler l'ordre public. Il peut aussi interdire, autour de l'événement, le port d'objets pouvant constituer une arme. Organiser sans déclaration, ou une manifestation interdite, est puni. Rien, dans cette procédure, n'exige une casse, un vol ou une violence.",
      "Des violences ont lieu. Au printemps 2023, une commission d'enquête a recensé 73 manifestations émaillées de violences, et le ministère de l'Intérieur a communiqué des blessés et des dégradations. Cela décrit des faits. Cela n'en fait pas la condition pour défiler.",
    ],
    figures: [
      { value: "3 à 15 jours", label: "Délai de déclaration", detail: "Jours francs, avant la date. Récépissé immédiat. Ce n'est pas une autorisation de casser." },
      { value: "6 mois", label: "Sans déclaration", detail: "Jusqu'à 6 mois d'emprisonnement et 7 500 € pour une manifestation non déclarée, interdite, ou déclarée de façon inexacte." },
      { value: "73", label: "Avec violences, printemps 2023", detail: "Recensement d'une commission d'enquête, cité par Vie publique. Un épisode, pas la règle de toutes les manifestations." },
    ],
    facts: [
      {
        heading: "La procédure demande l'inverse d'une casse",
        paragraphs: [
          "Service-public décrit la déclaration. L'organisateur doit avoir prévu la sécurité des personnes et des biens, les assurances, et, si nécessaire, la remise en état de la voie publique. Une procédure qui demande de rendre la rue en état ne demande pas de la dégrader, ni de voler.",
          "Le code de la sécurité intérieure, aux articles L211-1 à L211-4, est le texte cité pour les manifestations sur la voie publique. Le code pénal, aux articles 431-9 à 431-12, punit la manifestation illicite et certaines participations délictueuses. La peine vise l'absence de déclaration ou l'interdiction méconnue. Elle ne vise pas l'absence de violence.",
        ],
      },
      {
        heading: "Des violences existent, elles ne sont pas la condition",
        paragraphs: [
          "Vie publique, à propos du printemps 2023, rapporte les données du ministère de l'Intérieur pour le 19 janvier au 3 mai : 438 atteintes aux biens, dont 179 dégradations de permanences parlementaires, 1 518 blessés parmi les forces de l'ordre et 546 blessés parmi les manifestants selon ce décompte. La commission d'enquête a recensé 73 manifestations émaillées de violences. Les journées syndicales et le 1er mai, dans le même bilan, n'ont pas connu d'incidents notables à l'intérieur des cortèges placés sous la responsabilité des organisations syndicales. Les violences décrites sont celles de précortèges, hors de ces cortèges.",
          "Aucun bilan national annuel, dans les publications ouvertes pour cette fiche, ne donne la part de toutes les manifestations de France qui tournent à la casse. Sans ce dénominateur, « la plupart » ne se calcule pas. Ce qui se lit, c'est que la violence n'est pas au dossier de déclaration, et que des cortèges entiers sont décrits sans incident notable.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas que toute revendication a été obtenue sans violence, ni le contraire. Elle n'a pas de série qui compterait les lois votées d'un côté et les émeutes de l'autre.",
      "73 manifestations et les blessés de 2023 sont le bilan d'une période, repris par Vie publique. Ce n'est pas le total de toutes les manifestations déclarées en France cette année-là.",
      "Une décision publique peut être annoncée pendant un mouvement où il y a eu des violences. La concomitance n'est pas, ici, une mesure de la cause.",
      "Les vols, les violences et les dégradations restent des infractions quand ils sont commis dans un cortège. Cette fiche n'en recopie pas chaque article.",
    ],
    sources: [
      {
        title: "Freedom of peaceful assembly",
        publisher: "ONU / OSCE",
        url: "https://www.ohchr.org/fr/topic/freedom-peaceful-assembly-and-association",
        date: "Cadre",
      },
      {
        title: "Organisation de manifestations sur la voie publique",
        publisher: "Service-public",
        url: "https://www.service-public.fr/particuliers/vosdroits/F21899",
        date: "Vérifié le 3 septembre 2024",
        note: "Déclaration, sécurité des personnes et des biens, remise en état, interdiction possible, peine en cas de défaut de déclaration.",
      },
      {
        title: "Manifestations du printemps 2023 : bilan sur le maintien de l'ordre",
        publisher: "Vie publique",
        url: "https://www.vie-publique.fr/en-bref/291832-manifestations-du-printemps-2023-bilan-sur-le-maintien-de-lordre",
        date: "Page sur le rapport du 7 novembre 2023",
        note: "73 manifestations avec violences. Données du ministère sur les blessés et les atteintes aux biens. Cortèges syndicaux sans incident notable à l'intérieur.",
      },
    ],
    argumentaire:
      "« Les manifestations nécessitent la violence » est faux. Une manifestation sur la voie publique se déclare. Le dossier prévoit la sécurité des personnes et des biens, et la remise en état de la rue. Le préfet peut interdire les objets pouvant servir d'arme, et interdire la manifestation si l'ordre public est en jeu. Au printemps 2023, 73 manifestations ont été émaillées de violences, et des cortèges syndicaux sont décrits sans incident notable à l'intérieur. La violence est un fait dans certains cortèges. Elle n'est pas la condition pour défiler. Sources : Service-public, F21899, Vie publique.",
  },
  {
    slug: "baisser-impots-riches",
    title: "Enlever les taxes, ça ne profite qu'aux riches",
    themes: ["fiscalite", "economie"],
    tags: ["impot", "tva"],
    verdict: "partiellement-faux",
    solidity: 2,
    international: ["Impôt sur le revenu français, revenus 2024. Part de TVA dans le revenu disponible : étude citée par l'Insee, plus ancienne. Pas un classement mondial."],
    argumentaireCourt:
      "Partiellement faux. Les 10 % des foyers au revenu fiscal le plus élevé paient près des trois quarts de l'impôt sur le revenu. La TVA pèse 12 % du revenu disponible en bas de l'échelle, 5 % en haut. « Que les riches » dépend de la taxe qu'on retire.",
    reviewed: "2026-11-08",
    summary: [
      "« Les taxes » mêlent des impôts qui n'ont pas la même répartition. L'impôt sur le revenu est concentré. La TVA ne l'est pas de la même façon.",
      "Pour les revenus 2024, la DGFiP écrit que les foyers du dernier décile de revenu fiscal de référence se sont acquittés d'un impôt moyen de 16 395 €, et qu'ils paient à eux seuls près des trois quarts de l'impôt sur le revenu. 47,2 % des foyers paient un impôt net. Retirer cet impôt rend surtout des euros à ceux qui le paient.",
      "L'Insee, dans une analyse sur une hausse de TVA, rappelle que les 10 % des personnes les plus modestes consacrent 12 % de leur revenu disponible à cette taxe, contre 5 % pour les 10 % les plus aisées. Une baisse de TVA ne rend donc pas « que » aux plus aisés. Elle allège une taxe qui pèse davantage, en part de revenu, en bas de l'échelle.",
    ],
    figures: [
      { value: "Près des 3/4", label: "De l'impôt sur le revenu", detail: "Payé par les 10 % des foyers au RFR par part le plus élevé. Revenus 2024, DGFiP. Impôt moyen : 16 395 €." },
      { value: "47,2 %", label: "Des foyers paient l'IR", detail: "Revenus 2024. Les autres ne paient pas d'impôt net. Une baisse d'IR ne leur rend pas un impôt qu'ils n'acquittent pas." },
      { value: "12 % / 5 %", label: "TVA et revenu disponible", detail: "10 % les plus modestes, contre 10 % les plus aisés. Chiffre rapporté par l'Insee, d'après Boutchenik, 2015." },
    ],
    chart: {
      title: "Part du revenu disponible consacrée à la TVA",
      unit: "%",
      note: "Insee Analyses n° 43, qui cite Boutchenik, 2015. Ce n'est pas la part de l'impôt sur le revenu, ni un barème 2026. 12 % en bas de l'échelle, 5 % en haut.",
      data: [
        { label: "10 % modestes", value: 12 },
        { label: "10 % aisés", value: 5 },
      ],
    },
    facts: [
      {
        heading: "Deux taxes, deux sens",
        paragraphs: [
          "La DGFiP, dans sa statistique de novembre 2025 sur l'impôt des revenus 2024, écrit que les foyers du dernier décile paient à eux seuls près des trois quarts de l'impôt sur le revenu, pour un impôt moyen de 16 395 € après réductions et crédits. Le produit net de cet impôt est de 92 milliards d'euros, chiffre encore provisoire à la date de la publication. Baisser cet impôt, surtout dans les tranches où il est payé, remet des euros d'abord à ceux qui l'acquittent. « Que les riches » est, pour cet impôt-là, plus proche du sens de la concentration que pour la TVA. Ce n'est pas le cas de toutes les taxes.",
          "L'Insee Analyses n° 43 rappelle le poids de la TVA dans le revenu disponible : 12 % pour les 10 % les plus modestes, 5 % pour les 10 % les plus aisés, d'après Boutchenik, 2015. L'écart vient surtout d'un taux d'épargne plus faible en bas. Dans la même étude, une hausse de TVA fait plus perdre, en pourcentage de niveau de vie, aux plus modestes. Le sens inverse, une baisse, ne peut pas être décrit comme un cadeau réservé aux plus aisés.",
        ],
      },
    ],
    limits: [
      "« Près des trois quarts » est la formule de la DGFiP. Cette fiche ne la remplace pas par un 74 % lu ailleurs.",
      "12 % et 5 % datent de l'étude citée en 2015, reprise par l'Insee. Ce n'est pas une répartition de la TVA de 2026.",
      "92 milliards d'euros d'impôt sur le revenu 2024 sont une estimation provisoire, arrêtée avant le 15 septembre 2025.",
      "La CSG, la TICPE, la taxe foncière et les cotisations ne sont pas dans ces deux chiffres. « Enlever les taxes » sans dire lesquelles dépasse ce que ces publications mesurent.",
      "Un gain en euros et un gain en part du revenu ne racontent pas la même chose. L'impôt sur le revenu concentre les euros. La TVA pèse plus lourd, en part de revenu, en bas.",
    ],
    sources: [
      {
        title: "L'impôt sur le revenu 2024 a été plus dynamique que les revenus",
        publisher: "DGFiP Statistiques, n° 41",
        url: "https://www.impots.gouv.fr/sites/default/files/media/9_statistiques/0_etudes_et_stats/0_publications/dgfip_statistiques/2025/num41_11/dgfip_stat_41.pdf",
        date: "Novembre 2025",
        note: "Dernier décile : impôt moyen 16 395 €, près des trois quarts de l'impôt sur le revenu. 47,2 % des foyers paient un impôt net.",
      },
      {
        title: "À moyen terme, une hausse de la TVA augmente légèrement les inégalités",
        publisher: "Insee Analyses, n° 43",
        url: "https://www.insee.fr/fr/statistiques/3713290",
        date: "Étude citant Boutchenik, 2015",
        note: "12 % du revenu disponible consacrés à la TVA en bas, 5 % en haut.",
      },
      {
        title: "Revenue Statistics 2025",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/publications/revenue-statistics-2025_c86b7db9-en.html",
        date: "2025 / année 2024 provisoire",
        note: "France ≈ 43,5 % du PIB. Panier fiscal large ; incidence selon l'impôt retiré.",
      },
    ],
    argumentaire:
      "« Enlever les taxes, ça ne profite qu'aux riches » est partiellement faux. Pour les revenus 2024, la DGFiP écrit que les 10 % des foyers au revenu fiscal de référence le plus élevé paient près des trois quarts de l'impôt sur le revenu, 16 395 € en moyenne. Une baisse de cet impôt rend des euros à ceux qui le paient. La TVA est un autre impôt : l'Insee rappelle qu'elle représente 12 % du revenu disponible des 10 % les plus modestes, contre 5 % pour les 10 % les plus aisés. Une baisse de TVA ne profite pas qu'en haut. « Les taxes », sans dire lesquelles, mélangent les deux. Sources : DGFiP Statistiques n° 41, Insee Analyses n° 43.",
  },
  {
    slug: "voile-pas-religieux",
    title: "Le voile n'est pas une expression religieuse de l'islam",
    themes: ["societe"],
    tags: ["voile", "laicite"],
    verdict: "faux",
    solidity: 2,
    international: [
      "CEDH : foulard / voile islamique analysé comme manifestation d'une conviction religieuse (Şahin, S.A.S., fiche signes religieux). « Pas religieux » contredit ce cadre de qualification.",
    ],
    argumentaireCourt:
      "Le Conseil d'État, le 27 septembre 2024, range le voile islamique parmi les signes dont le port manifeste une appartenance religieuse. « Ce n'est pas religieux » contredit ce classement. L'obligation pour chaque femme est un autre débat.",
    reviewed: "2026-11-08",
    summary: [
      "La loi du 15 mars 2004 interdit, dans les écoles, collèges et lycées publics, les signes ou tenues par lesquels les élèves manifestent ostensiblement une appartenance religieuse.",
      "Le Conseil d'État, le 27 septembre 2024, relit cette loi. Il distingue les signes dont le port, par lui-même, manifeste cette appartenance, et il nomme parmi eux un voile ou un foulard islamique, au même titre qu'une kippa ou une grande croix. Dire que le voile n'est pas une expression religieuse contredit ce classement.",
      "Ce classement ne dit pas que chaque femme musulmane est obligée de le porter, ni que tout tissu sur une tête est un signe. L'obligation religieuse, son étendue et les désaccords entre croyants sont une autre phrase.",
    ],
    figures: [
      { value: "15 mars 2004", label: "Loi sur les signes à l'école", detail: "Interdiction des signes qui manifestent ostensiblement une appartenance religieuse dans les écoles publiques." },
      { value: "27 sept. 2024", label: "Conseil d'État", detail: "Le voile ou le foulard islamique est cité parmi les signes dont le port manifeste par lui-même une appartenance religieuse." },
      { value: "Autre phrase", label: "L'obligation", detail: "Le classement juridique ne mesure pas si chaque croyante doit le porter, ni jusqu'où." },
    ],
    facts: [
      {
        heading: "Ce que le droit range comme religieux",
        paragraphs: [
          "L'article L. 141-5-1 du code de l'éducation, issu de la loi du 15 mars 2004, interdit dans les écoles, collèges et lycées publics le port de signes ou tenues par lesquels les élèves manifestent ostensiblement une appartenance religieuse. Les signes discrets restent permis.",
          "Dans sa décision du 27 septembre 2024, le Conseil d'État écrit qu'il résulte de ces dispositions que sont interdits, d'une part, les signes ou tenues tels notamment un voile ou un foulard islamique, une kippa ou une grande croix, dont le port, par lui-même, manifeste ostensiblement une appartenance religieuse. La phrase « ce n'est pas religieux » se heurte à cette liste. Le juge ne traite pas le voile islamique comme un accessoire sans appartenance.",
        ],
      },
    ],
    limits: [
      "Le Conseil d'État classe un signe. Il ne dit pas que toute femme musulmane doit le porter, ni que celles qui ne le portent pas sortent de leur religion.",
      "Un tissu peut être porté sans motif religieux. La loi vise la manifestation ostensible d'une appartenance, et le juge dit que le voile islamique, lui, la manifeste par son port même.",
      "Les désaccords sur les versets, sur le visage, les mains ou le nom du vêtement ne sont pas tranchés ici. Cette fiche n'ajoute pas une théologie au classement juridique.",
      "La loi de 2004 vise les écoles, collèges et lycées publics. Elle n'est pas, à elle seule, la règle de la rue, du travail ou de l'université.",
    ],
    sources: [
      {
        title: "Fiche signes religieux",
        publisher: "CEDH",
        url: "https://www.echr.coe.int/documents/d/echr/fs_religious_symbols_fra",
        date: "Fiche",
      },
      {
        title: "Décision n° 487944",
        publisher: "Conseil d'État",
        url: "https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2024-09-27/487944",
        date: "27 septembre 2024",
        note: "Le voile ou le foulard islamique est nommé parmi les signes dont le port manifeste par lui-même une appartenance religieuse.",
      },
      {
        title: "Circulaire du 18 mai 2004",
        publisher: "Bulletin officiel de l'Éducation nationale",
        url: "https://www.education.gouv.fr/bo/2004/21/MENG0401138C.htm",
        date: "18 mai 2004",
        note: "Application de la loi du 15 mars 2004. Les signes discrets ne sont pas visés comme les signes ostensibles.",
      },
    ],
    argumentaire:
      "« Le voile n'est pas une expression religieuse de l'islam » est faux au sens où le droit le range. La loi du 15 mars 2004 interdit, à l'école publique, les signes qui manifestent ostensiblement une appartenance religieuse. Le Conseil d'État, le 27 septembre 2024, cite le voile ou le foulard islamique parmi les signes dont le port, par lui-même, manifeste cette appartenance, à côté de la kippa et d'une grande croix. Ce classement ne dit pas que chaque femme doit le porter. Il dit qu'il n'est pas un signe sans religion. Sources : Conseil d'État, 27 septembre 2024, circulaire du 18 mai 2004.",
  },
  {
    slug: "arn-modifie-adn",
    title: "Les vaccins à ARN modifient l'ADN",
    themes: ["sante"],
    tags: ["vaccin", "arn"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Sujet biologique universel : OMS / portail européen / Inserm convergent — l'ARNm vaccinal agit dans le cytoplasme, pas dans le noyau. Ce n'est pas un « modèle » à importer : c'est un mécanisme cellulaire.",
    ],
    argumentaireCourt:
      "L'Inserm écrit que l'ARN du vaccin entre dans le cytoplasme, pas dans le noyau, où est l'ADN. Le portail européen dit qu'aucun vaccin ne modifie l'ADN humain. Les effets indésirables sont une autre phrase.",
    reviewed: "2026-11-08",
    summary: [
      "L'Inserm répond à la phrase sur les vaccins à ARN contre le coronavirus. L'ARN injecté entre dans le cytoplasme des cellules, pas dans le noyau. L'ADN est dans le noyau. L'Inserm écrit qu'il n'a aucun risque de transformer le génome ni d'être transmis à la descendance.",
      "Le portail européen d'information sur la vaccination écrit qu'aucun vaccin ne modifie ni n'interagit avec l'ADN humain, et que l'ARN messager n'entre pas dans le noyau. Il est dégradé ensuite.",
      "Cette réponse porte sur la modification de l'ADN. Elle ne dit pas que ces vaccins sont sans effet indésirable. C'est une autre phrase, que ces deux pages ne soldent pas.",
    ],
    figures: [
      { value: "Cytoplasme", label: "Où va l'ARN", detail: "Inserm : pas dans le noyau, là où est le matériel génétique." },
      { value: "Pas le noyau", label: "Portail européen", detail: "L'ARN messager n'entre pas dans le noyau et ne modifie pas l'ADN humain." },
      { value: "Autre phrase", label: "Effets indésirables", detail: "Ces pages ne mesurent pas ici la fréquence des effets indésirables." },
    ],
    facts: [
      {
        heading: "Où est l'ADN, où va l'ARN",
        paragraphs: [
          "L'Inserm explique que les vaccins de Pfizer-BioNTech et de Moderna injectent un ARN messager qui code la protéine de surface du coronavirus. Cet ARN pénètre dans le cytoplasme, la partie de la cellule hors du noyau. Le matériel génétique humain est dans le noyau. L'institut écrit que trente ans de recherche sur les vaccins à acides nucléiques confirment que ces molécules d'ARN ne se retrouvent pas dans le noyau, y compris lors de la division cellulaire.",
          "La même page ajoute que l'injection est locale, que les cellules qui reçoivent cet ARN sont principalement des cellules immunitaires, et que l'ARN est instable : il est éliminé après avoir fait produire la protéine qui entraîne la réponse immunitaire. Le portail européen reprend le même mécanisme : l'ARN ne modifie pas l'ADN parce qu'il n'entre pas dans le noyau, puis il est décomposé.",
        ],
      },
    ],
    limits: [
      "Ces deux pages répondent à la modification du génome. Elles ne sont pas un bilan des effets indésirables notifiés après vaccination.",
      "Une expérience sur des cellules en culture n'est pas, dans ces textes, une modification mesurée de l'ADN des personnes vaccinées. Cette fiche ne la transforme pas en ce résultat.",
      "L'Inserm parle des vaccins à ARN contre le coronavirus décrits sur sa page. La fiche ne l'étend pas à toute molécule d'ARN utilisée en recherche.",
    ],
    sources: [
      {
        title: "Les vaccins à ARNm susceptibles de modifier notre génome, vraiment ?",
        publisher: "Inserm, Canal Détox",
        url: "https://presse.inserm.fr/canal-detox/les-vaccins-a-arnm-susceptibles-de-modifier-notre-genome-vraiment/",
        date: "Page de l'institut",
        note: "L'ARN entre dans le cytoplasme, pas dans le noyau. Pas de transformation du génome ni de transmission à la descendance, selon l'institut.",
      },
      {
        title: "Les vaccins à ARNm peuvent-ils modifier mon ADN ?",
        publisher: "Portail européen d'information sur la vaccination",
        url: "https://vaccination-info.europa.eu/fr/questions-reponses",
        date: "Page du portail",
        note: "Aucun vaccin ne modifie ni n'interagit avec l'ADN humain. L'ARN messager n'entre pas dans le noyau.",
      },
      {
        title: "COVID-19 vaccines",
        publisher: "OMS",
        url: "https://www.who.int/news-room/questions-and-answers/item/coronavirus-disease-(covid-19)-vaccines",
        date: "Q&A",
        note: "Cadre international sécurité / mécanisme ARNm — sujet biologique universel.",
      },
    ],
    argumentaire:
      "« Les vaccins à ARN modifient l'ADN » est faux. Inserm / portail UE / OMS : ARNm cytoplasmique, pas nucléaire. Effets indésirables = autre phrase. Sources : Inserm, portail européen, OMS.",
  },
  {
    slug: "bio-sans-pesticides",
    title: "Le bio, c'est sans pesticides",
    themes: ["environnement"],
    tags: ["bio", "pesticides"],
    verdict: "faux",
    solidity: 1,
    international: ["Règlement européen de l'agriculture biologique, appliqué en France. Pas un dosage de résidus dans une assiette."],
    argumentaireCourt:
      "L'INAO rappelle que des produits phytopharmaceutiques sont autorisés en agriculture biologique. Leur liste est dans un règlement européen. « Sans pesticides » est faux. « Sans ceux que le cahier des charges interdit » est une autre phrase.",
    reviewed: "2026-11-08",
    summary: [
      "L'agriculture biologique est encadrée, dans toute l'Union européenne, par le règlement 2018/848. L'INAO, en France, explique ce cadre.",
      "Les produits de protection des cultures ne sont pas eux-mêmes certifiés biologiques. Les substances actives autorisées dans les produits utilisables en agriculture biologique sont listées à l'annexe I du règlement 2021/1165. Une liste d'autorisés contredit « aucun pesticide ».",
      "« Sans les produits que ce cahier des charges interdit » est une autre phrase. Elle peut être vraie pour un produit interdit. Elle n'est pas la phrase « sans pesticides ».",
    ],
    figures: [
      { value: "2018/848", label: "Règlement européen", detail: "Production biologique et étiquetage. Même cadre dans l'Union." },
      { value: "Annexe I", label: "Substances autorisées", detail: "Règlement 2021/1165. Produits phytopharmaceutiques utilisables en bio." },
      { value: "Pas le label", label: "Ces produits", detail: "L'INAO écrit qu'ils n'entrent pas dans le champ du règlement et ne sont pas certifiés biologiques." },
    ],
    facts: [
      {
        heading: "Autorisé n'est pas absent",
        paragraphs: [
          "L'INAO écrit qu'une même réglementation s'applique dans toute l'Union européenne : le règlement 2018/848 et ses textes d'application. Sur la protection des cultures, l'institut précise que les produits phytopharmaceutiques n'entrent pas dans le champ de ce règlement et ne peuvent donc pas être certifiés biologiques.",
          "La même page ajoute que les substances actives contenues dans les produits autorisés et utilisables en agriculture biologique sont listées à l'annexe I du règlement 2021/1165. S'il existe une liste de substances utilisables, la culture biologique n'est pas une culture sans produit de protection. Le label restreint lesquels. Il ne les abolit pas tous.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas qu'un aliment biologique contient les mêmes résidus qu'un aliment conventionnel. Elle n'a pas ouvert une mesure de résidus.",
      "Une substance autorisée en bio peut être d'origine naturelle. Naturel n'est pas le mot « absent ».",
      "Le règlement interdit d'autres substances. « Sans tel pesticide interdit » peut être exact. « Sans pesticides » ne l'est pas.",
    ],
    sources: [
      {
        title: "Produire, transformer, distribuer en bio",
        publisher: "INAO",
        url: "https://www.inao.gouv.fr/produire-en-agriculture-biologique",
        date: "Page de l'institut",
        note: "Règlement 2018/848. Substances utilisables en bio listées à l'annexe I du règlement 2021/1165.",
      },
    ],
    argumentaire:
      "« Le bio, c'est sans pesticides » est faux. L'INAO rappelle que l'agriculture biologique suit le règlement européen 2018/848, et que des substances actives de produits phytopharmaceutiques sont autorisées : elles sont listées à l'annexe I du règlement 2021/1165. Ces produits ne sont pas eux-mêmes certifiés biologiques. Le cahier des charges choisit lesquels sont permis. Il n'écrit pas qu'il n'y en a aucun. Source : INAO.",
  },
  {
    slug: "5g-cancer",
    title: "La 5G donne le cancer",
    themes: ["sante", "environnement"],
    tags: ["5g", "anses"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "OMS + ICNIRP (guidelines RF 2020) : pas d'effet sanitaire causal lié aux technologies sans fil sous les limites ; seul effet substantié = chauffage tissulaire. Anses FR pour le déploiement national ; le mécanisme RF est universel.",
    ],
    argumentaireCourt:
      "L'Anses juge peu probable un risque nouveau de la 5G autour de 3,5 GHz. Autour de 26 GHz, les données ne permettent pas de conclure. « La 5G donne le cancer » va plus loin que cet avis.",
    reviewed: "2026-11-08",
    summary: [
      "L'Anses a examiné l'exposition liée à la 5G. Pour la bande autour de 3,5 GHz, déjà déployée, elle juge peu probable que ce déploiement présente de nouveaux risques pour la santé, au vu des données disponibles.",
      "Pour la bande autour de 26 GHz, qui n'était pas exploitée en France pour la 5G au moment de l'avis, l'agence écrit que les données ne suffisent pas à conclure à l'existence ou à l'absence d'effets sanitaires.",
      "Sur les radiofréquences des usages numériques courants, les travaux antérieurs de l'agence ne trouvent pas de preuve d'effet sanitaire aux niveaux d'exposition correspondants. Le cancer fait partie des effets qui restent un sujet de recherche. « Donne le cancer » transforme cette absence de preuve nouvelle en son contraire.",
    ],
    figures: [
      { value: "3,5 GHz", label: "Risque nouveau peu probable", detail: "Anses, au vu des données disponibles lors de l'avis. Pas une garantie sur chaque futur usage." },
      { value: "26 GHz", label: "Pas de conclusion", detail: "Données insuffisantes pour dire qu'il y a un effet, ou qu'il n'y en a pas." },
      { value: "Pas une preuve", label: "Usages courants", detail: "Pas de preuve d'effet sanitaire aux expositions des usages numériques courants. La recherche continue." },
    ],
    facts: [
      {
        heading: "Ce que l'avis dit, bande par bande",
        paragraphs: [
          "L'Anses, dans son actualité sur la 5G, écrit qu'il est peu probable que le déploiement dans la bande autour de 3,5 GHz présente de nouveaux risques pour la santé. Cette bande est proche de celles de la 2G, de la 3G et de la 4G. Les niveaux documentés, notamment par les mesures de l'Agence nationale des fréquences, restent très inférieurs aux valeurs limites, avec des augmentations limitées de l'exposition globale.",
          "Pour la bande autour de 26 GHz, la même page dit que les données ne sont pas suffisantes pour conclure à l'existence ou non d'effets sanitaires. L'agence demande de poursuivre les recherches et de suivre l'exposition à mesure que le parc d'antennes et les usages évoluent. Une bande sans conclusion ne devient pas, dans cet avis, une cause de cancer établie.",
          "Les travaux antérieurs cités par l'agence indiquent qu'il n'existe pas, à la date de ces travaux, de preuve d'effet sanitaire pour des expositions correspondant aux usages numériques courants. Le développement de cancers, l'altération du fonctionnement cérébral ou de la fertilité continuent de faire l'objet de recherches. Poursuivre une recherche n'est pas avoir établi que la 5G donne le cancer.",
        ],
      },
    ],
    limits: [
      "« Peu probable » et « pas de preuve » ne sont pas la phrase « aucun effet n'existera jamais ». L'Anses dit qu'elle pourra revoir son avis.",
      "L'avis porte sur les bandes et les niveaux décrits. Il n'est pas une mesure dans un appartement précis.",
      "Les valeurs limites françaises reprennent les lignes directrices citées par l'agence. Certains pays européens appliquent des limites plus basses pour des sources éloignées du corps. Cette fiche ne dit pas que toutes les réglementations sont identiques.",
    ],
    sources: [
      {
        title: "5G : pas de risques nouveaux pour la santé au vu des données disponibles",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/actualite/5g-pas-risques-nouveaux-sante-donnees-disponibles",
        date: "Avis rendu public en 2021, page de l'agence",
        note: "3,5 GHz : risque nouveau peu probable. 26 GHz : données insuffisantes pour conclure.",
      },
      {
        title: "Radiation: 5G mobile networks and health",
        publisher: "OMS",
        url: "https://www.who.int/news-room/questions-and-answers/item/radiation-5g-mobile-networks-and-health",
        date: "Q&A",
        note: "Pas d'effet sanitaire causal lié aux technologies sans fil sous guidelines internationales.",
      },
      {
        title: "5G",
        publisher: "ICNIRP",
        url: "https://www.icnirp.org/en/applications/5g",
        date: "Guidelines RF 2020",
        note: "Seul effet substantié sous seuil thermique : chauffage. 5G couverte.",
      },
    ],
    argumentaire:
      "« La 5G donne le cancer » est trop catégorique. L'Anses juge peu probable un risque sanitaire nouveau dans la bande autour de 3,5 GHz, au vu des données alors disponibles. Autour de 26 GHz, elle écrit que les données ne permettent pas de conclure à un effet ni à son absence. OMS / ICNIRP : pas d'effet causal lié aux RF sous les limites ; seul effet substantié = chauffage. Sources : Anses, OMS, ICNIRP.",
  },
  {
    slug: "france-neoliberale",
    title: "La France est néolibérale",
    themes: ["economie", "societe"],
    tags: ["dépenses publiques", "libéralisme"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "Tableau Eurostat repris par l'Insee, extraction du 17 juin 2026, dépenses des administrations publiques en part du PIB, y compris dépenses imputées. En 2025 : France 57,2 %, Finlande 57,5 %, Allemagne 50,5 %, Union européenne à 27 pays 49,5 %, zone euro à 20 pays 49,8 %. Pas un classement mondial.",
    ],
    argumentaireCourt:
      "En 2025, l'Insee compte 57,3 % du PIB de dépenses publiques. Dans le tableau européen, la Finlande est à 57,5 % et la France à 57,2 %. Ce chiffre ne définit ni « néolibéral » ni « socialiste ».",
    reviewed: "2026-11-08",
    lectures: [
      {
        label: "La lecture qui dit néolibérale",
        paragraphs: [
          "Elle juge les règles du travail, la concurrence ou les privatisations, et elle appelle cela le néolibéralisme. Le taux de dépenses publiques ne porte pas ce jugement. 57 % du PIB ne disent pas le nom du régime.",
        ],
      },
      {
        label: "Ce que le taux mesure",
        paragraphs: [
          "En 2025, l'Insee compte 57,3 % du PIB. Dans le tableau européen, la France est à 57,2 % et la Finlande à 57,5 %. Les deux périmètres ne se moyennent pas. Aucun des deux n'est une définition de « néolibéral ».",
        ],
      },
    ],
    summary: [
      "Pour 2025, les comptes nationaux de l'Insee, encore provisoires, mesurent les dépenses des administrations publiques à 57,3 % du PIB. Le tableau européen repris par l'Insee, extraction Eurostat du 17 juin 2026, donne 57,2 % pour la France et 49,5 % pour l'Union à 27. La Finlande y est à 57,5 %.",
      "Ce ratio dit combien les administrations dépensent par rapport à la production. Il ne porte pas le nom d'une doctrine. « Néolibéral » n'est pas une ligne des comptes. « Socialiste » non plus.",
      "L'article premier de la Constitution dit que la France est une République sociale. La Déclaration de 1789, à laquelle le préambule renvoie, pose la propriété parmi les droits et une force publique pour les garantir. L'article 119 du traité sur le fonctionnement de l'Union européenne pose une économie de marché ouverte où la concurrence est libre. Les deux phrases tiennent ensemble. Aucune n'est, à elle seule, le nom du régime.",
    ],
    figures: [
      {
        value: "57,3 %",
        label: "Dépenses publiques, 2025",
        detail: "Comptes nationaux de l'Insee, base 2020, chiffre provisoire. Hors éléments imputés : 53,8 %. Deux périmètres, pas une moyenne.",
      },
      {
        value: "57,5 %",
        label: "Finlande, même tableau",
        detail: "Eurostat via l'Insee, 2025. France : 57,2 %. Union européenne à 27 : 49,5 %. La France est parmi les plus hautes, pas seule au sommet.",
      },
      {
        value: "Article 1",
        label: "République sociale",
        detail: "Le mot de la Constitution est « sociale ». Il ne mesure pas une doctrine, et il n'est pas le mot « socialiste ».",
      },
    ],
    chart: {
      title: "Dépenses des administrations publiques en 2025",
      unit: "% du PIB",
      note: "Insee, d'après Eurostat, extraction du 17 juin 2026. Y compris dépenses imputées. Ce n'est pas le 57,3 % des comptes nationaux français, ni le 53,8 % hors éléments imputés.",
      data: [
        { label: "Finlande", value: 57.5 },
        { label: "France", value: 57.2 },
        { label: "Allemagne", value: 50.5 },
        { label: "UE à 27", value: 49.5 },
      ],
    },
    facts: [
      {
        heading: "Un ratio de dépense, pas une étiquette",
        paragraphs: [
          "L'Insee, dans ses comptes nationaux annuels parus le 28 août 2026, écrit qu'en 2025 les dépenses publiques représentent 57,3 % du PIB. Le chiffre est provisoire. Pour 2024, semi-définitif, il est de 57,0 %. La même page donne une série hors cotisations sociales imputées, crédits d'impôt et capitalisation de la production pour emploi final propre : 53,8 % en 2025. L'institut présente cette seconde série comme plus comparable entre pays, parce que le contour des administrations varie. Cette fiche ne mélange pas 57,3 et 53,8.",
          "Le tableau européen de l'Insee, paru le 16 juillet 2026, reprend Eurostat au 17 juin 2026, y compris les dépenses imputées. En 2025, la France y est à 57,2 %, la Finlande à 57,5 %, l'Allemagne à 50,5 %, l'Union à 27 à 49,5 % et la zone euro à 20 à 49,8 %. L'écart de 0,1 point avec les 57,3 % des comptes nationaux n'est pas une contradiction à moyenner : ce sont deux publications.",
          "Dire que la France serait néolibérale parce qu'un gouvernement a privatisé, ouvert un marché ou suivi une règle européenne, ou qu'elle serait socialiste parce que le ratio est haut, ajoute un nom de doctrine à une dépense. Les comptes ne font pas cet ajout.",
        ],
      },
      {
        heading: "Ce que les textes appellent libéralisme",
        paragraphs: [
          "L'entrée « Liberalism » de la Stanford Encyclopedia of Philosophy, révisée le 25 février 2026, commence par écrire que le libéralisme est plus d'une chose, et qu'il se divise en visions parfois concurrentes. Dans le libéralisme classique, la propriété privée est liée à la liberté. L'entrée décrit un spectre : à un bout, des vues proches de l'anarchisme, où l'impôt se justifie s'il sert à protéger la liberté et la propriété ; plus loin, l'impôt pour des biens publics ; plus loin encore, un minimum social. Le pôle proche de l'anarchisme, dans ce texte, garde une puissance publique et la propriété. Il ne les abolit pas.",
          "Le courant que la même entrée appelle nouveau libéralisme, ou libéralisme de l'État social, conteste ce lien entre liberté et marché fondé sur la propriété. C'est largement ce que le débat américain appelle liberal : libertés civiles, et une tout autre place donnée à la propriété. Un libéralisme peut donc tenir un rôle large pour l'État social. Cette phrase-là est dans l'histoire des doctrines. Elle ne dit pas que le libéralisme se confond avec l'anarchisme.",
          "L'entrée « Anarchism », révisée le 4 décembre 2025, définit l'anarchisme par un doute sur la justification de l'autorité, et d'abord de l'État. Elle distingue un anarchisme socialiste, associé à Proudhon, Bakounine et Kropotkine, et un anarchisme individualiste, dont des formes de marché sans État. Bakounine, écrit-elle, critique l'État depuis le mouvement socialiste. Proudhon, dans le résumé qu'elle donne, voit dans la propriété privée un despotisme et dans l'anarchie l'ordre le plus haut. L'anarchisme de marché, de son côté, défend la propriété et l'échange. Les deux courants parlent de liberté. Ils ne disent pas la même chose sur la propriété, et le second n'est pas un courant socialiste.",
          "La Déclaration de 1789, toujours au bloc de constitutionnalité, dit à l'article 2 que le but de l'association politique est de conserver la liberté, la propriété, la sûreté et la résistance à l'oppression. L'article 12 ajoute que la garantie de ces droits nécessite une force publique. L'article 17 dit la propriété inviolable et sacrée, sauf nécessité publique légalement constatée et juste indemnité préalable. Ce texte fondateur français tient ensemble liberté, propriété et force publique. Il n'est pas une charte de l'anarchie.",
        ],
      },
      {
        heading: "Néolibéral, un mot sans ligne comptable",
        paragraphs: [
          "L'entrée « Neoliberalism » de la même encyclopédie, révisée le 10 mars 2026, écrit d'abord que les spécialistes ne s'accordent pas tous sur le sens du mot. La définition qu'elle retient ensuite : des institutions robustement libérales et capitalistes, une démocratie limitée par une constitution, et un État-providence modeste. Elle ajoute une méfiance envers l'État régulateur, la dépense publique étendue et les politiques de relance menées par la dépense. Pour une partie des historiens qu'elle cite, le mot renaît entre le colloque Walter Lippmann de 1938 et la Société du Mont-Pèlerin en 1947, en réponse à des États très étendus.",
          "Sous cette définition-là, un ratio de dépenses parmi les plus hauts d'Europe ne ressemble pas à l'État-providence modeste que l'entrée décrit. Sous d'autres usages du même mot, on désigne des règles de concurrence, une banque centrale indépendante ou des ouvertures de marché, que le traité européen pose par ailleurs. L'article 119 du traité sur le fonctionnement de l'Union européenne, dans sa version consolidée de 2016, dit que l'action des États et de l'Union est conduite conformément à une économie de marché ouverte où la concurrence est libre. La France est dans ce traité. Elle a aussi l'article premier : République sociale. Le droit tient les deux. Le surnom unique ne les tient pas.",
        ],
      },
    ],
    limits: [
      "57,3 % est le chiffre provisoire des comptes nationaux 2025. 57,2 % est celui du tableau Eurostat extrait le 17 juin 2026. Cette fiche ne calcule pas 57,25.",
      "53,8 %, hors éléments imputés, est un autre périmètre, publié pour la France dans les comptes nationaux. Il n'est pas la barre du graphique.",
      "La Finlande dépasse la France dans ce tableau 2025. « Le ratio le plus haut d'Europe » serait faux pour cette année-là et cette publication-là.",
      "« Sociale », à l'article premier, n'est pas une mesure du socialisme, ni la phrase « socialiste de part en part ». La Constitution ne classe pas le régime sous ce second mot.",
      "D'autres auteurs donnent au mot néolibéral un sens polémique plus large que l'entrée d'encyclopédie citée. Cette fiche dit que le mot ne fait pas consensus. Elle ne décrète pas qu'un seul sens est le bon.",
      "Le spectre classique va jusqu'à des vues proches de l'anarchisme, et certains auteurs rangés dans l'entrée néolibérale ont décrit l'anarchie comme un idéal qu'ils ne tenaient pas pour un programme faisable. Ce n'est pas la phrase « le libéralisme, c'est l'anarchisme, donc il est de gauche ». L'anarchisme socialiste et l'anarchisme de marché se contredisent sur la propriété.",
      "En français courant, libéral désigne souvent une politique économique. En anglais américain, liberal désigne souvent le courant qui insiste sur les libertés civiles et sur la justice sociale. Traduire l'un par l'autre sans le dire déplace le sens.",
    ],
    sources: [
      {
        title: "Dépenses et recettes publiques",
        publisher: "Insee, comptes nationaux annuels, base 2020",
        url: "https://www.insee.fr/fr/statistiques/2381414",
        date: "Paru le 28 août 2026",
        note: "2025 provisoire : dépenses 57,3 % du PIB, 53,8 % hors éléments imputés. 2024 semi-définitif : 57,0 %.",
      },
      {
        title: "Dépenses des administrations publiques dans l'Union européenne",
        publisher: "Insee, d'après Eurostat",
        url: "https://www.insee.fr/fr/statistiques/2381406",
        date: "Paru le 16 juillet 2026, extraction du 17 juin 2026",
        note: "2025, y compris dépenses imputées : France 57,2 %, Finlande 57,5 %, Allemagne 50,5 %, UE à 27 49,5 %, zone euro à 20 49,8 %.",
      },
      {
        title: "Constitution du 4 octobre 1958",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
        date: "Texte en vigueur, révision du 8 mars 2024",
        note: "Article premier : République indivisible, laïque, démocratique et sociale. Le préambule renvoie à la Déclaration de 1789.",
      },
      {
        title: "Déclaration des droits de l'homme et du citoyen de 1789",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789",
        date: "26 août 1789",
        note: "Article 2 : liberté, propriété, sûreté. Article 12 : une force publique est nécessaire. Article 17 : propriété inviolable et sacrée, sauf nécessité publique et indemnité.",
      },
      {
        title: "Article 119 du traité sur le fonctionnement de l'Union européenne",
        publisher: "EUR-Lex, version consolidée",
        url: "https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:12016E119",
        date: "CELEX 12016E119",
        note: "Économie de marché ouverte où la concurrence est libre.",
      },
      {
        title: "Liberalism",
        publisher: "Stanford Encyclopedia of Philosophy",
        url: "https://plato.stanford.edu/entries/liberalism/",
        date: "Révision substantielle du 25 février 2026",
        note: "Le libéralisme est plus d'une chose. Spectre classique, de vues proches de l'anarchisme jusqu'à un minimum social. Nouveau libéralisme et État social.",
      },
      {
        title: "Neoliberalism",
        publisher: "Stanford Encyclopedia of Philosophy",
        url: "https://plato.stanford.edu/entries/neoliberalism/",
        date: "Révision substantielle du 10 mars 2026",
        note: "Les spécialistes ne s'accordent pas tous. Définition retenue : capitalisme libéral, démocratie limitée, État-providence modeste, méfiance envers la dépense étendue.",
      },
      {
        title: "Anarchism",
        publisher: "Stanford Encyclopedia of Philosophy",
        url: "https://plato.stanford.edu/entries/anarchism/",
        date: "Révision substantielle du 4 décembre 2025",
        note: "Doute sur l'autorité de l'État. Courant socialiste et courant individualiste, en désaccord sur la propriété.",
      },
    ],
    argumentaire:
      "« La France est néolibérale » est trop catégorique. En 2025, l'Insee mesure les dépenses publiques à 57,3 % du PIB, chiffre provisoire, et 53,8 % hors éléments imputés. Dans le tableau Eurostat repris par l'Insee, la France est à 57,2 %, la Finlande à 57,5 %, l'Union à 27 à 49,5 %. Ce ratio est une dépense. Il n'est pas le nom d'une doctrine. L'article premier dit une République sociale, pas socialiste. La Déclaration de 1789 pose la propriété et une force publique. L'article 119 du traité pose une économie de marché ouverte. Le libéralisme, dans l'encyclopédie Stanford, est plusieurs doctrines : un spectre classique qui garde en général l'État et la propriété, et un libéralisme de l'État social. L'anarchisme est un autre corpus, partagé entre un courant socialiste hostile à la propriété privée et un courant de marché sans État. Ni « néolibérale », ni « socialiste de part en part », ni « le vrai libéralisme, c'est l'anarchisme de gauche » n'est ce que ces textes mesurent. Sources : Insee, Conseil constitutionnel, traité, Stanford Encyclopedia of Philosophy.",
  },
  {
    slug: "liberte-blesse-minorite",
    title: "La liberté d'expression s'arrête là où elle blesse une minorité",
    themes: ["societe"],
    tags: ["expression", "loi de 1881"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "CEDH (depuis Handyside) : la liberté d'expression protège aussi les idées qui heurtent, choquent ou inquiètent. Les limites sont légales (haine, diffamation…) — pas le seul ressenti d'une minorité.",
    ],
    argumentaireCourt:
      "L'article 11 de 1789 protège la libre communication, sauf les abus que la loi détermine. La loi de 1881 punit la provocation à la haine, la diffamation et l'injure. « Blesse une minorité » n'est pas ce seuil.",
    reviewed: "2026-11-08",
    summary: [
      "L'article 11 de la Déclaration de 1789 dit que la libre communication des pensées et des opinions est un droit, et que le citoyen répond de l'abus de cette liberté dans les cas déterminés par la loi.",
      "La loi du 29 juillet 1881 détermine des abus : provocation à la discrimination, à la haine ou à la violence, diffamation, injure. L'injure est une expression outrageante, un terme de mépris ou une invective, sans imputation d'un fait.",
      "« S'arrête là où elle blesse une minorité » remplace cette liste par une blessure. La loi vise des propos et des cibles qu'elle décrit. Elle ne prend pas le sentiment d'être blessé comme seuil général.",
    ],
    figures: [
      { value: "Article 11", label: "Les cas déterminés par la loi", detail: "La libre communication est le principe. L'abus se répond dans les cas que la loi fixe." },
      { value: "1 an", label: "Provocation à la haine", detail: "Et 45 000 €, pour une provocation publique visant l'origine, l'ethnie, la nation, la race ou la religion. Article 24." },
      { value: "Un fait, ou aucun", label: "Diffamation et injure", detail: "La diffamation impute un fait. L'injure est l'outrage sans ce fait. Article 29." },
    ],
    facts: [
      {
        heading: "Le seuil est une liste, pas une blessure",
        paragraphs: [
          "L'article 11, lu sur le site du Conseil constitutionnel, pose la libre communication, « sauf à répondre de l'abus de cette liberté dans les cas déterminés par la loi ». Le texte ne dit pas : sauf à blesser.",
          "L'article 24 de la loi du 29 juillet 1881 punit d'un an d'emprisonnement et de 45 000 euros ceux qui provoquent à la discrimination, à la haine ou à la violence envers une personne ou un groupe à raison de l'origine, de l'appartenance ou de la non-appartenance à une ethnie, une nation, une race ou une religion. D'autres alinéas visent le sexe, l'orientation sexuelle, l'identité de genre et le handicap, et des provocations directes à des crimes.",
          "L'article 29 définit la diffamation comme l'allégation d'un fait qui porte atteinte à l'honneur ou à la considération, et l'injure comme toute expression outrageante, terme de mépris ou invective qui n'impute aucun fait. L'article 32 aggrave la diffamation quand elle vise une personne ou un groupe pour les mêmes raisons d'origine, d'ethnie, de nation, de race ou de religion. Ces délits ont une cible et un contenu. Ils ne s'ouvrent pas à tout propos qu'une minorité ressent comme une blessure.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas que tout propos est licite. Elle dit que la limite publiée est une liste d'infractions, pas le fait d'être blessé.",
      "L'injure et la diffamation peuvent viser un groupe. « Une minorité ne peut jamais être nommée » n'est pas la phrase de la loi, et ce n'est pas non plus la phrase inverse, « rien ne limite ».",
      "Les peines citées sont celles des alinéas lus. D'autres articles de la même loi en ajoutent. Cette fiche ne les recopie pas tous.",
    ],
    sources: [
      {
        title: "Fiche liberté d'expression / discours de haine",
        publisher: "CEDH",
        url: "https://www.echr.coe.int/documents/d/echr/fs_freedom_expression_fra",
        date: "Fiche",
      },
      {
        title: "Déclaration des droits de l'homme et du citoyen de 1789",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789",
        date: "26 août 1789",
        note: "Article 11 : libre communication, abus dans les cas déterminés par la loi.",
      },
      {
        title: "Loi du 29 juillet 1881 sur la liberté de la presse",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000877119",
        date: "Texte en vigueur, article 24 modifié en 2021",
        note: "Articles 24, 29 et 32 : provocation, injure, diffamation.",
      },
    ],
    argumentaire:
      "« La liberté d'expression s'arrête là où elle blesse une minorité » est trop catégorique. L'article 11 de 1789 protège la libre communication et renvoie l'abus aux cas déterminés par la loi. La loi du 29 juillet 1881 punit la provocation à la haine ou à la violence, la diffamation et l'injure, avec des cibles et des contenus qu'elle décrit. L'injure est une expression outrageante sans imputation d'un fait. Le sentiment d'être blessé n'est pas le seuil général de ces textes. Source : Conseil constitutionnel, Légifrance.",
  },
  {
    slug: "blancs-victimes-racisme",
    title: "Les Blancs ne peuvent pas être victimes de racisme",
    themes: ["societe"],
    tags: ["discrimination", "code pénal"],
    verdict: "faux",
    solidity: 1,
    international: ["Article 225-1 du code pénal français. Pas un classement des pays selon les plaintes."],
    argumentaireCourt:
      "L'article 225-1 du code pénal vise l'appartenance ou la non-appartenance, vraie ou supposée, à une ethnie, une nation, une prétendue race ou une religion. Il ne réserve pas la victime à une couleur.",
    reviewed: "2026-11-08",
    summary: [
      "L'article 225-1 du code pénal, en vigueur depuis le 1er septembre 2022, définit une discrimination comme une distinction entre des personnes fondée sur une liste de critères.",
      "Pour l'ethnie, la nation, une prétendue race ou une religion, le texte vise l'appartenance ou la non-appartenance, vraie ou supposée. Il ne nomme pas une couleur de victime, et il ne retire le délit à personne selon la sienne.",
      "« Ne peuvent pas être victimes » contredit cette rédaction. Le code ne publie pas, dans cet article, combien de distinctions visent quel groupe.",
    ],
    figures: [
      { value: "Ou non", label: "Appartenance et non-appartenance", detail: "Le critère est symétrique. Le texte ne le réserve pas à un groupe nommé." },
      { value: "Vraie ou supposée", label: "L'idée que s'en fait l'auteur", detail: "La distinction compte même si l'auteur se trompe sur l'appartenance de la personne." },
      { value: "Pas un effectif", label: "Cet article ne compte pas", detail: "Il définit un délit. Il ne dit pas quel groupe est le plus souvent visé." },
    ],
    facts: [
      {
        heading: "Le critère ne choisit pas la couleur de la victime",
        paragraphs: [
          "L'article 225-1, lu sur Légifrance, commence ainsi : constitue une discrimination toute distinction opérée entre les personnes physiques sur le fondement d'une liste. Cette liste comprend l'origine, le sexe, et, plus loin, « leur appartenance ou de leur non-appartenance, vraie ou supposée, à une ethnie, une Nation, une prétendue race ou une religion déterminée ».",
          "« Non-appartenance » est dans la phrase. Une distinction fondée sur le fait de ne pas appartenir au groupe que l'auteur vise entre dans la définition, au même titre que l'appartenance. Le mot « Blancs » n'y figure pas, et aucune autre couleur n'y figure pour désigner qui aurait le droit d'être victime.",
          "L'article punit une distinction dans des conditions que l'article 225-2 précise, par exemple un refus d'embauche ou de fourniture d'un bien. Il ne dit pas que toute hostilité est un délit, et il ne mesure pas la fréquence. « Ne peuvent pas » est une impossibilité. Le texte ouvre la possibilité juridique sans trier les victimes par couleur.",
        ],
      },
    ],
    limits: [
      "Définir le délit ne dit pas que chaque groupe subit le même nombre de distinctions. Cette fiche n'a pas ouvert un tableau de plaintes.",
      "« Racisme » dans la phrase courante est plus large que le seul article 225-1. L'article suffit à contredire « ne peuvent pas », parce qu'il n'exclut personne du critère.",
      "Une distinction autorisée par d'autres textes, dans des cas que l'article 225-3 vise, n'efface pas la symétrie du critère.",
    ],
    sources: [
      {
        title: "Article 225-1 du code pénal",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045391831",
        date: "En vigueur depuis le 1er septembre 2022",
        note: "Appartenance ou non-appartenance, vraie ou supposée, à une ethnie, une nation, une prétendue race ou une religion.",
      },
    ],
    argumentaire:
      "« Les Blancs ne peuvent pas être victimes de racisme » est faux au sens du code pénal. L'article 225-1 définit la discrimination par une liste de critères. Pour l'ethnie, la nation, une prétendue race ou une religion, il vise l'appartenance ou la non-appartenance, vraie ou supposée. Il ne réserve pas la qualité de victime à une couleur. Cet article ne compte pas les plaintes. Il suffit à écarter « ne peuvent pas ». Source : Légifrance.",
  },
  {
    slug: "richesse-esclavage-seul",
    title: "La France n'est riche que grâce à l'esclavage et à la colonisation",
    themes: ["economie"],
    tags: ["esclavage", "PIB"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "Banque mondiale / OCDE : écarts de PIB/habitant contemporains liés surtout à productivité, institutions, capital humain. Esclavage et colonisation sont des faits historiques ; « uniquement grâce à » n'est pas le libellé des comptes.",
    ],
    argumentaireCourt:
      "Le décret du 27 avril 1848 abolit l'esclavage dans les colonies. Le PIB mesure la valeur ajoutée des unités résidentes. Aucune série ne dit que cette richesse vient uniquement de là.",
    reviewed: "2026-11-08",
    lectures: [
      {
        label: "La lecture du seul héritage",
        paragraphs: [
          "Elle fait de l'esclavage et de la colonisation la source unique de la richesse actuelle. Le décret du 27 avril 1848 abolit l'esclavage dans les colonies. Les Archives nationales écrivent qu'il ne marque pas une rupture de la colonisation. Aucune série lue ne donne la part « uniquement ».",
        ],
      },
      {
        label: "Ce que le PIB compte",
        paragraphs: [
          "L'Insee définit le PIB comme la valeur ajoutée des unités résidentes, année après année. Ce compte ne répartit pas la richesse entre l'esclavage, la colonisation et le reste. « Que grâce à » ferme une part que le tableau ne publie pas.",
        ],
      },
    ],
    summary: [
      "Le décret du 27 avril 1848 abolit l'esclavage dans toutes les colonies et possessions françaises, deux mois après sa promulgation dans chacune. Les Archives nationales écrivent qu'il ne marque pas une rupture dans l'histoire de la colonisation.",
      "L'Insee définit le produit intérieur brut comme la somme des valeurs ajoutées des unités productrices résidentes. C'est la mesure des richesses nouvelles créées chaque année par ce système productif.",
      "« Uniquement » exigerait une série où cette valeur ajoutée viendrait toute de l'esclavage et de la colonisation. Ni le décret, ni la définition du PIB ne publient cette part. Cette fiche ne l'invente pas, et elle ne la déclare pas nulle.",
    ],
    figures: [
      { value: "27 avril 1848", label: "Abolition dans les colonies", detail: "Décret du Gouvernement provisoire. L'esclavage y est aboli. La colonisation, elle, continue." },
      { value: "Résidente", label: "La valeur ajoutée du PIB", detail: "Insee : richesses nouvelles créées par les unités productrices résidentes. Pas un compte de l'empire." },
      { value: "Pas de 100 %", label: "Aucune série lue", detail: "Aucun des textes ouverts n'attribue la totalité de cette valeur ajoutée à l'esclavage ou à la colonisation." },
    ],
    facts: [
      {
        heading: "Deux faits, et un mot qui les dépasse",
        paragraphs: [
          "Le décret du 27 avril 1848, présenté par les Archives nationales et par l'Assemblée nationale, abolit l'esclavage dans les colonies et possessions françaises. L'article 1er le fait deux mois après la promulgation dans chacune. L'article 8 interdit à tout Français de posséder, d'acheter ou de vendre des esclaves, même en pays étranger. Les Archives écrivent que ce texte ne marque pas une rupture dans l'histoire de la colonisation française.",
          "L'Insee, dans la présentation des comptes de la Nation, définit le PIB comme la somme des valeurs ajoutées brutes nouvellement créées par les unités productrices résidentes, et comme la mesure des richesses nouvelles créées chaque année. Cette définition ne retranche pas une rente coloniale, et elle ne l'égale pas au total.",
          "Dire que la richesse française vient uniquement de l'esclavage et de la colonisation transformerait ces deux textes en une part de 100 %. Ils ne la donnent pas. Une contribution historique peut être débattue par les historiens sans que cette fiche choisisse un pourcentage qu'elle n'a pas lu.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas que la traite et la colonisation n'ont rien rapporté. Elle dit que « uniquement » n'est pas une part publiée.",
      "Le décret de 1848 met fin à l'esclavage colonial français. Il ne mesure pas le stock de richesses accumulé avant lui.",
      "Le PIB d'une année n'est pas le patrimoine hérité. Confondre le flux résident et un butin du passé changerait de question.",
    ],
    sources: [
      {
        title: "GDP per capita",
        publisher: "Banque mondiale",
        url: "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD",
        date: "Cadre",
      },
      {
        title: "Exposition du décret d'abolition de l'esclavage de 1848",
        publisher: "Archives nationales",
        url: "https://www.archives-nationales.culture.gouv.fr/evenements/exposition-du-decret-dabolition-de-lesclavage-de-1848",
        date: "Décret du 27 avril 1848",
        note: "Abolition dans les colonies. Le décret ne marque pas une rupture de la colonisation.",
      },
      {
        title: "L'abolition de l'esclavage",
        publisher: "Assemblée nationale",
        url: "https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/deuxieme-republique/l-abolition-de-l-esclavage",
        date: "27 avril 1848",
        note: "Décret Schoelcher. Application dans les deux mois. Interdiction pour tout Français de participer à la traite.",
      },
      {
        title: "Produit intérieur brut et grands agrégats en 2025",
        publisher: "Insee, comptes nationaux, base 2020",
        url: "https://www.insee.fr/fr/statistiques/8988797?sommaire=8988934",
        date: "Paru le 28 août 2026",
        note: "Le PIB est la valeur ajoutée des unités résidentes, mesure des richesses nouvelles de l'année.",
      },
    ],
    argumentaire:
      "« La France n'est riche que grâce à l'esclavage et à la colonisation » est trop catégorique. Le décret du 27 avril 1848 abolit l'esclavage dans les colonies, et les Archives nationales écrivent qu'il ne rompt pas l'histoire de la colonisation. L'Insee définit le PIB comme la valeur ajoutée des unités productrices résidentes. Aucun de ces textes ne publie une part de 100 %. Cette fiche ne remplace pas ce vide par un pourcentage, ni par un zéro. Source : Archives nationales, Assemblée nationale, Insee.",
  },
  {
    slug: "argent-magique-bce",
    title: "L'argent magique existe, via la BCE",
    themes: ["economie"],
    tags: ["BCE", "article 123"],
    verdict: "trop-categorique",
    solidity: 2,
    international: ["Règles de la BCE pour la zone euro. La Réserve fédérale et d'autres banques ont aussi acheté des titres. Ce n'est pas une comparaison de leurs dettes."],
    argumentaireCourt:
      "La BCE achète des titres sur le marché secondaire pour viser 2 % d'inflation. Elle n'achète pas la dette aux États et écrit que ces achats ne réduisent la dette d'aucun pays.",
    reviewed: "2026-11-08",
    summary: [
      "La BCE explique qu'elle achète des titres, dont des obligations d'État, quand les taux sont proches de leur plancher et que l'inflation risque de rester trop basse. L'objectif qu'elle rappelle est une inflation de 2 %.",
      "Ces achats se font sur le marché secondaire, après qu'un prix de marché a été fixé. La BCE écrit qu'elle n'achète pas sur le marché primaire et qu'elle tient l'interdiction du financement monétaire. Elle ajoute que le programme ne réduit la dette d'aucun pays.",
      "L'article 123 du traité interdit à la BCE et aux banques centrales nationales d'accorder un crédit aux États ou d'acheter leur dette directement auprès d'eux. Des achats existent. Une caisse sans limite, qui effacerait la contrainte, n'est pas ce que ces textes décrivent.",
    ],
    figures: [
      { value: "2 %", label: "Objectif d'inflation", detail: "Objectif symétrique rappelé par la BCE. Les achats servent ce mandat quand les taux ne peuvent plus baisser." },
      { value: "Secondaire", label: "Le marché des achats", detail: "Auprès d'investisseurs, après un prix de marché. Pas directement auprès des États." },
      { value: "Aucune dette", label: "Ce que le programme n'efface pas", detail: "La BCE écrit que ces achats ne réduisent la dette d'un quelconque pays." },
    ],
    facts: [
      {
        heading: "Créer de la monnaie pour un mandat n'est pas une caisse magique",
        paragraphs: [
          "Dans son explainer mis à jour le 25 novembre 2022, la BCE écrit que les achats d'actifs servent le maintien de la stabilité des prix, avec un objectif d'inflation symétrique de 2 %. L'article 18.1 des statuts du Système européen de banques centrales, qu'elle cite, permet d'acheter des titres négociables. Elle précise que cela inclut des obligations souveraines achetées à des investisseurs, pas aux pays eux-mêmes.",
          "La même page répond à la question du financement monétaire : la BCE dit y adhérer totalement, n'acheter qu'après la fixation d'un prix de marché, et avoir ajouté des garde-fous sur la nature, le montant et le calendrier. Dernière phrase du texte : le programme ne permet pas de réduire la dette d'un quelconque pays.",
          "L'article 123 du traité sur le fonctionnement de l'Union européenne interdit les découverts et l'achat direct de la dette publique par la BCE et les banques centrales nationales. Un instrument encadré par ce mandat et par cette interdiction n'est pas une ressource qui financerait toute dépense sans contrainte.",
        ],
      },
    ],
    limits: [
      "Les achats existent. Dire qu'ils sont imaginaires serait faux. « Magique » ajoute l'absence de limite et l'effacement de la dette, que la BCE écarte.",
      "L'explainer date de 2022 pour sa mise à jour. Il décrit le programme d'achats et le mandat. Il n'est pas le bilan d'une année précise.",
      "D'autres banques centrales ont acheté des titres. Cette fiche ne dit pas que leurs règles sont celles de l'article 123.",
    ],
    sources: [
      {
        title: "Qu'est-ce que le programme d'achats d'actifs de la BCE ?",
        publisher: "Banque centrale européenne",
        url: "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/asset-purchase.fr.html",
        date: "22 janvier 2015, mis à jour le 25 novembre 2022",
        note: "Objectif de 2 %. Achats sur le marché secondaire. Le programme ne réduit la dette d'aucun pays.",
      },
      {
        title: "Article 123 du traité sur le fonctionnement de l'Union européenne",
        publisher: "EUR-Lex",
        url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A12016E123",
        date: "Version consolidée, CELEX 12016E123",
        note: "Interdiction du crédit aux administrations publiques et de l'achat direct de leur dette.",
      },
    ],
    argumentaire:
      "« L'argent magique existe, via la BCE » est trop catégorique. La BCE achète des titres sur le marché secondaire pour ramener l'inflation vers 2 %, et elle écrit que ces achats ne réduisent la dette d'aucun pays. L'article 123 du traité lui interdit le crédit à l'État et l'achat direct de sa dette. L'instrument existe. La caisse sans limite, non. Source : BCE, EUR-Lex.",
  },
  {
    slug: "grand-remplacement",
    title: "Le grand remplacement est un fait démographique incontestable et volontaire",
    themes: ["societe"],
    tags: ["immigrés", "Insee"],
    verdict: "trop-categorique",
    solidity: 2,
    international: ["Part des immigrés en France hors Mayotte, série de l'Insee. Pas un classement des pays."],
    argumentaireCourt:
      "En 2024, les immigrés sont 11,2 % de la population hors Mayotte, contre 5,0 % en 1946. Les descendants, autre champ, sont 12 %. L'Insee ne décrit pas un remplacement décidé.",
    reviewed: "2026-11-08",
    summary: [
      "En 2024, l'Insee compte 7,6 millions d'immigrés en France hors Mayotte, soit 11,2 % de la population. Le chiffre est provisoire. En 1946, la même série donne 5,0 %, et 6,5 % en 1968. Le champ est la France métropolitaine jusqu'en 1982, puis la France hors Mayotte.",
      "Les descendants d'immigrés, personnes nées en France ayant au moins un parent immigré, sont 8,0 millions en 2024, soit 12 % des personnes en logement ordinaire. 55 % n'ont qu'un seul parent immigré. Ce n'est pas le même champ que les 11,2 %, et cette fiche ne les additionne pas.",
      "La part des immigrés a monté. « Incontestable » bute sur ces définitions, qui ne sont pas celles du slogan. « Volontaire », au sens d'un projet de remplacer la population, n'est pas une phrase de cette publication. L'Insee y décrit un besoin de main-d'œuvre, puis des migrations familiales, des études et des emplois.",
    ],
    figures: [
      { value: "11,2 %", label: "Immigrés, 2024", detail: "7,6 millions, France hors Mayotte, provisoire. Nés étrangers à l'étranger. 34 % ont la nationalité française." },
      { value: "5,0 %", label: "Même série, 1946", detail: "La part monte, avec un palier autour de 7 % de 1975 à la fin des années 1990. Champ métropolitain avant 1990." },
      { value: "12 %", label: "Descendants, autre champ", detail: "Logement ordinaire, 2024. Au moins un parent immigré. 55 % n'en ont qu'un. Pas à ajouter aux 11,2 %." },
    ],
    chart: {
      title: "Part des immigrés dans la population",
      unit: "%",
      note: "Insee, Portrait social, novembre 2025. France métropolitaine jusqu'en 1982, France hors Mayotte à partir de 1990. 2024 provisoire. Ce n'est pas la part des descendants.",
      data: [
        { label: "1946", value: 5 },
        { label: "1968", value: 6.5 },
        { label: "1975", value: 7.4 },
        { label: "1999", value: 7.3 },
        { label: "2024", value: 11.2 },
      ],
    },
    facts: [
      {
        heading: "Une composition qui change, et deux mots en trop",
        paragraphs: [
          "La publication « Immigrés et descendants d'immigrés » de novembre 2025 donne la série depuis 1911. La part passe de 5,0 % en 1946 à 7,4 % en 1975, reste à 7,3 % en 1990 et en 1999, puis atteint 11,2 % en 2024, provisoire. Entre 2014 et 2024, le nombre d'immigrés croît de 2,5 % par an en moyenne, contre 0,3 % pour l'ensemble de la population. Un immigré reste immigré s'il devient Français : 34 % le sont en 2024.",
          "La même publication compte à part les descendants : 8,0 millions, 12 % des personnes vivant en logement ordinaire. Ils sont nés en France. 55 % n'ont qu'un parent immigré. Les additionner aux 11,2 % mélangerait un champ « population » et un champ « logement ordinaire ». Cette fiche ne le fait pas.",
          "L'Insee écrit que, du milieu des années 1940 au milieu des années 1970, le contexte est un besoin de main-d'œuvre, puis que l'immigration de travail a été ralentie, et que la part des femmes a crû avec les migrations familiales, les études et l'emploi. Ce sont des descriptions de mouvements. Aucune phrase de ce texte ne dit qu'un projet a décidé de remplacer la population. « Incontestable » supposerait aussi une seule définition. Étranger, immigré et descendant d'immigré sont trois comptes distincts dans les publications de l'institut.",
        ],
      },
    ],
    limits: [
      "La hausse de la part d'immigrés est dans la série. Cette fiche ne la traite pas comme négligeable.",
      "11,2 % et 12 % ne s'additionnent pas ici : les champs diffèrent. Un total unique n'est pas publié dans les tableaux lus.",
      "« Volontaire » au sens des lois qui fixent les conditions d'entrée est une autre phrase. Cette fiche dit que la publication démographique ne décrit pas un projet de remplacement.",
      "Le champ change en 1990, de la métropole à la France hors Mayotte. Les points du graphique viennent pourtant de la même série publiée, avec cette note.",
    ],
    sources: [
      {
        title: "Immigrés et descendants d'immigrés",
        publisher: "Insee, France, portrait social",
        url: "https://www.insee.fr/fr/statistiques/8612512",
        date: "Paru le 18 novembre 2025",
        note: "11,2 % d'immigrés en 2024, provisoire, hors Mayotte. Descendants : 12 % en logement ordinaire. Série depuis 1911.",
      },
    ],
    argumentaire:
      "« Le grand remplacement est un fait démographique incontestable et volontaire » est trop catégorique. L'Insee compte 11,2 % d'immigrés en 2024 hors Mayotte, contre 5,0 % en 1946, et 12 % de descendants d'immigrés dans un autre champ, le logement ordinaire. La part a monté. Immigré, étranger et descendant ne sont pas le même compte, et le texte décrit des migrations de travail puis familiales, pas un projet de remplacer la population. Source : Insee.",
  },
  {
    slug: "aides-captees-immigres",
    title: "Les aides sociales sont principalement captées par les immigrés",
    themes: ["economie", "societe"],
    tags: ["prestations", "immigrés"],
    verdict: "faux",
    solidity: 2,
    international: ["Enquête Revenus fiscaux et sociaux 2021, France métropolitaine. Pas une comparaison européenne des caisses."],
    argumentaireCourt:
      "En 2021, ces prestations pèsent 2 410 € dans le niveau de vie des immigrés et 1 530 € chez les autres. La moyenne de tous, 1 610 €, reste près des seconds. « Principalement » n'en sort pas.",
    reviewed: "2026-11-08",
    summary: [
      "En 2021, l'Insee mesure les prestations familiales, les aides au logement, les minima sociaux et la prime d'activité dans le niveau de vie. Elles y pèsent 2 410 euros pour les immigrés, 1 530 euros pour les non-immigrés, et 1 610 euros pour l'ensemble.",
      "Les immigrés sont 10 % des personnes de cette étude. Leur montant par personne est plus élevé. La moyenne de tout le monde reste collée au montant des non-immigrés, pas à celui des immigrés.",
      "« Principalement captées » voudrait que l'essentiel de la masse aille vers les immigrés. Une moyenne d'ensemble à 1 610 euros, à côté de 1 530, ne décrit pas cette capture. Les revenus d'activité restent 75 % du niveau de vie des immigrés.",
    ],
    figures: [
      { value: "2 410 €", label: "Chez les immigrés", detail: "Part de ces prestations dans le niveau de vie moyen, 2021. 11 % de ce niveau de vie." },
      { value: "1 530 €", label: "Chez les non-immigrés", detail: "Même colonne. 6 % de leur niveau de vie. Le montant par personne est plus bas." },
      { value: "1 610 €", label: "Ensemble de l'étude", detail: "La moyenne générale. Elle reste du côté des non-immigrés, qui sont 90 % des personnes du champ." },
    ],
    chart: {
      title: "Prestations dans le niveau de vie, 2021",
      unit: "€ par an",
      note: "Insee, enquête Revenus fiscaux et sociaux 2021. Prestations familiales, logement, minima sociaux et prime d'activité. France métropolitaine, champ de l'étude. Ce n'est pas la part de la masse nationale publiée comme une ligne à part.",
      data: [
        { label: "Immigrés", value: 2410 },
        { label: "Non-immigrés", value: 1530 },
        { label: "Ensemble", value: 1610 },
      ],
    },
    facts: [
      {
        heading: "Plus par personne n'est pas la majorité de la masse",
        paragraphs: [
          "Le tableau de l'Insee sur le niveau de vie des immigrés en 2021 sépare les revenus d'activité, le chômage, les pensions, le patrimoine, les prestations et les impôts. La colonne des prestations, définie en note comme les prestations familiales, les aides au logement, les minima sociaux et la prime d'activité, vaut 2 410 euros chez les immigrés, 1 530 chez les non-immigrés et 1 610 pour l'ensemble. Dans le texte, l'institut retient 11 % du niveau de vie des immigrés et 6 % de celui des non-immigrés.",
          "Le même dossier dit que les immigrés représentent 10 % de la population de l'étude, et les non-immigrés 90 %. Le niveau de vie vient d'abord du travail : 16 160 euros d'activité sur 21 570, soit 75 %, contre 76 % chez les non-immigrés. Les pensions, qui sont hors de cette colonne, pèsent 18 % du niveau de vie des immigrés et 24 % de celui des non-immigrés.",
          "Si la masse de ces prestations était principalement versée aux immigrés, la moyenne de l'ensemble serait tirée vers 2 410 euros. Elle est à 1 610, tout près de 1 530. Le surcroît par personne est réel. Il ne fait pas des 10 % les destinataires principaux de la masse.",
        ],
      },
    ],
    limits: [
      "L'Insee ne publie pas, dans ce tableau, une ligne « part de la masse ». La lecture vient de la place de la moyenne entre les deux montants, et de la part de 10 % écrite dans le même dossier.",
      "Le champ est la France métropolitaine en 2021, logements ordinaires, revenu déclaré positif ou nul, personne de référence non étudiante. Ce n'est pas le budget 2026 de la Sécurité sociale.",
      "Les descendants d'immigrés nés en France ne sont pas dans la colonne « immigrés ». Les pensions et le chômage non plus : ils ont leurs propres colonnes.",
      "Un montant plus élevé par personne peut venir de familles plus nombreuses. L'Insee le dit pour les immigrés nés en Afrique. Ce n'est pas une capture de l'essentiel des aides.",
    ],
    sources: [
      {
        title: "Niveau de vie et pauvreté des immigrés",
        publisher: "Insee, enquête Revenus fiscaux et sociaux 2021",
        url: "https://www.insee.fr/fr/statistiques/7941405",
        date: "Les revenus et le patrimoine des ménages, octobre 2024",
        note: "Prestations : 2 410 €, 1 530 €, 1 610 €. Immigrés : 10 % des personnes de l'étude.",
      },
      {
        title: "Indicateurs de l'intégration des immigrés 2023 — conditions de vie",
        publisher: "OCDE / UE",
        url: "https://www.oecd.org/en/publications/2023/06/indicators-of-immigrant-integration-2023_70d202c4/full-report/component-9.html",
        date: "2023",
        note: "Pauvreté relative plus élevée chez les nés à l'étranger (UE ≈ 26 % vs 16 %) — pas « capture principale » des aides.",
      },
    ],
    argumentaire:
      "« Les aides sociales sont principalement captées par les immigrés » est faux pour les prestations que l'Insee isole en 2021. Elles pèsent 2 410 euros dans le niveau de vie des immigrés, 1 530 chez les non-immigrés, 1 610 pour l'ensemble. Les immigrés sont 10 % des personnes de l'étude. La moyenne générale reste près du montant des non-immigrés. Le montant par personne est plus haut. Il n'emporte pas l'essentiel de la masse. Le travail reste les trois quarts de leur niveau de vie. Source : Insee.",
  },
  {
    slug: "francais-souche-villes",
    title: "Il n'y a presque plus de Français de souche dans plusieurs grandes villes",
    themes: ["societe"],
    tags: ["immigrés", "départements"],
    verdict: "faux",
    solidity: 2,
    international: ["Parts départementales Insee, France hors Mayotte, moyenne 2020-2021. Pas un palmarès mondial des villes."],
    argumentaireCourt:
      "En 2020-2021, les immigrés sont 31,6 % en Seine-Saint-Denis, 20,1 % à Paris et 10,1 % en France hors Mayotte. « De souche » n'est pas une catégorie. « Presque plus » ne colle pas à ces parts.",
    reviewed: "2026-11-08",
    summary: [
      "L'Insee ne publie pas une catégorie « Français de souche ». Il publie les immigrés, nés étrangers à l'étranger, et les descendants d'immigrés, nés en France avec au moins un parent immigré.",
      "En moyenne en 2020 et 2021, les immigrés sont 31,6 % de la population de la Seine-Saint-Denis, 20,1 % à Paris, 13,1 % dans le Rhône, 11,3 % dans les Bouches-du-Rhône, et 10,1 % en France hors Mayotte. Ce sont les estimations de population.",
      "Les descendants, dans l'enquête Emploi de la même publication, sont 31,6 % en Seine-Saint-Denis et 14,8 % à Paris, parmi les personnes en logement ordinaire. Les deux pourcentages ne s'additionnent pas : les sources diffèrent. Aucun des deux n'est « presque plus personne » en dehors du groupe.",
    ],
    figures: [
      { value: "31,6 %", label: "Immigrés, Seine-Saint-Denis", detail: "Estimations de population, 2020-2021. Le plus haut département de ce tableau en métropole. Pas « presque tous »." },
      { value: "20,1 %", label: "Immigrés à Paris", detail: "Même tableau. Rhône : 13,1 %. Bouches-du-Rhône : 11,3 %." },
      { value: "Autre enquête", label: "Les descendants", detail: "31,6 % en Seine-Saint-Denis et 14,8 % à Paris, logement ordinaire. Ne pas les ajouter aux immigrés." },
    ],
    chart: {
      title: "Part des immigrés, 2020-2021",
      unit: "%",
      note: "Insee, estimations de population, France hors Mayotte. Immigrés seulement. Les descendants viennent de l'enquête Emploi et ne sont pas sur ce graphique.",
      data: [
        { label: "Seine-St-Denis", value: 31.6 },
        { label: "Paris", value: 20.1 },
        { label: "Rhône", value: 13.1 },
        { label: "B.-du-Rhône", value: 11.3 },
        { label: "France", value: 10.1 },
      ],
    },
    facts: [
      {
        heading: "Le plus haut département de la série n'est pas un reste nul",
        paragraphs: [
          "Dans « Localisation des immigrés et des descendants d'immigrés », paru le 30 mars 2023, l'Insee donne la part d'immigrés par département en 2020-2021. La Seine-Saint-Denis est à 31,6 %, Paris à 20,1 %, le Rhône à 13,1 %, les Bouches-du-Rhône à 11,3 %, la France hors Mayotte à 10,1 %. Un immigré est une personne née étrangère à l'étranger. Devenir Français ne fait pas sortir de la catégorie.",
          "Le tableau des descendants, personnes nées en France avec au moins un parent immigré, vient de l'enquête Emploi, pas des estimations de population, et il est limité au logement ordinaire. Il donne aussi 31,6 % en Seine-Saint-Denis et 14,8 % à Paris, 11,2 % en France hors Mayotte. Additionner 31,6 et 31,6 ferait un total que la publication ne calcule pas, à partir de deux sources.",
          "« Presque plus » voudrait un reste voisin de zéro. Même sans addition, chaque série laisse une large majorité en dehors d'elle. « De souche » n'est défini dans aucune des deux. La troisième génération, née en France de parents eux-mêmes nés en France, n'est pas dans les descendants. Cette fiche ne la compte pas, et elle n'en a pas besoin pour écarter « presque plus ».",
        ],
      },
    ],
    limits: [
      "31,6 % n'est pas « peu ». La phrase écartée est « presque plus », pas « la part est la même partout ».",
      "Les deux 31,6 % de la Seine-Saint-Denis ne se somment pas. Sources et champs diffèrent.",
      "Le tableau est départemental, moyenne 2020-2021. Une commune à l'intérieur d'un département peut s'en écarter. Cette fiche n'a pas ouvert chaque commune.",
      "Mayotte, dans d'autres tableaux de l'Insee, a une part d'immigrés plus haute. Elle n'est pas dans ce champ « hors Mayotte », et ce n'est pas l'une des grandes villes de la phrase courante.",
    ],
    sources: [
      {
        title: "Localisation des immigrés et des descendants d'immigrés",
        publisher: "Insee Références",
        url: "https://www.insee.fr/fr/statistiques/6793282",
        date: "Paru le 30 mars 2023, données 2020-2021",
        note: "Immigrés : estimations de population. Descendants : enquête Emploi, logement ordinaire.",
      },
    ],
    argumentaire:
      "« Il n'y a presque plus de Français de souche dans plusieurs grandes villes » est faux au regard des catégories que l'Insee publie. « De souche » n'en fait pas partie. En 2020-2021, les immigrés sont 31,6 % en Seine-Saint-Denis, 20,1 % à Paris, 13,1 % dans le Rhône et 11,3 % dans les Bouches-du-Rhône. Les descendants, autre enquête, sont 31,6 % en Seine-Saint-Denis. Aucune de ces parts ne laisse un reste proche de zéro, et les deux séries ne s'additionnent pas. Source : Insee.",
  },
  {
    slug: "rechauffement-cycle-naturel",
    title: "Le réchauffement est largement exagéré, ou un cycle naturel",
    themes: ["environnement"],
    tags: ["climat", "Météo-France"],
    verdict: "faux",
    solidity: 2,
    international: [
      "IPCC AR6 WGI : forçage naturel −0,1 à +0,1 °C vs ~+1,07 °C attribuable à l'humain (2010–2019 vs 1850–1900). Météo-France donne la déclinaison France ; le mécanisme est mondial.",
    ],
    argumentaireCourt:
      "Météo-France estime à +1,8 °C le réchauffement dû aux activités humaines, et à +2,5 °C l'année 2025. L'écart est une variabilité annuelle. Le cycle naturel n'est pas la cause de la hausse de fond.",
    reviewed: "2026-11-08",
    summary: [
      "Le 23 mars 2026, Météo-France écrit que la température moyenne observée en France en 2025 a été de +2,5 °C par rapport à l'ère préindustrielle, sous l'effet combiné du réchauffement lié aux activités humaines et de la variabilité naturelle d'une année sur l'autre.",
      "Le seul réchauffement dû aux activités humaines est estimé à +1,8 °C. L'écart entre les deux chiffres est la variabilité de l'année, pas une autre explication de la hausse de long terme.",
      "« Largement exagéré » ne correspond pas à un organisme qui publie sa propre mesure. « Ou un cycle naturel », comme cause de cette hausse de fond, non plus : l'établissement attribue le réchauffement de long terme aux activités humaines, et isole la variabilité naturelle à côté.",
    ],
    figures: [
      { value: "+1,8 °C", label: "Part humaine", detail: "Estimation Météo-France du réchauffement dû aux activités humaines, France, par rapport à l'ère préindustrielle." },
      { value: "+2,5 °C", label: "Année 2025 observée", detail: "Température moyenne de cette année-là. Elle ajoute la variabilité naturelle au réchauffement de fond." },
      { value: "À côté", label: "La variabilité", detail: "Elle explique l'écart entre l'année et la tendance. Elle n'est pas, dans ce texte, la cause de la tendance." },
    ],
    chart: {
      title: "France, écart à l'ère préindustrielle",
      unit: "°C",
      note: "Météo-France, communiqué du 23 mars 2026. +1,8 °C : réchauffement d'origine humaine. +2,5 °C : température observée en 2025. Deux grandeurs, pas deux causes interchangeables.",
      data: [
        { label: "Part humaine", value: 1.8 },
        { label: "Année 2025", value: 2.5 },
      ],
    },
    facts: [
      {
        heading: "La variabilité est mesurée, elle n'explique pas la hausse de fond",
        paragraphs: [
          "Le communiqué de Météo-France du 23 mars 2026 sépare deux nombres. La température observée en 2025 est à +2,5 °C au-dessus de l'ère préindustrielle. Le réchauffement dû aux activités humaines est estimé à +1,8 °C. La phrase de l'établissement dit que l'année conjugue ce réchauffement et la variabilité naturelle d'une année à l'autre.",
          "La présidente-directrice générale, citée dans le même communiqué, dit que les observations sont sans ambiguïté : le climat se réchauffe. Le texte ne présente pas cette hausse comme une exagération de la mesure, ni comme un cycle qui en serait la cause principale.",
          "D'autres pages de Météo-France donnent d'autres fenêtres, par exemple une hausse depuis 1900 qui n'est pas le même indicateur que le +1,8 °C de 2025. Cette fiche ne les moyenne pas. Elle s'en tient au communiqué, qui suffit à séparer la tendance attribuée aux activités humaines et la variation de l'année.",
        ],
      },
    ],
    limits: [
      "La variabilité naturelle est réelle : c'est elle qui fait passer, dans ce texte, de +1,8 °C à +2,5 °C pour l'année 2025. « Il n'y a aucune variation naturelle » serait faux.",
      "Ces degrés sont ceux de la France dans ce communiqué. Ils ne sont pas la moyenne planétaire.",
      "Le communiqué cite aussi un sondage sur les dommages déclarés. Cette fiche ne l'utilise pas comme une mesure de température.",
    ],
    sources: [
      {
        title: "+2,5 °C en France en 2025",
        publisher: "Météo-France",
        url: "https://meteofrance.com/presse/25-degc-en-france-en-2025-comment-la-science-ameliore-la-prevision-des-risques-meteo",
        date: "23 mars 2026",
        note: "+2,5 °C observés en 2025, +1,8 °C attribués aux activités humaines.",
      },
      {
        title: "Chapter 3: Human Influence on the Climate System",
        publisher: "IPCC AR6 WGI",
        url: "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-3/",
        date: "2021",
        note: "Forçage naturel −0,1 à +0,1 °C ; humain 0,8–1,3 °C (meilleure estim. 1,07 °C), 2010–2019 vs 1850–1900.",
      },
      {
        title: "FAQ Chapter 3 — How do we know humans are responsible?",
        publisher: "IPCC",
        url: "https://www.ipcc.ch/report/ar6/wg1/downloads/faqs/IPCC_AR6_WGI_FAQ_Chapter_03.pdf",
        date: "2021",
        note: "Modèles « naturel seul » ne reproduisent pas le réchauffement observé.",
      },
    ],
    argumentaire:
      "« Le réchauffement est largement exagéré, ou un cycle naturel » est faux. Météo-France : +1,8 °C humain / +2,5 °C observé 2025 en France. IPCC AR6 : forçage naturel négligeable face au ~+1,07 °C humain. Les cycles existent ; ils ne portent pas la tendance. Sources : Météo-France, IPCC.",
  },
  {
    slug: "vaccins-covid-tues",
    title: "Les vaccins contre le Covid ont tué massivement",
    themes: ["sante"],
    tags: ["ANSM", "Covid"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "OMS GACVS : bénéfices > risques ; effets graves rares (myocardite…). Une déclaration post-vaccination ≠ causalité. ANSM = surveillance FR ; le cadre de pharmacovigilance est international.",
    ],
    argumentaireCourt:
      "Les rapports de l'ANSM pour 2023-2024 confirment le profil de sécurité des vaccins contre le Covid. Une déclaration n'est pas un décès établi. « Tué massivement » n'est pas leur conclusion.",
    reviewed: "2026-11-08",
    summary: [
      "L'ANSM écrit, à propos des enquêtes de pharmacovigilance de janvier 2023 à février 2024, que les résultats confirment de nouveau le profil de sécurité des vaccins contre le Covid utilisés en France. La majorité des effets déclarés ne sont pas graves.",
      "Ces enquêtes partent des déclarations des professionnels, des personnes vaccinées ou de leur entourage. Une déclaration est un signal à expertiser. Elle n'est pas, par elle-même, un décès dont la cause est le vaccin.",
      "Des signaux rares restent étudiés, et des rapports plus anciens n'excluent pas un lien pour quelques décès individuels. « Massivement » n'est la conclusion d'aucun de ces textes.",
    ],
    figures: [
      { value: "Confirmé", label: "Profil de sécurité", detail: "ANSM, enquêtes 2023-2024 sur les vaccins alors disponibles. La majorité des effets déclarés ne sont pas graves." },
      { value: "Déclaré", label: "Ce que n'est pas un signalement", detail: "Une notification se vérifie. Elle ne devient un décès causé par le vaccin que si l'expertise retient le lien." },
      { value: "Quelques cas", label: "Liens non exclus, plus tôt", detail: "Rapport Janssen, 2022 : un choc anaphylactique et deux décès avec poussée hypertensive, lien non exclu. Pas un total national." },
    ],
    facts: [
      {
        heading: "La surveillance ne conclut pas à une mortalité de masse",
        paragraphs: [
          "L'actualité de l'ANSM sur les rapports 2023-2024 dit que les enquêtes confirment le profil de sécurité de Comirnaty, Spikevax, Nuvaxovid et Vidprevtyn Beta. La majorité des effets indésirables déclarés ne sont pas graves. Deux signaux potentiels, de très rares neuropathies et de très rares fatigues chroniques, font l'objet d'investigations. Un cas de maladie de Charcot a été examiné : les données disponibles ne permettent pas de retenir un lien avec le vaccin, et aucun signal de ce type n'a été identifié en France ni en Europe.",
          "Le dispositif repose sur des déclarations. L'agence distingue ce recueil de l'analyse qui peut, le cas échéant, retenir un risque. Compter les déclarations de décès comme des morts causées par le vaccin saute cette étape. Les rapports cités ne font pas ce saut, et ils ne parlent pas d'une mortalité massive.",
          "Le rapport de clôture sur le vaccin Janssen, période close le 25 août 2022, est plus étroit. Parmi les décès rapportés pour ce vaccin, le rôle du produit est difficile à établir, sauf un choc anaphylactique mortel et deux décès associés à des poussées hypertensives, pour lesquels le lien ne peut pas être exclu. Ce sont des cas nommés dans un rapport de produit, pas un bilan de toutes les doses du pays. Les citer empêche d'écrire « aucun décès ». Ils ne portent pas le mot « massivement ».",
        ],
      },
    ],
    limits: [
      "« Pas massivement » n'est pas « aucun mort en lien avec un vaccin ». Le rapport Janssen laisse des liens non exclus.",
      "Les enquêtes 2023-2024 ne couvrent pas toute la campagne depuis décembre 2020. Elles sont le bilan récent publié par l'agence sur les vaccins alors suivis.",
      "Cette fiche ne reprend pas un nombre de doses ni un nombre de décès du Covid. Elle ne les a pas ouverts dans la même page.",
    ],
    sources: [
      {
        title: "Les rapports d'enquête confirment de nouveau le profil de sécurité",
        publisher: "ANSM",
        url: "https://ansm.sante.fr/actualites/vaccins-contre-le-covid-19-les-rapports-denquete-confirment-de-nouveau-leur-profil-de-securite",
        date: "Enquêtes de janvier 2023 à février 2024",
        note: "Profil de sécurité confirmé. Majorité d'effets déclarés non graves. Signaux rares en investigation.",
      },
      {
        title: "Enquête de pharmacovigilance, vaccin Janssen, rapport de clôture",
        publisher: "ANSM",
        url: "https://ansm.sante.fr/uploads/2022/10/19/20221018-rapport-7-enquete-pv-vaccins-covid-janssen-csp.pdf",
        date: "Période close le 25 août 2022",
        note: "Lien non exclu pour un choc anaphylactique mortel et deux décès avec poussée hypertensive.",
      },
      {
        title: "COVID-19 vaccines — safety (GACVS)",
        publisher: "OMS",
        url: "https://www.who.int/groups/global-advisory-committee-on-vaccine-safety/topics/covid-19-vaccines/safety",
        date: "Suivi GACVS",
        note: "Bénéfices > risques ; myocardite rare surveillée ; déclaration ≠ causalité.",
      },
    ],
    argumentaire:
      "« Les vaccins contre le Covid ont tué massivement » est trop catégorique. ANSM 2023-2024 : profil de sécurité confirmé ; déclaration ≠ décès causé. OMS GACVS : bénéfices > risques. Quelques liens non exclus (ex. Janssen) ≠ mortalité de masse. Sources : ANSM, OMS.",
  },
  {
    slug: "penetration-non-enthousiaste",
    title: "Toute pénétration non enthousiaste est un viol",
    themes: ["societe"],
    tags: ["viol", "consentement"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "Suède (loi 2018) : critère de volontarité / consentement clair — pas le mot « enthousiaste ». Référence de débat, pas le code pénal français.",
    ],
    argumentaireCourt:
      "Le viol, à l'article 222-23, est une pénétration par violence, contrainte, menace ou surprise. Le consentement légal est libre, éclairé, spécifique, préalable et révocable. « Non enthousiaste » n'y est pas.",
    reviewed: "2026-11-08",
    summary: [
      "L'article 222-23 du code pénal, en vigueur depuis le 8 novembre 2025, définit le viol comme tout acte de pénétration sexuelle, ou tout acte bucco-génital ou bucco-anal, commis par violence, contrainte, menace ou surprise. La peine est de quinze ans de réclusion.",
      "La loi du 6 novembre 2025, présentée par Vie publique, inscrit le non-consentement dans la définition des agressions sexuelles. Le consentement doit être libre et éclairé, spécifique, préalable et révocable. Il ne se déduit pas du seul silence ou de la seule absence de réaction.",
      "« Non enthousiaste » n'est pas dans ces formules. « Retiré après coup, de façon rétroactive » non plus. Préalable vise le moment de l'acte. Révocable veut dire que l'accord peut être retiré. Le texte résumé par Vie publique ne dit pas qu'un regret ultérieur réécrit la partie déjà couverte par un consentement.",
    ],
    figures: [
      { value: "15 ans", label: "Réclusion criminelle", detail: "Article 222-23. Pénétration par violence, contrainte, menace ou surprise." },
      { value: "Préalable", label: "Le moment du consentement", detail: "Loi du 6 novembre 2025, selon Vie publique. Libre, éclairé, spécifique, préalable et révocable." },
      { value: "Pas le mot", label: "Enthousiasme", detail: "Ni l'article 222-23 lu sur Légifrance, ni le résumé officiel de la loi, n'emploient « enthousiaste » ou « rétroactif »." },
    ],
    facts: [
      {
        heading: "Le code décrit un défaut de consentement, pas un défaut d'enthousiasme",
        paragraphs: [
          "Sur Légifrance, l'article 222-23 modifié par la loi n° 2025-1057 du 6 novembre 2025 dit : tout acte de pénétration sexuelle, de quelque nature qu'il soit, ou tout acte bucco-génital ou bucco-anal, commis sur la personne d'autrui ou sur la personne de l'auteur par violence, contrainte, menace ou surprise, est un viol. Il est puni de quinze ans de réclusion criminelle.",
          "Vie publique, dans sa fiche sur cette loi promulguée, écrit que le non-consentement entre dans la définition et que le consentement doit être libre et éclairé, spécifique, préalable et révocable, apprécié selon les circonstances, sans pouvoir être déduit du seul silence ou de la seule absence de réaction. Il n'y a pas consentement si l'acte est commis avec violence, contrainte, menace ou surprise, quelle que soit leur nature. La fiche officielle prévient qu'elle explique le texte et ne le remplace pas.",
          "Une pénétration consentie dans ces termes, sans être décrite comme enthousiaste, n'est pas ce que ces phrases appellent un viol. À l'inverse, le silence seul ne prouve pas le consentement : la loi le dit. Les deux précisions tiennent ensemble. « Toute pénétration non enthousiaste » élargit le crime au-delà des mots publiés.",
          "« Rétroactif » est l'autre élargissement. Préalable place le consentement avant l'acte. Révocable permet de le retirer, donc de ne plus couvrir la suite. Aucun des deux mots ne dit qu'un changement d'avis, une fois l'acte passé, requalifie la partie qui avait été consentie. Cette fiche s'arrête à cette absence. Elle ne reconstruit pas la jurisprudence.",
        ],
      },
    ],
    limits: [
      "Vie publique prévient que sa page est un résumé. L'article 222-23, lui, a été lu sur Légifrance. Les deux ne se contredisent pas dans les passages cités : l'un définit le viol par les quatre modes, l'autre résume le consentement ajouté à la section.",
      "Le silence ne vaut pas consentement. Écarter « non enthousiaste » ne revient pas à dire que l'absence de réaction couvre l'acte.",
      "Cette fiche ne dit pas comment un tribunal apprécie un dossier. Elle compare la phrase courante aux mots de la loi.",
    ],
    sources: [
      {
        title: "Free will only (Av fri vilja)",
        publisher: "Brottsoffermyndigheten",
        url: "https://www.brottsoffermyndigheten.se/avfrivilja/other-languages/english-engelska/",
        date: "Loi 2018",
        note: "Volontarité / consentement. Pas le mot enthousiaste.",
      },

      {
        title: "Article 222-23 du code pénal",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043409305",
        date: "En vigueur depuis le 8 novembre 2025",
        note: "Pénétration par violence, contrainte, menace ou surprise. Quinze ans.",
      },
      {
        title: "Loi du 6 novembre 2025 sur le consentement et la définition du viol",
        publisher: "Vie publique",
        url: "https://www.vie-publique.fr/loi/297985-loi-consentement-definition-penale-du-viol-6-novembre-2025",
        date: "Loi n° 2025-1057, promulguée le 6 novembre 2025",
        note: "Consentement libre et éclairé, spécifique, préalable et révocable. Résumé, qui ne remplace pas le texte officiel.",
      },
    ],
    argumentaire:
      "« Toute pénétration non enthousiaste est un viol » est trop catégorique. L'article 222-23 définit le viol comme une pénétration commise par violence, contrainte, menace ou surprise, punie de quinze ans. La loi du 6 novembre 2025, résumée par Vie publique, exige un consentement libre, éclairé, spécifique, préalable et révocable, que le silence seul ne prouve pas. « Enthousiaste » n'est pas dans ces textes. « Rétroactif » non plus : préalable et révocable parlent du moment de l'acte et du retrait, pas d'une requalification après coup de ce qui avait été consenti. Source : Légifrance, Vie publique.",
  },
  {
    slug: "vote-gauche-plus-intelligents",
    title: "Les électeurs de gauche sont plus cultivés et plus intelligents",
    themes: ["education", "societe"],
    tags: ["diplôme", "CEVIPOF", "QI"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "Le graphique est français : enquête électorale de 2022. L'article sur le QI porte sur des familles des États-Unis. Il ne mesure pas un bulletin français.",
    ],
    argumentaireCourt:
      "« Plus cultivés et plus intelligents » dépasse les enquêtes. En 1956, ce vote était plus fort chez les moins diplômés. En 2022, Mélenchon et Pécresse sont à 39 % de bac+3. Sans diplôme ne mesure ni l'intelligence ni la culture.",
    reviewed: "2026-11-08",
    summary: [
      "Au premier tour de 2022, la part d'électeurs ayant au moins un bac+3 est de 46 % chez Yannick Jadot, 43 % chez Anne Hidalgo, 39 % chez Jean-Luc Mélenchon, 39 % chez Valérie Pécresse et 38 % chez Emmanuel Macron. Elle est de 18 % chez Marine Le Pen.",
      "Ne pas avoir ce diplôme ne classe personne comme moins intelligent ou moins cultivé. Les enquêtes comptent des diplômes. Elles ne font pas passer un test de culture, ni un quotient intellectuel, aux personnes qui n'en ont pas.",
      "Dans les années 1950-1970, les enquêtes post-électorales réunies par Thomas Piketty associent ce vote aux électeurs les moins diplômés, aux revenus et aux patrimoines les plus bas. En 2022, Luc Rouban écrit que son regroupement de catégories populaires est le plus fréquent chez Marine Le Pen et Jean Lassalle, et qu'il échappe à la NUPES.",
      "Les intentions de vote changent selon la filière, dans un sondage étudiant de 2012. Ce sondage ne dit pas que le cours fabrique le bulletin. Un décompte des intitulés de licence d'économie ne dit pas non plus que ces cours ne contiennent que des textes d'un seul bord.",
    ],
    figures: [
      { value: "39 %", label: "Mélenchon, bac+3", detail: "Même part chez Valérie Pécresse. Premier tour 2022, enquête CEVIPOF, Fondation Jean-Jaurès, Le Monde et Ipsos." },
      { value: "18 %", label: "Le Pen, bac+3", detail: "Nicolas Dupont-Aignan : 17 %. Éric Zemmour : 29 %. L'écart est là, pas entre Mélenchon et Pécresse." },
      { value: "57 %", label: "Primaire, 1956", detail: "Partis alors regroupés de ce côté, chez les électeurs du primaire. 37 % chez les diplômés du supérieur." },
      { value: "Pas un QI", label: "Sans diplôme", detail: "L'absence du diplôme compté dans ces enquêtes n'est pas une mesure d'intelligence, ni de culture." },
    ],
    chart: {
      title: "Électeurs ayant au moins un bac+3",
      unit: "%",
      note: "CEVIPOF, Fondation Jean-Jaurès, Le Monde et Ipsos, vague 11, 16-19 mai 2022, 11 247 personnes. Premier tour. Ce n'est pas un QI, ni la part de bac+5.",
      data: [
        { label: "Jadot", value: 46 },
        { label: "Hidalgo", value: 43 },
        { label: "Mélenchon", value: 39 },
        { label: "Pécresse", value: 39 },
        { label: "Macron", value: 38 },
        { label: "Le Pen", value: 18 },
      ],
    },
    facts: [
      {
        heading: "Le diplôme de 2022 ne fait pas un bloc cultivé contre un bloc moins cultivé",
        paragraphs: [
          "L'enquête électorale de la vague 11, du 16 au 19 mai 2022, interroge 11 247 personnes. Parmi les électeurs de Jean-Luc Mélenchon, 39 % ont au moins un bac+3 et 16 % au moins un bac+5. Chez Valérie Pécresse, ces parts sont 39 % et 19 %. Chez Emmanuel Macron, 38 % et 18 %. Chez Anne Hidalgo, 43 % et 21 %. Chez Yannick Jadot, 46 % et 19 %. Chez Marine Le Pen, 18 % et 6 %. Chez Nicolas Dupont-Aignan, 17 % et 7 %. Chez Éric Zemmour, 29 % et 13 %.",
          "« Les électeurs de gauche » recouvrirait donc des électorats dont le diplôme ressemble, pour Jean-Luc Mélenchon, à celui de Valérie Pécresse. Le décrochage publié dans ce tableau est celui de Marine Le Pen et de Nicolas Dupont-Aignan. Le bac+3 n'est pas une épreuve de culture. Aucune colonne de ce tableau n'est un quotient intellectuel. Une personne absente de la ligne « au moins bac+3 » n'y est pas notée comme moins intelligente, ni comme moins cultivée. Apprendre hors d'un cursus qui délivre ce diplôme reste compatible avec ces tableaux : ils ne l'examinent pas, et ils ne le contredisent pas.",
          "Les enquêtes post-électorales réunies pour le graphique 14.9 de Thomas Piketty montrent que le lien a changé de sens. En 1956, les partis alors regroupés de ce côté obtiennent 57 % chez les électeurs du primaire et 37 % chez les diplômés du supérieur. Au second tour de 2012, le candidat de ce côté obtient 58 % chez les diplômés du supérieur et 47 % chez les électeurs sans diplôme ou du primaire. Le regroupement n'est pas le même aux deux dates. Ce n'est pas le tableau de 2022, et ce n'est pas une publication de l'Insee.",
          "Le chapitre qui titre ce retournement « du parti des travailleurs au parti des diplômés » précise l'objet. Dans les années 1950-1970, ce vote y est associé aux électeurs dont le diplôme, le revenu et le patrimoine sont les plus bas. Dans les années 1980-2010, il est associé aux plus diplômés. En 1978, la même compilation donne 69 % à ce vote parmi les 10 % des patrimoines les plus bas et 23 % parmi les 10 % les plus élevés. Le revenu, la même année, est plus plat : 46 % parmi les 10 % des revenus les plus bas, 38 % parmi les 10 % les plus élevés. Diplôme, revenu et patrimoine restent trois comptes. Le titre du graphique est celui de l'auteur. Il ne mesure pas une fidélité aux travailleurs, ni un mépris.",
          "En 2022, la note de Luc Rouban dit que l'électorat de Jean-Luc Mélenchon est loin d'être le plus ancré dans les catégories populaires, et que celles-ci sont les plus fréquentes chez Marine Le Pen et Jean Lassalle. La même note écrit que ces catégories échappent à la NUPES. Son regroupement, détaillé en fin de note, mêle notamment ouvriers, employés, artisans, commerçants et chômeurs n'ayant jamais travaillé. C'est une composition d'électorats. « Mépris de classe » n'est pas une question du questionnaire.",
        ],
      },
      {
        heading: "L'intelligence citée est américaine, et la filière ne prouve pas le cours",
        paragraphs: [
          "Edwards, Giannelis, Willoughby et Lee, dans Intelligence en 2024, utilisent l'enquête américaine Sibling Interaction and Behavior Study : plus de 300 familles biologiques et adoptives. Les paires complètes comptent 82 paires biologiques, 96 paires adoptives et 35 paires mixtes. Les opinions datent du suivi 2017-2023. L'échelle demandée va d'« extrêmement conservateur » à « extrêmement libéral ». À l'intérieur des familles, le QI reste associé à un libéralisme de mœurs plus élevé et à un autoritarisme plus bas. Une fois le revenu et les années d'études tenus, l'effet sur l'indice politique d'ensemble n'est plus statistiquement significatif. L'article ne contient pas de vote français, ni de mesure de culture.",
          "Les intentions selon la filière viennent d'un autre objet : un sondage Ifop pour L'Étudiant, du 23 au 30 mars 2012, sur 805 étudiants. L'article donne 70 % d'intentions pour Nicolas Sarkozy au premier tour dans les écoles d'ingénieurs, et 79 % de ces élèves votant comme leur père, contre 55 % de l'ensemble des étudiants. En lettres, arts et sciences humaines, Jean-Luc Mélenchon est à 20 % et François Hollande à 42 % au premier tour, et François Hollande à 79 % au second. En sciences à l'université, François Hollande est à 48 % au premier tour. En médecine et pharmacie, Nicolas Sarkozy est à 81 % au second tour. L'effectif de chaque case n'est pas publié. Ce sont des intentions, pas un dépouillement.",
          "Ce 79 %, le vote comme le père, empêche de lire le cours comme la cause nécessaire du bulletin. La page de Sciences Po sur l'enquête de Martial Foucault et Anne Muxel indique autre chose encore : 71 % des étudiants de cette école se déclarent à gauche en 2022, contre 57 % en 2002. C'est un placement déclaré, pas la liste des textes au programme.",
          "Sur les cours d'économie, l'Association française d'économie politique a classé les intitulés de 6 433 cours de licence d'économie-gestion, dans 53 universités publiques, pour 2020-2021. Parmi les cours d'économie au sens strict, elle attribue 86,2 % des crédits au courant qu'elle appelle dominant et 13,8 % à l'économie institutionnaliste. Elle écrit elle-même que l'intitulé n'est pas le contenu enseigné. Ce décompte ne classe pas le courant dominant à droite. Il ne laisse pas tenir « uniquement des textes de gauche ». Il ne décrit pas les maquettes de sociologie.",
        ],
      },
    ],
    limits: [
      "L'écart de diplôme avec l'électorat de Marine Le Pen est dans le tableau de 2022. Cette fiche n'en fait pas un écart de quotient intellectuel, ni de culture. L'absence de diplôme n'y abaisse personne.",
      "« On peut tout faire en autodidacte » va au-delà. Cette fiche n'ouvre pas les activités dont l'exercice demande un titre. Elle dit que les enquêtes citées ne transforment pas l'absence de diplôme en manque d'intelligence ou de culture.",
      "« Mépris de classe » nomme une intention. Les notes citées décrivent qui vote quoi. Elles ne demandent pas ce que les électeurs pensent les uns des autres.",
      "La phrase de Thomas Piketty sur les années 2010-2020 dit « peut-être » pour un lien avec les plus hauts revenus et patrimoines. Cette fiche ne retient pas ce peut-être comme un résultat.",
      "Les témoignages d'étudiants sur leurs cours ne sont pas un recensement des bibliographies. Aucune série lue ne mesure la part d'un bord politique dans les maquettes de sociologie.",
      "Le sondage de 2012 mélange toutes les filières dans 805 réponses. 70 % est une case dont l'effectif n'est pas donné. Médecine, prépas et écoles de commerce figurent aussi de l'autre côté du même article : l'ingénierie n'y est pas seule.",
      "Dire qu'une discipline a moins de valeur réelle qu'une autre est une autre phrase. Elle n'a pas d'indicateur dans les tableaux cités ici.",
    ],
    sources: [
      {
        title: "L'électorat de la NUPES ou la radicalité dans la divergence",
        publisher: "CEVIPOF, note de Luc Rouban",
        url: "https://www.sciencespo.fr/cevipof/sites/sciencespo.fr.cevipof/files/NoteEnqueteelectoraleV11_LR_electoratdelanupes_juin2022_VF.pdf",
        date: "Vague 11, 16-19 mai 2022",
        note: "11 247 personnes. Bac+3 et bac+5 par électorat. Catégories populaires les plus fréquentes chez Marine Le Pen et Jean Lassalle.",
      },
      {
        title: "Graphique 14.9. Le vote à gauche par diplôme en France, 1956-2012",
        publisher: "Thomas Piketty, enquêtes post-électorales",
        url: "http://www.piketty.pse.ens.fr/files/ideologie/pdf/G14.9.pdf",
        date: "Lecture du graphique, élections de 1956 et 2012",
        note: "57 % et 37 % en 1956. 58 % et 47 % au second tour de 2012. Pas le tableau de 2022.",
      },
      {
        title: "Du parti des travailleurs au parti des diplômés",
        publisher: "Thomas Piketty, chapitre 2",
        url: "https://wpid.world/resources/fr/pdf/Chapitre2.pdf",
        date: "Enquêtes post-électorales, graphiques 2.6 à 2.8",
        note: "Années 1950-1970 : diplôme, revenu et patrimoine les plus bas. 1978 : 69 % et 23 % pour le patrimoine, 46 % et 38 % pour le revenu.",
      },
      {
        title: "Predicting political beliefs with polygenic scores for cognitive performance and educational attainment",
        publisher: "Intelligence, Edwards, Giannelis, Willoughby et Lee",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11308703/",
        date: "Paru le 6 avril 2024",
        note: "Familles des États-Unis. Opinions, pas un vote français. L'indice d'ensemble n'est plus significatif une fois le revenu et les études tenus.",
      },
      {
        title: "Présidentielle : une fracture grandes écoles-universités dans les votes des étudiants",
        publisher: "Ifop pour L'Étudiant",
        url: "https://www.letudiant.fr/educpros/actualite/exclusif-presidentielle-une-fracture-grandes-ecoles-universites-dans-les-votes-des-etudiants.html",
        date: "Sondage du 23 au 30 mars 2012",
        note: "805 étudiants. Intentions par filière. L'effectif de chaque case n'est pas publié.",
      },
      {
        title: "Une jeunesse engagée, enquête sur les étudiants de Sciences Po",
        publisher: "Sciences Po, à propos de Foucault et Muxel",
        url: "https://www.sciencespo.fr/fr/actualites/une-jeunesse-engagee-enquete-sur-les-etudiants-de-sciences-po/",
        date: "Page du 5 octobre 2022",
        note: "71 % se déclarent à gauche en 2022, 57 % en 2002. Placement des étudiants, pas un sommaire de cours.",
      },
      {
        title: "L'insoutenable manque de pluralisme dans l'enseignement de l'économie à l'université",
        publisher: "Association française d'économie politique",
        url: "https://assoeconomiepolitique.org/insoutenable-manque-pluralisme/",
        date: "Licences 2020-2021",
        note: "Intitulés de 6 433 cours, 53 universités. 86,2 % et 13,8 % dans les cours d'économie au sens strict. L'intitulé n'est pas le contenu.",
      },
    ],
    argumentaire:
      "« Les électeurs de gauche sont plus cultivés et plus intelligents » est trop catégorique. En 1956, les partis alors regroupés de ce côté font 57 % chez les électeurs du primaire et 37 % chez les diplômés du supérieur. Au premier tour 2022, Jean-Luc Mélenchon et Valérie Pécresse sont à 39 % de bac+3, Marine Le Pen à 18 %. Ne pas avoir ce diplôme ne mesure ni l'intelligence ni la culture. La note de 2022 place les catégories populaires, selon son propre regroupement, d'abord chez Marine Le Pen et Jean Lassalle. « Mépris » n'est pas dans ces questionnaires. Source : Piketty, CEVIPOF.",
  },
  {
    slug: "sciences-sociales-moins-de-valeur",
    title: "Les sciences sociales ont moins de valeur réelle que l'ingénierie",
    themes: ["education", "societe"],
    tags: ["disciplines", "valeur"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Horizon Europe : ~41 % du budget pilier II 2021-2023 vers topics SSH-flagged (Commission). Pas un classement de « valeur réelle » des disciplines.",
    ],
    argumentaireCourt:
      "« Moins de valeur réelle » n'est pas une mesure. Aucune série lue ne classe la sociologie sous l'ingénierie. Un vote d'étudiants, un salaire ou un emploi seraient d'autres phrases.",
    reviewed: "2026-11-08",
    lectures: [
      {
        label: "La lecture qui classe les métiers",
        paragraphs: [
          "Elle prend un salaire, un débouché ou l'utilité qu'elle prête à l'ingénierie, et elle en fait une valeur réelle supérieure. Aucune série lue ne classe les disciplines ainsi. Un salaire ou un taux d'emploi serait une autre phrase.",
        ],
      },
      {
        label: "La lecture qui refuse le classement",
        paragraphs: [
          "Elle dit que les sciences sociales valent autant, ou plus. Aucun compte ne le confirme non plus. Les deux lectures sont des jugements. Le site ne choisit pas.",
        ],
      },
    ],
    summary: [
      "Aucune des publications lues ne classe les disciplines selon leur importance ou selon une « valeur réelle ». Le mot factuel, dans la phrase, ne crée pas cet indicateur.",
      "Le bord politique des étudiants d'une filière est un autre objet. Un salaire, un taux d'emploi ou une place dans la production aussi. Les ouvrir ne transformerait pas ces comptes en une valeur des métiers.",
      "Cette fiche ne dit pas que les disciplines se valent. Elle dit que la phrase, telle qu'elle est dite, n'a pas de série qui la confirme ou qui l'infirme.",
    ],
    figures: [
      { value: "Aucune", label: "Série d'importance", detail: "Pas d'indice officiel, dans les textes lus, qui rangerait la sociologie sous l'ingénierie." },
      { value: "Autre objet", label: "Le vote des étudiants", detail: "Une intention de vote décrit un électorat. Elle ne mesure pas l'utilité d'un métier." },
      { value: "Autre phrase", label: "Salaire et emploi", detail: "Ils peuvent se compter. Cette fiche ne les ouvre pas, et ils ne sont pas le mot valeur." },
    ],
    facts: [
      {
        heading: "La valeur réelle n'est pas dans les tableaux",
        paragraphs: [
          "« Moins importantes », « factuellement » et « vraie valeur » comparent des disciplines comme si un institut avait publié leur rang. Les sources ouvertes pour le diplôme, le quotient intellectuel et les intentions de vote par filière ne contiennent pas ce rang. Elles disent qui a quel diplôme, qui déclare quelle opinion, qui a quelle intention de vote. Aucune ne dit quelle matière compte davantage.",
          "Un métier peut avoir un salaire médian, un taux d'emploi, un effectif de diplômés. Chacun de ces comptes est une phrase séparée, avec son champ et son année. Cette fiche ne les a pas ouverts. Les citer sans la page inventerait le classement que la phrase affirme déjà.",
          "Le bord politique d'une école ne prend pas non plus la place de ce classement. Des élèves ingénieurs et des étudiants de lettres n'ont pas eu les mêmes intentions dans un sondage de 2012. Cette différence reste une différence d'intentions. Elle ne devient pas la preuve que l'une des deux formations a une valeur réelle et que l'autre n'en a pas.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne conclut pas que les métiers se valent, ni que l'ingénierie serait supérieure ou inutile.",
      "Elle ne reprend pas les pourcentages de vote par filière. Ils répondent à une autre phrase, celle qui parle de culture et d'intelligence.",
      "Ouvrir plus tard un salaire ou un taux d'emploi ne trancherait toujours pas « valeur réelle ». Ce serait un troisième objet.",
    ],
    sources: [
      {
        title: "SSH integration — Horizon Europe",
        publisher: "Commission européenne",
        url: "https://research-and-innovation.ec.europa.eu/research-area/social-sciences-and-humanities/ssh-integration_en",
        date: "2021-2023",
        note: "~7,2 Md€ topics SSH-flagged pilier II. Pas un rang de valeur.",
      },

      {
        title: "L'électorat de la NUPES ou la radicalité dans la divergence",
        publisher: "CEVIPOF, note de Luc Rouban",
        url: "https://www.sciencespo.fr/cevipof/sites/sciencespo.fr.cevipof/files/NoteEnqueteelectoraleV11_LR_electoratdelanupes_juin2022_VF.pdf",
        date: "Vague 11, 16-19 mai 2022",
        note: "Diplômes par électorat. Pas un classement des disciplines selon leur valeur.",
      },
      {
        title: "Présidentielle : une fracture grandes écoles-universités dans les votes des étudiants",
        publisher: "Ifop pour L'Étudiant",
        url: "https://www.letudiant.fr/educpros/actualite/exclusif-presidentielle-une-fracture-grandes-ecoles-universites-dans-les-votes-des-etudiants.html",
        date: "Sondage du 23 au 30 mars 2012",
        note: "Intentions par filière. Utilisé ici seulement pour dire que ce n'est pas une mesure de valeur.",
      },
    ],
    argumentaire:
      "« Les sciences sociales ont moins de valeur réelle que l'ingénierie » n'est pas établi par une série. Les enquêtes lues comptent des diplômes, des opinions et des intentions de vote. Aucune ne publie un rang d'importance des disciplines. Un salaire ou un emploi seraient d'autres phrases, et ils ne sont pas ouverts ici. Le jugement reste un jugement. Source : CEVIPOF, Ifop.",
  },
  {
    slug: "meritocratie-meme-depart",
    title: "La méritocratie n'existe pas, car on n'a pas tous le même départ",
    themes: ["education", "societe"],
    tags: ["diplôme", "origine sociale", "Insee"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "Le graphique est français, hors Mayotte : sortants d'études initiales en 2022, 2023 et 2024. Pas un classement des pays, ni une mesure des outils d'intelligence artificielle.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). « La méritocratie n'existe pas » dépasse le tableau. À la sortie des études, 60 % des enfants de cadres ont plus qu'un bac+2, contre 27 % chez les employés et ouvriers. 27 % n'est pas zéro. L'IA n'y est pas mesurée.",
    reviewed: "2026-11-08",
    summary: [
      "Parmi les personnes qui ont fini leurs études initiales en 2022, 2023 ou 2024, 60 % de celles dont le parent de référence est cadre ou profession intermédiaire ont un diplôme supérieur à bac+2. Cette part est de 27 % quand ce parent est employé ou ouvrier.",
      "Le même tableau donne 4 % et 16 % pour une sortie au plus au brevet, et 9 % des deux côtés au bac+2. Le départ, au sens du métier du parent, n'est pas le même. La colonne n'est pas un verrou.",
      "L'école publique est gratuite, et l'université publique a des droits publiés, 178 € en licence. Aucune des pages lues ne dit si un monde outillé par l'intelligence artificielle permettrait à chacun d'y arriver.",
    ],
    figures: [
      { value: "60 %", label: "Cadres, plus que bac+2", detail: "Parent cadre ou profession intermédiaire. Sortants 2022-2024, moyenne. France hors Mayotte." },
      { value: "27 %", label: "Ouvriers, employés", detail: "Même diplôme, même tableau. 27 % n'est pas zéro." },
      { value: "9 %", label: "Bac+2, les deux", detail: "La part est la même dans les deux origines. L'écart est au-dessus, et tout en bas." },
    ],
    chart: {
      title: "Diplôme supérieur à bac+2, à la sortie des études",
      unit: "%",
      note: "Insee, enquêtes Emploi 2023 à 2025, sorties d'études 2022 à 2024, moyenne. France hors Mayotte. Père, ou mère si le père n'est pas renseigné, au moment de la fin des études. Ce n'est pas le bac+2, ni un outil d'IA.",
      data: [
        { label: "Cadres, PI", value: 60 },
        { label: "Empl., ouvriers", value: 27 },
      ],
    },
    facts: [
      {
        heading: "Le métier du parent sépare encore les diplômes, sans les verrouiller",
        paragraphs: [
          "Le tableau de l'Insee paru le 31 août 2026 porte sur les personnes qui ont terminé leurs études initiales en 2022, 2023 ou 2024, en moyenne annuelle. L'origine est la catégorie du père si elle est renseignée, celle de la mère sinon, dans l'emploi occupé à la fin des études de l'enfant, ou le dernier emploi s'il était alors au chômage ou inactif. Ce n'est pas une photo du foyer le jour de la maternelle.",
          "Côté cadres et professions intermédiaires, 60 % sortent avec un diplôme supérieur à bac+2, 9 % avec un bac+2, et 4 % avec au plus le brevet. Côté employés et ouvriers, ces parts sont 27 %, 9 % et 16 %. France hors Mayotte. Le haut et le bas diffèrent. Le bac+2, non.",
          "« On n'a pas tous le même départ » trouve ici un contenu : le diplôme final suit encore le métier du parent. « La méritocratie n'existe pas » va plus loin. 27 % des uns et 4 % des autres ont un résultat que le seul métier du parent ne fixe pas. Aucune colonne de ce tableau ne s'appelle méritocratie, et aucune ne dit que le travail de la personne compte pour rien.",
        ],
      },
      {
        heading: "La gratuité est déjà là. L'IA n'est pas dans la colonne",
        paragraphs: [
          "L'article L132-1 du code de l'éducation, en vigueur depuis le 2 septembre 2019, dit que l'enseignement public des écoles maternelles et élémentaires est gratuit. L'article L132-2, en vigueur depuis le 22 juin 2000, étend cette gratuité aux collèges et lycées publics, aux classes préparatoires et à l'enseignement supérieur des établissements publics du second degré. L'article L141-1 rappelle le préambule de 1946 : l'organisation de l'enseignement public gratuit et laïque à tous les degrés est un devoir de l'État.",
          "À l'université, service-public publie pour 2026-2027 des droits de 178 € en licence et de 255 € en master. Les boursiers de l'État et les pupilles de la nation en sont exonérés. Le BTS public ne donne pas lieu à des droits d'inscription. L'écart de 60 % à 27 % est mesuré à la sortie d'un parcours scolaire déjà gratuit.",
          "Reech a interrogé 1 268 créateurs de contenu en décembre 2023. Ce sont des gens déjà dans l'activité, pas la population. 28 % en vivent principalement. 66 % gagnent moins de 5 000 € par an avec cette activité. L'enquête ne les classe ni par diplôme ni par métier des parents. Elle montre qu'une activité en ligne fait vivre une minorité de ceux qui la pratiquent déjà. Elle ne montre pas que n'importe qui y arrive, ni que l'écart de diplôme s'est resserré.",
        ],
      },
    ],
    limits: [
      "Le métier du parent est pris à la fin des études. Ce n'est pas le foyer du premier jour d'école, ni le revenu, ni le patrimoine.",
      "4 % et 27 % empêchent de lire le tableau comme une fermeture. Ils n'en font pas non plus une égalité des résultats.",
      "Ces chiffres ne disent pas si un monde outillé par l'intelligence artificielle permettrait à chacun d'y arriver. Aucune étude lue ne compare, sur toute une population, les parcours avec et sans cet outil. Cette étude reste à faire. En l'attendant, ni l'Insee ni Reech ne la remplacent.",
      "Les réseaux sociaux sont un autre résultat que le diplôme. L'enquête Reech ne dit pas qu'ils sont ouverts à n'importe qui, ni qu'ils ont rapproché les 60 % et les 27 %.",
      "178 € ne sont pas le coût du logement. Ce coût n'est pas ouvert ici.",
    ],
    sources: [
      {
        title: "Diplôme des sortants d'études initiales selon le sexe et l'origine sociale",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/2850737",
        date: "Paru le 31 août 2026",
        note: "Moyenne 2022-2024. 60 % et 27 % au-dessus du bac+2. 9 % des deux côtés au bac+2. 4 % et 16 % au plus au brevet. France hors Mayotte.",
      },
      {
        title: "Code de l'éducation, gratuité de l'enseignement scolaire public",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006071191/LEGISCTA000006095794/2026-03-19/",
        date: "Articles L132-1, L132-2 et L141-1, lus dans la partie législative",
        note: "Écoles, collèges, lycées et classes préparatoires publics. Devoir d'enseignement public gratuit à tous les degrés, préambule de 1946 cité à l'article L141-1.",
      },
      {
        title: "Frais d'inscription dans l'enseignement supérieur",
        publisher: "Service-public",
        url: "https://www.service-public.fr/particuliers/vosdroits/F2865",
        date: "Année 2026-2027",
        note: "Licence 178 €, master 255 €. Boursiers exonérés. BTS public sans droits d'inscription.",
      },
      {
        title: "Les influenceurs et les marques, 8e édition",
        publisher: "Reech",
        url: "https://assets.reech.com/hubfs/Etude-Reech-Influence-2024.pdf",
        date: "Enquête de décembre 2023, 1 268 créateurs",
        note: "28 % en vivent principalement. 66 % gagnent moins de 5 000 € par an avec l'activité. Pas un tri par diplôme ni par origine.",
      },
      {
        title: "PISA 2022 — note France (équité ESCS)",
        publisher: "OCDE",
        url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/11/pisa-2022-results-volume-i-and-ii-country-notes_2fca04b9/france_d1a5bb8b/8008535b-en.pdf",
        date: "2022 / publié 2023",
        note: "Écart maths quartile ESCS haut/bas : 113 points (OCDE 93). Départs inégaux mesurés ; résilience ≈ 7 %.",
      },
    ],
    argumentaire:
      "« La méritocratie n'existe pas, car on n'a pas tous le même départ » est partiellement vrai (trop absolu). À la sortie des études, 60 % des enfants de cadres ou de professions intermédiaires ont un diplôme supérieur à bac+2, contre 27 % chez les employés et ouvriers. Le métier du parent sépare encore les diplômes. 27 % n'est pas zéro, et le bac+2 est à 9 % des deux côtés. L'école publique est gratuite, l'université publique affiche 178 € en licence, et aucune étude lue ne dit si l'intelligence artificielle permettrait à chacun d'y arriver. Source : Insee, Légifrance, service-public.",
  },
  {
    slug: "lisnard-enieme-macroniste",
    title: "Lisnard est un énième macroniste",
    themes: ["societe"],
    tags: ["lisnard", "parti", "budget", "prélèvements"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Les deux phrases datées concernent un élu français et le budget français dont il parle. Elles ne classent pas les programmes d'autres pays.",
    ],
    argumentaireCourt:
      "« Lisnard est un énième macroniste » est faux comme étiquette. Le 31 mars 2026, il quitte LR parce que le parti, dit-il, n'a pas quitté « la macronie ». Le 29 janvier 2025, il refuse un budget qui augmente les prélèvements.",
    reviewed: "2026-11-08",
    summary: [
      "David Lisnard est maire de Cannes et président de l'Association des maires de France. Le 31 mars 2026, sur France 2, il quitte Les Républicains et annonce une candidature à la présidentielle.",
      "Il motive ce départ par une phrase : « Je quitte LR parce que LR n'a pas quitté, tout simplement, ses ambiguïtés et la macronie. » Il dit travailler sur un projet « libéral, sécuritaire, éducatif et scientifique » avec Nouvelle Énergie.",
      "Le 29 janvier 2025, encore présenté comme maire LR, il dit sur France Inter qu'il ne voterait pas un budget qui augmente les prélèvements. Il n'est pas député : cette phrase est une hypothèse, pas un vote à l'Assemblée.",
    ],
    figures: [
      { value: "31 mars 2026", label: "Il quitte LR", detail: "France 2, repris par RTL. Il n'est pas décrit, sur les pages lues, comme membre de Renaissance." },
      { value: "La macronie", label: "Motif qu'il donne", detail: "Il dit que LR n'a pas quitté ses ambiguïtés et la macronie. C'est sa phrase, pas un indice de parti." },
      { value: "Pas ce budget", label: "29 janvier 2025", detail: "France Inter. Il ne voterait pas un budget qui augmente les prélèvements. Il n'a pas de vote de député." },
      { value: "Libéral", label: "Le mot qu'il emploie", detail: "Projet qu'il dit « libéral, sécuritaire, éducatif et scientifique ». Ce mot n'est pas une mesure officielle." },
    ],
    facts: [
      {
        heading: "L'étiquette ne correspond pas au parti ni à la phrase",
        paragraphs: [
          "RTL, le 31 mars 2026, rapporte son passage au journal de 20 heures de France 2. Il officialise son départ des Républicains et sa candidature. La phrase citée est : « Je quitte LR parce que LR n'a pas quitté, tout simplement, ses ambiguïtés et la macronie, c'est aussi simple que cela. » Il ajoute travailler depuis des mois sur « un projet libéral, sécuritaire, éducatif et scientifique » avec Nouvelle Énergie, mouvement qu'il a fondé en 2014.",
          "« Un énième macroniste » suppose une appartenance ou une ligne reprise. Les pages lues le situent hors de Renaissance, et sa phrase de départ vise ce qu'il appelle la macronie. RTL ajoute qu'il propose encore, ce jour-là, une primaire allant du centre-droit jusqu'à Sarah Knafo. Ce périmètre est le sien. Il ne le place pas dans le parti présidentiel.",
        ],
      },
      {
        heading: "Un budget, pas l'ensemble des mesures",
        paragraphs: [
          "Le 29 janvier 2025, France Inter le reçoit comme maire de Cannes, président de l'Association des maires de France, et maire LR. Il refuse un soutien automatique à la majorité du moment. Sur le budget alors en discussion, il dit : « Moi je ne voterais pas un budget qui augmente les prélèvements. » L'animateur rappelle qu'il n'est pas député. La phrase est donc au conditionnel.",
          "Cette prise de parole porte sur un projet de budget et sur les prélèvements. Elle ne passe pas en revue l'ensemble des textes votés depuis 2017. La fiche ne transforme pas « libéral » en définition, et elle ne transforme pas la dépense publique du pays en score personnel d'un président.",
        ],
      },
    ],
    limits: [
      "Deux dates ne comparent pas, mesure par mesure, son projet et ceux des gouvernements d'Emmanuel Macron. « À l'opposé sur toute la ligne » n'est pas un indice publié.",
      "« Libéral » est le mot qu'il choisit le 31 mars 2026. L'Insee ne classe pas les élus sur une échelle du libéralisme.",
      "Le 29 janvier 2025, « je ne voterais pas » n'est pas un scrutin. Aucun relevé de votes à l'Assemblée n'est ouvert dans cette fiche.",
      "Sa phrase sur « le pays qui a les plus gros prélèvements obligatoires » n'est pas reprise ici comme un classement. Ce classement est une autre série.",
    ],
    sources: [
      {
        title: "David Lisnard officialise sa candidature et quitte Les Républicains",
        publisher: "RTL",
        url: "https://www.rtl.fr/actu/politique/presidentielle-2027-david-lisnard-officialise-sa-candidature-et-claque-la-porte-des-republicains-7900618938",
        date: "31 mars 2026",
        note: "Phrase tenue sur France 2. Départ de LR, projet qu'il dit libéral, primaire du centre-droit à Sarah Knafo.",
      },
      {
        title: "Je ne voterais pas un budget qui augmente les prélèvements",
        publisher: "France Inter",
        url: "https://www.radiofrance.fr/franceinter/podcasts/l-invite-de-8h20-le-grand-entretien/l-invite-de-8h20-le-grand-entretien-du-mercredi-29-janvier-2025-7247804",
        date: "29 janvier 2025",
        note: "Maire LR de Cannes, président de l'AMF. Refus d'un budget qui augmente les prélèvements. Il n'est pas député.",
      },
    ],
    argumentaire:
      "« Lisnard est un énième macroniste » est faux comme étiquette. Le 31 mars 2026, il quitte Les Républicains en disant que le parti n'a pas quitté « ses ambiguïtés et la macronie », et il appelle son projet libéral. Le 29 janvier 2025, il dit qu'il ne voterait pas un budget qui augmente les prélèvements. Ces deux phrases ne comparent pas tous les programmes, et « libéral » n'est pas un indice. Sources : RTL, France Inter.",
  },
  {
    slug: "votants-rn-tous-racistes",
    title: "Tous les votants RN sont racistes",
    themes: ["societe"],
    tags: ["rn", "racisme", "cncdh", "sondage"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Le baromètre 2025 porte sur 1 013 adultes de France métropolitaine. Ce n'est pas un sondage européen, et les proches d'un parti français ne sont pas les électeurs d'un parti d'un autre pays.",
    ],
    argumentaireCourt:
      "« Tous les votants RN sont racistes » est faux. CNCDH, fin 2025, 1 013 adultes : 29 % des proches du RN se disent « pas racistes du tout », 54 % « un peu » ou « plutôt ». Ce n'est ni 100 % ni un bulletin.",
    reviewed: "2026-11-08",
    summary: [
      "Le mot « tous » est contredit par le baromètre de la CNCDH. Fin 2025, 29 % des proches du RN se disent « pas racistes du tout ». Dans l'ensemble des personnes interrogées, cette réponse est à 64 %.",
      "Le rapport appelle racisme affiché le fait de se dire « un peu » ou « plutôt » raciste. Cette réponse atteint 54 % chez les proches du RN, et 13 % chez les sympathisants LR-UDI. 54 % n'est pas 100 %.",
      "L'enquête porte sur des proches et des sympathisants déclarés, pas sur les listes d'émargement. Se dire raciste, ou ne pas se le dire, n'est pas la qualification pénale d'un acte.",
    ],
    figures: [
      { value: "29 %", label: "Pas racistes du tout", detail: "Proches du RN. Ensemble des répondants : 64 %. Gauche : 78 %. Centre : 62 %. LR-UDI : 49 %." },
      { value: "54 %", label: "Un peu ou plutôt", detail: "Proches du RN. Le rapport parle de racisme affiché. 13 % chez les sympathisants LR-UDI. 20 % dans l'ensemble." },
      { value: "60 %", label: "Lutte nécessaire", detail: "Sympathisants RN : une lutte vigoureuse contre le racisme est nécessaire. 79 % dans l'ensemble des répondants." },
      { value: "51 %", label: "Autre question", detail: "Sympathisants RN : les enfants d'immigrés nés en France ne sont pas vraiment français. Seul groupe où cette opinion est majoritaire." },
    ],
    facts: [
      {
        heading: "« Tous » ne survit pas à la question posée",
        paragraphs: [
          "La synthèse Ipsos du rapport CNCDH 2025 porte sur une enquête du 25 novembre au 12 décembre 2025, auprès de 1 013 personnes représentatives de la population métropolitaine de 18 ans et plus, constituée par quotas. 64 % des répondants se disent « pas racistes du tout », plus haut niveau depuis la création de la question en 2000, où cette réponse était à 28 %. Chez les proches du RN, cette réponse est à 29 %, contre 78 % chez les sympathisants de gauche, 62 % chez les proches des partis centristes et 49 % chez les proches LR-UDI.",
          "Le même texte écrit que 20 % des Français se disent « un peu » (14 %) ou « plutôt » (4 %) racistes. Il appelle cela le racisme affiché, et le mesure à 54 % chez les proches du RN, où il est majoritaire, contre 13 % chez les sympathisants LR-UDI. Le passage lu ne donne pas, pour le RN, le partage complet entre les quatre réponses. 29 % et 54 % suffisent à écarter « tous ». Ils ne s'additionnent pas ici en un troisième pourcentage.",
        ],
      },
      {
        heading: "D'autres questions, un autre objet",
        paragraphs: [
          "60 % des sympathisants RN estiment qu'une lutte vigoureuse contre le racisme est nécessaire, contre 79 % de l'ensemble. Cette approbation ne dit pas que les préjugés mesurés par ailleurs sont nuls.",
          "51 % des sympathisants RN sont d'accord avec « les enfants d'immigrés nés en France ne sont pas vraiment français », seul groupe où le rapport dit cette opinion majoritaire. Elle est à 23 % dans l'ensemble. 92 % des sympathisants RN disent qu'on ne se sent plus chez soi comme avant, contre 50 % de l'ensemble. 90 % des sympathisants RN rejettent la faute des problèmes d'intégration sur les immigrés. Ces phrases mesurent des opinions. Elles ne transforment pas chaque votant en auteur d'un acte.",
        ],
      },
    ],
    limits: [
      "Proches et sympathisants ne sont pas les votants. Le rapport ne publie pas, dans les passages lus, l'effectif du sous-groupe RN au sein des 1 013 personnes.",
      "La déclaration sur soi n'est pas l'article du code pénal qui vise une discrimination. Le rapport distingue d'ailleurs les opinions recueillies et les passages à l'acte.",
      "Ipsos décrit cette vague comme menée à partir d'un access panel. Les graphiques de la série portent la mention face-à-face. La fiche ne choisit pas un mode d'enquête à la place de l'autre.",
      "Le rapport écrit 20 % pour l'ensemble, en détaillant 14 % et 4 %. La fiche reprend ces trois nombres tels qu'ils sont imprimés, sans les recombiner.",
    ],
    chart: {
      title: "Part qui se dit « pas raciste du tout », fin 2025",
      unit: "%",
      note: "CNCDH, synthèse Ipsos. Gauche : sympathisants. Centre, LR-UDI et RN : proches. Ensemble : les 1 013 répondants.",
      data: [
        { label: "Gauche", value: 78 },
        { label: "Centre", value: 62 },
        { label: "Ensemble", value: 64 },
        { label: "LR-UDI", value: 49 },
        { label: "RN", value: 29 },
      ],
    },
    sources: [
      {
        title: "La lutte contre le racisme, l'antisémitisme et la xénophobie, année 2025",
        publisher: "CNCDH",
        url: "https://www.cncdh.fr/sites/default/files/2026-06/CNCDH_Rapport%20racisme%202025.pdf",
        date: "Enquête du 25 novembre au 12 décembre 2025",
        note: "1 013 personnes, métropole, 18 ans et plus. 29 %, 54 %, 64 %, 51 %, 60 %, 90 %, 92 %.",
      },
    ],
    argumentaire:
      "« Tous les votants RN sont racistes » est faux. Dans le baromètre CNCDH de fin 2025, 29 % des proches du RN se disent « pas racistes du tout », et 54 % se disent « un peu » ou « plutôt » racistes. 54 % n'est pas 100 %. L'enquête interroge des proches déclarés, pas chaque bulletin, et une déclaration n'est pas une condamnation. D'autres questions du même rapport restent élevées dans ce groupe, dont 51 % sur les enfants d'immigrés nés en France. Source : rapport CNCDH 2025.",
  },
  {
    slug: "femmes-gagnent-10-pourcent",
    title: "Les femmes gagnent 10 % de moins que les hommes",
    themes: ["travail", "economie"],
    tags: ["salaires", "femmes", "hommes", "temps partiel", "insee"],
    verdict: "partiellement-faux",
    solidity: 2,
    international: [
      "Les écarts de salaire cités sont ceux du secteur privé français. Le temps partiel de 2025 est celui des personnes en emploi en France. L'écart Eurostat, autre définition, n'est pas mélangé avec eux.",
    ],
    argumentaireCourt:
      "« Les femmes gagnent 10 % de moins » n'est aucun écart Insee du privé. 2024 : revenu 21,8 %, temps égal 14,0 %, même emploi 3,6 %. Le temps partiel est déjà sorti du calcul à 14 %. Demander une augmentation n'y est pas mesuré.",
    reviewed: "2026-11-08",
    summary: [
      "Les femmes gagnent moins que les hommes dans les trois mesures du secteur privé. Aucune de ces mesures n'est 10 % en 2024.",
      "Le revenu salarial annuel est inférieur de 21,8 %. À temps de travail égal, l'écart net est de 14,0 %. Pour le même emploi dans le même établissement, il est de 3,6 %. En 2025, l'écart à temps égal publié est de 12,8 %.",
      "Le temps partiel entre dans les 21,8 %, pas dans le passage de 14,0 % à 3,6 %. Aucune de ces pages ne mesure la part des femmes qui n'oseraient pas demander une augmentation.",
    ],
    figures: [
      { value: "21,8 %", label: "Revenu salarial", detail: "2024, secteur privé. 22 060 € et 28 220 €. Le volume de travail des femmes est inférieur de 9,1 %." },
      { value: "14,0 %", label: "Temps de travail égal", detail: "Salaire net en équivalent temps plein, 2024. En 2025, la série publiée est à 12,8 %." },
      { value: "3,6 %", label: "Même emploi", detail: "Même établissement, 2024. 25 % des établissements, 40 % des équivalents temps plein. Pas une discrimination au sens strict." },
      { value: "26,6 %", label: "Femmes à temps partiel", detail: "Personnes en emploi, 2025. Hommes : 9,2 %. Ce champ n'est pas celui des salaires du privé." },
    ],
    facts: [
      {
        heading: "10 % n'est aucune des trois questions",
        paragraphs: [
          "Insee Focus n° 377, secteur privé, 2024 : le revenu salarial annuel moyen est de 22 060 € pour les femmes et de 28 220 € pour les hommes, soit 21,8 %. Le volume de travail annuel des femmes est inférieur de 9,1 %, parce qu'elles sont moins souvent en emploi dans l'année et plus souvent à temps partiel. L'Insee écrit que ces situations peuvent être subies comme relever d'un choix, et ne répartit pas les 9,1 % entre les deux. Une fois le volume neutralisé, l'écart de salaire net en équivalent temps plein est de 14,0 %. Insee Première n° 2132 donne 12,8 % pour cet écart en 2025.",
          "Pour le même emploi dans le même établissement, l'écart net en équivalent temps plein est de 3,6 %. C'est de l'ordre de 3 %. C'est la comparaison la plus resserrée, pas l'écart de départ. L'Insee écrit qu'il ne peut pas être interprété au sens strict comme une mesure de la discrimination salariale : l'expérience, l'ancienneté et le diplôme ne sont pas observés, et ces caractéristiques peuvent agrandir ou réduire l'écart. Le calcul ne porte que sur 25 % des établissements, soit 40 % des équivalents temps plein.",
        ],
      },
      {
        heading: "Le mi-temps change le revenu annuel, pas le 3,6 %",
        paragraphs: [
          "Insee Première n° 2096, personnes en emploi, France, logement ordinaire, 2025 : 26,6 % des femmes travaillent à temps partiel, contre 9,2 % des hommes. La note Insee pour les débats 2027, qui cite la fiche Temps partiel de juillet 2026, donne les motifs déclarés parmi les personnes à temps partiel : la garde d'un enfant ou d'un proche est invoquée par 30,7 % des femmes et 8,0 % des hommes. Ne pas avoir trouvé un emploi à temps complet est invoqué par 20,7 % des femmes et 23,3 % des hommes. La même note écrit que les mères de très jeunes enfants réduisent plus souvent leur temps de travail que les pères, ce qui creuse les écarts de rémunération.",
          "Neutraliser le volume de travail fait passer de 21,8 % à 14,0 %. Le passage ensuite à 3,6 % vient, pour l'Insee, de la répartition des métiers, des secteurs et de l'accès aux postes les mieux payés. En 2024, les femmes sont 42 % des postes salariés du privé en équivalent temps plein, et 24 % du 1 % des postes les mieux rémunérés. Demander ou non une augmentation n'est pas une ligne de cette décomposition.",
        ],
      },
    ],
    limits: [
      "La phrase « 10 % de moins » ne dit pas de quel écart elle parle. 21,8 %, 14,0 %, 12,8 % et 3,6 % répondent à quatre questions. Aucune n'est 10 %.",
      "Le 3,6 % n'est pas l'écart de base, et l'Insee refuse d'en faire une mesure stricte de discrimination. Le champ du calcul est une partie des établissements.",
      "26,6 % et 9,2 % décrivent les personnes en emploi. Les écarts de salaire décrivent le secteur privé. Les motifs de temps partiel viennent d'une troisième publication. Les trois ne sont pas fondus en un seul pourcentage.",
      "Aucune page lue ne publie la part des femmes qui n'oseraient pas demander une augmentation. Cette phrase reste hors des séries.",
      "La fonction publique a d'autres écarts. Cette fiche ne les ouvre pas. La phrase « 25 % de moins à travail égal » est une autre fiche, sur les mêmes trois mesures de 2024.",
    ],
    chart: {
      title: "Trois écarts de salaire, secteur privé, 2024",
      unit: "%",
      note: "Insee Focus n° 377. 10 % n'est aucune de ces barres. Le 3,6 % n'est pas, pour l'Insee, une discrimination au sens strict.",
      data: [
        { label: "Revenu salarial", value: 21.8 },
        { label: "Temps égal", value: 14 },
        { label: "Même emploi", value: 3.6 },
      ],
    },
    sources: [
      {
        title: "Écart de salaire entre femmes et hommes en 2024",
        publisher: "Insee Focus n° 377",
        url: "https://www.insee.fr/fr/statistiques/8743657",
        date: "Année 2024",
        note: "21,8 %, 14,0 %, 3,6 %. Le 9,1 % de volume n'est pas réparti entre contrainte et choix.",
      },
      {
        title: "Les salaires dans le secteur privé en 2025",
        publisher: "Insee Première n° 2132",
        url: "https://www.insee.fr/fr/statistiques/9087193",
        date: "Année 2025",
        note: "Écart net en équivalent temps plein : 12,8 %.",
      },
      {
        title: "Une photographie du marché du travail en 2025",
        publisher: "Insee Première n° 2096",
        url: "https://www.insee.fr/fr/statistiques/8901327",
        date: "Année 2025",
        note: "26,6 % des femmes en emploi à temps partiel, 9,2 % des hommes. France, logement ordinaire.",
      },
      {
        title: "Inégalités femmes-hommes, note pour les débats 2027",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/fichier/9080520/insee-debats2027-inegalitesfemmeshommes.pdf",
        date: "Fiche Temps partiel citée, juillet 2026",
        note: "Motifs : 30,7 % et 8,0 % pour la garde, 20,7 % et 23,3 % faute de temps complet. La réduction du temps des mères creuse les écarts.",
      },
    ],
    argumentaire:
      "« Les femmes gagnent 10 % de moins que les hommes » est partiellement faux. L'écart existe, et 10 % n'est aucune des mesures Insee du privé en 2024 : 21,8 % de revenu salarial, 14,0 % à temps égal, 3,6 % pour le même emploi dans le même établissement. Le temps partiel est dans le 21,8 %. Le 3,6 % vient surtout des métiers, et l'Insee refuse d'en faire une discrimination au sens strict. Aucune série lue ne mesure celles qui n'oseraient pas demander une augmentation. Source : insee.fr.",
  },
  {
    slug: "assurance-payera-les-casses",
    title: "On s'en fout des casses, l'assurance payera",
    themes: ["economie"],
    tags: ["assurance", "bastiat", "émeutes", "vitre cassée"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Le code des assurances et les 730 millions d'euros sont français. Le chapitre de Bastiat est un raisonnement de 1850, pas une statistique d'un autre pays.",
    ],
    argumentaireCourt:
      "« On s'en fout des casses, l'assurance payera » est faux. L'indemnité sort des primes, et seulement si le contrat la prévoit. Bastiat, 1850 : on voit le vitrier, pas l'achat manqué. Juin 2023 : 730 millions d'euros de sinistres déclarés.",
    reviewed: "2026-11-08",
    summary: [
      "Payer la réparation ne recrée pas le bien détruit. Frédéric Bastiat, dans La vitre cassée (1850), compte trois personnages : celui qui paie, le vitrier qu'on voit, et l'autre producteur qu'on ne voit pas, parce que l'argent a déjà été dépensé.",
      "L'assurance est un contrat d'indemnité. L'article L121-1 du code des assurances plafonne l'indemnité à la valeur de la chose et permet une franchise. L'article L121-8 dit que l'assureur ne répond pas des émeutes, sauf convention contraire.",
      "Quand la garantie joue, la dépense reste. France Assureurs, le 6 septembre 2023 : 15 600 sinistres déclarés après les violences de fin juin, pour 730 millions d'euros. Si elle ne joue pas, l'État peut être responsable dans les cas de l'article L211-10, et une aide plafonnée existe pour certains indépendants. Aucun de ces versements n'est une facture envoyée à chaque contribuable, ni une vitre recréée.",
    ],
    figures: [
      { value: "3 personnes", label: "Le compte de Bastiat", detail: "1850. Le vitrier reçoit six francs. Le cordonnier ne les reçoit pas. La société a perdu la vitre." },
      { value: "Sauf contrat", label: "Émeutes", detail: "Article L121-8, en vigueur depuis le 21 juillet 1976. L'assureur ne répond pas des émeutes, sauf clause contraire." },
      { value: "730 M€", label: "Sinistres déclarés", detail: "France Assureurs, 6 septembre 2023. 15 600 dossiers après les violences de fin juin. Pas les dégâts non déclarés." },
      { value: "65 %", label: "Biens professionnels", detail: "Part de ces 730 millions. Collectivités : 27 %. Véhicules : 6 %. Autres biens des particuliers : 2 %." },
    ],
    facts: [
      {
        heading: "Ce qu'on voit, et le troisième personnage",
        paragraphs: [
          "Dans Ce qu'on voit et ce qu'on ne voit pas, chapitre I, Bastiat part d'une vitre cassée et de six francs de réparation. Il accorde le fait visible : le vitrier vient, travaille, touche six francs. Il refuse la suite qu'on en tire souvent, à savoir que casser des vitres encouragerait l'industrie en général. Les six francs versés au vitrier ne sont plus disponibles pour une autre dépense, des souliers ou un livre dans son exemple. Si la vitre n'avait pas été cassée, une autre industrie aurait reçu ces six francs. C'est ce qu'on ne voit pas.",
          "Il demande de compter trois personnages, pas deux. Jacques Bonhomme, le consommateur, se retrouve avec une jouissance au lieu de deux : la vitre remplacée, sans les souliers. Le vitrier est le producteur encouragé. Le cordonnier est le producteur découragé d'autant. La formule du chapitre est que la société, balance faite, a perdu la valeur de la vitre cassée. Les six francs sont l'exemple du texte de 1850. Ce ne sont pas un tarif actuel.",
        ],
      },
      {
        heading: "L'assureur paie avec les primes, et pas toujours",
        paragraphs: [
          "L'article L121-1 du code des assurances, dans la rédaction en vigueur depuis le 21 juillet 1976, définit l'assurance de biens comme un contrat d'indemnité. L'indemnité ne peut pas dépasser la valeur de la chose au moment du sinistre. Le contrat peut laisser l'assuré supporter une franchise. Remplacer la vitre jusqu'à sa valeur ne donne pas une deuxième vitre, et la franchise reste à la charge de l'assuré.",
          "L'article L121-8, même date de vigueur sur la page du code, dit que l'assureur ne répond pas, sauf convention contraire, des pertes causées par la guerre étrangère, la guerre civile, des émeutes ou des mouvements populaires. France Assureurs, le 4 juillet 2023, décrit les garanties qui jouent seulement si elles sont au contrat : incendie ou dommages tous accidents pour un véhicule, toutes deux facultatives ; pour un immeuble ou un commerce, la garantie émeutes et mouvements populaires, indemnisée selon les niveaux du vol, de l'incendie et du bris de glace ; pertes d'exploitation, facultatives. Le même texte parle de franchises contractuelles, et invite les membres à en réduire l'effet au cas par cas pour certains petits commerçants. « L'assurance payera » n'est donc ni automatique, ni égal au dommage entier.",
          "Le 6 septembre 2023, la fédération recense 15 600 sinistres liés aux violences de fin juin, pour 730 millions d'euros : 65 % du coût sur les biens des professionnels, 27 % sur ceux des collectivités, 6 % sur les véhicules, 2 % sur les autres biens des particuliers. Cet argent indemnise. Il est sorti des primes, et il ne rend pas les biens détruits jamais cassés. L'article 171 de la loi n° 2026-103 du 19 février 2026 crée un régime dont le III dit qu'il entre en vigueur à une date fixée par décret. La page de l'article L121-8 marque toujours la version du 21 juillet 1976. Un décret ultérieur ne changerait pas le compte de Bastiat : une indemnité obligatoire resterait financée par des primes et par un fonds de mutualisation.",
        ],
      },
      {
        heading: "L'aide publique change le payeur, pas la vitre",
        paragraphs: [
          "L'article L211-10 du code de la sécurité intérieure, en vigueur depuis le 12 avril 2019, dit que l'État est civilement responsable des dégâts résultant de crimes et délits commis à force ouverte ou par violence, par des attroupements ou rassemblements, armés ou non, contre les personnes ou les biens. Il peut ensuite se retourner contre les auteurs, et contre la commune si la responsabilité de celle-ci est engagée. Le Conseil d'État, le 28 octobre 2022, écarte ce régime quand les actes viennent d'une action préméditée, organisée par un groupe structuré à seule fin de les commettre. Le paiement public n'est donc pas ouvert à toute casse, et le dernier payeur peut être l'auteur ou la commune.",
          "Le 17 juillet 2023, le ministère de l'Économie annonce, pour les travailleurs indépendants dont le commerce a subi des dégradations, une aide de l'action sociale du Conseil de la protection sociale des travailleurs indépendants, jusqu'à 6 000 €, demandée à l'Urssaf au plus tard le 31 août 2023. Il faut une fermeture d'au moins une journée, un dépôt de plainte et une déclaration d'assurance. Cette aide n'est pas récupérable. Le même communiqué permet d'étaler les charges sociales et fiscales : un étalement n'est pas le règlement de la vitre. Le plafond de 6 000 € n'est pas le montant du dommage, et la déclaration d'assurance demandée montre que cette aide ne remplace pas le contrat.",
          "Le 20 octobre 2026, le même ministère annonce un soutien après les dégradations des 17 et 18 octobre, qu'il situe dans plusieurs milliers de commerces. Pour les entreprises de moins de 250 salariés, l'activité partielle est prise en charge intégralement par l'État : le salarié empêché de travailler perçoit 60 % de sa rémunération brute, 100 % au Smic. Les cotisations patronales des trois mois suivants peuvent être reportées jusqu'à douze mois. Les charges fiscales peuvent être étalées. Bpifrance propose un prêt à taux zéro jusqu'à 50 000 € sur trois ans : c'est un prêt. Les chambres de métiers activent une aide d'urgence jusqu'à 1 500 €. Les petites entreprises de moins de 50 salariés, si les dommages sont importants et l'activité perdue, pourront obtenir une aide forfaitaire, en pourcentage du chiffre d'affaires et dans des plafonds. Le communiqué ne publie ni le pourcentage ni les plafonds. La DGFiP, le 26 octobre 2026, écrit que cette aide couvrira une partie des réparations et que ses conditions seront précisées. Les assureurs restent dans le dispositif : délai de déclaration de 30 jours, acomptes, et suppression des franchises chez deux d'entre eux seulement.",
        ],
      },
    ],
    limits: [
      "Les 730 millions d'euros sont le coût des sinistres déclarés aux assureurs. Ils ne comptent pas les dégâts non déclarés, les plafonds non atteints, ni le coût du maintien de l'ordre.",
      "Le montant des franchises n'est pas publié dans ces communiqués. La fiche ne lui invente pas un chiffre.",
      "Les six francs de Bastiat sont une fable chiffrée, pas une série de prix. Le chapitre ne mesure pas le produit intérieur brut, et cette fiche n'ouvre pas les comptes nationaux.",
      "« On s'en fout » décrit une indifférence. Aucune enquête lue ne la mesure. La phrase tombe sur l'idée que le paiement efface la casse.",
      "« Tous les contribuables payent » n'est pas une répartition publiée. Les primes sont celles des assurés. L'aide de 6 000 € est une aide du CPSTI. Le versement de l'article L211-10 est une charge publique, que l'État peut redemander aux auteurs et à la commune. L'annonce du 20 octobre 2026 mélange une charge d'activité partielle, un prêt à rembourser, une aide de chambre de métiers et un forfait dont les plafonds ne sont pas publiés. La fiche ne divise aucun de ces euros par le nombre de contribuables.",
    ],
    chart: {
      title: "Répartition des 730 millions d'euros déclarés, 2023",
      unit: "%",
      note: "France Assureurs, 6 septembre 2023. Parts du coût des 15 600 sinistres déclarés après les violences de fin juin. Pas le coût économique entier.",
      data: [
        { label: "Pro", value: 65 },
        { label: "Collectivités", value: 27 },
        { label: "Véhicules", value: 6 },
        { label: "Particuliers", value: 2 },
      ],
    },
    sources: [
      {
        title: "Ce qu'on voit et ce qu'on ne voit pas, chapitre I, La vitre cassée",
        publisher: "Frédéric Bastiat, 1850, édition Guillaumin, tome V",
        url: "https://classiques.uqam.ca/classiques/bastiat_frederic/ce_qu_on_voit/Bastiat_Ce_qu_on_voit.pdf",
        date: "Texte de 1850, Œuvres complètes, 1862-1864, p. 336-393",
        note: "Six francs, trois personnages, perte de la valeur de la vitre. Reproduction des Classiques des sciences sociales.",
      },
      {
        title: "Article L121-8 du code des assurances",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006792318",
        date: "Version en vigueur depuis le 21 juillet 1976",
        note: "L'assureur ne répond pas des émeutes, sauf convention contraire.",
      },
      {
        title: "Articles L121-1 et L121-8, assurances de dommages",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006073984/LEGISCTA000006142679/2020-01-01/",
        date: "Rédactions en vigueur depuis le 21 juillet 1976",
        note: "L121-1 : contrat d'indemnité, plafond à la valeur, franchise possible.",
      },
      {
        title: "Coût des sinistres déclarés après les violences urbaines de fin juin",
        publisher: "France Assureurs",
        url: "https://www.franceassureurs.fr/espace-presse/les-communiques-de-presse/cout-sinistres-declares-violences-urbains-fin-juin-reevalue-730millions-euros/",
        date: "6 septembre 2023",
        note: "15 600 sinistres, 730 millions d'euros. 65 %, 27 %, 6 %, 2 %.",
      },
      {
        title: "Garanties et franchises après les violences urbaines",
        publisher: "France Assureurs",
        url: "https://www.franceassureurs.fr/espace-presse/les-communiques-de-presse/assureurs-mobilisent-accompagner-assures-violences-urbaines/",
        date: "4 juillet 2023",
        note: "Incendie auto et dommages tous accidents facultatifs. Pertes d'exploitation facultatives. Franchises contractuelles.",
      },
      {
        title: "Loi n° 2026-103 du 19 février 2026, article 171",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000053511276",
        date: "19 février 2026",
        note: "Le III renvoie l'entrée en vigueur à un décret. La page de L121-8 affiche toujours la version de 1976.",
      },
      {
        title: "Article L211-10 du code de la sécurité intérieure",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038382940",
        date: "Version en vigueur depuis le 12 avril 2019",
        note: "Responsabilité civile de l'État pour les crimes et délits d'attroupements. Recours possible contre les auteurs et la commune.",
      },
      {
        title: "Attroupements et rassemblements, décision n° 451659",
        publisher: "Conseil d'État",
        url: "https://www.conseil-etat.fr/fr/arianeweb/CE/analyse/2022-10-28/451659",
        date: "28 octobre 2022",
        note: "Une action préméditée, organisée par un groupe à seule fin de commettre les actes, n'est pas un attroupement au sens de L211-10.",
      },
      {
        title: "Dispositifs de soutien pour les commerçants impactés par les émeutes",
        publisher: "Ministère de l'Économie",
        url: "https://presse.economie.gouv.fr/17072023-cp-dispositifs-de-soutien-pour-les-commercants-impactes-par-les-emeutes/",
        date: "17 juillet 2023",
        note: "Aide CPSTI jusqu'à 6 000 €, plainte, déclaration d'assurance, fermeture d'au moins un jour. Étalement des charges.",
      },
      {
        title: "Soutien aux commerces touchés les 17 et 18 octobre 2026",
        publisher: "Ministère de l'Économie",
        url: "https://presse.economie.gouv.fr/le-gouvernement-met-en-place-des-mesures-de-soutien-aux-commerces-touches-par-les-degradations-du-samedi-17-et-dimanche-18-octobre-2026/",
        date: "Communiqué n° 1138, 20 octobre 2026",
        note: "Activité partielle, report de cotisations, prêt à taux zéro jusqu'à 50 000 €, aide CMA jusqu'à 1 500 €, forfait dont les plafonds ne sont pas publiés.",
      },
      {
        title: "Mesures de soutien aux commerces touchés les 17 et 18 octobre 2026",
        publisher: "DGFiP, impots.gouv.fr",
        url: "https://www.impots.gouv.fr/actualite/mesures-de-soutien-aux-commerces-touches-par-les-degradations-du-samedi-17-et-dimanche-18",
        date: "Publié le 26 octobre 2026",
        note: "Le forfait couvre une partie des réparations. Ses conditions restent à préciser.",
      },
    ],
    argumentaire:
      "« On s'en fout des casses, l'assurance payera » est faux. Bastiat, en 1850, compte la vitre détruite et la dépense qui n'aura pas lieu, pas seulement le vitrier payé. Le contrat indemnise dans sa limite, avec les primes. L'État peut payer dans les cas de l'article L211-10, ou par des aides plafonnées. Le 20 octobre 2026, après les 17 et 18 octobre, il annonce un forfait dont les plafonds ne sont pas publiés, et un prêt jusqu'à 50 000 €. Aucun de ces versements n'est une facture à chaque contribuable, ni une vitre gratuite. Source : Bastiat, Légifrance, France Assureurs, ministère de l'Économie, DGFiP.",
  },
  {
    slug: "bruler-dette-banque-de-france",
    title: "Brûler la dette de la Banque de France ne coûterait rien, et personne ne s'en apercevrait",
    themes: ["economie", "fiscalite"],
    tags: ["dette", "Banque de France"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "L'achat temporaire de gilts annoncé le 28 septembre 2022 est britannique. Il vise un marché qui ne fonctionne plus de façon ordonnée. Ce n'est ni un défaut, ni l'effacement de titres déjà détenus par la Banque de France.",
    ],
    argumentaireCourt:
      "« Brûler la dette de la Banque de France ne coûterait rien » est trop catégorique. Au 30 juin 2026, ce stock est de 488 milliards d'euros. 58,4 % des titres de long terme des administrations publiques sont détenus hors de France.",
    reviewed: "2026-11-08",
    summary: [
      "En juin 2026, Jean-Luc Mélenchon dit qu'il suffit de prendre la part qu'il situe à la Banque de France, de « les foutre au feu », et que personne ne s'apercevra que ça a disparu. Il parle de 18 %. Il dit ensuite que l'opération ne coûterait rien à personne et ne serait qu'un jeu d'écriture. Le 23 août 2026, il demande à la BCE de mettre au congélateur les dettes des États, en commençant par celles de la période Covid.",
      "La Banque de France, le 12 septembre 2026, publie un stock de dette publique détenu au titre de ses programmes d'achats : 546 milliards d'euros au 31 décembre 2025, 488 milliards au 30 juin 2026, en coût amorti. La baisse vient des titres arrivés à échéance. La page ne publie pas 18 %. Au 30 juin 2026, 58,4 % des titres de dette de long terme des administrations publiques sont détenus par des non-résidents. Cette part est hors de l'opération décrite.",
      "L'article 123 interdit à la Banque de France le crédit à l'État et l'achat direct de sa dette. Il n'écrit pas l'annulation de titres déjà au bilan. Le résultat de la Banque change déjà ce qui est versé à l'État : −7,7 milliards d'euros en 2024, +8,1 milliards en 2025, dont 7,7 servent à apurer la perte reportée. La fiche ne calcule pas le coût d'un effacement.",
    ],
    figures: [
      { value: "488 Md€", label: "Stock Banque de France", detail: "Dette publique des programmes d'achats, au 30 juin 2026, en coût amorti. 546 Md€ au 31 décembre 2025. Pas un pourcentage." },
      { value: "58,4 %", label: "Non-résidents", detail: "Part des titres de dette de long terme des administrations publiques, au 30 juin 2026. Autre objet que les 488 Md€." },
      { value: "−7,7 Md€", label: "Résultat net, 2024", detail: "Résultat net de la Banque de France. Ce n'est pas le coût d'une annulation de titres." },
      { value: "+8,1 Md€", label: "Résultat net, 2025", detail: "Après impôt. 7,7 Md€ de ce résultat apurent la perte reportée de 2024." },
    ],
    facts: [
      {
        heading: "La phrase vise un stock, pas toute la dette",
        paragraphs: [
          "Public Sénat, le 25 août 2026, rapporte la phrase dite dans une vidéo de juin : prendre les 18 % qu'il situe à la Banque de France pour le compte de la BCE, « les foutre au feu », « il n'y en a plus », et « personne ne s'apercevra jamais que ça a disparu ». Le même article lui attribue la suite : l'opération ne « coûterait rien à personne », elle n'aurait « aucun impact économique et aucun impact financier », ce ne serait qu'un « jeu d'écriture dans le bilan de la banque centrale ». Franceinfo date du 23 août 2026, aux universités d'été de Châteauneuf-sur-Isère, une autre formule : la BCE « peut et doit mettre au congélateur les dettes des États, en commençant par celles de la période Covid ».",
          "Le 12 septembre 2026, la Banque de France précise le stock qu'elle détient au titre du programme d'achats d'actifs et du programme d'achats d'urgence face à la pandémie : 546 milliards d'euros au 31 décembre 2025, 488 milliards au 30 juin 2026, tous deux en coût amorti. La baisse vient seulement de titres arrivés à échéance. Aucune vente de ces titres n'a eu lieu depuis leur achat. Les réinvestissements sont arrêtés depuis juillet 2023 pour le premier programme, et depuis janvier 2025 pour le second. Cette page donne un encours. Elle ne donne pas le 18 % de la phrase.",
          "Au 30 juin 2026, la même institution mesure que les non-résidents détiennent 58,4 % des titres de dette de long terme émis par les administrations publiques. Brûler ou geler le stock de la Banque de France laisserait cette part à payer. Les deux chiffres sont du même jour. Ils ne décrivent pas le même objet, et cette fiche ne divise pas 488 par un autre encours.",
        ],
      },
      {
        heading: "Un jeu d'écriture qui verse déjà à l'État",
        paragraphs: [
          "Le document sur les comptes 2025 indique un résultat net de +8,1 milliards d'euros, contre −7,7 milliards en 2024. Sur le résultat de 2025, 0,4 milliard dote une réserve, et 7,7 milliards apurent la perte reportée de 2024. Depuis 2015, les versements à l'État additionnent 36,8 milliards d'euros, dont 15,5 milliards de dividendes, à côté de l'impôt sur les sociétés et de la restitution d'une surcouverture des retraites. Le même document indique un versement de 2,2 milliards au titre de l'exercice 2025.",
          "Une perte comptable change donc déjà la somme qui peut revenir à l'État. « Personne ne s'apercevra » et « aucun impact » vont plus loin que ce compte. Le document ne chiffre pas, en revanche, la perte qu'écrirait l'effacement des 488 milliards. Cette fiche ne l'invente pas.",
          "Agnès Bénassy-Quéré, seconde sous-gouverneure, écrit le 27 mars 2025 qu'un bilan consolidé de l'État et de la Banque de France ne fait pas figurer les obligations publiques détenues par la banque centrale : elles sont à l'actif de l'une et au passif de l'autre. Elle appelle vain le débat sur leur annulation. Le même texte dit qu'on conclurait faussement, à partir de ce bilan, que la dette publique n'importe plus tant qu'elle est logée à la banque centrale. Promettre de conserver ces titres empêcherait, en cas de poussée inflationniste, de réduire la quantité de monnaie. Les titres détenus par d'autres banques centrales et par le secteur privé restent un passif.",
        ],
      },
      {
        heading: "La porte que le traité ferme est une autre porte",
        paragraphs: [
          "L'article 123 du traité interdit à la Banque centrale européenne et aux banques centrales nationales d'accorder des découverts ou tout autre crédit à l'État, et d'acheter directement auprès de lui ses titres de dette. Cette interdiction vise le financement au moment de l'émission. Elle ne contient pas le mot d'annulation pour des titres déjà achetés sur le marché, après l'émission. La fiche ne transforme pas cet écart en une autorisation, ni en une interdiction écrite.",
          "Le 28 septembre 2022, la Banque d'Angleterre constate une réévaluation importante des actifs, en particulier de la dette publique britannique de long terme. Elle écrit qu'un dysfonctionnement prolongé menacerait la stabilité financière, et elle achète temporairement des titres longs, du 28 septembre au 14 octobre, avec la garantie du Trésor. C'est un autre pays, et une autre opération. Ce n'est pas un défaut. Ce n'est pas non plus la mesure de ce que ferait, en France, l'effacement d'un stock déjà détenu.",
        ],
      },
    ],
    limits: [
      "18 % est le chiffre de la phrase rapportée. La note du 12 septembre 2026 publie 488 milliards d'euros en coût amorti. Elle ne publie pas cette part. 2 921 milliards, dette négociable de l'État au 31 octobre 2026, et 2 851 milliards, encours brut des titres de l'État au 30 juin 2026, sont d'autres périmètres. La fiche ne calcule aucun pourcentage à partir de ces encours.",
      "58,4 % portent sur les titres de dette de long terme des administrations publiques. 488 milliards portent sur la dette publique détenue dans deux programmes d'achats. Les deux ne s'additionnent pas, et le complément résident n'est pas réparti ici entre assureurs, banques et Banque de France.",
      "−7,7 milliards et +8,1 milliards sont les résultats nets de 2024 et de 2025. 2,2 milliards sont le versement indiqué au titre de l'exercice 2025. Aucun de ces montants n'est le coût d'un effacement qui n'a pas eu lieu.",
      "L'article 123 n'écrit pas le mot annulation. La fiche ne dit pas qu'un effacement serait juridiquement impossible, ni qu'il serait autorisé.",
      "Le congélateur du 23 août et le feu de juin sont deux formules. La fiche ne choisit pas laquelle est le programme. Elle dit ce que les comptes publiés mesurent déjà.",
    ],
    sources: [
      {
        title: "Dette publique : la piste d'une annulation partielle",
        publisher: "Public Sénat",
        url: "https://www.publicsenat.fr/actualites/politique/dette-publique-la-piste-dune-annulation-partielle-defendue-par-jean-luc-melenchon-se-heurte-a-de-nombreuses-difficultes",
        date: "25 août 2026",
        note: "Reprend la phrase de juin sur les 18 %, « les foutre au feu » et « personne ne s'apercevra », puis « ne coûterait rien à personne » et « jeu d'écriture ».",
      },
      {
        title: "Cinq questions sur la proposition de geler une partie de la dette française",
        publisher: "Franceinfo",
        url: "https://www.franceinfo.fr/economie/crise/crise-de-la-dette/cinq-questions-sur-la-proposition-de-jean-luc-melenchon-de-geler-une-partie-de-la-dette-francaise_8160833.html",
        date: "27 août 2026",
        note: "Le 23 août 2026, à Châteauneuf-sur-Isère : mettre au congélateur les dettes des États, en commençant par la période Covid.",
      },
      {
        title: "Précisions sur le programme de détention de la dette publique",
        publisher: "Banque de France",
        url: "https://www.banque-france.fr/en/node/1924173",
        date: "12 septembre 2026",
        note: "546 Md€ au 31 décembre 2025, 488 Md€ au 30 juin 2026, en coût amorti. Baisse par échéances. Aucune vente.",
      },
      {
        title: "Émission et détention de titres français, deuxième trimestre 2026",
        publisher: "Banque de France",
        url: "https://www.banque-france.fr/fr/statistiques/credit/emission-et-detention-de-titres-francais-2026-q2",
        date: "13 octobre 2026",
        note: "Au 30 juin 2026, 58,4 % des titres de dette de long terme des administrations publiques sont détenus par des non-résidents.",
      },
      {
        title: "Comprendre les comptes annuels et les équilibres financiers 2025",
        publisher: "Banque de France",
        url: "https://www.banque-france.fr/system/files/2026-03/Comprendre-les-comptes-2025.pdf",
        date: "Mars 2026",
        note: "Résultat net −7,7 Md€ en 2024 et +8,1 Md€ en 2025. 7,7 Md€ apurent la perte reportée. 36,8 Md€ versés à l'État depuis 2015, dont 15,5 Md€ de dividendes. 2,2 Md€ au titre de 2025.",
      },
      {
        title: "Comptes des banques centrales : le corollaire du succès",
        publisher: "Agnès Bénassy-Quéré, Banque de France",
        url: "https://www.banque-france.fr/fr/interventions-gouverneur/comptes-des-banques-centrales-le-corollaire-du-succes",
        date: "27 mars 2025",
        note: "Le bilan consolidé ne fait pas figurer les obligations publiques détenues par la banque centrale. Les autres détenteurs restent un passif. Conclure que cette dette n'importe plus serait faux, écrit-elle.",
      },
      {
        title: "Article 123",
        publisher: "Traité sur le fonctionnement de l'Union européenne",
        url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A12016E123",
        date: "Version consolidée",
        note: "Interdiction des découverts et de l'achat direct. Le mot annulation de titres déjà détenus n'y figure pas.",
      },
      {
        title: "Bank of England announces gilt market operation",
        publisher: "Banque d'Angleterre",
        url: "https://www.bankofengland.co.uk/news/2022/september/bank-of-england-announces-gilt-market-operation",
        date: "28 septembre 2022",
        note: "Achats temporaires de gilts longs du 28 septembre au 14 octobre 2022, garantis par le Trésor, pour rétablir un marché ordonné. Épisode britannique.",
      },
    ],
    argumentaire:
      "« Brûler la dette de la Banque de France ne coûterait rien, et personne ne s'en apercevrait » est trop catégorique. En juin 2026, Jean-Luc Mélenchon parle de prendre les 18 % qu'il situe à la Banque de France, de les brûler, et dit que personne ne s'en apercevrait. Il ajoute que ce serait un jeu d'écriture, sans impact. Le 23 août, il parle de congélateur, à partir des dettes de la période Covid. La Banque de France publie, au 30 juin 2026, 488 milliards d'euros de dette publique dans ses programmes d'achats, en coût amorti, et 58,4 % de titres de long terme des administrations publiques détenus hors de France. L'article 123 ferme le crédit et l'achat direct. Il n'écrit pas l'annulation de titres déjà au bilan. Le résultat net, −7,7 milliards en 2024 et +8,1 milliards en 2025, change déjà ce qui est versé à l'État. La fiche ne chiffre pas l'effacement, et elle ne confirme pas le 18 %. Sources : Public Sénat, Franceinfo, Banque de France, article 123.",
  },
  {
    slug: "depense-revient-forcement",
    title: "L'argent dépensé en France revient forcément dans l'économie française",
    themes: ["economie"],
    tags: ["importations", "consommation"],
    verdict: "partiellement-faux",
    solidity: 2,
    international: [
      "Les parts par pays décrivent l'origine de la valeur ajoutée étrangère incorporée dans la demande française. Ce ne sont pas les dettes, ni les budgets, de l'Allemagne, des États-Unis ou de la Chine.",
    ],
    argumentaireCourt:
      "Partiellement faux. En 2015, 18,7 % de la consommation des ménages est importée, 64,1 % pour les biens manufacturés. En 2019, 22 % de la demande finale est étrangère.",
    reviewed: "2026-11-08",
    summary: [
      "La phrase dit qu'une dépense faite en France revient forcément dans l'économie française. L'Insee mesure autre chose : la part de la dépense qui est de la valeur ajoutée produite en France, et la part qui est importée. Le retour n'est pas une série. La fuite, elle, dépend du produit.",
      "En 2015, 18,7 % de la consommation des ménages est importée. C'est 64,1 % pour les biens manufacturés, 9,4 % pour les services, 6,7 % pour l'administration publique, l'enseignement, la santé et l'action sociale.",
      "En 2019, autre objet, 78 % de la demande intérieure finale est de la valeur ajoutée française, et 22 % de la valeur ajoutée étrangère. Dans ce contenu importé, l'Allemagne pèse 12,0 %, les États-Unis 11,8 %, la Chine 7,3 %. Ces parts ne sont pas des parts de toute la dépense.",
    ],
    figures: [
      { value: "18,7 %", label: "Consommation importée", detail: "Part importée de la consommation des ménages en 2015. Valeur ajoutée française : 81,3 %." },
      { value: "64,1 %", label: "Biens manufacturés", detail: "Contenu importé de ce poste, ménages, 2015. Made in France de ce poste : 35,9 %." },
      { value: "9,4 %", label: "Services", detail: "Contenu importé des services dans la consommation des ménages, 2015. Administration, enseignement, santé : 6,7 %." },
      { value: "22 %", label: "Demande finale, 2019", detail: "Valeur ajoutée étrangère dans la demande intérieure finale. Autre année, autre objet que les 18,7 %." },
    ],
    facts: [
      {
        heading: "Ce que les ménages consomment, en 2015",
        paragraphs: [
          "L'Insee Première n° 1756, paru le 5 juin 2019, décompose la consommation des ménages de 2015. Le made in France, au sens de la valeur ajoutée produite en France, en représente 81,3 %. Le contenu importé est de 18,7 %, dont 8,7 % directement et 9,9 % à travers des consommations intermédiaires. Le total de cette consommation est de 1 593 617 millions d'euros.",
          "Le même tableau sépare les produits. Les biens manufacturés sont importés à 64,1 %, les biens fabriqués à 85,7 %. Les services le sont à 9,4 %. L'administration publique, l'enseignement, la santé humaine et l'action sociale le sont à 6,7 %. Une dépense qui achète un bien manufacturé et une dépense de service public ne laissent pas la même part en France. « Forcément » efface cette différence.",
        ],
      },
      {
        heading: "La demande finale, en 2019, est un autre compte",
        paragraphs: [
          "L'Insee Analyses n° 89, paru le 30 octobre 2023, mesure le made in France de la demande intérieure finale, pas de la seule consommation des ménages. En 2019, cette demande est faite à 78 % de valeur ajoutée française et à 22 % de valeur ajoutée étrangère. En 1965, la part française était de 89 %. Pour les biens manufacturés, le texte donne 38 % de made in France. Il donne 50 % pour l'énergie, 58 % pour les biens agricoles, environ 80 % pour les services marchands et 96 % pour la construction.",
          "Ces pourcentages ne se moyennent pas avec ceux de 2015. 22 % n'est pas une mise à jour de 18,7 %. 96 % de valeur ajoutée française dans la construction de 2019 n'est pas le contenu importé d'un poste de la consommation des ménages.",
        ],
      },
      {
        heading: "États-Unis et Chine sont dans la part importée, pas dans toute la dépense",
        paragraphs: [
          "Dans l'étude de 2019, la structure du contenu importé de la demande intérieure finale place l'Allemagne à 12,0 %, les États-Unis à 11,8 % et la Chine à 7,3 %. L'Italie est à 6,7 % et l'Espagne à 6,4 %. Ce sont des parts du contenu importé. Comme ce contenu est 22 % de la demande finale, ces pays ne sont pas 12 %, 11,8 % ou 7,3 % de toute la dépense. La fiche ne fait pas cette multiplication : l'Insee ne la publie pas dans le passage lu.",
          "L'étude de 2015, sur la seule consommation des ménages, a sa propre répartition du contenu importé : Allemagne 13,0 %, États-Unis 8,0 %, Chine 7,7 %. Même lecture : une part de ce qui est importé, pas une part de toute la consommation. Les deux lignes ne se remplacent pas.",
          "Aucune de ces publications ne dit qu'un euro dépensé rapporte un euro, ni qu'il rapporte zéro. Elles disent où se situe la valeur ajoutée. Le retour, au sens d'un gain futur certain, n'y est pas mesuré.",
        ],
      },
    ],
    limits: [
      "2015 et 2019 ne sont pas une année 2026. La fiche n'actualise pas ces parts.",
      "18,7 %, 64,1 %, 9,4 % et 6,7 % décrivent la consommation des ménages en 2015. 22 %, 38 %, 80 % et 96 % décrivent la demande intérieure finale en 2019. Les deux objets restent séparés.",
      "12,0 %, 11,8 % et 7,3 % sont des parts du contenu importé de 2019. 13,0 %, 8,0 % et 7,7 % sont des parts du contenu importé de la consommation des ménages en 2015. Aucune n'est une part de toute la dépense française.",
      "Une fuite mesurée n'est pas un retour nul. La fiche ne publie pas de multiplicateur, et elle ne dit pas qu'une dépense de service public ou de construction sort comme une dépense de biens manufacturés.",
      "« Forcément » est une prévision. Ces tableaux mesurent des parts passées. Ils ne disent pas ce que rapporterait une dépense qui n'a pas encore eu lieu.",
    ],
    chart: {
      title: "Part importée de la consommation des ménages, 2015",
      unit: "%",
      note: "Insee Première n° 1756. Consommation des ménages, année 2015. Ce graphique ne contient pas la demande intérieure finale de 2019.",
      data: [
        { label: "Ensemble", value: 18.7 },
        { label: "Manufacturés", value: 64.1 },
        { label: "Services", value: 9.4 },
        { label: "Adm., santé", value: 6.7 },
      ],
    },
    sources: [
      {
        title: "Le made in France de la consommation des ménages",
        publisher: "Insee Première n° 1756",
        url: "https://www.insee.fr/fr/statistiques/4166056",
        date: "Paru le 5 juin 2019",
        note: "Année 2015. Ensemble importé 18,7 %. Biens manufacturés 64,1 %. Services 9,4 %. Administration, enseignement, santé et action sociale 6,7 %. Origine du contenu importé : Allemagne 13,0 %, États-Unis 8,0 %, Chine 7,7 %.",
      },
      {
        title: "Produire en France plutôt qu'à l'étranger, quelles conséquences ?",
        publisher: "Insee Analyses n° 89",
        url: "https://www.insee.fr/fr/statistiques/7702892",
        date: "Paru le 30 octobre 2023",
        note: "Demande intérieure finale, 2019 : 78 % de valeur ajoutée française, 22 % de valeur ajoutée étrangère. Biens manufacturés 38 %. Construction 96 %. Dans le contenu importé : Allemagne 12,0 %, États-Unis 11,8 %, Chine 7,3 %.",
      },
    ],
    argumentaire:
      "« L'argent dépensé en France revient forcément dans l'économie française » est partiellement faux. En 2015, l'Insee mesure que 18,7 % de la consommation des ménages est importée, 64,1 % quand il s'agit de biens manufacturés, 9,4 % pour les services et 6,7 % pour l'administration, l'enseignement et la santé. En 2019, autre objet, 22 % de la demande intérieure finale est de la valeur ajoutée étrangère. Dans ce contenu importé, l'Allemagne pèse 12,0 %, les États-Unis 11,8 % et la Chine 7,3 %. Ces parts ne sont pas celles de toute la dépense, et elles ne disent pas qu'un euro rapporte zéro. Elles disent que le retour capté en France dépend de ce qui est acheté. « Forcément » va plus loin que les deux tableaux. Sources : Insee Première n° 1756, Insee Analyses n° 89.",
  },
  {
    slug: "retraite-cotise-pour-soi",
    title: "La retraite actuelle, c'est cotiser pour sa propre retraite plus tard",
    themes: ["travail", "economie"],
    tags: ["retraite", "répartition", "capitalisation"],
    verdict: "faux",
    solidity: 2,
    international: [
      "La définition citée est celle des régimes obligatoires français. Elle ne décrit pas les fonds de pension d'autres pays.",
    ],
    argumentaireCourt:
      "« Cotiser pour sa retraite plus tard » décrit la capitalisation. En répartition, les cotisations de l'année paient les pensions de l'année. Le plan d'épargne retraite, à côté, est un produit pour soi.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase décrit un pot personnel : on cotise aujourd'hui pour toucher plus tard son propre capital. C'est le mécanisme de la capitalisation.",
      "L'étude d'impact du 24 janvier 2020 écrit que la quasi-totalité des régimes obligatoires, de base ou complémentaires, fonctionne par répartition : les cotisations versées par les actifs sont immédiatement utilisées pour payer les pensions des retraités. L'accord Agirc-Arrco du 17 novembre 2017 le dit pour le complémentaire : les cotisations des actifs financent chaque année le service des pensions.",
      "Le plan d'épargne retraite est un autre produit, nommé à part dans le code. Le Journal du Dimanche rapporte que Claire Lejeune, députée, a appelé ce plan « une forme de capitalisation déguisée » et a proposé de le supprimer. La fiche n'a pas trouvé de transcription qui attribue la phrase du titre à un député nommé.",
    ],
    figures: [
      { value: "Répartition", label: "Le régime obligatoire", detail: "Les cotisations de l'année paient les pensions de l'année. Étude d'impact du 24 janvier 2020." },
      { value: "Chaque année", label: "Agirc-Arrco", detail: "Les cotisations des actifs financent le service des pensions des retraités. Accord du 17 novembre 2017." },
      { value: "Réserves", label: "Ce que l'accord ajoute", detail: "Agirc-Arrco constitue aussi des réserves. La répartition n'est pas un compte à zéro chaque soir." },
      { value: "PER", label: "Le produit à côté", detail: "Le code distingue les pensions des régimes et les prestations issues d'un plan d'épargne retraite." },
    ],
    facts: [
      {
        heading: "Payer les retraités d'aujourd'hui",
        paragraphs: [
          "L'étude d'impact du projet de loi organique sur le système universel de retraite, datée du 24 janvier 2020, décrit le modèle : les cotisations versées par les actifs au titre de l'assurance vieillesse sont immédiatement utilisées pour payer les pensions des retraités. Le même texte cite l'article L.111-2-1 du code de la sécurité sociale, qui réaffirmait le choix de la retraite par répartition. L'avis du Conseil d'État du même jour écrit que le système est fondé depuis 1945 sur la répartition, les cotisations et taxes d'une année finançant les prestations.",
          "L'accord national interprofessionnel du 17 novembre 2017, pour l'Agirc-Arrco, écrit que le régime fonctionne par répartition et par points, et que les cotisations des actifs financent chaque année le service des pensions des retraités. Elles servent aussi à constituer des réserves. La pension d'une personne dépend de ses revenus passés. L'argent qui la paie, l'année du versement, est celui des cotisants de cette année.",
        ],
      },
      {
        heading: "Le produit pour soi existe, et il porte un autre nom",
        paragraphs: [
          "L'article L.131-2 du code de la sécurité sociale nomme à part les prestations issues d'un plan d'épargne retraite. Ce produit est celui où l'épargne est constituée pour plus tard. Le dire du régime obligatoire mélange les deux.",
          "Le Journal du Dimanche rapporte les mots de Claire Lejeune pendant l'examen du projet de loi de finances pour 2026 : le plan d'épargne retraite serait « une forme de capitalisation déguisée ». Elle en propose la suppression. Ce texte publié refuse le mécanisme que la phrase du titre décrit. La fiche ne nomme pas l'auteur de cette phrase : aucune transcription lue ne le fait.",
        ],
      },
    ],
    limits: [
      "La pension est calculée à partir des revenus d'activité passés. Ce calcul n'est pas un compte d'épargne ouvert au nom du cotisant.",
      "Les réserves de l'Agirc-Arrco sont une encaisse du régime, pas le capital retraite de chaque assuré.",
      "L'article L.111-2-1 est cité ici par l'étude d'impact du 24 janvier 2020. La fiche ne recolle pas une version du code postérieure à cette date.",
      "Dire qu'un groupe politique est « contre » n'est pas le verdict. Le verdict porte sur la phrase qui décrit le régime obligatoire.",
    ],
    lectures: [
      {
        label: "Ce que dit la phrase",
        paragraphs: [
          "On cotise maintenant pour retrouver plus tard son argent. C'est le récit d'un capital constitué pour soi. Il correspond au plan d'épargne retraite, pas au régime qui paie les pensions obligatoires.",
          "Cette lecture est souvent tenue parce que le montant de la pension dépend des salaires passés. Le lien avec sa propre carrière est réel. Il ne dit pas qui verse l'euro de la pension, l'année où elle est payée.",
        ],
      },
      {
        label: "Ce que disent les régimes obligatoires",
        paragraphs: [
          "L'étude d'impact et l'accord Agirc-Arrco disent que les cotisations de l'année financent les pensions de l'année. C'est la répartition. Les publications lues vont dans ce sens pour les régimes obligatoires.",
          "Le texte rapporté de Claire Lejeune refuse, pour le plan d'épargne, ce qu'elle appelle une capitalisation déguisée. La phrase du titre décrit donc le produit qu'une députée du même groupe dit vouloir supprimer, et non le régime de base.",
        ],
      },
    ],
    sources: [
      {
        title: "Étude d'impact du projet de loi organique relatif au système universel de retraite",
        publisher: "Gouvernement, Légifrance",
        url: "https://www.legifrance.gouv.fr/contenu/Media/Files/autour-de-la-loi/legislatif-et-reglementaire/etudes-d-impact-des-lois/ei_art_39_2020/ei_ssax1936435l_ssax1936438l_cm_24.01.2020.pdf",
        date: "24 janvier 2020",
        note: "Les cotisations des actifs sont immédiatement utilisées pour payer les pensions. Citation de l'article L.111-2-1.",
      },
      {
        title: "Avis sur le projet de loi organique relatif au système universel de retraite",
        publisher: "Conseil d'État",
        url: "https://www.legifrance.gouv.fr/contenu/Media/Files/autour-de-la-loi/legislatif-et-reglementaire/avis-du-ce/2020/avis_ce_ssax1936438l_ssax1936435l_cm_24.01.2020.pdf",
        date: "24 janvier 2020",
        note: "Depuis 1945, répartition : les cotisations et taxes d'une année financent les prestations.",
      },
      {
        title: "Accord national interprofessionnel Agirc-Arrco du 17 novembre 2017",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000036731682",
        date: "17 novembre 2017",
        note: "Répartition et points. Les cotisations des actifs financent chaque année les pensions. Des réserves sont aussi constituées.",
      },
      {
        title: "Article L.131-2 du code de la sécurité sociale",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006073189/LEGISCTA000006156009/2026-03-06/",
        date: "Section consultée au 6 mars 2026",
        note: "Les prestations issues d'un plan d'épargne retraite sont nommées à part des pensions de retraite.",
      },
      {
        title: "Claire Lejeune propose de supprimer les plans épargne retraite",
        publisher: "Le Journal du Dimanche",
        url: "https://www.lejdd.fr/politique/une-forme-de-capitalisation-deguisee-une-deputee-lfi-propose-de-supprimer-les-plans-epargne-retraite-163230",
        date: "Examen du projet de loi de finances pour 2026",
        note: "Claire Lejeune : « une forme de capitalisation déguisée ». Proposition de suppression du plan d'épargne retraite.",
      },
    ],
    argumentaire:
      "« La retraite actuelle, c'est cotiser pour sa propre retraite plus tard » est faux pour les régimes obligatoires. L'étude d'impact du 24 janvier 2020 et l'accord Agirc-Arrco disent que les cotisations de l'année paient les pensions de l'année. C'est la répartition. Le plan d'épargne retraite est un autre produit, et Claire Lejeune, dans un article du Journal du Dimanche, l'appelle une capitalisation déguisée qu'elle propose de supprimer. La fiche ne met pas de nom sur l'auteur de la phrase du titre. Sources : étude d'impact, Conseil d'État, Agirc-Arrco, code de la sécurité sociale, Journal du Dimanche.",
  },
  {
    slug: "priorite-nationale-raciste",
    title: "La priorité nationale, c'est raciste",
    themes: ["societe"],
    tags: ["nationalité", "discrimination", "fonction publique"],
    verdict: "trop-categorique",
    solidity: 4,
    international: [
      "Le 5 CFR 338.101 est une règle fédérale des États-Unis. Elle ne dit pas ce que fait chaque pays, et elle n'est pas une loi française.",
    ],
    argumentaireCourt:
      "« La priorité nationale, c'est raciste » est trop catégorique. Le code pénal liste la nation et une prétendue race à part. Des emplois de souveraineté sont réservés aux Français. Aux États-Unis, le service fédéral exige la citoyenneté.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase fait d'une préférence par nationalité un racisme. Le code pénal ne les confond pas dans le même mot.",
      "L'article 225-1 liste, parmi les critères d'une discrimination, l'appartenance ou la non-appartenance, vraie ou supposée, à une ethnie, une nation, une prétendue race ou une religion. La nation et la prétendue race sont écrites l'une à côté de l'autre.",
      "En France, devenir fonctionnaire suppose d'être français ou européen, et les emplois de souveraineté sont réservés aux Français. Aux États-Unis, l'examen compétitif fédéral est réservé au citoyen ou à celui qui doit une allégeance permanente, sauf cas rares. Ces règles ne sont pas un décompte de « tous les pays ».",
    ],
    figures: [
      { value: "Nation", label: "Un critère du code", detail: "Article 225-1 : ethnie, nation, prétendue race ou religion. Ce sont des mots distincts dans la même liste." },
      { value: "Français", label: "Emplois de souveraineté", detail: "Service-public : ouverts aux seuls Français. Le reste de la fonction publique de titulaire est ouvert aux Européens." },
      { value: "Citoyen", label: "États-Unis, fédéral", detail: "5 CFR 338.101 : l'examen compétitif est réservé au citoyen, ou à une allégeance permanente. Cas rares à part. Règle étrangère." },
      { value: "Pas tous", label: "Ce qui n'est pas écrit", detail: "Aucun des textes lus ne compte les pays qui réserveraient l'emploi, le logement et les aides à leurs nationaux." },
    ],
    facts: [
      {
        heading: "Le code sépare les mots",
        paragraphs: [
          "L'article 225-1 du code pénal, en vigueur depuis le 1er septembre 2022, définit une discrimination comme une distinction fondée sur une liste. Pour l'ethnie, la nation, une prétendue race ou une religion, il vise l'appartenance ou la non-appartenance, vraie ou supposée. Mettre « nation » et « prétendue race » dans la même énumération ne les déclare pas synonymes.",
          "La phrase « c'est raciste » prend un mot que le code réserve à la prétendue race, et l'étend à toute préférence par nationalité. Le texte lu ne fait pas cette extension.",
        ],
      },
      {
        heading: "Des emplois déjà réservés, en France et aux États-Unis",
        paragraphs: [
          "Service-public écrit que, pour être fonctionnaire, il faut être français ou européen, ou ressortissant d'Andorre. Les emplois de souveraineté ne sont accessibles qu'aux Français. L'article 45 du traité assure la libre circulation des travailleurs entre États membres, et son paragraphe 4 écarte les emplois dans l'administration publique. La fiche de la fonction publique rappelle que la Cour ne ferme aux autres Européens que les emplois qui participent vraiment à la puissance publique.",
          "Le 5 CFR 338.101, aux États-Unis, n'admet à l'examen compétitif fédéral qu'un citoyen, ou une personne qui doit une allégeance permanente aux États-Unis. Un non-citoyen peut être nommé dans des cas rares. C'est une condition de citoyenneté dans un pays étranger. Ce n'est pas la preuve qu'une priorité nationale générale, sur le logement ou les aides, serait licite en France, ni qu'elle serait raciste.",
        ],
      },
    ],
    limits: [
      "« Priorité nationale », dans le débat français, vise souvent l'emploi privé, le logement et les prestations, pas seulement les emplois de souveraineté. Ces textes ne disent pas que cette version large est déjà la loi.",
      "Une distinction par la nation peut être une discrimination au sens de l'article 225-1, dans les situations que le code énumère. La fiche ne dit pas que toute condition de nationalité est hors du délit.",
      "Le règlement américain et la fonction publique française ne s'additionnent pas en un nombre de pays.",
      "« Raciste » comme injure ou comme jugement moral n'est pas tranché par ces articles. Le badge le dit.",
    ],
    lectures: [
      {
        label: "La lecture qui dit : c'est raciste",
        paragraphs: [
          "Elle part de l'article 225-1. Réserver un bien, un service ou un emploi selon la nation est une distinction que le code place dans la même liste que l'ethnie et la prétendue race. Pour cette lecture, appeler cela une simple règle de citoyenneté est une manière de ne pas nommer la discrimination.",
          "Elle ajoute que les emplois de souveraineté sont une exception étroite, écrite pour la puissance publique, et que la phrase politique « priorité nationale » va bien au-delà : logement, travail privé, aides. Cette extension n'est pas mesurée ici. Elle est l'argument de la lecture.",
        ],
      },
      {
        label: "La lecture qui dit : c'est une règle de citoyenneté",
        paragraphs: [
          "Elle part des textes qui réservent déjà des fonctions aux nationaux : emplois de souveraineté en France, examen compétitif fédéral aux États-Unis. Pour elle, attacher certains droits à la nationalité est le fonctionnement ordinaire d'un État, et le code a précisément écrit « nation » à côté de « prétendue race » pour ne pas les confondre.",
          "Elle ne dit pas que toute préférence, dans le logement ou les aides, serait permise. Elle dit que le mot « raciste » dépasse ce que ces règles écrivent.",
        ],
      },
    ],
    sources: [
      {
        title: "Article 225-1 du code pénal",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045391831",
        date: "En vigueur depuis le 1er septembre 2022",
        note: "Ethnie, nation, prétendue race ou religion : critères distincts d'une même liste.",
      },
      {
        title: "Conditions d'accès à la fonction publique",
        publisher: "Service-public",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F13272",
        date: "Page des conditions de nationalité",
        note: "Français ou européen pour être fonctionnaire. Emplois de souveraineté réservés aux Français.",
      },
      {
        title: "Article 45",
        publisher: "Traité sur le fonctionnement de l'Union européenne",
        url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A12016E045",
        date: "Version consolidée",
        note: "Libre circulation des travailleurs. Le paragraphe 4 écarte les emplois dans l'administration publique.",
      },
      {
        title: "5 CFR 338.101, Citizenship",
        publisher: "Code of Federal Regulations, États-Unis",
        url: "https://www.ecfr.gov/current/title-5/chapter-I/subchapter-B/part-338/subpart-A/section-338.101",
        date: "Texte en vigueur consulté",
        note: "Examen et nomination dans le service compétitif fédéral : citoyenneté ou allégeance permanente. Exception rare. Règle étrangère.",
      },
    ],
    argumentaire:
      "« La priorité nationale, c'est raciste » est trop catégorique. L'article 225-1 liste la nation et une prétendue race comme critères distincts. La France réserve les emplois de souveraineté aux Français, et ouvre le reste de la fonction publique de titulaire aux Européens. Aux États-Unis, le service compétitif fédéral exige la citoyenneté, sauf cas rares. Aucun de ces textes ne compte « énormément de pays », et aucun ne transforme toute condition de nationalité en racisme, ni n'autorise une préférence générale sur le logement et les aides. Sources : code pénal, service-public, article 45, règlement fédéral américain.",
  },
  {
    slug: "accueillir-misere-du-monde",
    title: "La France doit accueillir toute la misère du monde",
    themes: ["societe", "immigration"],
    tags: ["asile", "Rocard"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "HCR / Convention de 1951 : protection des réfugiés selon des critères. Aucun traité n'oblige un État à accueillir « toute la misère du monde » ; les flux OCDE distinguent asile, famille et travail.",
    ],
    argumentaireCourt:
      "« La France doit accueillir toute la misère du monde » est un choix. Le 3 décembre 1989, Michel Rocard dit l'inverse : « Nous ne pouvons pas héberger toute la misère du monde. » Aucun compte ne tranche le devoir.",
    reviewed: "2026-11-15",
    summary: [
      "« Doit » est un choix. Aucune série ne dit quelle part de la misère du monde un pays a l'obligation d'accueillir.",
      "Le 3 décembre 1989, dans 7 sur 7, l'INA retient cette phrase de Michel Rocard : « Nous ne pouvons pas héberger toute la misère du monde. » Le même jour, il dit que la France doit rester une terre d'asile politique.",
      "Le 4 juillet 1993, toujours selon l'INA, il ajoute un complément qui n'était pas la phrase de 1989 : la France ne peut pas accueillir toute la misère du monde, et la part qu'elle en a, elle prend la responsabilité de la traiter le mieux possible.",
    ],
    figures: [
      { value: "1989", label: "La phrase filmée", detail: "3 décembre, 7 sur 7. « Nous ne pouvons pas héberger toute la misère du monde. »" },
      { value: "Asile", label: "La suite du même jour", detail: "L'INA retient aussi : la France doit rester une terre d'asile politique." },
      { value: "1993", label: "Le complément", detail: "4 juillet. Il demande d'ajouter la part que la France traite. Ce n'est pas la phrase de 1989." },
      { value: "Un choix", label: "Ce qui n'est pas mesuré", detail: "Aucun indicateur ne dit si accueillir tout le monde est un devoir." },
    ],
    facts: [
      {
        heading: "Deux dates, deux phrases",
        paragraphs: [
          "L'INA archive le 3 décembre 1989. Michel Rocard, alors Premier ministre, dit face à Anne Sinclair : « Nous ne pouvons pas héberger toute la misère du monde. » L'extrait du soir retient aussi : « La France doit rester une terre d'asile politique. » La formule qui circule souvent, « ne peut pas accueillir toute la misère du monde, mais elle doit en prendre sa part », n'est pas cette prise de 1989.",
          "Le 4 juillet 1993, l'INA le montre en train d'ajouter le complément : il maintient que la France ne peut pas accueillir toute la misère du monde, et la part qu'elle en a, elle prend la responsabilité de la traiter le mieux possible. Il ajoute que ce n'est pas une raison pour que la France se charge de toutes les xénophobies du monde. Le complément est de lui, quatre ans plus tard.",
        ],
      },
      {
        heading: "Le devoir, lui, n'a pas de série",
        paragraphs: [
          "La phrase du titre dit « doit accueillir toute ». Les archives disent, en 1989, « ne pouvons pas héberger toute », et, en 1993, une part à traiter. Aucun de ces propos n'est un quota, ni un recensement.",
          "Le droit d'asile est une autre phrase : il protège des personnes au titre d'une persécution, pas « toute la misère ». Cette fiche ne l'ouvre pas, et elle ne le remplace pas par un oui ou par un non.",
        ],
      },
    ],
    limits: [
      "Les chiffres d'étrangers ou de personnes refoulées que Rocard prononce en 1989 sont les siens, ce jour-là. La fiche ne les reprend pas comme la population d'aujourd'hui.",
      "« Héberger » en 1989 et « accueillir » en 1993 ne sont pas le même verbe. La fiche ne les fond pas.",
      "Dire ce que la France devrait faire reste un choix. Le badge ne le transforme pas en fait.",
    ],
    lectures: [
      {
        label: "La lecture du devoir",
        paragraphs: [
          "Elle retient la terre d'asile dite le même jour, et le complément de 1993 sur la part à traiter le mieux possible. Pour elle, la phrase coupée en 1989 a servi à refuser l'accueil, alors que l'auteur a ensuite demandé qu'on entende la responsabilité envers la part déjà là.",
          "Elle fait du « doit accueillir » un choix politique de protection. Aucune des archives citées ne le mesure.",
        ],
      },
      {
        label: "La lecture de la limite",
        paragraphs: [
          "Elle retient la phrase filmée le 3 décembre 1989, sans le complément écrit quatre ans plus tard : nous ne pouvons pas héberger toute la misère du monde. Pour elle, le titre dit l'inverse de ce qui a été prononcé ce jour-là.",
          "Elle ne transforme pas cette phrase en une capacité d'accueil chiffrée. L'INA ne publie pas ce chiffre.",
        ],
      },
    ],
    sources: [
      {
        title: "Convention de 1951 relative au statut des réfugiés",
        publisher: "HCR",
        url: "https://www.unhcr.org/about-unhcr/who-we-are/1951-refugee-convention",
        date: "Cadre",
      },
      {
        title: "Michel Rocard : « Nous ne pouvons pas héberger toute la misère du monde »",
        publisher: "INA",
        url: "https://www.ina.fr/ina-eclaire-actu/video/i23268763/michel-rocard-nous-ne-pouvons-pas-heberger-toute-la-misere-du-monde",
        date: "7 sur 7, 3 décembre 1989",
        note: "Phrase filmée. Terre d'asile politique rappelée dans la notice.",
      },
      {
        title: "« Toute la misère du monde » : l'histoire de la petite phrase",
        publisher: "INA",
        url: "https://www.ina.fr/ina-eclaire-actu/toute-la-misere-du-monde-histoire-politique-michel-rocard",
        date: "3 décembre 1989 et 4 juillet 1993",
        note: "Le complément sur la part à traiter est ajouté par lui le 4 juillet 1993.",
      },
    ],
    argumentaire:
      "« La France doit accueillir toute la misère du monde » est un choix, pas une mesure. Le 3 décembre 1989, l'INA retient Michel Rocard : « Nous ne pouvons pas héberger toute la misère du monde. » Le 4 juillet 1993, il ajoute que la part qu'elle en a, elle la traite le mieux possible. Les deux phrases ne sont pas le même jour, et aucune n'est un quota. Le devoir d'accueillir tout le monde n'est pas tranché par ces archives. Source : INA.",
  },
  {
    slug: "en-finir-avec-la-croissance",
    title: "Il faut en finir avec la croissance",
    themes: ["economie", "environnement"],
    tags: ["PIB", "croissance"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Banque mondiale / OCDE : PIB et indicateurs de bien-être coexistent. Compléter le PIB n'équivaut pas à une recommandation unique « en finir avec la croissance ».",
    ],
    argumentaireCourt:
      "« Il faut en finir avec la croissance » est un choix. L'Insee définit le PIB comme la valeur ajoutée nouvelle des unités résidentes. Ce compte ne dit pas s'il faut l'arrêter.",
    reviewed: "2026-11-15",
    summary: [
      "« Il faut » marque un choix. La croissance, dans les comptes nationaux, est l'évolution du produit intérieur brut. Elle n'est pas un verdict moral.",
      "L'Insee définit le PIB comme la somme des valeurs ajoutées des unités productrices résidentes, c'est-à-dire les richesses nouvelles de l'année.",
      "Arrêter cette évolution, ou la poursuivre, n'est écrit dans aucun de ces comptes. Les deux lectures restent des choix.",
    ],
    figures: [
      { value: "PIB", label: "Ce qui est mesuré", detail: "Valeur ajoutée des unités résidentes. Richesses nouvelles de l'année. Insee, comptes nationaux." },
      { value: "Un choix", label: "« Il faut »", detail: "Arrêter la croissance n'est pas un résultat du compte." },
    ],
    facts: [
      {
        heading: "Un compte, pas un devoir",
        paragraphs: [
          "L'Insee, dans les comptes nationaux, définit le produit intérieur brut comme la valeur ajoutée des unités productrices résidentes. La croissance est le mouvement de ce total. Elle dit ce qui a été produit de plus, ou de moins. Elle ne dit pas si ce mouvement doit cesser.",
          "Une lecture publique relie ce total aux recettes, aux emplois et au financement des services. Une autre le relie à une pression sur les ressources. Aucune des deux n'est une ligne du tableau.",
        ],
      },
    ],
    limits: [
      "Cette fiche n'ouvre pas un scénario de décroissance, ni un taux de croissance à atteindre.",
      "Elle ne dit pas que la croissance règle l'emploi, ni qu'elle abîme le climat. Ce sont d'autres phrases.",
      "Le PIB de l'année n'est pas un stock de ressources naturelles.",
    ],
    lectures: [
      {
        label: "La lecture qui veut l'arrêter",
        paragraphs: [
          "Elle traite la croissance comme une course qui use les ressources et ne dit pas si les gens vivent mieux. Pour elle, « en finir » est le choix cohérent avec des limites physiques que le PIB ne compte pas.",
          "Le compte de l'Insee ne confirme pas ce choix. Il ne le réfute pas non plus.",
        ],
      },
      {
        label: "La lecture qui veut la poursuivre",
        paragraphs: [
          "Elle traite la croissance comme la base des recettes publiques, de l'emploi et de la capacité à financer des services. Pour elle, en finir avec la croissance, c'est en finir avec ces moyens.",
          "Là encore, le compte mesure la valeur ajoutée. Il ne dit pas qu'il faut la faire durer.",
        ],
      },
    ],
    sources: [
      {
        title: "Economy / Better Life Index",
        publisher: "Banque mondiale / OCDE",
        url: "https://www.oecd.org/en/data/tools/oecd-better-life-index.html",
        date: "Cadre",
      },
      {
        title: "Produit intérieur brut et grands agrégats en 2025",
        publisher: "Insee, comptes nationaux, base 2020",
        url: "https://www.insee.fr/fr/statistiques/8988797?sommaire=8988934",
        date: "Paru le 28 août 2026",
        note: "Le PIB est la valeur ajoutée des unités résidentes, mesure des richesses nouvelles de l'année.",
      },
    ],
    argumentaire:
      "« Il faut en finir avec la croissance » est un choix. L'Insee définit le PIB comme la valeur ajoutée des unités productrices résidentes. Ce compte ne dit ni qu'il faut arrêter la croissance, ni qu'il faut la poursuivre. Les deux lectures restent ouvertes. Source : Insee.",
  },
  {
    slug: "trente-cinq-heures-emploi",
    title: "Les 35 heures ont détruit l'emploi",
    themes: ["travail", "economie"],
    tags: ["35 heures", "DARES"],
    verdict: "trop-categorique",
    solidity: 4,
    international: ["L'estimation porte sur les entreprises françaises passées à 35 heures entre 1997 et 2001. Elle n'est pas une comparaison européenne des durées du travail."],
    argumentaireCourt:
      "Trop catégorique. L'estimation retenue par le suivi de la DARES compte plus de 300 000 emplois nets de 1997 à 2001, sous des hypothèses — dans l'autre sens que « détruit ». L'emploi salarié a augmenté de 1,8 million.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase dit une destruction. L'estimation publiée en 2003, à partir de la méthode utilisée pour le suivi de la DARES, va dans l'autre sens sur la période 1997-2001 : plus de 300 000 emplois nets.",
      "Ce chiffre est une estimation. Elle suppose une baisse de durée, des gains de productivité et une production qui ne baisse pas. La moitié environ des emplois estimés est liée aux dispositifs avec aides.",
      "Sur les mêmes années, l'emploi salarié concurrentiel a progressé de 1,8 million. Les 300 000 ne sont pas ces 1,8 million. « Ont tout créé » dépasse l'estimation, autant que « ont détruit ».",
    ],
    figures: [
      { value: "300 000", label: "Emplois nets estimés", detail: "1997-2001. Méthode du suivi DARES, publiée dans la Revue économique en 2003. Sous hypothèses." },
      { value: "Moitié", label: "Part liée aux aides", detail: "Environ la moitié des emplois estimés vient des dispositifs incitatifs. L'autre moitié, des autres passages à 35 heures." },
      { value: "1,8 million", label: "Emploi salarié, même période", detail: "Progression de l'emploi salarié concurrentiel, 1997-2001. Autre total que les 300 000." },
      { value: "Hypothèses", label: "Ce qui porte le chiffre", detail: "Baisse de durée, gains de productivité, production maintenue. Sans ces choix, l'estimation change." },
    ],
    facts: [
      {
        heading: "Une estimation, pas un solde définitif",
        paragraphs: [
          "Dans la Revue économique de 2003, l'estimation utilisée pour le suivi conjoncturel de la DARES retient plus de 300 000 emplois nets directs entre 1997 et 2001. Environ la moitié est induite par les dispositifs avec aides. Le texte retient des gains de productivité horaire de l'ordre de 3 à 4 % dans les entreprises aidées, soit environ le tiers de la baisse de durée, et il suppose que la production ne baisse pas.",
          "Le même article écrit que, durant ces années, l'emploi salarié concurrentiel a progressé de 1,8 million. Les emplois attribués aux 35 heures sont une part de cette hausse, pas la hausse elle-même.",
        ],
      },
      {
        heading: "Ce que l'estimation ne ferme pas",
        paragraphs: [
          "Le chiffre dépend des hypothèses de productivité et de production. Une autre hypothèse sur ce que les entreprises auraient embauché sans la réduction du temps de travail changerait le net. Le texte le construit ainsi, il ne le présente pas comme un comptage de postes au nom des 35 heures.",
          "La période s'arrête en 2001. Cette fiche n'ouvre pas les années suivantes, ni un coût salarial, ni la compétitivité. « Ont détruit » n'est pas dans l'estimation. « Ont créé l'emploi de la période » non plus.",
        ],
      },
    ],
    limits: [
      "300 000 et 1,8 million ne se soustraient pas. L'un est une estimation attribuée au dispositif, l'autre est la hausse totale de l'emploi salarié concurrentiel.",
      "Les premiers dossiers de la DARES sur les effets dans les entreprises ne sont pas cette estimation macroéconomique. La fiche ne les mélange pas.",
      "Aucun texte lu ici ne mesure l'emploi après 2001, ni les délocalisations, ni les salaires.",
    ],
    lectures: [
      {
        label: "La lecture de la destruction",
        paragraphs: [
          "Elle dit que la baisse de durée a coûté cher, ralenti les entreprises et, au-delà de 2001, pesé sur l'emploi. L'estimation de 2003 ne porte pas ces années-là, et elle ne publie pas une destruction sur 1997-2001.",
          "Elle a un point dans le texte : le net de 300 000 n'existe que si la production est supposée tenue et si les gains de productivité sont ceux qui sont retenus. Changer l'hypothèse change le résultat. Ce n'est pas encore une destruction mesurée.",
        ],
      },
      {
        label: "La lecture de la création",
        paragraphs: [
          "Elle retient les plus de 300 000 emplois nets, dont la moitié liée aux aides, et elle en fait la preuve que les 35 heures ont créé l'emploi. Le même article dit que l'emploi salarié a augmenté de 1,8 million. Les 300 000 n'en sont pas le tout.",
          "« Un million d'emplois » dépasse aussi cette estimation. La lecture qui s'arrête au signe positif reste plus proche du texte que la destruction. Elle devient trop large dès qu'elle prend toute la hausse de la période.",
        ],
      },
    ],
    sources: [
      {
        title: "Les 35 heures",
        publisher: "Revue économique, 2003/3",
        url: "https://shs.cairn.info/revue-economique-2003-3-page-595?lang=fr",
        date: "2003",
        note: "Plus de 300 000 emplois nets, 1997-2001, dont la moitié liée aux aides. Emploi salarié concurrentiel : +1,8 million. Hypothèses de durée, de productivité et de production.",
      },
      {
        title: "35 heures : évaluations de l'effet emploi",
        publisher: "Document de travail, méthode du suivi DARES",
        url: "http://www.piketty.pse.ens.fr/files/BunelJugnot2002.pdf",
        date: "2002",
        note: "Même ordre de grandeur : plus de 300 000 emplois nets sur 1997-2001, sous les hypothèses de la méthode.",
      },
    ],
    argumentaire:
      "« Les 35 heures ont détruit l'emploi » est trop catégorique. L'estimation publiée en 2003, avec la méthode du suivi de la DARES, retient plus de 300 000 emplois nets entre 1997 et 2001, sous des hypothèses de production et de productivité, dont environ la moitié liée aux aides — dans l'autre sens que « détruit ». Sur les mêmes années, l'emploi salarié concurrentiel augmente de 1,8 million. Les 300 000 ne sont pas cette hausse, et ils ne sont pas une destruction. La période d'après n'est pas dans ce texte. Sources : Revue économique, 2003.",
  },
  {
    slug: "ecrans-detruisent-cerveau",
    title: "Les écrans détruisent le cerveau des enfants",
    themes: ["numerique", "education", "societe"],
    tags: ["écrans", "enfants"],
    verdict: "partiellement-vrai",
    solidity: 4,
    international: ["Le rapport d'avril 2024 est français. Il s'appuie sur des auditions et sur des études, dont certaines sont étrangères. Il ne donne pas un taux mondial."],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). Le rapport d'avril 2024 retient un consensus sur le sommeil, la sédentarité et la vue. Il écrit que le neurodéveloppement n'est pas tranché.",
    reviewed: "2026-11-15",
    summary: [
      "La commission d'experts réunie en 2024 écrit un consensus sur des effets physiques : sommeil, sédentarité, activité physique, obésité, vue.",
      "Le même rapport écrit que les études sur le neurodéveloppement doivent encore être approfondies. Il écrit aussi que l'addiction aux écrans n'est pas reconnue comme telle.",
      "La notice du rapport dit que la commission a été accusée à tort de faire des écrans la cause de l'autisme. « Détruisent le cerveau » va au-delà de ce qu'elle retient.",
    ],
    figures: [
      { value: "Sommeil", label: "Consensus écrit", detail: "Sommeil, sédentarité, activité physique, obésité, vue. Rapport d'experts, avril 2024." },
      { value: "Pas tranché", label: "Neurodéveloppement", detail: "Le rapport dit que ces études doivent encore être approfondies." },
      { value: "Pas reconnue", label: "Addiction aux écrans", detail: "Le rapport écrit que cette notion n'est pas reconnue en tant que telle." },
      { value: "1 h 22", label: "3-5 ans, 2022", detail: "Temps d'écran moyen un jour ordinaire, Enabee, Santé publique France. 2 h 33 chez les 9-11 ans. Ce n'est pas un effet sur le cerveau." },
    ],
    facts: [
      {
        heading: "Ce que les experts écrivent ensemble",
        paragraphs: [
          "Le rapport remis en avril 2024, « À la recherche du temps perdu », retient un consensus sur les conséquences des écrans pour la santé somatique des enfants et des adolescents : sommeil, sédentarité, manque d'activité physique, obésité et pathologies qui en découlent, vue. La relation est décrite comme liée à la dose pour ces effets.",
          "Santé publique France, à partir d'Enabee, mesure le temps, pas la lésion. En 2022, les enfants de 3 à 5 ans passaient en moyenne 1 h 22 par jour devant un écran, les 9-11 ans 2 h 33. Ce temps n'est pas un diagnostic.",
        ],
      },
      {
        heading: "Ce qu'ils laissent ouvert",
        paragraphs: [
          "Le rapport écrit que les conséquences sur le neurodéveloppement demandent encore des études. Il écrit que l'addiction aux écrans n'est pas reconnue, et que les réseaux sociaux peuvent ajouter un risque quand une vulnérabilité existe déjà, notamment d'anxiété ou de dépression. Une vulnérabilité déjà là n'est pas un cerveau détruit par l'écran.",
          "La revue de Santé publique France qui revient sur la commission dit qu'elle a été accusée à tort d'incriminer les écrans dans les troubles du neurodéveloppement, et notamment dans la genèse de l'autisme. La phrase du titre refait cette accusation.",
        ],
      },
    ],
    limits: [
      "1 h 22 et 2 h 33 sont des durées moyennes en 2022. Elles ne mesurent pas une perte de quotient, ni une lésion.",
      "Le consensus sur le sommeil et la vue ne s'étend pas, dans le rapport, au cerveau tout entier.",
      "Les contenus violents ou pornographiques sont un autre risque, écrit dans le rapport. La fiche ne les convertit pas en une destruction cérébrale.",
    ],
    lectures: [
      {
        label: "La lecture du cerveau détruit",
        paragraphs: [
          "Elle prend le sommeil abîmé, la sédentarité et les inquiétudes sur le langage des jeunes enfants, et elle en fait une atteinte du cerveau. Le rapport dit précisément que cette étape n'est pas tranchée, et que l'accusation sur l'autisme ne lui appartient pas.",
          "Elle peut citer le principe de précaution que les experts retiennent pour les plus jeunes. Une précaution n'est pas le constat d'une destruction.",
        ],
      },
      {
        label: "La lecture qui s'arrête au corps",
        paragraphs: [
          "Elle retient le consensus écrit : sommeil, mouvement, poids, vue. Elle s'arrête là où le rapport s'arrête sur le neurodéveloppement. Pour elle, « détruisent le cerveau » remplace un effet mesuré par un organe que l'étude ne conclut pas.",
          "Elle ne dit pas que les écrans sont sans effet. Le rapport dit l'inverse pour le sommeil et la vue.",
        ],
      },
    ],
    sources: [
      {
        title: "Exposition des enfants aux écrans, rapport au président de la République",
        publisher: "Vie publique",
        url: "https://www.vie-publique.fr/rapport/293978-exposition-des-enfants-aux-ecrans-rapport-au-president-de-la-republique",
        date: "Avril 2024",
        note: "Consensus sur le sommeil, la sédentarité, l'obésité et la vue. Neurodéveloppement non tranché. Addiction non reconnue.",
      },
      {
        title: "À la recherche du temps perdu",
        publisher: "Commission d'experts sur les enfants et les écrans",
        url: "http://www.santepublique-editions.fr/objects/Rapport-Commission-experts-Enfants-et-ecrans-avril-2024.pdf",
        date: "Avril 2024",
        note: "Texte du rapport. Effets somatiques liés à la dose. Études de neurodéveloppement encore à approfondir.",
      },
      {
        title: "Temps d'écran des enfants de 3 à 11 ans",
        publisher: "Santé publique France, enquête Enabee",
        url: "https://www.santepubliquefrance.fr/presse/temps-decran-des-enfants-de-3-a-11-ans-un-usage-precoce-quotidien-et-marque-par-les",
        date: "2022, publication de la synthèse",
        note: "1 h 22 à 3-5 ans, 2 h 33 à 9-11 ans. Temps de loisir, pas un effet neurologique.",
      },
      {
        title: "Guidelines on physical activity and sedentary behaviour",
        publisher: "OMS",
        url: "https://www.who.int/publications/i/item/9789240014886",
        date: "2020",
        note: "Limiter le temps d'écran récréatif (5–17 ans). Pas un verdict « cerveau détruit ».",
      },
    ],
    argumentaire:
      "« Les écrans détruisent le cerveau des enfants » est partiellement vrai (trop absolu). Le rapport d'experts d'avril 2024 retient un consensus sur le sommeil, la sédentarité, l'obésité et la vue. Il écrit que le neurodéveloppement n'est pas tranché, et que l'addiction aux écrans n'est pas reconnue. En 2022, les 3-5 ans passaient en moyenne 1 h 22 par jour devant un écran, les 9-11 ans 2 h 33 : c'est un temps, pas une lésion. Sources : rapport d'avril 2024, Santé publique France.",
  },
  {
    slug: "cannabis-supprime-trafic",
    title: "Légaliser le cannabis supprime le trafic",
    themes: ["securite", "societe"],
    tags: ["cannabis", "OFDT"],
    verdict: "partiellement-vrai",
    solidity: 4,
    international: [
      "Les résultats cités viennent des États-Unis et du Canada, dans des textes de l'OFDT. La France n'a pas légalisé le cannabis. Ces chiffres ne sont pas français.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). L'OFDT, sur des pays étrangers, décrit un recul progressif du marché noir, qui reste, et une hausse de la consommation chez les adultes.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase dit une suppression. L'OFDT, en regardant des juridictions qui ont légalisé, écrit un recul progressif du marché noir, pas sa disparition.",
      "Au Canada, la part des consommateurs qui achètent la totalité de leur cannabis légalement passe d'environ 40 % en 2019 à près de 61 % en 2021. Le marché illégal reste, surtout quand le prix légal est plus haut ou les boutiques trop peu nombreuses.",
      "Le même ensemble de travaux écrit une hausse de la consommation chez les adultes, liée à une offre plus large. Ce n'est pas une statistique française.",
    ],
    figures: [
      { value: "Recul", label: "Marché noir, étranger", detail: "OFDT : là où c'est légalisé, le marché noir recule progressivement. Il ne disparaît pas." },
      { value: "40 % → 61 %", label: "Achats légaux, Canada", detail: "Part des consommateurs achetant tout leur cannabis légalement, 2019 puis 2021. Pays étranger." },
      { value: "Hausse", label: "Usage des adultes", detail: "L'OFDT relie la hausse chez les majeurs à l'élargissement de l'offre. Pas un chiffre français." },
      { value: "Mineurs", label: "Ce qui reste illégal", detail: "L'âge minimum ferme la boutique légale aux mineurs. L'OFDT écrit qu'ils passent alors par l'entourage ou le marché noir." },
    ],
    facts: [
      {
        heading: "Un recul, pas une suppression",
        paragraphs: [
          "Dans Tendances n° 159, l'OFDT écrit que l'un des paris de la légalisation était d'assécher le marché noir. Partout où le cannabis a été légalisé, ce marché recule progressivement, plus ou moins vite. En Californie, l'herbe importée du Mexique restait moins chère que le cannabis légal. Au Canada, la part de consommateurs achetant la totalité de leur cannabis de façon légale est passée d'environ 40 % en 2019 à près de 61 % en 2021. La proportion varie selon les provinces. Le marché noir reste présent, en ligne ou là où le légal est plus cher ou mal couvert par les boutiques.",
          "Le rapport ASTRACAN, sur l'État de Washington, l'Oregon et la Californie, décrit trois marchés côte à côte : licite, gris, illicite. Une partie de la production légale repart vers l'illicite faute de points de vente. La bureaucratie des licences est décrite, par des acteurs interrogés, comme un avantage laissé au marché noir.",
        ],
      },
      {
        heading: "L'usage ne suit pas la même phrase",
        paragraphs: [
          "L'OFDT écrit que l'ouverture d'un marché privé a amplifié l'offre et la promotion, et que la consommation augmente chez les adultes. Les mineurs, exclus du vente légale par l'âge, se fournissent auprès de l'entourage ou du marché noir. Supprimer le trafic n'est pas ce que ces pages décrivent.",
          "Rien de tout cela n'est le marché français. La France n'a pas le régime que ces études observent. Importer 61 % comme un résultat national serait une autre phrase, fausse.",
        ],
      },
    ],
    limits: [
      "40 % et 61 % sont canadiens, et ils portent sur les consommateurs qui achètent tout leur cannabis légalement, pas sur la part du trafic en valeur.",
      "Le recul du marché noir n'a pas la même vitesse en Californie et au Canada. La fiche ne choisit pas un pays comme modèle unique.",
      "Aucun de ces textes ne dit ce que ferait une légalisation en France.",
    ],
    lectures: [
      {
        label: "La lecture de la suppression",
        paragraphs: [
          "Elle retient le passage de 40 % à 61 % au Canada et le recul général décrit par l'OFDT. Pour elle, le trafic perd le client dès que la boutique légale existe, et la suite n'est qu'une question de temps.",
          "Le texte dit « progressivement » et « reste présent ». La suppression est un pas de plus que ce recul.",
        ],
      },
      {
        label: "La lecture du marché qui reste",
        paragraphs: [
          "Elle retient la Californie, le marché gris, les mineurs renvoyés vers le revendeur, et la hausse d'usage chez les adultes. Pour elle, légaliser déplace une partie des ventes et en crée d'autres, sans éteindre le trafic.",
          "Elle ne doit pas dire que rien ne bouge. L'OFDT écrit un recul. Elle dit que ce recul n'est pas une suppression, et que ces pays ne sont pas la France.",
        ],
      },
    ],
    sources: [
      {
        title: "La légalisation du cannabis en Amérique du Nord, volet 2",
        publisher: "OFDT, Tendances n° 159",
        url: "https://www.ofdt.fr/sites/ofdt/files/2024-02/OFDT_Tend159_2.pdf",
        date: "Février 2024",
        note: "Recul progressif du marché noir, qui demeure. Canada : environ 40 % en 2019, près de 61 % en 2021 d'achats entièrement légaux. Hausse d'usage chez les majeurs. Données étrangères.",
      },
      {
        title: "Enquête ASTRACAN, Washington, Oregon, Californie",
        publisher: "OFDT",
        url: "https://www.ofdt.fr/sites/ofdt/files/2024-09/rapport_astracan_washington_oregon_californie_2024.pdf",
        date: "2024",
        note: "Marchés licite, gris et illicite côte à côte. Le marché noir recule et persiste. États-Unis.",
      },
    ],
    argumentaire:
      "« Légaliser le cannabis supprime le trafic » est partiellement vrai (trop absolu), et les mesures citées sont étrangères. L'OFDT écrit que, là où le cannabis a été légalisé, le marché noir recule progressivement et reste. Au Canada, la part des consommateurs qui achètent tout leur cannabis légalement passe d'environ 40 % en 2019 à près de 61 % en 2021. La consommation adulte augmente. La France n'est pas dans ces régimes. Sources : OFDT.",
  },
  {
    slug: "froid-tue-plus-que-canicule",
    title: "Le froid tue bien plus que la canicule",
    themes: ["environnement", "societe"],
    tags: ["canicule", "mortalité"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "Lancet Public Health Europe (1991–2020) : ~364k décès/an liés au froid vs ~44k chaleur (ratio ~8:1). SPF France 2000–2010 : 3,9 % vs 1,2 %. Même sens — sous réchauffement le ratio devrait baisser (même étude Lancet).",
    ],
    argumentaireCourt:
      "Entre 2000 et 2010, Santé publique France attribue 3,9 % de la mortalité au froid et 1,2 % à la chaleur, sur 18 zones. Ce n'est pas le bilan d'une canicule, ni une prévision.",
    reviewed: "2026-11-15",
    summary: [
      "Sur 18 zones métropolitaines, de 2000 à 2010, le froid est associé à 3,9 % de la mortalité et la chaleur à 1,2 %. L'intervalle du froid va de 3,2 % à 4,6 %. Celui de la chaleur est donné à 1,1 %-1,2 %.",
      "Ce n'est pas le même objet qu'un bulletin de canicule. Le froid agit dès des températures douces, avec un effet jusqu'à 21 jours. La chaleur forte agit vite, sur 0 à 3 jours.",
      "La même agence publie des scénarios où la part attribuable à la chaleur monte si le réchauffement est fort, tandis que celle du froid baisse sans disparaître. « Bien plus » fige un bilan de 2000-2010.",
    ],
    figures: [
      { value: "3,9 %", label: "Froid, 2000-2010", detail: "Part de la mortalité attribuée au froid, 18 zones. Intervalle : 3,2 % à 4,6 %. Effet sur 0 à 21 jours." },
      { value: "1,2 %", label: "Chaleur, 2000-2010", detail: "Part attribuée à la chaleur. Intervalle indiqué : 1,1 % à 1,2 %. Effet sur 0 à 3 jours." },
      { value: "18 zones", label: "Le champ", detail: "Pas la France entière de 2026, et pas une seule vague de chaleur." },
      { value: "Projection", label: "Autre objet", detail: "Les scénarios de Santé publique France font varier ces parts d'ici la fin du siècle. Ce n'est pas le bilan 2000-2010." },
    ],
    facts: [
      {
        heading: "Le bilan qui penche vers le froid",
        paragraphs: [
          "Santé publique France publie une analyse des 18 zones entre 2000 et 2010. Le froid, dès des températures sous le 25e percentile, est associé à 3,9 % de la mortalité, avec un intervalle de 3,2 % à 4,6 %, sur 0 à 21 jours. La chaleur au-dessus du 95e percentile est associée à 1,2 %, intervalle 1,1 % à 1,2 %, sur 0 à 3 jours. Dans ce champ et ces années, la part du froid est plus grande.",
          "L'agence écrit que la relation est fortement non linéaire, et dissymétrique. Une canicule est un pic court. Le froid du bilan comprend des températures seulement fraîches, sur plusieurs jours. Comparer « le froid » et « la canicule » en prenant ces deux pourcentages mélange un froid large et une chaleur extrême.",
        ],
      },
      {
        heading: "Ce que ce bilan ne devient pas",
        paragraphs: [
          "Les bulletins de canicule comptent des décès en excès pendant des jours de vigilance. Ils ne recalculent pas les 3,9 % et les 1,2 %. Additionner des bulletins provisoires de 2026 ne fabrique pas le successeur de l'étude 2000-2010. La fiche ne le fait pas.",
          "Sur la page des données climatiques, l'agence reprend des scénarios où, pour la France, la part de mortalité attribuable à la chaleur peut monter si le réchauffement retenu est fort, tandis que la part du froid diminue. Ce sont des scénarios, pas le bilan 2000-2010. Ils empêchent de lire 3,9 contre 1,2 comme une loi durable.",
        ],
      },
    ],
    limits: [
      "3,9 % et 1,2 % sont des parts attribuées par un modèle, avec des fenêtres de jours différentes. Ce ne sont pas des certificats de décès portant le mot froid ou le mot canicule.",
      "Le champ est de 18 zones, de 2000 à 2010. Il ne décrit pas l'été 2026.",
      "Un excès pendant une canicule et une part annuelle attribuée au froid ne se comparent pas sans le dire.",
    ],
    chart: {
      title: "Part de mortalité attribuée, 18 zones, 2000-2010",
      unit: "%",
      note: "Santé publique France. Froid : 3,9 %, fenêtre 0-21 jours. Chaleur : 1,2 %, fenêtre 0-3 jours. Pas un bulletin de canicule.",
      data: [
        { label: "Froid", value: 3.9 },
        { label: "Chaleur", value: 1.2 },
      ],
    },
    lectures: [
      {
        label: "La lecture qui s'arrête à 3,9 contre 1,2",
        paragraphs: [
          "Elle dit que le froid tue plus, et elle en tire que la canicule est un sujet secondaire. Le premier point est celui de l'étude 2000-2010. Le second n'y est pas : l'étude demande au contraire d'intégrer la dissymétrie dans la prévention, elle ne classe pas la chaleur comme négligeable.",
          "Elle a moins de place que l'autre seulement sur la suite. Le chiffre passé, lui, penche de son côté.",
        ],
      },
      {
        label: "La lecture qui ouvre les scénarios",
        paragraphs: [
          "Elle rappelle que la chaleur du modèle est le haut de la distribution, sur trois jours, et que les scénarios de l'agence font monter cette part si le réchauffement est fort. Pour elle, « bien plus » transforme un bilan ancien en une assurance pour les étés qui viennent.",
          "Elle ne peut pas remplacer 3,9 % et 1,2 % par les décès d'une canicule récente. L'agence n'a pas publié, dans les pages lues, un nouveau 3,9 contre 1,2 pour 2026.",
        ],
      },
    ],
    sources: [
      {
        title: "Impacts de la chaleur et du froid sur la mortalité, 2000-2010",
        publisher: "Santé publique France",
        url: "https://www.santepubliquefrance.fr/climat/fortes-chaleurs-canicule/article/impacts-de-la-chaleur-et-du-froid-sur-la-mortalite-totale-en-france-entre-2000-et-2010",
        date: "18 zones, 2000-2010",
        note: "Froid 3,9 % (3,2-4,6), chaleur 1,2 % (1,1-1,2). Fenêtres de 0-21 jours et 0-3 jours.",
      },
      {
        title: "Données, changement climatique et santé",
        publisher: "Santé publique France",
        url: "https://www.santepubliquefrance.fr/changement-climatique/donnees",
        date: "Page des scénarios",
        note: "Projections de parts attribuables à la chaleur et au froid selon les scénarios. Autre objet que le bilan 2000-2010.",
      },
      {
        title: "Temperature-related mortality burden… 1368 European regions",
        publisher: "The Lancet Public Health",
        url: "https://www.thelancet.com/journals/lanpub/article/piis2468-2667(24)00179-8/fulltext",
        date: "1991–2020 / publié 2024",
        note: "~364k décès/an froid vs ~44k chaleur ; ratio ~8:1 ; baisse attendue du ratio sous réchauffement.",
      },
    ],
    argumentaire:
      "« Le froid tue bien plus que la canicule » reprend un bilan réel et le fige. SPF 2000–2010 : 3,9 % vs 1,2 %. Lancet Europe 1991–2020 : ~8 froid pour 1 chaleur — même sens, mais le ratio devrait baisser sous réchauffement. Sources : Santé publique France, Lancet Public Health.",
  },
  {
    slug: "niveau-scolaire-seffondre",
    title: "Le niveau scolaire s'effondre",
    themes: ["education"],
    tags: ["PISA", "mathématiques"],
    verdict: "tres-exagere",
    solidity: 3,
    international: [
      "PISA compare des élèves de 15 ans dans les pays de l'OCDE. La baisse de mathématiques entre 2018 et 2022 est partagée. La France n'est pas le seul pays concerné.",
    ],
    argumentaireCourt:
      "Très exagéré. En mathématiques, PISA 2022 place la France à 474, dans la moyenne de l'OCDE à 472. La baisse depuis 2018 est de 21,5 points, après une stabilité depuis 2012. « S'effondre » dépasse ce mouvement, qui est aussi celui des autres.",
    reviewed: "2026-11-15",
    summary: [
      "En culture mathématique, la note d'information de la direction de l'évaluation place la France à 474 points en 2022, dans la moyenne de l'OCDE à 472.",
      "Le score de 2012 était de 495, moyenne OCDE alors à 494. Il est stable de 2012 à 2018, puis baisse de 21,5 points entre 2018 et 2022. La baisse moyenne des pays de l'OCDE comparables est de 14,6 points. Aucun de ces pays n'augmente sur cette période.",
      "La note de l'OCDE sur la France dit que les résultats de 2022 sont parmi les plus bas mesurés par PISA dans les trois matières, et que la baisse récente en mathématiques est sans précédent après une période stable. En sciences, la direction de la tendance n'est pas claire.",
    ],
    figures: [
      { value: "474", label: "Maths, France, 2022", detail: "Score PISA. Moyenne OCDE : 472. Dans la moyenne." },
      { value: "495", label: "Maths, France, 2012", detail: "Score stable jusqu'en 2018, d'après la note de la direction de l'évaluation." },
      { value: "−21,5", label: "Points, 2018-2022", detail: "Baisse française en mathématiques. Baisse moyenne OCDE : 14,6 points." },
      { value: "Sciences", label: "Pas le même mouvement", detail: "La note OCDE sur la France ne dégage pas une direction claire pour les sciences." },
    ],
    facts: [
      {
        heading: "Une baisse large, pas un cas isolé",
        paragraphs: [
          "La note d'information 23.48 écrit qu'environ 8 000 élèves de 15 ans, dans 335 établissements, ont passé PISA en mai 2022. En mathématiques, 474 points placent la France dans la moyenne des pays de l'OCDE, à 472. En 2012, le score était de 495, et la moyenne de l'OCDE de 494. De 2012 à 2018, le score français est stable. De 2018 à 2022, il baisse de 21,5 points. La baisse moyenne, parmi les pays de l'OCDE présents aux deux cycles, est de 14,6 points. Aucun de ces pays ne voit son score moyen augmenter.",
          "La part d'élèves sous le niveau 2 augmente, et, pour la première fois dans cette comparaison, la part des élèves très performants diminue. La note relie cette baisse commune au contexte de la pandémie, tout en rappelant que les profils de pays diffèrent. Neuf pays de l'OCDE restent stables.",
        ],
      },
      {
        heading: "« S'effondre » prend les trois matières pour une",
        paragraphs: [
          "La note de l'OCDE sur la France dit que les résultats de 2022 sont parmi les plus bas jamais mesurés dans les trois domaines, et que les trajectoires ne sont pas les mêmes. En mathématiques, la baisse récente est sans précédent après une stabilité. En compréhension de l'écrit, la baisse a commencé plus tôt. En sciences, les résultats sont sous ceux de 2015, mais l'incertitude ne permet pas de dire la direction de l'ensemble.",
          "Une baisse de 21,5 points en mathématiques, partagée et plus forte que la moyenne, est le fait. Le mot « s'effondre », appliqué au niveau scolaire en général, dépasse ce que les trois matières font en même temps.",
        ],
      },
    ],
    limits: [
      "474 et 472 disent une position dans la moyenne de 2022. Ils ne disent pas un rang de dernier. Cette autre phrase est une autre fiche.",
      "21,5 points sont une baisse de score, pas un pourcentage d'élèves qui ne sauraient plus lire.",
      "Le lien avec la pandémie est celui que la note indique comme contexte. La fiche ne le transforme pas en cause unique.",
    ],
    chart: {
      title: "Mathématiques, PISA, France",
      unit: "points",
      note: "Direction de l'évaluation, note 23.48. 495 en 2012, score stable jusqu'en 2018. 474 en 2022. La baisse de 21,5 points est celle de 2018 à 2022.",
      data: [
        { label: "2012", value: 495 },
        { label: "2022", value: 474 },
      ],
    },
    lectures: [
      {
        label: "La lecture de l'effondrement",
        paragraphs: [
          "Elle retient « les plus bas jamais mesurés » et la baisse de 21,5 points, la plus forte en mathématiques depuis le début de PISA pour la France. Pour elle, le mot « s'effondre » est le nom de cette rupture, après des années stables.",
          "Elle généralise aux trois matières et à l'école entière. La note de l'OCDE ne donne pas aux sciences la même direction claire. C'est le pas de trop.",
        ],
      },
      {
        label: "La lecture du mouvement commun",
        paragraphs: [
          "Elle retient que la France reste dans la moyenne, à 474 contre 472, et que presque tous les pays de l'OCDE baissent, de 14,6 points en moyenne. Pour elle, parler d'un effondrement français isole un pays dans une baisse partagée.",
          "Elle ne peut pas dire que rien n'a baissé. 21,5 points après une stabilité, et la hausse de la part d'élèves en difficulté, sont dans la note.",
        ],
      },
    ],
    sources: [
      {
        title: "PISA 2022 : la France ne fait pas exception à la baisse en culture mathématique",
        publisher: "Direction de l'évaluation, de la prospective et de la performance, note d'information 23.48",
        url: "https://doi.org/10.48464/ni-23-48",
        date: "2023",
        note: "474 points en 2022, moyenne OCDE 472. 495 en 2012. Baisse de 21,5 points entre 2018 et 2022. Baisse moyenne OCDE : 14,6.",
      },
      {
        title: "PISA 2022, country note, France",
        publisher: "OCDE",
        url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/11/pisa-2022-results-volume-i-and-ii-country-notes_2fca04b9/france_d1a5bb8b/8008535b-en.pdf",
        date: "2023",
        note: "Résultats 2022 parmi les plus bas mesurés dans les trois matières. Baisse récente en mathématiques sans précédent. Direction des sciences non établie.",
      },
    ],
    argumentaire:
      "« Le niveau scolaire s'effondre » est très exagéré. En mathématiques, PISA donne à la France 474 points en 2022, dans la moyenne de l'OCDE à 472, après 495 en 2012 et une stabilité jusqu'en 2018. La baisse de 2018 à 2022 est de 21,5 points, contre 14,6 en moyenne dans l'OCDE, et aucun de ces pays n'augmente. La note de l'OCDE ne donne pas aux sciences la même direction. La baisse est réelle. Le mot qui prend toute l'école d'un coup va plus loin. Sources : note 23.48, OCDE.",
  },
  {
    slug: "pesticides-font-disparaitre-abeilles",
    title: "Les pesticides font disparaître les abeilles",
    themes: ["environnement"],
    tags: ["abeilles", "Anses", "pesticides"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: ["L'Anses écrit que des surmortalités de colonies sont observées à l'échelle mondiale depuis le milieu des années 1980. Le détail des causes ci-dessous est celui de ses expertises."],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). L'Anses décrit des causes souvent multiples : infectieux, alimentation, pratiques, produits chimiques. Elle demande aussi de diminuer l'exposition aux pesticides.",
    reviewed: "2026-11-15",
    summary: [
      "L'Anses écrit que la mortalité d'abeilles dans un rucher est un phénomène normal : 5 à 10 % des colonies meurent chaque hiver. Depuis le milieu des années 1980, elle constate des surmortalités de colonies, dans le monde.",
      "Ses expertises disent que ces surmortalités sont souvent multifactorielles. Les pesticides en font partie. Ils ne sont pas, dans ces textes, la cause unique.",
      "L'agence recommande de diminuer globalement l'exposition des abeilles aux pesticides, et en même temps de tenir les pratiques apicoles et de surveiller les agents infectieux.",
    ],
    figures: [
      { value: "5 à 10 %", label: "Mortalités d'hiver ordinaires", detail: "Part de colonies qui meurent chaque hiver, selon l'Anses. Ce n'est pas la surmortalité." },
      { value: "Plusieurs", label: "Familles de causes", detail: "Biologiques, alimentation, pratiques apicoles, produits chimiques, causes encore mal démontrées." },
      { value: "Co-exposition", label: "Ce que l'expertise souligne", detail: "Pesticides et agents infectieux ensemble, plus souvent qu'un facteur seul." },
      { value: "Diminuer", label: "La recommandation", detail: "L'Anses demande une baisse globale de l'exposition aux pesticides. Elle ne dit pas que cela suffit." },
    ],
    facts: [
      {
        heading: "Un facteur parmi d'autres",
        paragraphs: [
          "L'Anses écrit cinq ensembles : les agents biologiques, dont elle compte 29 pathogènes et prédateurs ; l'appauvrissement des pollens et nectars, lié notamment à la monoculture ; les pratiques apicoles ; l'exposition aux produits chimiques, surtout les produits phytopharmaceutiques dans les zones cultivées, directement ou par les résidus dans le pollen et le nectar ; des causes encore difficiles à démontrer, dont le climat et certaines infections.",
          "L'expertise sur les co-expositions dit qu'un seul facteur explique certaines mortalités, et que le cas fréquent est l'association. Varroa, virus, bactéries et résidus de pesticides se retrouvent ensemble. Les substances peuvent baisser l'immunité ou la détoxication, et amplifier une infection. L'agence en tire une recommandation double : les bonnes pratiques apicoles, et la diminution globale de l'exposition aux pesticides.",
        ],
      },
      {
        heading: "« Font disparaître » ferme la liste",
        paragraphs: [
          "Dire que les pesticides font disparaître les abeilles retient un des facteurs que l'Anses juge réels, et il efface les autres. L'agence ne publie pas, dans ces pages, une part des colonies dont la mort serait due aux seuls pesticides.",
          "Elle ne dit pas non plus que les pesticides sont hors de cause. La recommandation de diminuer l'exposition est écrite. Le badge dit que les données penchent vers un rôle, et que la cause unique n'est pas le texte.",
        ],
      },
    ],
    limits: [
      "5 à 10 % est la mortalité d'hiver présentée comme ordinaire. Ce n'est pas la part attribuée aux pesticides.",
      "Aucune page lue ne donne le pourcentage de colonies perdues à cause des seuls produits phytopharmaceutiques.",
      "Les cires contaminées font l'objet d'un autre avis. La fiche ne les additionne pas à ce diagnostic.",
    ],
    lectures: [
      {
        label: "La lecture des pesticides",
        paragraphs: [
          "Elle retient les résidus dans le pollen et le nectar, l'effet sur l'immunité, et la demande de l'Anses de diminuer l'exposition. Pour elle, le facteur chimique est celui sur lequel la règle peut agir, donc celui qui doit porter la phrase.",
          "Le texte de l'agence ne lui donne pas la disparition comme effet des seuls pesticides. Il lui donne une place dans un ensemble.",
        ],
      },
      {
        label: "La lecture des causes multiples",
        paragraphs: [
          "Elle retient Varroa, les virus, le pollen pauvre, les pratiques et les cas sans diagnostic. Pour elle, « les pesticides font disparaître » choisit un coupable alors que l'expertise dit « souvent ensemble ».",
          "Elle ne peut pas rayer les pesticides. L'Anses les nomme, et elle recommande d'en diminuer l'exposition.",
        ],
      },
    ],
    sources: [
      {
        title: "Les abeilles, des pollinisateurs essentiels dont la santé est menacée",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/article/abeilles-pollinisateurs-essentiels-dont-sante-est-menacee",
        date: "Page de synthèse",
        note: "Surmortalités depuis le milieu des années 1980. Cinq familles de causes. Mortalité d'hiver ordinaire : 5 à 10 % des colonies.",
      },
      {
        title: "Co-exposition des colonies aux pesticides et aux agents infectieux",
        publisher: "Anses",
        url: "https://www.anses.fr/fr/actualite/sante-abeilles-impact-co-exposition-colonies-aux-pesticides-aux-agents-infectieux",
        date: "Actualité de l'expertise",
        note: "Causes souvent multifactorielles. Recommandation : pratiques apicoles et baisse globale de l'exposition aux pesticides.",
      },
    ],
    argumentaire:
      "« Les pesticides font disparaître les abeilles » est partiellement vrai (trop absolu). L'Anses décrit des surmortalités de colonies depuis le milieu des années 1980, et des causes souvent associées : agents infectieux, alimentation, pratiques apicoles, produits chimiques. Elle écrit qu'un seul facteur suffit parfois, et elle recommande de diminuer l'exposition aux pesticides. Elle ne publie pas une disparition due aux seuls pesticides. 5 à 10 % des colonies meurent chaque hiver dans le cours ordinaire qu'elle décrit : ce n'est pas cette part-là. Source : Anses.",
  },
  {
    slug: "capitalisation-capital-culturel",
    title:
      "La retraite par capitalisation, c'est nul, car les gens issus de classes pauvres n'ont pas le capital culturel des finances",
    themes: ["travail", "economie"],
    tags: ["capitalisation", "FRR", "RAFP"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "Le Canada, la Suède et la Norvège sont des règles étrangères. Le fonds norvégien est alimenté par les recettes pétrolières de l'État, pas par les cotisations des salariés. Il ne se compare pas au régime canadien, où les cotisations sont obligatoires et placées par un office.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). « Nul, faute de culture financière » vise le cas où chacun choisit ses fonds. Le COR décrit aussi un fonds commun. Au Canada, un office public place les cotisations. Le fonds norvégien reçoit le pétrole, pas les cotisations.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase traite toute capitalisation comme un placement que chacun devrait savoir choisir. Le secrétariat du Conseil d'orientation des retraites distingue deux dessins : un compte personnel, et un fonds commun.",
      "En France, le régime obligatoire reste très largement en répartition. Deux régimes obligatoires fonctionnent déjà en capitalisation collective : le régime additionnel de la fonction publique, sur les primes, et un volet du régime des pharmaciens. Le Fonds de réserve pour les retraites est une réserve publique, pas la pension elle-même.",
      "Ailleurs, le mécanisme du fonds commun existe, avec un autre objet à chaque fois. Au Canada, les cotisations obligatoires non utilisées pour les pensions de l'année sont placées par un office. En Suède, 16 points de cotisation restent en répartition et 2,5 points vont à une prime où l'on peut choisir, ou rester dans le fonds public par défaut. En Norvège, le fonds dit de pension reçoit le pétrole de l'État.",
    ],
    figures: [
      {
        value: "Deux dessins",
        label: "Ce que le COR sépare",
        detail: "Compte personnel, ou fonds commun. Dans le second, l'assuré ne choisit pas les titres. Document de travail, 18 décembre 2025.",
      },
      {
        value: "20 %",
        label: "RAFP, le plafond",
        detail: "Capitalisation collective obligatoire sur les primes des fonctionnaires, dans la limite de 20 % du traitement indiciaire. Ce n'est pas la pension principale.",
      },
      {
        value: "20,7 Md€",
        label: "FRR, fin 2025",
        detail: "Actif net de la réserve publique. Elle verse à la Cades. Elle ne remplace pas la répartition.",
      },
      {
        value: "16 et 2,5",
        label: "Suède, points de cotisation",
        detail: "16 en répartition. 2,5 vers une prime : choix de fonds, ou fonds public par défaut. Règle étrangère.",
      },
    ],
    facts: [
      {
        heading: "Le fonds commun ne demande pas de choisir un titre",
        paragraphs: [
          "Le document de travail du secrétariat général du Conseil d'orientation des retraites, du 18 décembre 2025, écrit qu'il n'engage pas le Conseil. Il décrit la capitalisation ainsi : les cotisations sont épargnées et investies par un organisme. Chaque cotisant a un compte personnel, ou il participe à un fonds commun. En France, le système obligatoire repose très largement sur la répartition. Les deux régimes obligatoires en capitalisation collective nommés sont le régime additionnel de la fonction publique, assis sur les primes et indemnités dans la limite de 20 % du traitement indiciaire, et un volet du régime complémentaire des pharmaciens. Les actifs du régime additionnel couvrent ses engagements. Ils ne sont pas les réserves d'un régime en répartition.",
          "L'article L.135-6 crée le Fonds de réserve pour les retraites, établissement public de l'État. Sa mission principale est de gérer les sommes qui lui sont affectées pour constituer des réserves contribuant à la pérennité des régimes, au profit de l'assurance vieillesse du régime général. À compter de 2025, il verse chaque année 1,45 milliard d'euros à la Caisse d'amortissement de la dette sociale, dans la limite de ses réserves. Son rapport annuel arrête l'actif net à 20,7 milliards d'euros fin 2025, après 20,4 milliards fin 2024. Ce stock n'est pas une pension versée, et il n'est pas un compte ouvert au nom de chaque assuré.",
        ],
      },
      {
        heading: "Trois pays, trois mécanismes, aucun n'est la France",
        paragraphs: [
          "Au Canada, hors Québec, la cotisation au Régime de pensions du Canada est obligatoire au-dessus d'un minimum de revenu. La loi de l'office qui place ces sommes lui donne pour objet d'investir afin d'obtenir le meilleur rendement sans risque de perte indu, dans l'intérêt des cotisants et des bénéficiaires. L'assuré ne compose pas le portefeuille. Au 31 mars 2026, l'office annonce 793,3 milliards de dollars canadiens d'actif net, un rendement net de 7,8 % sur l'exercice, et 8,8 % nets annualisés sur dix ans. Le même rapport écrit que, sur cet exercice, le rendement net est resté de 5,4 points derrière ses portefeuilles de référence. Une année et dix ans ne disent pas la pension française.",
          "En Suède, la note du gouvernement compte 18,5 % de revenu ouvrant droit à pension : 16 points financent la pension de revenu, en répartition, et 2,5 points alimentent la pension prime, par capitalisation. Chacun peut y choisir des fonds. Sans choix, le capital va au fonds public présélectionné, AP7 Såfa. Les fonds tampons, de leur côté, placent ce qui reste quand les 16 points dépassent les pensions de l'année, ou complètent quand ils ne suffisent pas. L'assuré ne gère pas ces tampons.",
          "En Norvège, la loi sur le Government Pension Fund, dans sa traduction en vigueur au 1er janvier 2020, dit que les actifs appartiennent à l'État. L'épargne doit soutenir le financement des dépenses de pension du régime national d'assurance, et lisser dans le temps l'usage des recettes pétrolières. Le revenu du fonds mondial est le flux net de trésorerie des activités pétrolières, transféré depuis le budget, et le rendement des placements. Ce n'est pas une cotisation salariale. Le nom « pension » ne transforme pas ce pétrole en un régime où les salariés capitaliseraient eux-mêmes.",
        ],
      },
    ],
    limits: [
      "« C'est nul » et « capital culturel » ne sont pas des indicateurs. Aucun texte lu ne mesure ce capital, ni ne classe les personnes selon lui.",
      "Le régime additionnel de la fonction publique ne porte que sur une part des primes. Le dire du régime général serait une autre phrase.",
      "Le Fonds de réserve ne perçoit plus les recettes qui l'alimentaient avant 2011. Son versement à la Cades est un décaissement, pas la preuve qu'une capitalisation générale est en place.",
      "Le Comité de suivi des retraites, dans la note du 12 novembre 2025, écrit que la capitalisation ne règle pas par elle-même l'équilibre de la répartition, et qu'elle peut détourner des ressources du financement des régimes. Il écrit aussi qu'il n'a pas à trancher entre les avantages et les inconvénients.",
      "7,8 %, 5,4 points d'écart et 8,8 % sont canadiens. 16 et 2,5 sont suédois. Le pétrole est norvégien. Aucun de ces chiffres n'est un rendement promis à un assuré français.",
    ],
    chart: {
      title: "Cotisation publique suédoise, deux parts",
      unit: "points",
      note: "Note du gouvernement suédois. 16 points : pension de revenu, répartition. 2,5 points : pension prime, capitalisation, avec choix ou fonds public par défaut. Total 18,5. Règle étrangère.",
      data: [
        { label: "Répartition", value: 16 },
        { label: "Prime", value: 2.5 },
      ],
    },
    lectures: [
      {
        label: "La lecture du choix laissé à chacun",
        paragraphs: [
          "Elle parle du compte personnel : plan d'épargne retraite, ou prime suédoise quand la personne choisit ses fonds. Dans ce dessin, comprendre les frais, le risque et l'horizon change le résultat. La phrase dit que cette compréhension est inégalement répartie, et elle en conclut que la capitalisation est nulle.",
          "Le document du 18 décembre 2025 rappelle que les rendements publiés sont souvent bruts de frais, et que ces frais peuvent être élevés. La note du 12 novembre 2025 ajoute que basculer des cotisations vers la capitalisation peut les retirer de la répartition, sans en solder le déficit à court terme. Ces deux limites tiennent. Elles ne disent pas que tout fonds commun demande le même savoir.",
        ],
      },
      {
        label: "La lecture du fonds géré pour tous",
        paragraphs: [
          "Elle retient le fonds commun du même document : un organisme place, l'assuré ne choisit pas le titre. C'est le régime additionnel de la fonction publique, la réserve du Fonds de réserve, l'office canadien, les fonds tampons suédois, et le fonds public par défaut de la prime suédoise. Dans ces textes, l'absence d'un savoir financier personnel ne ferme pas le dispositif.",
          "Elle ne peut pas en tirer que la capitalisation « marche » et qu'il faut l'étendre. Le Canada publie une année sous son propre repère. La Norvège place du pétrole, pas des cotisations. Le Fonds de réserve français est une réserve en cours de versement à la Cades. « C'est nul » reste un jugement que ces comptes ne prennent pas.",
        ],
      },
    ],
    sources: [
      {
        title: "Typologie des systèmes de retraite : de la répartition à la capitalisation individuelle",
        publisher: "Secrétariat général du Conseil d'orientation des retraites",
        url: "https://www.cor-retraites.fr/sites/default/files/2025-12/Doc_06_R%C3%A9partition%20%C3%A0%20Capitalisation.pdf",
        date: "Document de travail, séance du 18 décembre 2025",
        note: "N'engage pas le Conseil. Compte personnel ou fonds commun. RAFP et un volet des pharmaciens : capitalisation collective obligatoire. Le régime obligatoire français reste très largement en répartition.",
      },
      {
        title: "Note de présentation générale",
        publisher: "Secrétariat général du Conseil d'orientation des retraites",
        url: "https://www.cor-retraites.fr/sites/default/files/2025-11/Doc_01_Note%20de%20pr%C3%A9sentation%20g%C3%A9n%C3%A9rale_12_novembre_2025_0.pdf",
        date: "12 novembre 2025",
        note: "Le Comité de suivi des retraites : la capitalisation ne règle pas par elle-même l'équilibre de la répartition, et peut détourner des ressources. Il ne tranche pas.",
      },
      {
        title: "Textes fondateurs du Fonds de réserve pour les retraites",
        publisher: "Fonds de réserve pour les retraites",
        url: "https://www.fondsdereserve.fr/wp-content/uploads/2026/02/TEXTES-FONDATEURS-DU-FRR-7-Fevrier-2026-FR.pdf",
        date: "Compilation au 7 février 2026",
        note: "Article L.135-6 : établissement public, réserves pour la pérennité des régimes. À compter de 2025, 1,45 milliard d'euros par an à la Cades, dans la limite des réserves.",
      },
      {
        title: "Rapport annuel 2025",
        publisher: "Fonds de réserve pour les retraites",
        url: "https://www.fondsdereserve.fr/wp-content/uploads/2026/07/FRR-Rapport-Annuel-2025-PAGE.pdf",
        date: "Comptes au 31 décembre 2025",
        note: "Actif net : 20,7 milliards d'euros fin 2025, après 20,4 milliards fin 2024.",
      },
      {
        title: "Contributions to the Canada Pension Plan",
        publisher: "Gouvernement du Canada",
        url: "https://www.canada.ca/en/services/benefits/publicpensions/cpp/contributions.html",
        date: "Page des cotisations, plafonds 2026",
        note: "Hors Québec, cotisation obligatoire au-dessus d'un minimum de revenu. Étranger.",
      },
      {
        title: "Canada Pension Plan Investment Board Act, article 5",
        publisher: "Lois du Canada",
        url: "https://laws-lois.justice.gc.ca/eng/acts/C-8.3/FullText.html",
        date: "Texte consolidé",
        note: "L'office place les sommes transférées dans l'intérêt des cotisants et des bénéficiaires, pour le meilleur rendement sans risque de perte indu. Règle étrangère.",
      },
      {
        title: "Annual Report 2026",
        publisher: "CPP Investments",
        url: "https://cdn2.cppinvestments.com/wp-content/uploads/attachments/CPP-Investments-F26-Annual-Report-English.pdf",
        date: "Exercice clos le 31 mars 2026",
        note: "Actif net 793,3 milliards de dollars canadiens. Rendement net 7,8 % sur l'exercice, 5,4 points sous les portefeuilles de référence. 8,8 % nets annualisés sur dix ans. Étranger.",
      },
      {
        title: "The Swedish pension system in brief",
        publisher: "Gouvernement suédois",
        url: "https://www.government.se/contentassets/c40b1026b5f64cba929445d37d0b3f12/the-swedish-pension-system-in-brief.pdf",
        date: "Note citant des encours à fin 2024 et au 31 octobre 2025",
        note: "18,5 % du revenu ouvrant droit : 16 points en répartition, 2,5 points en capitalisation. Sans choix, le fonds public AP7 Såfa. Étranger.",
      },
      {
        title: "Act relating to the Government Pension Fund",
        publisher: "Ministère des finances, Norvège",
        url: "https://regjeringen.no/contentassets/9d68c55c272c41e99f0bf45d24397d8c/government-pension-fund-act-01.01.2020.pdf",
        date: "Traduction en vigueur au 1er janvier 2020",
        note: "Actifs propriété de l'État. Revenu : flux pétrolier et rendement. Pas une cotisation salariale. La version norvégienne fait foi. Étranger.",
      },
    ],
    argumentaire:
      "« La retraite par capitalisation, c'est nul, car les gens issus de classes pauvres n'ont pas le capital culturel des finances » est partiellement vrai (trop absolu). Le document de travail du Conseil d'orientation des retraites, le 18 décembre 2025, sépare le compte personnel et le fonds commun : dans le second, un organisme place, l'assuré ne choisit pas le titre. En France, cela existe déjà pour le régime additionnel de la fonction publique, dans la limite de 20 % du traitement en primes, et pour la réserve du Fonds de réserve, 20,7 milliards d'euros d'actif net fin 2025, qui verse à la Cades. Ce n'est pas le régime général. Au Canada, un office public place les cotisations obligatoires : 7,8 % de rendement net sur l'exercice clos le 31 mars 2026, 5,4 points sous son repère cette année-là, 8,8 % sur dix ans. En Suède, 16 points restent en répartition et 2,5 points vont à une prime, avec un fonds public si personne ne choisit. En Norvège, le fonds reçoit le pétrole de l'État, pas les cotisations. Aucun de ces textes ne mesure un capital culturel, ni ne dit que la capitalisation est nulle ou qu'il faut l'étendre. Sources : Conseil d'orientation des retraites, Fonds de réserve, lois canadienne et norvégienne, gouvernement suédois.",
  },
  {
    slug: "etrangers-rsa-travaillent-pas",
    title: "Les étrangers ne travaillent pas, ils sont au RSA et profitent du contribuable",
    themes: ["travail", "immigration", "fiscalite"],
    tags: ["emploi", "RSA", "nationalité"],
    verdict: "faux",
    solidity: 2,
    international: [
      "Les taux cités sont ceux de l'enquête Emploi en France. Le focus du Conseil d'analyse économique résume des études sur les immigrés, personne née étrangère à l'étranger, pas sur la seule nationalité actuelle. Ce n'est pas un solde européen.",
    ],
    argumentaireCourt:
      "En 2024, hors étudiants et retraités, 80,1 % sont en emploi. Les étrangers sont à 17,7 points de moins, les hors-UE à 22,6. La majorité travaille. La DREES ne répartit pas le RSA par nationalité.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase dit que les étrangers, comme groupe, ne travaillent pas et vivent du RSA. En 2024, dans l'enquête Emploi, 80,1 % des 15-64 ans ni étudiants ni retraités occupent un emploi. Le taux des personnes de nationalité étrangère est inférieur de 17,7 points, celui des nationalités hors Union européenne de 22,6 points.",
      "Retranchés du taux d'ensemble, ces écarts laissent environ 62 % et 57 %. Dans les deux cas, la majorité du groupe est en emploi. L'écart est réel. « Ne travaillent pas » va au-delà.",
      "La fiche 2025 de la DREES sur le RSA ne répartit pas les allocataires par nationalité. Fin 2023, 3,70 millions de personnes sont couvertes, soit 5,4 % de la population, sans dire quelle part est étrangère. L'accès des étrangers est soumis à des conditions de séjour.",
    ],
    figures: [
      {
        value: "80,1 %",
        label: "En emploi, 2024",
        detail: "15-64 ans, ni étudiants ni retraités, logement ordinaire. Enquête Emploi.",
      },
      {
        value: "−17,7 pts",
        label: "Nationalité étrangère",
        detail: "Écart de taux d'emploi avec l'ensemble. Environ 62 % restent en emploi. Les binationaux français sont classés comme Français.",
      },
      {
        value: "−22,6 pts",
        label: "Hors Union européenne",
        detail: "Écart publié. Environ 57 % en emploi. Les étrangers de l'Union européenne sont à 3,7 points sous l'ensemble.",
      },
      {
        value: "5,4 %",
        label: "Personnes couvertes par le RSA",
        detail: "Fin 2023, 3,70 millions de personnes, toute nationalité. La fiche DREES ne donne pas la part étrangère.",
      },
    ],
    facts: [
      {
        heading: "Un écart d'emploi, pas une absence d'emploi",
        paragraphs: [
          "Le dossier de l'Insee sur l'emploi, le chômage et les revenus du travail, édition 2025, mesure l'enquête Emploi 2024 sur les personnes de 15 à 64 ans qui ne sont ni étudiantes ni retraitées. 80,1 % occupent un emploi. La nationalité française est à 1,9 point au-dessus. La nationalité étrangère est à 17,7 points en dessous. À l'intérieur, l'Union européenne est à 3,7 points en dessous et le hors Union européenne à 22,6 points. L'Insee classe comme Français les binationaux qui ont la nationalité française.",
          "80,1 moins 17,7 font 62,4. 80,1 moins 22,6 font 57,5. Ce sont les taux que donnent les écarts publiés, pas une deuxième enquête. La majorité de chaque groupe est en emploi. Le même tableau dit autre chose sur le hors Union européenne : la part au chômage est supérieure de 4,4 points, celle du halo du chômage de 8,0 points, celle des inactifs hors halo de 10,2 points. Ces parts décrivent où se trouve l'écart. Elles ne disent pas que le groupe est au RSA.",
          "À autres caractéristiques égales, l'Insee estime encore un écart : le taux d'emploi des étrangers hors Union européenne est inférieur de 17 points à celui des personnes de nationalité française. Ce n'est pas le même chiffre que les 22,6 points, qui ne tiennent pas compte de l'âge, du diplôme ou de la situation familiale. Les deux écarts existent. Aucun n'est une absence de travail.",
        ],
      },
      {
        heading: "Le RSA n'est pas la situation publiée du groupe",
        paragraphs: [
          "La fiche DREES de l'édition 2025 compte, fin 2023, 1,85 million de foyers au RSA et 3,70 millions de personnes couvertes avec les conjoints et les enfants, soit 5,4 % de la population. 23 % des foyers perçoivent aussi la prime d'activité. Cette fiche ne coupe pas ces effectifs par nationalité. Dire « ils sont au RSA » remplace une série qui n'est pas dans ce document.",
          "Service-public publie les conditions. Un Européen doit avoir un droit au séjour et, sauf travail déclaré, arrêt ou inscription comme demandeur d'emploi après un travail, avoir vécu en France depuis au moins trois mois. Quelqu'un qui est en France pour le seul motif d'y chercher un emploi ne peut pas avoir le RSA. Un ressortissant d'un autre pays doit, notamment, avoir depuis au moins cinq ans un titre permettant de travailler, ou une carte de résident, ou le statut de réfugié, d'apatride ou de protection subsidiaire. La condition de cinq ans n'est pas appliquée aux personnes de nationalité algérienne, selon la même page. Ces règles n'ouvrent pas le RSA à tout étranger présent en France.",
          "« Profitent du contribuable » n'est pas une ligne de l'enquête Emploi. Le focus de novembre 2021 du Conseil d'analyse économique, qui n'engage que ses auteurs, résume des travaux sur les immigrés : la contribution nette aux finances publiques est en général dans une fourchette de plus ou moins 0,5 % du PIB. Pour la France, sur 1979-2011, elle est globalement négative et reste dans cette fourchette, réduite à plus ou moins 0,2 % si l'on écarte 2011. Le même texte écrit que cette population ne peut pas être tenue pour responsable du déficit primaire. L'objet est l'immigré, pas l'étranger au sens de la nationalité actuelle, et la période s'arrête en 2011.",
        ],
      },
    ],
    limits: [
      "62,4 % et 57,5 % sont 80,1 moins les écarts publiés. L'Insee publie les écarts. Le champ exclut les étudiants et les retraités. Ce n'est pas le taux d'emploi de tous les 15-64 ans, qui est un autre tableau.",
      "Immigré et étranger ne se confondent pas. Une personne née étrangère à l'étranger peut avoir la nationalité française. Elle est alors du côté français de ce tableau si elle a cette nationalité.",
      "La part des allocataires du RSA qui sont étrangers n'est pas dans la fiche DREES lue. L'absence de cette coupe ne prouve ni qu'elle est nulle, ni qu'elle est majoritaire.",
      "Le focus de 2021 décrit des immigrés, jusqu'en 2011. Une contribution nette légèrement négative dans ces études n'est pas le slogan, et elle n'est pas un solde 2024.",
      "Être en emploi au sens de l'enquête, c'est avoir travaillé au moins une heure pendant la semaine de référence, ou être absent de son emploi pour un motif prévu. Ce n'est pas un temps plein toute l'année.",
    ],
    chart: {
      title: "Taux d'emploi, 15-64 ans ni étudiants ni retraités, 2024",
      unit: "%",
      note: "Insee, enquête Emploi 2024. Ensemble publié : 80,1 %. Français, étrangers et hors UE : 80,1 plus l'écart publié (+1,9, −17,7 et −22,6 points). Les binationaux français sont classés comme Français.",
      data: [
        { label: "Ensemble", value: 80.1 },
        { label: "Français", value: 82 },
        { label: "Étrangers", value: 62.4 },
        { label: "Hors UE", value: 57.5 },
      ],
    },
    lectures: [
      {
        label: "La lecture du groupe qui ne travaille pas",
        paragraphs: [
          "Elle retient l'écart, pas le niveau. 22,6 points de moins hors Union européenne, et encore 17 points à autres caractéristiques égales, plus une part plus haute au chômage, dans le halo et dans l'inactivité. Pour elle, « ne travaillent pas » est une façon de dire que l'accès à l'emploi est structurellement plus faible, et que le RSA et les finances publiques en portent le coût.",
          "Le tableau ne lui donne pas l'absence de travail : 57,5 % du groupe hors Union européenne, dans ce champ, occupent un emploi. Il ne lui donne pas non plus la part du RSA. Le focus de 2021 lui donne une contribution nette souvent proche de zéro, parfois légèrement négative, pour une autre population et une période close en 2011. Ce n'est pas « ils profitent » comme description du groupe.",
        ],
      },
      {
        label: "Ce que l'enquête mesure",
        paragraphs: [
          "Elle s'arrête aux taux. La majorité des étrangers de ce champ est en emploi, y compris hors Union européenne. L'écart de 17,7 points et celui de 22,6 points sont dans le même dossier. Ils empêchent de dire que les taux sont les mêmes. Ils n'autorisent pas « ne travaillent pas ».",
          "Le RSA reste une prestation sous conditions de ressources et de séjour. La fiche DREES ne dit pas que les étrangers en sont les bénéficiaires. Les études résumées en 2021 ne font pas de l'immigration la cause du déficit primaire.",
        ],
      },
    ],
    sources: [
      {
        title: "Emploi, chômage, revenus du travail, édition 2025, dossier",
        publisher: "Insee Références",
        url: "https://www.insee.fr/fr/statistiques/fichier/8376896/ECRT2025-D1.pdf",
        date: "Enquête Emploi 2024",
        note: "80,1 % en emploi parmi les 15-64 ans ni étudiants ni retraités. Nationalité étrangère : −17,7 points. Hors Union européenne : −22,6 points. À autres caractéristiques égales, −17 points par rapport aux Français pour le hors Union européenne.",
      },
      {
        title: "Le revenu de solidarité active (RSA), fiche 23",
        publisher: "DREES, Minima sociaux et prestations de solidarité, édition 2025",
        url: "https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-12/MS2025%20-%20Fiche%2023%20-%20Le%20revenu%20de%20solidarit%C3%A9%20active%20%28RSA%29.pdf",
        date: "Fin 2023, et évolution jusqu'à fin 2024",
        note: "1,85 million de foyers, 3,70 millions de personnes couvertes, 5,4 % de la population. Pas de répartition par nationalité dans cette fiche.",
      },
      {
        title: "RSA : demandeur de 25 ans et plus",
        publisher: "Service-public",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F19778",
        date: "Page des conditions de nationalité",
        note: "Européens : droit au séjour et, hors cas de travail, trois mois de résidence. Autres pays : notamment cinq ans de titre permettant de travailler, avec des exceptions, dont la nationalité algérienne pour cette durée.",
      },
      {
        title: "Immigration et finances publiques, Focus n° 72",
        publisher: "Conseil d'analyse économique",
        url: "https://cae-eco.fr/static/pdf/cae-focus072.pdf",
        date: "Novembre 2021",
        note: "N'engage que les auteurs. Contribution nette des immigrés en général entre −0,5 % et +0,5 % du PIB. France, 1979-2011 : globalement négative, dans cette fourchette. Pas la nationalité actuelle, pas un solde après 2011.",
      },
      {
        title: "Indicateurs de l'intégration des immigrés 2023",
        publisher: "OCDE / UE",
        url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2023/06/indicators-of-immigrant-integration-2023_70d202c4/d5253a21-fr.pdf",
        date: "2021 / publié 2023",
        note: "France : emploi nés à l'étranger ≈ 61 % vs ≈ 70 % nés dans le pays — majorité en emploi.",
      },
    ],
    argumentaire:
      "« Les étrangers ne travaillent pas, ils sont au RSA et profitent du contribuable » est faux pour le groupe. En 2024, parmi les 15-64 ans ni étudiants ni retraités, 80,1 % sont en emploi. La nationalité étrangère est 17,7 points en dessous, le hors Union européenne 22,6 points : il reste environ 62 % et 57 % en emploi. L'écart est publié, l'absence de travail ne l'est pas. Fin 2023, le RSA couvre 5,4 % de la population, et la fiche de la DREES ne donne pas la part étrangère. L'accès est soumis à des conditions de séjour. Les travaux résumés en 2021 placent la contribution nette des immigrés, autre objet et période close en 2011, dans une fourchette de plus ou moins 0,5 % du PIB. Sources : Insee, DREES, Service-public, Conseil d'analyse économique.",
  },
  {
    slug: "fermer-cnews",
    title: "Il faut fermer CNews, ils tiennent des propos dangereux et poussent les gens à être racistes",
    themes: ["societe"],
    tags: ["CNews", "Arcom", "pluralisme"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "Ofcom : gradation des sanctions (amende, correction, retrait de licence en dernier recours). Constat de manquements ≠ obligation immédiate de « fermer » une chaîne.",
    ],
    argumentaireCourt:
      "« Il faut fermer CNews » dépasse les décisions. Le 24 juillet 2026, l'Arcom sanctionne deux séquences de 2025 : 200 000 euros, incitation à la haine. Le 12 juin 2026, mise en demeure sur le pluralisme. L'autorisation reste.",
    reviewed: "2026-11-15",
    summary: [
      "« Il faut » est un choix. Les décisions ouvertes ne retirent pas l'autorisation de CNews. Elles constatent des manquements, et elles prononcent une amende ou une mise en demeure.",
      "Le 24 juillet 2026, l'Arcom prononce 200 000 euros pour deux séquences de l'émission « 100 % Politique », les 2 juin et 1er septembre 2025. Elle les juge de nature à inciter à la haine et à encourager des comportements discriminatoires en raison de l'origine ou de la religion. Elle ne mesure pas un effet sur les téléspectateurs.",
      "Le 12 juin 2026, la même autorité met en demeure la chaîne de respecter le pluralisme, après avoir vu un mois de mars 2025 souvent univoque. Le Conseil d'État, le 13 février 2024, avait déjà dit que le pluralisme ne se réduit pas au temps de parole des personnalités politiques.",
    ],
    figures: [
      { value: "200 000 €", label: "Sanction du 24 juillet 2026", detail: "Deux séquences de 2025. Incitation à la haine et discrimination selon l'origine ou la religion. Pas un retrait d'autorisation." },
      { value: "Mars 2025", label: "Mise en demeure", detail: "12 juin 2026. Déséquilibre manifeste et durable du pluralisme sur un mois visionné. La ligne éditoriale, elle, reste permise." },
      { value: "168 heures", label: "L'échantillon", detail: "Émissions les plus regardées de mars 2025. Plus de trois quarts des séquences convergent sur plusieurs thèmes dominants." },
      { value: "Libre", label: "L'article 1er de 1986", detail: "La communication est libre. La limite écrite est le pluralisme, pas une obligation de fermer une chaîne." },
    ],
    facts: [
      {
        heading: "Une amende, pas une fermeture",
        paragraphs: [
          "La décision du 24 juillet 2026 vise deux séquences. Le 2 juin 2025, une vidéo et les commentaires en plateau présentent des violences après une finale de football comme le fait de personnes issues de l'immigration, décrites comme une civilisation étrangère et un danger. Le 1er septembre 2025, une séquence sur une élue belge présente l'islam comme une religion de conquête et parle d'un grand remplacement. L'Arcom juge que ces propos, sans contradiction suffisante, sont de nature à susciter le rejet et à inciter à la haine, au sens de l'article 15 de la loi du 30 septembre 1986 et de la convention de la chaîne. La sanction est de 200 000 euros. La décision rappelle des manquements antérieurs aux mêmes obligations, en 2021 et en 2024. Elle ne prononce pas la suspension du service, que l'article 42-1 permet pourtant parmi les sanctions.",
          "Le mot de la décision est « incitation à la haine » et « comportements discriminatoires » en raison de l'origine ou de la religion. Cette fiche n'a pas ouvert un jugement pénal qui condamnerait la chaîne du chef de propos racistes. Elle n'a pas non plus ouvert une mesure d'audience qui dirait que ces séquences rendent les téléspectateurs racistes.",
        ],
      },
      {
        heading: "Le pluralisme est une obligation, pas une fermeture",
        paragraphs: [
          "L'article 1er de la loi du 30 septembre 1986 dit que la communication au public est libre, et que cette liberté ne peut être limitée que dans la mesure requise, notamment, par le caractère pluraliste de l'expression des courants de pensée et d'opinion. Le 13 février 2024, le Conseil d'État juge que l'Arcom doit regarder la diversité des points de vue de l'ensemble des participants, pas seulement le temps d'antenne des personnalités politiques.",
          "Le 12 juin 2026, après 168 heures de mars 2025, l'Arcom constate que, sur les thèmes dominants, plus de trois quarts des séquences convergent, et que d'autres points de vue du débat public y sont rares. Elle met en demeure. La même décision écrit qu'une ligne éditoriale reste permise, et que le pluralisme n'exige pas l'équilibre dans chaque émission. Il s'oppose à un déséquilibre manifeste et durable.",
        ],
      },
    ],
    limits: [
      "200 000 euros sanctionnent deux séquences. Ils ne qualifient pas l'ensemble des heures de la chaîne.",
      "« Poussent les gens à être racistes » serait un effet mesuré sur le public. Aucune des décisions lues ne publie cet effet.",
      "La mise en demeure porte sur mars 2025. Elle ne dit pas ce que donne un autre mois.",
      "Cette fiche n'ouvre pas un recours qui aurait annulé l'amende ou la mise en demeure.",
    ],
    lectures: [
      {
        label: "La lecture de la fermeture",
        paragraphs: [
          "Elle prend l'amende pour incitation à la haine, les sanctions rappelées de 2021 et 2024, et le mois de mars 2025 jugé univoque. Pour elle, des propos de cette nature, répétés, justifient de retirer l'autorisation, et le mot « racistes » nomme ce que l'article 15 appelle la haine fondée sur l'origine ou la religion.",
          "Les décisions ne franchissent pas ce pas. Elles amendent et mettent en demeure. Elles n'écrivent pas que les téléspectateurs en deviennent racistes.",
        ],
      },
      {
        label: "La lecture de la liberté éditoriale",
        paragraphs: [
          "Elle part de l'article 1er : la communication est libre, et le pluralisme en est une limite, pas une peine de disparition. La décision du 12 juin 2026 dit elle-même qu'une ligne éditoriale et des émissions de débat restent permises. Une amende sur deux séquences n'est pas un motif publié de fermer la chaîne.",
          "Elle ne peut pas dire qu'aucune séquence n'a été jugée. Le 24 juillet 2026, deux séquences le sont, pour l'incitation à la haine et la discrimination.",
        ],
      },
    ],
    sources: [
      {
        title: "Ofcom broadcast standards / sanctions",
        publisher: "Ofcom",
        url: "https://www.ofcom.org.uk/tv-radio-and-on-demand/broadcast-standards",
        date: "Cadre",
      },
      {
        title: "Décision du 24 juillet 2026 portant sanction",
        publisher: "Arcom",
        url: "https://www.arcom.fr/se-documenter/espace-juridique/decisions/decision-du-24-juillet-2026-portant-sanction-lencontre-de-la-societe-dexploitation-dun-service-dinformation-sesi",
        date: "24 juillet 2026",
        note: "200 000 euros. Séquences du 2 juin et du 1er septembre 2025. Article 15 et convention : incitation à la haine, discrimination selon l'origine ou la religion.",
      },
      {
        title: "Décision du 12 juin 2026 mettant en demeure",
        publisher: "Arcom",
        url: "https://www.arcom.fr/se-documenter/espace-juridique/decisions/decision-du-12-juin-2026-mettant-en-demeure-la-societe-dexploitation-dun-service-dinformation",
        date: "12 juin 2026",
        note: "Pluralisme, mois de mars 2025, 168 heures. Déséquilibre manifeste et durable. La ligne éditoriale n'est pas interdite.",
      },
      {
        title: "Décision n° 463162",
        publisher: "Conseil d'État",
        url: "https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2024-02-13/463162",
        date: "13 février 2024",
        note: "Le pluralisme s'apprécie sur l'ensemble des participants, pas seulement sur le temps de parole politique.",
      },
    ],
    argumentaire:
      "« Il faut fermer CNews, ils poussent les gens à être racistes » est trop catégorique. Le 24 juillet 2026, l'Arcom sanctionne deux séquences de 2025 de 200 000 euros : elle les juge de nature à inciter à la haine et à la discrimination selon l'origine ou la religion. Le 12 juin 2026, elle met en demeure la chaîne pour un déséquilibre manifeste et durable du pluralisme en mars 2025. L'article 1er de 1986 pose une communication libre, limitée par ce pluralisme. Aucune de ces décisions ne retire l'autorisation, ni ne mesure un effet sur les téléspectateurs. Sources : Arcom, Conseil d'État.",
  },
  {
    slug: "francais-pas-de-racines",
    title: "Les Français n'ont pas de racines",
    themes: ["societe", "education"],
    tags: ["Gaulois", "nation", "César"],
    verdict: "trop-categorique",
    solidity: 3,
    international: ["César écrit sur la Gaule du Ier siècle avant notre ère, un espace plus large que la France actuelle. Renan parle en 1882 de la nation française, pas d'un peuple gaulois unique."],
    argumentaireCourt:
      "César divise la Gaule en trois, langues et lois différentes. Le CNRS compte une centaine de peuples. Renan : les limites de 1789 n'étaient pas naturelles. « Pas de racines » va plus loin.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase dit une absence. Les textes lus disent autre chose : des peuples nombreux, puis une nation construite, dont les limites ne sont pas celles d'un sol éternel.",
      "Au livre I de la Guerre des Gaules, César écrit que la Gaule est divisée en trois parties, Belges, Aquitains et Celtes, que dans sa langue il appelle Gaulois, et que tous ces peuples diffèrent par la langue, les coutumes et les lois. Le Journal du CNRS décrit, à la veille de la conquête, une mosaïque d'une centaine de peuples, chacun avec son gouvernement et son armée.",
      "En 1882, Ernest Renan écrit que les limites de la France en 1789 n'avaient rien de naturel ni de nécessaire, et que la maison capétienne a ajouté une large zone à l'étroite lisière du traité de Verdun. « Pas de racines » va plus loin que cette construction.",
    ],
    figures: [
      { value: "Trois", label: "Parties, selon César", detail: "Belges, Aquitains, Celtes appelés Gaulois. Langues, coutumes et lois différentes. Guerre des Gaules, livre I." },
      { value: "Une centaine", label: "Peuples, veille de la conquête", detail: "Journal du CNRS : mosaïque de peuples, fédérations et collectivités. Chacun a son gouvernement et son armée." },
      { value: "1789", label: "Des limites non naturelles", detail: "Renan : rien de naturel ni de nécessaire. La zone capétienne s'ajoute à la lisière du traité de Verdun." },
      { value: "Un savoir-faire", label: "Ce que la division n'efface pas", detail: "Le même article du CNRS décrit des fermes, des monnaies, un artisanat du métal. Des peuples distincts partagent des techniques." },
    ],
    facts: [
      {
        heading: "Pas un seul peuple au Ier siècle avant notre ère",
        paragraphs: [
          "La traduction de la Guerre des Gaules ouverte ici commence ainsi : la Gaule, dans son ensemble, est divisée en trois parties. L'une est habitée par les Belges, l'autre par les Aquitains, la troisième par ceux qui se nomment Celtes et que César appelle Gaulois. Tous ces peuples diffèrent entre eux par la langue, les coutumes et les lois. La suite du livre montre des ligues et des refus : les Rèmes disent à César qu'ils n'ont pas partagé le sentiment des autres Belges. « Un peuple uni » n'est pas cette description.",
          "Le Journal du CNRS, en s'appuyant sur des archéologues, écrit qu'au Ier siècle avant notre ère l'espace est une mosaïque d'une centaine de peuples. Chaque peuple-État a son gouvernement et son armée. Le même article dit que ces peuples partagent un savoir-faire, en agriculture, en artisanat du métal et en monnaie, et que l'image du barbare chevelu a été martelée à partir de la conquête, puis au XVIIIe siècle, sous le Second Empire et sous la Troisième République. La division politique ne se confond pas avec une absence de techniques communes.",
        ],
      },
      {
        heading: "Une nation plus tardive n'est pas un sol sans histoire",
        paragraphs: [
          "Dans la conférence publiée sous le titre « Qu'est-ce qu'une nation ? », Renan distingue les nations, comme la France, d'autres groupements, dont ceux que la race ou plutôt la langue établit entre des branches de peuples. Il écrit que les limites de la France en 1789 n'avaient rien de naturel ni de nécessaire, et que la large zone ajoutée par la maison capétienne à l'étroite lisière du traité de Verdun fut l'acquisition de cette maison. Ce texte décrit une formation politique. Il ne dit pas que les habitants n'ont pas d'histoire avant 1789.",
          "« Les Français n'ont pas de racines » prend la pluralité gauloise et les frontières construites, et il en fait un vide. « Les Gaulois ne sont pas un peuple uni » reste proche de César et du CNRS pour le Ier siècle avant notre ère. L'étendre à toute l'histoire française dépasse ces deux textes.",
        ],
      },
    ],
    limits: [
      "César est une source de conquérant. Le CNRS écrit qu'il simplifie à l'extrême. Son dénombrement en trois parties n'est pas un recensement.",
      "La centaine de peuples est l'ordre de grandeur donné par le Journal du CNRS. Ce n'est pas une liste officielle fermée.",
      "Renan parle de la nation comme principe politique. Cette fiche n'ouvre pas un texte où il dirait qu'une population n'a aucun passé.",
      "Le territoire de la Gaule de César n'est pas le territoire français de 2026.",
    ],
    lectures: [
      {
        label: "La lecture de l'absence de peuple originel",
        paragraphs: [
          "Elle retient César et le CNRS : pas un peuple unique, des cités jalouses de leur indépendance, et une formule scolaire, « nos ancêtres les Gaulois », que le Journal du CNRS rattache à une image fabriquée. Pour elle, parler de racines françaises comme d'un sang gaulois continu est une légende.",
          "Renan lui donne les frontières de 1789, qui ne sont ni naturelles ni nécessaires. Il ne lui donne pas la phrase « pas de racines ». Une nation construite a quand même une chronique.",
        ],
      },
      {
        label: "La lecture d'une histoire quand même",
        paragraphs: [
          "Elle retient les techniques communes, les fermes, les monnaies, puis la lisière de Verdun et les annexions capétiennes. Pour elle, des peuples séparés et une nation tardive sont encore des racines, au sens d'une suite de faits situés.",
          "Elle ne peut pas refaire de ces peuples un seul Gaulois. Le premier paragraphe de César dit le contraire.",
        ],
      },
    ],
    sources: [
      {
        title: "La Guerre des Gaules, livre I",
        publisher: "Jules César, traduction consultée",
        url: "https://www.classiques.uqam.ca/classiques/cesar_jules/guerre_des_gaules/guerre_des_gaules.pdf",
        date: "Ier siècle avant notre ère",
        note: "Trois parties. Langue, coutumes et lois différentes. Les Rèmes se distinguent des autres Belges.",
      },
      {
        title: "Qui étaient vraiment les Gaulois ?",
        publisher: "Le Journal du CNRS",
        url: "https://lejournal.cnrs.fr/articles/qui-etaient-vraiment-les-gaulois",
        date: "Article du 25 août 2014, repris d'un texte de 2010",
        note: "Mosaïque d'une centaine de peuples. Savoir-faire partagé. L'image du barbare est une construction reprise au XVIIIe siècle et après.",
      },
      {
        title: "Qu'est-ce qu'une nation ?",
        publisher: "Ernest Renan, conférence",
        url: "https://agora.qc.ca/documents/Nation--Quest-ce_quune_nation_par_Ernest_Renan",
        date: "1882",
        note: "Les limites de la France en 1789 n'avaient rien de naturel ni de nécessaire. Zone capétienne ajoutée à la lisière du traité de Verdun.",
      },
    ],
    argumentaire:
      "« Les Français n'ont pas de racines » est trop catégorique. César écrit que la Gaule est divisée en trois et que ces peuples diffèrent par la langue, les coutumes et les lois. Le Journal du CNRS décrit une centaine de peuples à la veille de la conquête, avec des techniques communes. Renan, en 1882, écrit que les limites de 1789 n'avaient rien de naturel : la maison capétienne a élargi la lisière du traité de Verdun. « Les Gaulois ne sont pas un peuple uni » reste proche du premier texte. « Pas de racines » efface la suite. Sources : Guerre des Gaules, Journal du CNRS, Renan.",
  },
  {
    slug: "lumieres-meilleure-periode",
    title: "La France des Lumières est la meilleure des périodes",
    themes: ["education", "societe"],
    tags: ["Lumières", "Moyen Âge", "sorcellerie"],
    verdict: "non-etabli",
    solidity: 5,
    international: ["Ludovic Viallet décrit une chasse européenne, née dans les Alpes au XVe siècle, dont le pic dépasse la France. Le Parlement de Paris est, lui, un fait français."],
    argumentaireCourt:
      "« Les Lumières sont la meilleure période » est un choix. La chasse aux sorcières de masse naît à la fin du Moyen Âge et culmine entre 1580 et 1630. Le classement des époques n'est pas une mesure.",
    reviewed: "2026-11-15",
    summary: [
      "« La meilleure » classe des époques. Aucun texte lu ne donne à ce classement une unité de mesure.",
      "Un cliché colle les bûchers de sorcières au Moyen Âge tout entier. Dans un entretien du 19 septembre 2023, l'historien Ludovic Viallet situe la naissance du phénomène de masse dans le deuxième quart du XVe siècle, et son paroxysme entre 1580 et 1630.",
      "Le reflux, dit-il, dure près d'un siècle et demi. Le Parlement de Paris casse systématiquement des condamnations à partir des années 1570-1580. Ce calendrier ne fait pas du XVIIIe siècle la période qui aurait découvert le fait, ni du Moyen Âge le siècle unique des bûchers.",
    ],
    figures: [
      { value: "XVe siècle", label: "La naissance du phénomène de masse", detail: "Deuxième quart du siècle, dans les Alpes, selon Viallet. La fin du Moyen Âge, pas l'an mil." },
      { value: "1580-1630", label: "Le paroxysme", detail: "Après le Moyen Âge classique. Avant le siècle qu'on appelle les Lumières." },
      { value: "1570-1580", label: "Le Parlement de Paris", detail: "Il casse des condamnations faute de preuves, selon le même entretien. Le reflux est politique et judiciaire." },
      { value: "Un choix", label: "« La meilleure »", detail: "Aucune de ces dates ne classe une époque au-dessus d'une autre." },
    ],
    facts: [
      {
        heading: "Un pic qui n'est pas l'an mil",
        paragraphs: [
          "Retronews publie le 19 septembre 2023 un entretien avec Ludovic Viallet. Il dit que la grande chasse aux sorcières naît dans les Alpes dans le deuxième quart du XVe siècle, gagne l'Europe par vagues, atteint son paroxysme entre 1580 et 1630, puis régresse. Des mentions de sorciers existent avant le XVe siècle. Le crime, tel qu'il le décrit, se cristallise en une dizaine d'années à la fin du Moyen Âge, sous la plume de clercs et de juges laïcs.",
          "Il ajoute que le reflux dure près de cent cinquante ans, et que ce n'est pas un retournement soudain. À partir des années 1570-1580, le Parlement de Paris casse systématiquement les condamnations de première instance, faute de preuves tirées des aveux. Les bûchers y deviennent, dit-il, un danger pour l'ordre public. La sécularisation qu'il mentionne commence au XVIIe siècle. Cet entretien ne dit pas que le XVIIIe siècle a aboli d'un coup une pratique médiévale uniforme.",
        ],
      },
      {
        heading: "Le classement reste un choix",
        paragraphs: [
          "Dire que les Lumières sont la meilleure période compare des siècles selon une valeur. Les dates de Viallet corrigent un calendrier : le paroxysme des bûchers est moderne, la naissance du phénomène de masse est à la fin du Moyen Âge. Elles ne disent pas quelle période il faudrait préférer.",
          "Coller toute la chasse au seul Moyen Âge rate le pic de 1580-1630. Coller toute la chasse aux seules Lumières rate le XVe siècle et le rôle du Parlement de Paris dès la fin du XVIe. Les deux raccourcis dépassent l'entretien.",
        ],
      },
    ],
    limits: [
      "L'entretien date un phénomène européen. Il ne compte pas les victimes, et cette fiche n'invente pas ce total.",
      "« Les Lumières » désignent ici le XVIIIe siècle tel que la phrase le nomme. Viallet ne dresse pas le bilan de ce siècle.",
      "D'autres clichés, la saleté ou l'ignorance généralisées, ne sont pas mesurés dans les pages lues. Cette fiche ne les transforme pas en faits.",
    ],
    lectures: [
      {
        label: "La lecture qui classe les Lumières au-dessus",
        paragraphs: [
          "Elle voit dans le XVIIIe siècle la sortie des bûchers, de l'arbitraire et des images d'un Moyen Âge ignorant. Le reflux décrit par Viallet existe. Il commence bien avant ce siècle, et il dure longtemps. L'entretien ne décerne pas un premier prix.",
        ],
      },
      {
        label: "La lecture qui défend le Moyen Âge contre le cliché",
        paragraphs: [
          "Elle dit que les bûchers de masse ne sont pas l'an mil, et qu'une image d'un Moyen Âge uniforme les y a placés. Viallet situe le paroxysme entre 1580 et 1630. Il situe aussi la naissance du phénomène à la fin du Moyen Âge. Corriger ce calendrier ne fait pas du Moyen Âge une période sans persécution, ni des Lumières une période mesurée comme la meilleure.",
        ],
      },
    ],
    sources: [
      {
        title: "Du balai au bûcher : les chasses aux sorcières des XVIe et XVIIe siècles",
        publisher: "Retronews, entretien avec Ludovic Viallet",
        url: "https://www.retronews.fr/justice/interview/2023/09/19/ludovic-viallet-chasse-aux-sorcieres",
        date: "19 septembre 2023",
        note: "Naissance dans le deuxième quart du XVe siècle. Paroxysme 1580-1630. Parlement de Paris à partir des années 1570-1580. Reflux long, pas un basculement soudain.",
      },
    ],
    argumentaire:
      "« La France des Lumières est la meilleure des périodes » est un choix. Aucune série lue ne classe les époques. Sur un cliché souvent collé au Moyen Âge, Ludovic Viallet situe la chasse aux sorcières de masse à la fin du Moyen Âge, son pic entre 1580 et 1630, et un rôle du Parlement de Paris dès les années 1570-1580. Le XVIIIe siècle n'est pas, dans cet entretien, le moment unique de la fin des bûchers. Source : Retronews, 19 septembre 2023.",
  },
  {
    slug: "esclaves-pyramides",
    title: "Les esclaves ont construit les pyramides d'Égypte",
    themes: ["education", "societe"],
    tags: ["Gizeh", "pyramides", "ouvriers"],
    verdict: "trop-categorique",
    solidity: 2,
    international: ["Les fouilles citées portent sur le plateau de Gizeh, en Égypte. Elles ne décrivent pas chaque pyramide du pays, ni un chantier d'un autre siècle."],
    argumentaireCourt:
      "« Les esclaves ont construit les pyramides » est trop catégorique pour Gizeh. Le ministère égyptien décrit une ville d'ouvriers nourris par l'État, des fractures souvent ressoudées, et des tombes à côté du chantier. Pas un salaire publié.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase donne aux pyramides une main-d'œuvre servile. Pour les complexes de Khéphren et de Mykérinos, le ministère égyptien du tourisme et des antiquités décrit autre chose : une ville d'ouvriers, Heit el-Ghorab, nourrie par l'État.",
      "Les ossements montrent un travail physique dur et des os cassés. La plupart ont été correctement ressoudés. Le ministère en tire que les ouvriers étaient bien nourris et soignés. Leurs tombes sont à côté de la ville.",
      "Mark Lehner, qui a fouillé ce site, dit que ces bâtisseurs n'étaient pas des esclaves au sens moderne. Il parle d'un travail obligatoire, qui va de l'esclavage connu ailleurs jusqu'à une obligation communautaire. Aucune page lue ne publie un salaire.",
    ],
    figures: [
      { value: "Heit el-Ghorab", label: "La ville des ouvriers", detail: "Sud-est du plateau de Gizeh. Khéphren et Mykérinos. Un niveau plus ancien pourrait dater de Khéops. Ministère égyptien." },
      { value: "Rations", label: "Ce que l'État fournit", detail: "Poissons, oiseaux, bœufs, moutons, chèvres, porcs. Le ministère dit que l'État voulait des ouvriers en bonne santé." },
      { value: "Os ressoudés", label: "Le travail et le soin", detail: "La majorité des corps montre un labeur dur. Beaucoup d'os cassés ont guéri. Ce n'est pas l'absence de blessure." },
      { value: "Pas un salaire", label: "Ce qui n'est pas publié", detail: "Ni le ministère ni Lehner ne donnent ici un montant payé à chaque ouvrier." },
    ],
    facts: [
      {
        heading: "Une ville, des rations, des tombes",
        paragraphs: [
          "La notice du ministère égyptien sur la ville et le cimetière des ouvriers situe Heit el-Ghorab au sud-est du plateau de Gizeh. C'est là qu'ont vécu les ouvriers des complexes de Khéphren, vers 2558-2532 avant notre ère, et de Mykérinos, vers 2532-2503. Un niveau plus ancien, en dessous, pourrait dater du règne de Khéops. La notice décrit des maisons, des magasins, des rues, un bâtiment administratif et quatre grandes galeries, possibles casernes. Les os d'animaux, poissons, oiseaux, bovins, moutons, chèvres et porcs, montrent que l'État assurait l'alimentation d'un travail physiquement dur.",
          "Le cimetière est juste à l'ouest. Des contremaîtres de rang modeste ont des mastabas de brique, entourés de tombes plus petites. Plus haut sur la pente, des contremaîtres et des artisans qualifiés ont des mastabas de pierre. La majorité des corps porte la trace d'un labeur dur, souvent des os cassés, la plupart correctement guéris. Le ministère écrit qu'en plus d'être bien nourris, les ouvriers ont reçu de très bons soins.",
        ],
      },
      {
        heading: "Ni le film d'esclaves, ni une fiche de paie",
        paragraphs: [
          "Dans un article de 2003, Mark Lehner dit que les bâtisseurs qu'il a trouvés n'étaient pas des esclaves. Il y avait des esclaves en Égypte, ajoute-t-il, mais la nourriture de ces ouvriers et d'autres indices écartent, pour eux, l'esclavage au sens moderne. Il décrit un travail obligatoire, dont l'éventail va de l'esclavage jusqu'à l'obligation d'une communauté, et une hypothèse de rotation par équipes, déjà suggérée par des graffitis d'équipes aux noms comme « Amis de Khéops ». La rotation reste une hypothèse partagée par beaucoup d'égyptologues, pas un registre d'émargement.",
          "« Bien payés » n'est pas la phrase du ministère. La phrase publiée porte sur la nourriture et les soins. « Bien traités » dépasse des os cassés puis guéris : le labeur était dur. « Les esclaves ont construit les pyramides » dépasse, dans l'autre sens, une ville d'ouvriers nourris, soignés et enterrés près du chantier de Gizeh.",
        ],
      },
    ],
    limits: [
      "Ces pages parlent des complexes de Khéphren et de Mykérinos, et peut-être d'un niveau de Khéops. Elles ne couvrent pas chaque pyramide d'Égypte.",
      "Lehner écrit que l'esclavage existait en Égypte. Il dit que ces ouvriers-là n'en sont pas l'illustration au sens moderne.",
      "Aucun montant de rémunération n'est publié dans les pages lues. La ration n'est pas convertie ici en salaire.",
      "L'histoire biblique d'un départ d'esclaves hébreux est un autre récit. Ces fouilles ne le tranchent pas.",
    ],
    lectures: [
      {
        label: "La lecture des esclaves",
        paragraphs: [
          "Elle prend le travail forcé, les fractures et l'échelle de Lehner, qui part de l'esclavage, et elle en conclut que les pyramides sont un chantier servile. Le ministère décrit une ville, des rations et des tombes de contremaîtres à côté du roi. Lehner réserve le mot d'esclave, au sens moderne, à autre chose que ces ouvriers.",
          "Le travail obligatoire sans choix individuel reste dans son texte. Il ne se confond pas avec le récit filmé d'une masse esclave anonyme.",
        ],
      },
      {
        label: "La lecture des ouvriers nourris",
        paragraphs: [
          "Elle retient la viande, les soins et les tombes, et elle dit que les bâtisseurs étaient bien payés et bien traités. Le ministère parle de nourriture et de soins. Il ne publie pas un salaire. Les os cassés restent la trace d'un labeur dur.",
          "Elle a les fouilles de son côté contre le mot « esclaves » pour ce chantier de Gizeh. Elle les quitte dès qu'elle transforme la ration en une paie confortable.",
        ],
      },
    ],
    sources: [
      {
        title: "Workers' Town and Cemetery",
        publisher: "Ministère égyptien du tourisme et des antiquités",
        url: "https://egymonuments.gov.eg/en/monuments/workers-town-and-cemetery/",
        date: "Notice du site Heit el-Ghorab",
        note: "Ville des ouvriers de Khéphren et de Mykérinos. Alimentation assurée par l'État. Os cassés le plus souvent guéris. Tombes des contremaîtres à côté.",
      },
      {
        title: "Who Built the Pyramids?",
        publisher: "Harvard Magazine, entretien avec Mark Lehner",
        url: "https://www.harvardmagazine.com/2003/07/who-built-the-pyramids-html",
        date: "Juillet 2003",
        note: "Pas des esclaves au sens moderne. Travail obligatoire. Hypothèse d'équipes en rotation. De la viande en quantité pour des milliers de personnes.",
      },
    ],
    argumentaire:
      "« Les esclaves ont construit les pyramides d'Égypte » est trop catégorique pour le chantier de Gizeh. Le ministère égyptien décrit à Heit el-Ghorab la ville des ouvriers de Khéphren et de Mykérinos, nourris par l'État, avec des fractures souvent ressoudées et des tombes de contremaîtres à côté. Mark Lehner dit que ces bâtisseurs n'étaient pas des esclaves au sens moderne, et que le travail y était obligatoire. Aucune de ces pages ne publie un salaire. Le mot « esclaves » dépasse la fouille. « Bien payés » aussi. Sources : ministère égyptien, Harvard Magazine.",
  },
  {
    slug: "milei-recession-echec",
    title: "La politique de Milei est un échec, ils sont entrés en récession",
    themes: ["economie"],
    tags: ["Argentine", "récession", "inflation"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "Chiffres étrangers, ou moyennes étrangères. Le FMI, en janvier 2024, projetait environ −2,8 % pour l'Argentine en 2024, puis un rebond. Ce n'est pas le résultat de l'INDEC.",
      "Perspectives de l'économie mondiale, octobre 2010, économies avancées : une consolidation budgétaire de 1 % du PIB réduit en moyenne le PIB d'environ 0,5 % dans les deux ans. Le gain de long terme cité dans le même chapitre est une simulation, pas une mesure.",
      "Document de travail du FMI, juin 2018, 14 pays d'Amérique latine et des Caraïbes : la même consolidation est associée à environ −0,5 % de PIB sur le coup et −0,9 % au bout de deux ans. Blanchard et Leigh, 2013 : en Europe, sur 2010-2011, le coût a dépassé les prévisions, d'environ 1 % de PIB par point de consolidation prévu.",
    ],
    argumentaireCourt:
      "L'INDEC mesure −1,3 % en 2024 et +4,4 % en 2025. L'année 2023 était déjà négative. En janvier 2024, le FMI inscrivait environ −2,8 % pour 2024. « Échec » s'arrête à cette baisse.",
    reviewed: "2026-11-15",
    summary: [
      "L'année 2024 est bien une année de baisse. L'INDEC, le 20 mars 2026, mesure le PIB réel de 2024 à −1,3 % et celui de 2025 à +4,4 %. Les deux chiffres sont encore préliminaires.",
      "La baisse ne commence pas en décembre 2023. Dans la série de la Banque mondiale, 2018, 2019, 2020 et 2023 sont déjà négatifs. L'entrée en fonction date du 10 décembre 2023 : l'année 2023 est presque entièrement antérieure.",
      "En janvier 2024, le FMI écrivait déjà qu'une politique budgétaire serrée et la correction du change pèseraient sur la demande, avec environ −2,8 % en 2024, puis un rebond. La phrase qui s'arrête à « récession » prend l'année que ce scénario annonçait, et elle en fait le verdict.",
    ],
    figures: [
      { value: "−1,3 %", label: "PIB réel, 2024", detail: "INDEC, 20 mars 2026, données préliminaires. La Banque mondiale republie −1,4 %. L'écart d'un dixième n'est pas moyenné." },
      { value: "+4,4 %", label: "PIB réel, 2025", detail: "Même publication de l'INDEC. Consommation privée +7,9 %, investissement +16,4 %. La Banque mondiale republie +4,5 %." },
      { value: "−2,8 %", label: "Ce que le FMI écrivait pour 2024", detail: "Rapport achevé le 18 janvier 2024. Baisse prévue, puis reprise à partir de la fin 2024 et environ 5 % en 2025. Ce n'est pas le chiffre mesuré." },
      { value: "52,9 % puis 28,2 %", label: "Pauvreté, personnes", detail: "INDEC, 31 agglomérations urbaines. Premier semestre 2024, puis second semestre 2025. Le second semestre 2023 était à 41,7 %." },
    ],
    facts: [
      {
        heading: "Une année négative, déjà dans le scénario",
        paragraphs: [
          "Le rapport de l'INDEC du 20 mars 2026 donne −1,3 % pour l'ensemble de 2024 et +4,4 % pour 2025. Au quatrième trimestre 2025, le PIB désaisonnalisé augmente de 0,6 % par rapport au trimestre précédent, et de 2,1 % sur un an. « Ils sont entrés en récession » décrit 2024. Il ne décrit pas 2025.",
          "Le 18 janvier 2024, les services du FMI achèvent un rapport examiné par le conseil le 31 janvier. Ils y écrivent que les politiques budgétaires restrictives et la correction initiale du change pèseront fortement sur la demande intérieure. Le PIB réel y est projeté en baisse d'environ 2,8 % en 2024, avec une contraction plus forte hors agriculture. La reprise est attendue à partir de la fin 2024, et la croissance d'environ 5 % l'année suivante. Le résultat de l'INDEC est une baisse plus faible que cette projection, puis +4,4 % en 2025. Le scénario annonçait le contrecoup. Il n'a pas été suivi au dixième près.",
        ],
      },
      {
        heading: "Ce qui était déjà dégradé, et ce qui a bougé ensuite",
        paragraphs: [
          "En novembre 2023, dernier mois complet avant le 10 décembre, l'INDEC mesure une inflation mensuelle de 12,8 % et un glissement annuel de 160,9 %. En octobre 2026, le même indice est à 2,2 % sur le mois, 26,3 % depuis janvier et 33,1 % sur un an. Trente-trois pour cent n'est pas une inflation basse. C'est un autre rythme que 160,9 %.",
          "Les comptes du secteur public national, publiés par le gouvernement, donnent un déficit primaire de 2,9 % du PIB en 2023, hors produit de la vente des fréquences 5G, et un excédent primaire de 1,8 % du PIB en 2024, avec un excédent après intérêts de 0,3 %. C'est le périmètre du secteur public national, pas celui de toutes les provinces.",
          "Sur 31 agglomérations urbaines, l'INDEC compte 41,7 % de personnes sous le seuil de pauvreté au second semestre 2023, 52,9 % au premier semestre 2024, 38,1 % au second semestre 2024, 31,6 % au premier semestre 2025 et 28,2 % au second semestre 2025. L'indigence des personnes passe de 11,9 % à 18,1 %, puis à 6,3 %. Le pic de 2024 est dans la série. La suite aussi.",
        ],
      },
      {
        heading: "Le contrecoup a été mesuré ailleurs, sans devenir une loi",
        paragraphs: [
          "Le chapitre 3 des Perspectives de l'économie mondiale d'octobre 2010 porte sur des consolidations budgétaires passées, dans des économies avancées. Une consolidation de 1 % du PIB y réduit en moyenne le PIB d'environ 0,5 % dans les deux ans, et relève le chômage d'environ 0,3 point. Le même chapitre dit que, dans les simulations du modèle du FMI, une dette plus basse élève le PIB à long terme. C'est une simulation. Ce n'est pas une mesure argentine, et ce n'est pas sur le graphique.",
          "En juin 2018, un document de travail du FMI reprend la même question pour 14 pays d'Amérique latine et des Caraïbes, en ne gardant que des décisions budgétaires motivées par le déficit, pas par la conjoncture attendue. Le PIB y baisse d'environ 0,5 % sur le coup et d'environ 0,9 % au bout de deux ans pour une consolidation de 1 % du PIB. Le chômage monte d'environ 0,3 point sur deux ans. Blanchard et Leigh, en 2013, montrent l'autre face : sur 26 économies européennes, en 2010-2011, un point de PIB de consolidation prévue a été associé à une perte d'environ 1 % de PIB par rapport aux prévisions. Le coût de court terme était connu. Il a aussi, ailleurs, dépassé ce qui était inscrit dans les scénarios.",
        ],
      },
    ],
    limits: [
      "−1,3 % et +4,4 % sont les totaux annuels préliminaires de l'INDEC au 20 mars 2026. Le graphique, lui, est la republication de la Banque mondiale : −1,4 % et +4,5 %. Les deux ne sont pas additionnés.",
      "L'année 2023 négative n'est pas une année de la politique commencée le 10 décembre 2023. Le quatrième trimestre, lui, chevauche cette date. Cette fiche ne reconstruit pas un trimestre avec deux millésimes différents.",
      "160,9 % et 33,1 % sont des glissements annuels de novembre 2023 et d'octobre 2026. Ce ne sont pas des moyennes annuelles, et 33,1 % n'est pas une inflation revenue à un rythme bas.",
      "La pauvreté est celle de 31 agglomérations urbaines. Au second semestre 2025, 41,3 % des personnes de 0 à 14 ans vivent encore dans un ménage sous le seuil. 28,2 % n'est pas le taux des enfants.",
      "Le déficit de 2,9 % et l'excédent de 1,8 % sont ceux du secteur public national. Le premier exclut le produit des fréquences 5G. Le scénario du FMI parlait, lui, d'un déficit d'environ 3 % et d'un excédent visé de 2 %. Ce n'est pas le même objet.",
      "Les −0,5 % et −0,9 % sont des moyennes d'autres pays. Ils ne sont pas le multiplicateur de l'Argentine, et ils ne disent pas que toute baisse est suivie d'un rebond.",
    ],
    chart: {
      title: "Croissance du PIB réel en Argentine",
      unit: "%",
      note: "Banque mondiale. Série annuelle, de 2018 à 2025. L'estimation 2026, +2,1 %, n'est pas sur le graphique. L'INDEC mesure, le 20 mars 2026, −1,3 % en 2024 et +4,4 % en 2025.",
      data: [
        { label: "2018", value: -2.6 },
        { label: "2019", value: -2.0 },
        { label: "2020", value: -9.9 },
        { label: "2021", value: 10.4 },
        { label: "2022", value: 6.0 },
        { label: "2023", value: -1.9 },
        { label: "2024", value: -1.4 },
        { label: "2025", value: 4.5 },
      ],
    },
    lectures: [
      {
        label: "La lecture qui s'arrête à 2024",
        paragraphs: [
          "Elle retient −1,3 %, le pic de pauvreté à 52,9 % des personnes au premier semestre 2024, et la baisse de la demande que le FMI lui-même attribuait au serrage budgétaire. Pour elle, une année négative et un bond de la pauvreté suffisent à dire que la politique est un échec.",
          "Elle a la baisse de 2024 de son côté. Elle n'a pas la phrase entière : 2023 était déjà négatif, le scénario de janvier 2024 inscrivait cette baisse, et l'INDEC mesure ensuite +4,4 % en 2025.",
        ],
      },
      {
        label: "La lecture du contrecoup annoncé",
        paragraphs: [
          "Elle part de 160,9 % d'inflation en novembre 2023, du déficit primaire de 2,9 % cette année-là, et du rapport du FMI qui prévoit la contraction avant qu'elle soit mesurée. Elle ajoute +4,4 % en 2025, 33,1 % de glissement en octobre 2026, l'excédent primaire de 1,8 % et la pauvreté revenue à 28,2 %. Les études du FMI sur d'autres pays mesurent bien un coût de court terme.",
          "Elle ne peut pas transformer ce coût moyen, ni une simulation de long terme, en preuve que la politique a réussi. Le pic de 52,9 % reste dans la série. En Europe, en 2010-2011, le coût a dépassé ce que les prévisions avaient inscrit.",
        ],
      },
    ],
    sources: [
      {
        title: "Informe de avance del nivel de actividad. Cuarto trimestre de 2025",
        publisher: "INDEC",
        url: "https://www.indec.gob.ar/uploads/informesdeprensa/pib_03_26D14C2E1ADC.pdf",
        date: "20 mars 2026",
        note: "PIB 2024 : −1,3 %. PIB 2025 : +4,4 %. Données préliminaires. Quatrième trimestre 2025 : +0,6 % désaisonnalisé, +2,1 % sur un an.",
      },
      {
        title: "Argentina, selected indicators",
        publisher: "Banque mondiale",
        url: "https://thedocs.worldbank.org/en/doc/a42807d60ed756bf79b8bc844db8a6c4-0500032021/related/data-arg.pdf",
        date: "Série annuelle jusqu'à l'estimation 2026",
        note: "Croissance du PIB : 2018 −2,6 %, 2019 −2,0 %, 2020 −9,9 %, 2021 +10,4 %, 2022 +6,0 %, 2023 −1,9 %, 2024 −1,4 %, 2025 +4,5 %. Estimation 2026 : +2,1 %, hors graphique.",
      },
      {
        title: "Argentina, seventh review under the Extended Fund Facility",
        publisher: "FMI",
        url: "https://www.imf.org/en/publications/cr/issues/2024/02/01/argentina-seventh-review-under-the-extended-arrangement-under-the-extended-fund-facility-544313",
        date: "1er février 2024",
        note: "Baisse d'environ 2,8 % projetée pour 2024, reprise à partir de la fin 2024, environ 5 % l'année suivante. L'inflation accélère d'abord, la désinflation vient ensuite si les politiques restent restrictives.",
      },
      {
        title: "Índice de precios al consumidor. Noviembre de 2023",
        publisher: "INDEC",
        url: "https://biblioteca.indec.gob.ar/bases/minde/ipc_12_23.pdf",
        date: "Novembre 2023",
        note: "Hausse mensuelle de 12,8 %. Glissement annuel de 160,9 %. Dernier mois complet avant le 10 décembre 2023.",
      },
      {
        title: "Índice de precios al consumidor. Octubre de 2026",
        publisher: "INDEC",
        url: "https://www.indec.gob.ar/uploads/informesdeprensa/ipc_11_269335F5BA6B.pdf",
        date: "Octobre 2026",
        note: "Hausse mensuelle de 2,2 %. Depuis janvier : 26,3 %. Glissement annuel : 33,1 %.",
      },
      {
        title: "Incidencia de la pobreza y la indigencia. Segundo semestre de 2025",
        publisher: "INDEC",
        url: "https://www.indec.gob.ar/uploads/informesdeprensa/eph_pobreza_03_269225CA3217.pdf",
        date: "31 mars 2026",
        note: "Personnes, 31 agglomérations : 41,7 %, 52,9 %, 38,1 %, 31,6 %, 28,2 %. Indigence : 11,9 %, 18,1 %, 8,2 %, 6,9 %, 6,3 %. 0-14 ans : 41,3 % au second semestre 2025.",
      },
      {
        title: "Résultat du secteur public national en 2023",
        publisher: "Gouvernement argentin",
        url: "https://www.argentina.gob.ar/noticias/en-diciembre-el-gasto-primario-del-sector-publico-nacional-se-redujo-62-interanual-en",
        date: "Année 2023",
        note: "Déficit primaire de 2,9 % du PIB, hors produit de la vente des fréquences 5G.",
      },
      {
        title: "Résultat du secteur public national en 2024",
        publisher: "Gouvernement argentin",
        url: "https://www.argentina.gob.ar/noticias/el-sector-publico-nacional-registro-superavit-financiero-anual-por-primera-vez-desde-el",
        date: "Année 2024",
        note: "Excédent primaire de 1,8 % du PIB. Excédent après intérêts de 0,3 % du PIB. Périmètre du secteur public national.",
      },
      {
        title: "Will It Hurt? Macroeconomic Effects of Fiscal Consolidation",
        publisher: "FMI, Perspectives de l'économie mondiale",
        url: "https://www.elibrary.imf.org/display/book/9781589069473/ch03.xml",
        date: "Octobre 2010",
        note: "Économies avancées. Environ −0,5 % de PIB dans les deux ans pour une consolidation de 1 % du PIB. Le gain de long terme est une simulation du modèle.",
      },
      {
        title: "The Macroeconomic Effects of Fiscal Consolidation in Emerging Economies",
        publisher: "FMI, document de travail 18/142",
        url: "https://www.imf.org/en/publications/wp/issues/2018/06/21/the-macroeconomic-effects-of-fiscal-consolidation-in-emerging-economies-evidence-from-latin-45978",
        date: "Juin 2018",
        note: "14 pays d'Amérique latine et des Caraïbes. Environ −0,5 % sur le coup et −0,9 % au bout de deux ans. Chômage : environ +0,3 point sur deux ans.",
      },
      {
        title: "Growth Forecast Errors and Fiscal Multipliers",
        publisher: "Olivier Blanchard et Daniel Leigh, FMI",
        url: "https://www.imf.org/external/pubs/ft/wp/2013/wp1301.pdf",
        date: "Janvier 2013",
        note: "26 économies européennes, 2010-2011. Un point de consolidation prévue est associé à environ 1 % de PIB perdu par rapport aux prévisions.",
      },
    ],
    argumentaire:
      "« La politique de Milei est un échec, ils sont entrés en récession » retient une année réelle et en fait le verdict. L'INDEC mesure −1,3 % en 2024 et +4,4 % en 2025. Dans la série de la Banque mondiale, 2023 est déjà à −1,9 %, avant une année complète de la politique commencée le 10 décembre 2023. Le 18 janvier 2024, le FMI projetait environ −2,8 % pour 2024, puis un rebond. L'inflation passe de 160,9 % en novembre 2023 à 33,1 % en octobre 2026, et la pauvreté des 31 agglomérations de 52,9 % au premier semestre 2024 à 28,2 % au second semestre 2025, après 41,7 % fin 2023. Ailleurs, le FMI a mesuré qu'une consolidation budgétaire baisse le PIB à court terme, d'environ 0,5 % dans les économies avancées et 0,9 % au bout de deux ans en Amérique latine, pour 1 % du PIB. En Europe, en 2010-2011, ce coût a dépassé les prévisions. Le contrecoup était attendu. Il ne tranche pas le mot « échec ». Sources : INDEC, Banque mondiale, FMI.",
  },
  {
    slug: "musulmans-grand-remplacement",
    title: "Les musulmans font le grand remplacement, car ils font plus d'enfants que les Français blancs",
    themes: ["societe"],
    tags: ["fécondité", "religion", "projection"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "Projection étrangère, privée. Pew Research Center, novembre 2017 : en France, 8,8 % en 2016, puis 12,7 %, 17,4 % ou 18,0 % en 2050 selon le scénario de migration. Ce n'est pas une projection de l'Insee, et aucun de ces trois scénarios n'est une majorité.",
    ],
    argumentaireCourt:
      "L'Insee ne compare pas des musulmans à des « Français blancs ». 2021 : 2,3 contre 1,7. Filles de deux parents maghrébins : 2,0, contre 1,9. Mohamed : 1 790 en 2025. Pew, avec migration : 18 % en 2050. Pas de majorité datée.",
    reviewed: "2026-11-15",
    summary: [
      "La statistique publique ne publie pas « musulmans » contre « Français blancs ». Le recensement ne demande pas la religion, et il ne classe pas les personnes par une couleur.",
      "L'écart de fécondité qui existe est un écart de lieu de naissance. En 2021, l'Insee mesure 2,3 enfants par femme pour les femmes nées à l'étranger, et 1,7 pour celles nées en France. Les femmes nées en Europe du Sud sont à 1,6, sous les femmes nées en France. Celles nées au Maghreb sont à 2,5, celles nées dans les autres pays d'Afrique à 3,3.",
      "La projection officielle de l'Insee, jusqu'en 2070, porte sur le nombre d'habitants, l'âge, la fécondité et le solde migratoire. Elle ne contient pas de ligne religieuse. La projection privée de Pew, en 2017, s'arrête à 18 % en 2050 dans son scénario le plus haut.",
      "Le fichier des prénoms n'est pas ce recensement. Pour la seule graphie Mohamed, l'Insee compte 25 garçons en 1946 et 1 790 en 2025, après un pic de 2 660 en 2014. En 2008-2009, un prénom que l'enquête classe comme arabo-musulman correspond dans 82 % des cas à une origine maghrébine, immigrée ou descendante. Ce n'est pas la part des naissances, et Mohammed est une autre ligne.",
    ],
    figures: [
      { value: "2,3 contre 1,7", label: "Enfants par femme, 2021", detail: "Indicateur conjoncturel ajusté. Nées à l'étranger, puis nées en France. Insee. L'ensemble est à 1,8." },
      { value: "2,0 contre 1,9", label: "Générations 1960-1974", detail: "Descendance finale. Filles de deux parents immigrés du Maghreb, puis femmes ni immigrées ni descendantes d'immigrés. Les immigrées du Maghreb de ces générations : 2,8." },
      { value: "10 %", label: "Se déclarent musulmanes", detail: "18-59 ans, logement ordinaire, France métropolitaine, 2019-2020. 51 % se disent sans religion, 29 % catholiques. Pas toute la population." },
      { value: "18 %", label: "Scénario haut de Pew, 2050", detail: "France, projection de 2017. Migration nulle : 12,7 %. Migration régulière : 17,4 %. Point de départ 2016 : 8,8 %. Pas une majorité." },
      { value: "1,70", label: "Fécondité haute, toute la population", detail: "Insee, à partir de 2030. Scénario central : 1,45. En 2070 : 70,8 millions d'habitants, contre 65,9. Pas une part religieuse, pas un seul groupe." },
      { value: "25 puis 1 790", label: "Garçons prénommés Mohamed", detail: "Une seule graphie. 1946, puis 2025. Pic en 2014 : 2 660, puis la baisse. Rang 21 en 2025. Effectifs arrondis. Pas une religion." },
      { value: "82 %", label: "Prénom de cette classe, origine Maghreb", detail: "Enquête TeO, 2008-2009. Immigré ou descendant d'immigrés. Classe linguistique, pas la graphie Mohamed seule, pas une nationalité." },
    ],
    facts: [
      {
        heading: "Un écart réel, qui n'est pas celui de la phrase",
        paragraphs: [
          "En 2021, l'indicateur conjoncturel ajusté est de 2,3 enfants pour les femmes nées à l'étranger et de 1,7 pour celles nées en France. L'ajustement sert à ne pas surestimer la fécondité des femmes nées à l'étranger, plus faible avant l'arrivée et plus forte juste après. Le détail par origine casse l'idée d'un seul groupe : Europe du Sud 1,6, autres pays d'Europe 1,8, Turquie et Moyen-Orient 2,0, Amérique et Océanie 2,0, autres pays d'Asie 1,8, Maghreb 2,5, autres pays d'Afrique 3,3. « Nées en France » comprend des filles d'immigrés. Ce n'est pas une catégorie de couleur.",
          "La descendance finale, elle, compte les enfants déjà eus par une génération, pas une année. Pour les femmes nées entre 1960 et 1974 et résidant en métropole en 2019-2020, les immigrées ont eu 2,3 enfants, les filles de deux parents immigrés 2,0, les filles d'un seul parent immigré 1,8, et les femmes ni immigrées ni descendantes d'immigrés 1,9. Chez les origines du Maghreb, les immigrées de ces générations sont à 2,8 et les filles de deux parents immigrés à 2,0. L'écart d'une génération à la suivante est dans le tableau. Il ne dit pas que l'indicateur de 2021 est devenu égal : 2,5 et 3,3 restent au-dessus de 1,7.",
        ],
      },
      {
        heading: "Ce que les projections calculent, et où elles s'arrêtent",
        paragraphs: [
          "L'Insee Première n° 2108 prolonge les tendances récentes jusqu'en 2070. Dans le scénario central, la fécondité se stabilise à 1,45 enfant par femme à partir de 2028, le solde migratoire est de +150 000 personnes par an, et la France compterait 65,9 millions d'habitants en 2070, contre 69,1 millions en 2026. La fécondité haute est de 1,70 à partir de 2030, pour l'ensemble des femmes, et elle donne 70,8 millions d'habitants en 2070. La fécondité basse, 1,20, en donne 61,3 millions. Ces deux hypothèses ne séparent pas un groupe d'un autre. Cette projection ne répartit pas les habitants par religion. Elle ne date donc pas une majorité musulmane, ni une majorité d'une autre affiliation.",
          "Le rapport de Pew Research Center de novembre 2017 fait, lui, trois scénarios pour la France. La part qu'il estime est de 8,8 % en 2016, soit 5,7 millions de personnes. En 2050, elle serait de 12,7 % si toute migration s'arrêtait à la mi-2016, de 17,4 % si seule la migration régulière de 2010-2015 se prolongeait, et de 18,0 % si s'y ajoutait la poursuite des flux de réfugiés observés de 2014 à la mi-2016. Le scénario sans migration n'a pas eu lieu. Le scénario haut fige un épisode. Les trois restent sous un cinquième de la population. Aucun n'est le chiffre de l'Insee, et la définition de Pew n'est pas la déclaration de l'enquête Trajectoires et Origines.",
          "Les 17,4 % et les 18,0 % sont déjà le cumul demandé : la migration continue, la population comptée est plus jeune, et la fécondité du modèle est plus haute. Pour la France, Pew estime cette fécondité, sur 2015-2020, à 2,9 enfants pour les musulmanes et à 1,9 pour les autres. Pour l'Europe, dans le scénario de migration régulière, il fait se resserrer l'écart sans le supprimer, de 1,0 enfant sur 2015-2020 à 0,7 sur 2045-2050. Il ne republie pas les parts françaises dans le cas où la fécondité des femmes non musulmanes remonterait au-delà. Pew ne publie pas, pour la France, une série année par année. Il publie 2010, 2016 et 2050. Il ne publie pas d'année à 50 %. Son modèle retient, pour les pays d'Europe de l'Ouest, qu'environ 10 % des personnes élevées musulmanes en France s'en déclarent ensuite autrement. Prolonger la droite au-delà de 2050 jusqu'à une majorité figerait ce modèle. Ce n'est pas une projection de l'Insee, qui compte les habitants et le solde migratoire sans colonne de religion.",
        ],
      },
      {
        heading: "Une affiliation déclarée, transmise souvent, pas un recensement",
        paragraphs: [
          "Dans Trajectoires et Origines 2, en 2019-2020, 10 % des personnes de 18 à 59 ans en logement ordinaire en métropole se déclarent musulmanes, 29 % catholiques, et 51 % sans religion. Parmi les immigrés, 44 % se déclarent musulmans. Parmi les descendants de deux parents immigrés, 48 %. Parmi les descendants de couples mixtes, 14 %. Parmi les personnes sans ascendance migratoire, 1 %. Le champ exclut les moins de 18 ans et les 60 ans ou plus. Ce 10 % n'est pas la part de toute la population, et il n'est pas la part des naissances.",
          "La transmission mesurée dans la même enquête est forte : 91 % des personnes élevées dans une famille musulmane se déclarent encore musulmanes, contre 67 % pour une famille catholique. Elle n'est pas totale, et elle est un peu plus basse pour les familles musulmanes originaires du Maghreb, 89 %, que pour celles de Turquie, du Moyen-Orient ou d'Afrique sahélienne, 97 %. Avoir grandi dans une famille d'ascendance religieuse mixte pèse, à caractéristiques identiques, sur la sortie de la religion chez les descendants d'immigrés. Cette fiche n'en tire pas un effectif futur.",
        ],
      },
      {
        heading: "Ce qu'une courbe de prénoms compte",
        paragraphs: [
          "Le fichier national des prénoms compte le premier prénom des enfants nés en France. Il ne demande pas la religion des parents, ni leur nationalité. Avant 2012, le champ est la France hors Mayotte. Les effectifs publiés sont arrondis au multiple de 5 le plus proche, et chaque graphie est une ligne à part. Pour les garçons, Mohamed passe de 25 en 1946 à 380 en 1960, 1 375 en 1980, 1 325 en 2000, 2 390 en 2010 et 2 660 en 2014, puis redescend à 1 790 en 2025. Le rang, calculé sur les effectifs non arrondis, est 21e cette année-là. Mohammed, ligne séparée, compte 290 garçons en 2025. L'Insee Première n° 2127, sur le fichier complet, totalise 28 839 garçons prénommés Mohamed parmi les naissances de 1997 à 2012. La même publication donne Gabriel, premier prénom masculin de 2025, à 4 625 garçons, soit 1,4 % des naissances masculines. Le 21e rang n'est pas une part des naissances. Additionner les graphies n'en ferait pas une.",
          "L'enquête Trajectoires et Origines de 2008-2009 relie le prénom à l'origine, pas à une déclaration de foi. Coulmont et Simon classent les prénoms par une méthode linguistique. Dans ce classement, 94 % des immigrés venus du Maghreb portent un prénom arabo-musulman. Un prénom de cette classe désigne, dans 82 % des cas, une personne originaire du Maghreb, immigrée ou descendante d'immigrés. L'origine n'est pas la nationalité : un enfant né en France de parents immigrés entre dans ces 82 %. L'autre sens du lien n'a pas le même chiffre. Près des deux tiers des enfants d'immigrés maghrébins reçoivent un prénom de cette classe, et 23 % des petits-enfants. Pour ces petits-enfants, la part est de 7 % quand les parents se disent sans religion, et de 63 % quand ils jugent la religion très importante. Les auteurs écrivent que la population sans ascendance immigrée sur deux générations donne Enzo ou Clara, et pas Mohammed ou Farida. Ils ne publient pas la probabilité qu'un nouveau-né prénommé Mohamed en 2025 ait des parents musulmans.",
        ],
      },
    ],
    limits: [
      "« Français blancs » n'est pas une ligne de l'Insee. 1,7 et 1,9 ne sont pas la fécondité d'une couleur.",
      "2,3 contre 1,7 est un indicateur d'une année, 2021, ajusté pour les femmes nées à l'étranger. 2,8 puis 2,0 est la descendance d'une génération déjà née entre 1960 et 1974. Les deux ne se remplacent pas.",
      "Le 10 % de 2019-2020 et le 8,8 % de Pew en 2016 ne sont pas le même objet. Le premier est une déclaration, de 18 à 59 ans. Le second est l'estimation d'un institut étranger, tous âges, avec sa propre règle.",
      "Les 12,7 %, 17,4 % et 18,0 % sont des scénarios de 2017. Ils ne décrivent pas 2026, et ils ne sont pas une projection officielle française. 2,9 et 1,9 sont les fécondités que Pew pose pour la France, pas celles de l'Insee.",
      "1,70 est la fécondité haute de l'Insee, pour toutes les femmes, à partir de 2030. Elle mène à 70,8 millions d'habitants en 2070. Elle ne recalcule pas une part religieuse, et elle n'est pas le scénario d'un seul groupe qui ferait plus d'enfants.",
      "91 % est un taux de transmission parmi des personnes déjà enquêtées, pas la part des nouveau-nés. 18 % en 2050 dans le scénario haut n'est pas une majorité. Aucune page ouverte ne date l'année où cette part passerait 50 %, y compris quand la migration continue.",
      "Aucune de ces publications ne dit qu'un effectif religieux décide de ce que devient le pays. La citoyenneté, le corps électoral et une déclaration de religion ne sont pas le même compte.",
      "25, 2 660 et 1 790 sont une graphie, Mohamed, parmi les garçons nés en France. Mohammed, 290 en 2025, n'y est pas ajouté. Le fichier n'a pas de colonne religion, ni de colonne nationalité.",
      "82 % vient de l'enquête de 2008-2009, pour une classe de prénoms, pas pour les naissances de 2025. 23 % des petits-enfants d'immigrés maghrébins portent encore un prénom de cette classe : une graphie ne compte pas toutes les naissances de ces familles.",
    ],
    chart: {
      title: "Part estimée de musulmans en France, trois scénarios",
      unit: "%",
      note: "Pew Research Center, novembre 2017. Étranger, privé. 2016 : 8,8 %. En 2050 : 12,7 % sans migration, 17,4 % avec la migration régulière, 18,0 % dans le scénario haut. L'Insee ne publie pas cette série.",
      data: [
        { label: "2016", value: 8.8 },
        { label: "2050, zéro", value: 12.7 },
        { label: "2050, régulière", value: 17.4 },
        { label: "2050, haute", value: 18.0 },
      ],
    },
    lectures: [
      {
        label: "La lecture qui part de l'écart",
        paragraphs: [
          "Elle retient 2,5 et 3,3 contre 1,7, la transmission à 91 %, et le fait que, même sans aucune migration après la mi-2016, Pew faisait encore monter la part de 8,8 % à 12,7 % en 2050, parce que la population qu'il compte est plus jeune et a plus d'enfants. Pour elle, la composition change, et la phrase a raison de le dire.",
          "Elle peut ajouter la graphie Mohamed, de 25 garçons en 1946 à 1 790 en 2025, et le lien mesuré en 2008-2009 : un prénom classé arabo-musulman correspond alors dans 82 % des cas à une origine maghrébine. Elle n'a pas le mot « blancs », ni une date de majorité. Le scénario le plus haut ouvert ici s'arrête à 18 % en 2050.",
        ],
      },
      {
        label: "La lecture qui s'arrête aux scénarios publiés",
        paragraphs: [
          "Elle retient les femmes nées en Europe du Sud, à 1,6, sous les femmes nées en France, et les filles de deux parents maghrébins, à 2,0, à côté de 1,9. Elle retient aussi que l'Insee projette 61,3 à 70,8 millions d'habitants en 2070 selon que la fécondité de toutes les femmes est à 1,20 ou à 1,70, sans ligne religieuse, et que 51 % des 18-59 ans se disent sans religion. Pour elle, « remplacement » transforme un écart et une projection sous 18 % en une substitution déjà faite.",
          "La courbe de prénoms compte une graphie de l'état civil. Dans la même enquête, 23 % des petits-enfants d'immigrés maghrébins portent encore un prénom de cette classe, et le rang 21 de Mohamed en 2025 n'est pas une part de la population. Elle ne peut pas dire que l'écart de 2021 a disparu. 2,5 et 3,3 sont dans le même tableau que 1,7.",
        ],
      },
    ],
    sources: [
      {
        title: "Fécondité",
        publisher: "Insee, Immigrés et descendants d'immigrés",
        url: "https://www.insee.fr/fr/statistiques/6793238?sommaire=6793391",
        date: "Indicateurs de 2021 et générations 1960-1974",
        note: "ICF ajusté : 2,3 nées à l'étranger, 1,7 nées en France, 1,6 Europe du Sud, 2,5 Maghreb, 3,3 autres pays d'Afrique. Descendance finale : immigrées 2,3, deux parents immigrés 2,0, un parent 1,8, sans ascendance migratoire 1,9. Maghreb : 2,8 puis 2,0.",
      },
      {
        title: "La diversité religieuse en France",
        publisher: "Insee et Ined, enquête Trajectoires et Origines 2",
        url: "https://www.insee.fr/fr/statistiques/6793308?sommaire=6793391",
        date: "2019-2020",
        note: "18-59 ans, métropole, logement ordinaire : 10 % musulmanes, 29 % catholiques, 51 % sans religion. Transmission : 91 % dans les familles musulmanes, 67 % dans les familles catholiques.",
      },
      {
        title: "Projections de population à l'horizon 2070",
        publisher: "Insee Première n° 2108",
        url: "https://www.insee.fr/fr/statistiques/9004289",
        date: "Projections 2026",
        note: "Scénario central : 65,9 millions d'habitants en 2070, fécondité stabilisée à 1,45 à partir de 2028, solde migratoire +150 000 par an. Fécondité haute : 1,70 à partir de 2030, 70,8 millions en 2070. Fécondité basse : 1,20, 61,3 millions. Pas de répartition par religion.",
      },
      {
        title: "Europe's Growing Muslim Population",
        publisher: "Pew Research Center",
        url: "https://www.pewresearch.org/religion/2017/11/29/europes-growing-muslim-population/",
        date: "29 novembre 2017",
        note: "France : 8,8 % en 2016. En 2050 : 12,7 % sans migration, 17,4 % avec la migration régulière, 18,0 % dans le scénario haut. Fécondité estimée pour la France, 2015-2020 : 2,9 pour les musulmanes, 1,9 pour les autres. Projection privée. Le scénario sans migration n'a pas eu lieu.",
      },
      {
        title: "Fichier des prénoms",
        publisher: "Insee",
        url: "https://www.insee.fr/fr/statistiques/8595130",
        date: "Naissances 1900-2025, diffusion du 16 juillet 2026",
        note: "Garçons, graphie Mohamed : 25 en 1946, 2 660 en 2014, 1 790 en 2025, rang 21. Mohammed, autre ligne : 290 en 2025. Effectifs arrondis au multiple de 5. Avant 2012, France hors Mayotte.",
      },
      {
        title: "Le choix des prénoms",
        publisher: "Insee Première n° 2127",
        url: "https://www.insee.fr/fr/statistiques/9040114",
        date: "Naissances jusqu'en 2025",
        note: "Graphie Mohamed : 28 839 garçons nés de 1997 à 2012, fichier complet. En 2025, Gabriel, premier prénom masculin, est donné 4 625 fois, soit 1,4 % des naissances masculines.",
      },
      {
        title: "Quels prénoms les immigrés donnent-ils à leurs enfants en France ?",
        publisher: "Ined, Population et Sociétés n° 565",
        url: "https://shs.cairn.info/revue-population-et-societes-2019-4-page-1?lang=fr",
        date: "Avril 2019, enquête TeO 2008-2009",
        note: "Classe linguistique : 94 % des immigrés du Maghreb portent un prénom arabo-musulman. Un tel prénom désigne dans 82 % des cas une origine maghrébine, immigrée ou descendante. Près des deux tiers de leurs enfants, 23 % des petits-enfants. Pas la graphie Mohamed seule.",
      },
    ],
    argumentaire:
      "« Les musulmans font le grand remplacement, car ils font plus d'enfants que les Français blancs » nomme deux catégories que l'Insee ne publie pas. En 2021, les femmes nées à l'étranger ont un indicateur de 2,3 enfants, celles nées en France de 1,7. Les femmes nées en Europe du Sud sont à 1,6. Celles nées au Maghreb à 2,5, dans les autres pays d'Afrique à 3,3. Pour les générations 1960-1974, les filles de deux parents immigrés du Maghreb ont une descendance de 2,0, contre 1,9 pour les femmes sans ascendance migratoire. En 2019-2020, 10 % des 18-59 ans en métropole se déclarent musulmans, et 91 % des personnes élevées dans une famille musulmane le restent. L'Insee projette 65,9 millions d'habitants en 2070 sans ligne religieuse. Pew, en 2017, s'arrête à 18 % en 2050 dans son scénario le plus haut, celui qui prolonge la migration régulière et les flux de réfugiés de 2014 à la mi-2016. Aucune année de majorité n'est publiée. Pour la graphie Mohamed, le fichier des prénoms compte 25 garçons en 1946 et 1 790 en 2025, après 2 660 en 2014. Mohammed est une autre ligne, 290 en 2025. En 2008-2009, un prénom classé arabo-musulman désigne dans 82 % des cas une origine maghrébine, immigrée ou descendante. Près des deux tiers des enfants d'immigrés maghrébins reçoivent un tel prénom, et 23 % des petits-enfants. Ce n'est ni la religion des parents, ni la part des naissances. L'écart de fécondité de certaines origines est mesuré. La substitution par une majorité ne l'est pas. Sources : Insee, Ined, Pew Research Center.",
  },
  {
    slug: "musulmans-8-10-millions-colonisation",
    title: "Il n'y avait quasiment pas de musulmans il y a un siècle, ils sont 8 à 10 millions, c'est une colonisation",
    themes: ["societe"],
    tags: ["religion", "recensement"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "Estimation étrangère, autre objet. Pew Research Center compte 5,7 millions de musulmans en France en 2016, soit 8,8 % de la population, tous âges. Ce n'est pas le sondage de 2025, et ce n'est pas 8 à 10 millions.",
    ],
    argumentaireCourt:
      "En 1936, 84 000 Nord-Africains en métropole. En 2025, l'Ifop mesure 6,9 % de musulmans parmi les 15 ans et plus. Aucune page ouverte ne publie 8 à 10 millions. En 1906, l'Algérie compte 4,48 millions d'indigènes musulmans.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase dit trois choses : presque personne il y a un siècle, 8 à 10 millions aujourd'hui, et le mot colonisation pour nommer cet écart.",
      "En métropole, le mouvement est réel et il n'a pas cet effectif. Un cahier du Cevipof rapporte que le recensement de 1936 identifie 84 000 Nord-Africains, et celui de 1968, 610 076 Maghrébins. Ce sont des origines, pas une religion déclarée. En 2025, l'Ifop mesure 6,9 % de personnes se déclarant musulmanes parmi les 15 ans et plus en métropole. En 2019-2020, l'Insee et l'Ined mesurent 10 % parmi les 18-59 ans. Aucune de ces pages ne publie 8 à 10 millions.",
      "Il y a un siècle, le grand nombre n'est pas en métropole. Le recensement de 1906 en Algérie, alors sous administration française, compte 4 477 788 indigènes musulmans dans la population municipale. C'est une catégorie du dénombrement colonial. Ce n'est pas le statut des personnes qui déclarent une religion en métropole en 2025.",
    ],
    figures: [
      { value: "84 000", label: "Nord-Africains, 1936", detail: "Recensement, sol métropolitain, rapporté par un cahier du Cevipof. Origine, pas une déclaration de religion. Le même texte dit « essentiellement musulmans »." },
      { value: "6,9 %", label: "Déclaration, 15 ans et plus", detail: "Ifop, août-septembre 2025, métropole. 5,6 % en 2016, 4,2 % en 2009, même note de lecture. Pas un effectif en millions." },
      { value: "10 %", label: "18-59 ans, 2019-2020", detail: "Insee et Ined, logement ordinaire, métropole. Autre âge que les 15 ans et plus. Pas toute la population." },
      { value: "4,48 millions", label: "Algérie, 1906", detail: "Indigènes musulmans, population municipale. 4 447 149 sujets français et 30 639 étrangers. Annales de géographie, 1908." },
    ],
    facts: [
      {
        heading: "La métropole n'était pas à zéro, et elle n'est pas à 8-10 millions dans les enquêtes ouvertes",
        paragraphs: [
          "Le recensement ne demande pas la religion. Les effectifs anciens ouverts ici sont des comptages d'origine. Le cahier du Cevipof écrit que le recensement de 1936 identifie 84 000 Nord-Africains sur le sol métropolitain, « essentiellement musulmans », et que celui de 1968 identifie 610 076 Maghrébins. « Quasiment pas » décrit un petit effectif au regard du pays. Il ne décrit pas une absence, et il ne décrit pas une religion déclarée une à une.",
          "Les enquêtes récentes qui posent la question donnent des parts, pas 8 à 10 millions. L'Ifop, sur 14 244 personnes de 15 ans et plus en métropole, interrogées du 8 août au 2 septembre 2025, retient 6,9 %. Sa note de lecture compare ce poids à 5,6 % en 2016 et 4,2 % en 2009. Trajectoires et Origines 2, en 2019-2020, retient 10 % des 18-59 ans en logement ordinaire en métropole. Pew, en 2016, est le seul texte ouvert ici qui donne un effectif tous âges : 5,7 millions, soit 8,8 %. Neuf ans se sont écoulés. Cette fiche n'ajoute pas les arrivées depuis 2016 pour fabriquer le successeur de ce 5,7.",
        ],
      },
      {
        heading: "Le million, il y a un siècle, est de l'autre côté de la Méditerranée",
        paragraphs: [
          "Augustin Bernard, dans les Annales de géographie de 1908, rend compte du recensement de 1906 en Algérie. La population municipale compte 4 477 788 indigènes musulmans, dont 4 447 149 sujets français et 30 639 étrangers, Marocains ou Tunisiens. L'Algérie de ce dénombrement est sous administration française. « En France il y a un siècle » change de sens selon que la phrase parle de la métropole ou de l'ensemble alors administré.",
          "En novembre 2000, le Haut Conseil à l'intégration écrit qu'un décompte précis est impossible. Des estimations par le pays d'origine, qui ne demandent ni la pratique ni la revendication religieuse, dépassent quatre millions. Le conseil dit qu'il ne tranche pas, et qu'on aboutit à des ordres de grandeur très différents dès qu'on sépare la culture d'origine et la pratique. Le graphique qui monte jusqu'à 8 millions en 2025 n'est pas une série de l'Insee. Cette fiche ne le redessine pas.",
        ],
      },
    ],
    limits: [
      "84 000 et 610 076 sont des origines rapportées par un cahier, pas le volume du recensement ouvert page à page. Ils ne sont pas une déclaration de foi.",
      "6,9 %, 10 % et 5,7 millions ne se convertissent pas les uns dans les autres. L'âge, l'année et la règle changent.",
      "4 477 788 est la population municipale de l'Algérie en 1906. Ce n'est pas un effectif métropolitain, et ce n'est pas le nombre de personnes qui se déclareraient musulmanes avec la question de 2025.",
      "Le message ajoute que la religion serait incompatible, la culture violente, clanique, inassimilable, et porteuse de ressentiment. Aucune des pages lues ne mesure ces phrases.",
      "« Colonisation » n'est pas la catégorie des enquêtes. Le mot, dans le dénombrement de 1906, désigne un statut administratif en Algérie. Il ne décrit pas, à lui seul, une personne qui déclare une religion en métropole.",
    ],
    chart: {
      title: "Part se déclarant musulmane, 15 ans et plus",
      unit: "%",
      note: "Ifop, France métropolitaine. 4,2 % en 2009, 5,6 % en 2016, 6,9 % en 2025. Déclaration, pas un effectif en millions. La courbe qui finit à 8 millions n'est pas cette série.",
      data: [
        { label: "2009", value: 4.2 },
        { label: "2016", value: 5.6 },
        { label: "2025", value: 6.9 },
      ],
    },
    lectures: [
      {
        label: "La lecture qui retient l'ordre de grandeur",
        paragraphs: [
          "Elle part de 84 000 Nord-Africains en 1936 et de 610 076 Maghrébins en 1968, puis des parts d'aujourd'hui, 6,9 % et 10 % selon l'âge. Pour elle, le passage d'un petit effectif métropolitain à plusieurs millions de personnes d'origine ou de déclaration musulmane est le fait, et le mot colonisation nomme ce passage.",
          "Elle a la hausse de son côté. Elle n'a pas le chiffre 8 à 10 millions dans les enquêtes ouvertes, ni le statut de 1906 pour les personnes recensées aujourd'hui en métropole.",
        ],
      },
      {
        label: "La lecture qui sépare les définitions",
        paragraphs: [
          "Elle retient que 4,48 millions d'indigènes musulmans sont déjà comptés en Algérie en 1906, et que les enquêtes métropolitaines de 2019 et de 2025 publient des parts, pas 8 à 10 millions. Pour elle, la phrase choisit la métropole quand l'effectif ancien est petit, et un effectif large quand il s'agit d'aujourd'hui.",
          "Elle ne peut pas ramener la métropole de 2025 au recensement de 1936. 6,9 % et 10 % sont dans les enquêtes.",
        ],
      },
    ],
    sources: [
      {
        title: "Le recensement de 1906 en Algérie et en Tunisie",
        publisher: "Augustin Bernard, Annales de géographie",
        url: "https://www.persee.fr/doc/geo_0003-4010_1908_num_17_91_18205",
        date: "1908",
        note: "Population municipale : 4 477 788 indigènes musulmans, dont 4 447 149 sujets français et 30 639 étrangers.",
      },
      {
        title: "Les musulmans déclarés en France",
        publisher: "Cevipof, cahier n° 34",
        url: "https://www.sciencespo.fr/cevipof/sites/sciencespo.fr.cevipof/files/cahierducevipof34.pdf",
        date: "Recensements de 1936 et de 1968, cités dans le cahier",
        note: "84 000 Nord-Africains en métropole en 1936. 610 076 Maghrébins en 1968. Origines, pas une question de religion.",
      },
      {
        title: "L'islam dans la République",
        publisher: "Haut Conseil à l'intégration",
        url: "https://www.vie-publique.fr/files/rapport/pdf/014000017.pdf",
        date: "Novembre 2000",
        note: "Décompte précis impossible. Estimations par l'origine au-delà de quatre millions. Le conseil ne tranche pas avec la pratique.",
      },
      {
        title: "État des lieux du rapport à l'islam et à l'islamisme",
        publisher: "Ifop",
        url: "https://www.ifop.com/wp-content/uploads/2025/11/rapport_ifop.pdf",
        date: "8 août au 2 septembre 2025",
        note: "15 ans et plus, métropole : 6,9 % se déclarent musulmans. Note de lecture : 5,6 % en 2016, 4,2 % en 2009.",
      },
      {
        title: "La diversité religieuse en France",
        publisher: "Insee et Ined, enquête Trajectoires et Origines 2",
        url: "https://www.insee.fr/fr/statistiques/6793308?sommaire=6793391",
        date: "2019-2020",
        note: "10 % des 18-59 ans en logement ordinaire en métropole se déclarent musulmans.",
      },
      {
        title: "Europe's Growing Muslim Population",
        publisher: "Pew Research Center",
        url: "https://www.pewresearch.org/religion/2017/11/29/europes-growing-muslim-population/",
        date: "29 novembre 2017",
        note: "5,7 millions en 2016, 8,8 %, tous âges. Seul effectif tous âges ouvert ici. Pas une mesure de 2025.",
      },
    ],
    argumentaire:
      "« Il n'y avait quasiment pas de musulmans il y a un siècle, ils sont 8 à 10 millions, c'est une colonisation » assemble trois objets. En métropole, un cahier du Cevipof rapporte 84 000 Nord-Africains au recensement de 1936 et 610 076 Maghrébins en 1968. En 2025, l'Ifop mesure 6,9 % de personnes se déclarant musulmanes parmi les 15 ans et plus. En 2019-2020, l'Insee et l'Ined mesurent 10 % des 18-59 ans. Pew compte 5,7 millions en 2016, tous âges. Aucune de ces pages ne publie 8 à 10 millions. En 1906, le recensement de l'Algérie compte 4 477 788 indigènes musulmans : c'est le grand effectif du début du siècle, et c'est une catégorie coloniale, pas le statut d'une déclaration religieuse en métropole aujourd'hui. La hausse métropolitaine est dans les séries. Le chiffre de 8 à 10 millions, et le mot colonisation pour le nommer, passent au-delà. Sources : Annales de géographie, Cevipof, Haut Conseil à l'intégration, Ifop, Insee, Ined, Pew.",
  },
  {
    slug: "aides-retraites-poste",
    title: "Dans les aides aux entreprises, il y a les retraites des gens de la Poste",
    themes: ["economie"],
    tags: ["budget", "entreprises"],
    verdict: "partiellement-vrai",
    solidity: 2,
    international: [
      "OCDE SOCX : pensions = fonction sociale « Old age ». Distinct des aides d'État notifiées (ex. écart Poste/Orange). Pas un transplant.",
    ],
    argumentaireCourt:
      "Les retraites de La Poste sont dans le périmètre élargi des aides, pas dans le socle. 2024 : 4,85 Md€ pour La Poste, 3,02 pour Orange, sur 166,1 Md€. Le socle est à 59,8. Ce n'est pas la pension entière.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase est vraie pour un des deux totaux officiels, et fausse pour l'autre. En 2024, le périmètre socle des aides publiques aux entreprises est de 59,8 milliards d'euros. Il ne contient pas les retraites de La Poste. Le périmètre élargi est de 166,1 milliards. Il les contient.",
      "Ce qui est compté n'est pas la pension versée au retraité. C'est l'écart entre les pensions payées par l'État aux anciens fonctionnaires et les contributions libératoires payées par l'entreprise. Pour La Poste, cet écart notifié est de 4,85 milliards en 2024. Pour Orange, de 3,02 milliards.",
      "La compensation du service universel postal, 0,5 milliard dans un ensemble de 0,7, est à part : le rapport l'exclut des deux périmètres. Et 4,85 milliards n'expliquent pas les 166. L'essentiel de l'écart entre les deux totaux, ce sont les allègements généraux de cotisations, 64,7 milliards.",
    ],
    figures: [
      { value: "59,8 Md€", label: "Périmètre socle, 2024", detail: "Aides pour lesquelles les trois critères sont remplis sans ambiguïté. Les retraites de La Poste n'y sont pas." },
      { value: "166,1 Md€", label: "Périmètre élargi, 2024", detail: "Le socle, plus 106,3 Md€ de dispositifs plus équivoques. C'est dans ce total que la phrase a raison." },
      { value: "4,85 Md€", label: "Écart de retraites, La Poste", detail: "Différence entre les pensions versées et les contributions de l'entreprise. Notifié comme aide d'État. Pas la pension brute." },
      { value: "3,02 Md€", label: "Même écart, Orange", detail: "Même règle, même année. L'ancienne direction des télécommunications a été scindée avec La Poste en 1991." },
    ],
    facts: [
      {
        heading: "Deux totaux, et la phrase n'en vise qu'un",
        paragraphs: [
          "L'annexe au projet de loi de finances retient une définition à trois critères : une ressource publique, un avantage économique identifiable, et pas de contrepartie équivalente en biens, services ou mission de service public. Le périmètre socle garde les dispositifs qui remplissent les trois sans ambiguïté : 59,8 milliards en 2024, dont 24,3 de dépenses budgétaires, 27,1 de dépenses fiscales, 4,5 d'exonérations ciblées et 3,9 d'aides financières. Les retraites des fonctionnaires de La Poste n'y figurent pas.",
          "Le périmètre élargi ajoute ce qui est équivoque. Il atteint 166,1 milliards. Sur les 106,3 milliards ajoutés, 64,7 sont des allègements généraux de cotisations, 22,6 des taux réduits de TVA, et 19,0 un bloc budgétaire. Dans ce bloc : 4,85 milliards pour les retraites de La Poste, 3,02 pour celles d'Orange, et 10,9 pour des financements de formation, dont 7,7 de prise en charge des contrats d'alternance. Dire « il y a les retraites de la Poste » est exact pour 166,1. Ce n'est pas exact pour 59,8, et ce n'est pas ce qui fait la taille du 166.",
        ],
      },
      {
        heading: "Un écart de financement, pas la feuille de pension",
        paragraphs: [
          "Au 1er janvier 1991, la loi a prévu que l'État servirait les pensions des fonctionnaires de France Télécom et de La Poste. Les entreprises devaient compenser cette charge. Des lois de 1996 et de 2006 les en ont libérées, contre une cotisation patronale libératoire, calée pour rapprocher leurs charges de celles d'un concurrent. Le taux s'appelle taux d'équité concurrentielle. L'aide retenue est la différence entre les pensions versées par le service des retraites de l'État et les contributions payées au titre des fonctionnaires encore en activité.",
          "La Commission européenne a qualifié cette différence d'aide d'État. Le rapport reprend les montants notifiés : 4,85 milliards pour La Poste et 3,02 pour Orange en 2024. Une autre ligne, plus petite et non isolée ici, concerne la retraite supplémentaire d'anciens salariés de l'ex-CGM, aujourd'hui CMA-CGM. Aucune de ces lignes n'est le montant brut payé aux retraités.",
          "La mission de service public de La Poste est un autre objet, et elle est dehors. Le rapport chiffre à 0,7 milliard les compensations de cette mission, dont 0,5 pour le service universel postal, et il les exclut des deux périmètres, avec l'hébergement d'urgence ou l'aide médicale d'État. Avoir La Poste dans la phrase ne met pas tout ce qui la concerne dans les aides.",
        ],
      },
    ],
    limits: [
      "4,85 et 3,02 sont des écarts de 2024, notifiés comme aides d'État. Ils ne sont pas la somme des pensions versées aux anciens agents.",
      "59,8 et 166,1 ne se remplacent pas. La phrase est juste pour le second, pas pour le premier.",
      "64,7 milliards d'allègements généraux pèsent plus, dans l'écart entre les deux périmètres, que les retraites de La Poste.",
      "0,5 milliard pour le service universel postal est exclu des deux périmètres. Ce n'est pas une retraite.",
      "Le Sénat, pour 2023, publie d'autres bornes, 108 et 211 milliards, avec sa propre définition. Cette fiche ne les moyenne pas avec 59,8 et 166,1.",
    ],
    chart: {
      title: "Aides publiques aux entreprises, deux périmètres",
      unit: "Md€",
      note: "Annexe au projet de loi de finances, exécution 2024. Socle : 59,8 Md€, sans les retraites de La Poste. Élargi : 166,1 Md€, qui inclut 4,85 Md€ d'écart de retraites pour La Poste et 3,02 pour Orange.",
      data: [
        { label: "Socle", value: 59.8 },
        { label: "Élargi", value: 166.1 },
      ],
    },
    lectures: [
      {
        label: "La lecture qui retient le total large",
        paragraphs: [
          "Elle part de 166,1 milliards, le total dans lequel les retraites de La Poste et d'Orange sont écrites, et du fait que la Commission européenne les a qualifiées d'aides d'État. Pour elle, citer les retraites de la Poste à propos des aides aux entreprises n'est pas une invention.",
          "Elle a cette ligne de son côté. Elle n'a pas le droit d'en faire le gros du total, ni de la transporter dans les 59,8 milliards.",
        ],
      },
      {
        label: "La lecture qui s'arrête au socle",
        paragraphs: [
          "Elle retient les trois critères, et le périmètre où ils sont remplis sans ambiguïté : 59,8 milliards. Les retraites de La Poste n'y sont pas. L'écart de 4,85 milliards est une convention de financement héritée de 1991, pas une subvention versée pour produire.",
          "Elle ne peut pas dire que le total de 166,1 ignore La Poste. La ligne y est, à côté d'Orange.",
        ],
      },
    ],
    sources: [
      {
        title: "Social Expenditure Database (SOCX)",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/data/datasets/social-expenditure-database-socx.html",
        date: "SOCX",
        note: "Fonction vieillesse ≠ aides d'État entreprises.",
      },

      {
        title: "Rapport relatif aux aides publiques aux entreprises",
        publisher: "Direction générale du Trésor, annexe au projet de loi de finances",
        url: "https://www.tresor.economie.gouv.fr/Articles/54f1c35b-e6b0-4b6a-9929-1707e5c981ac/files/e0a8b1fa-faed-4809-9dc7-b06f0d1e2e0f",
        date: "Exécution 2024",
        note: "Socle 59,8 Md€. Élargi 166,1 Md€. Écart de retraites : La Poste 4,85 Md€, Orange 3,02 Md€. Service universel postal exclu des deux périmètres.",
      },
    ],
    argumentaire:
      "« Dans les aides aux entreprises, il y a les retraites des gens de la Poste » dépend du total que l'on ouvre. En 2024, le périmètre socle des aides publiques aux entreprises est de 59,8 milliards d'euros, et les retraites de La Poste n'y sont pas. Le périmètre élargi est de 166,1 milliards. Il inclut 4,85 milliards d'écart entre les pensions des anciens fonctionnaires de La Poste et les contributions de l'entreprise, et 3,02 milliards pour Orange. Ce n'est pas la pension brute. La compensation du service postal, 0,5 milliard, est exclue des deux périmètres. L'essentiel de ce qui sépare 59,8 de 166,1, ce sont 64,7 milliards d'allègements généraux de cotisations. La ligne existe. Elle n'est ni dans tous les totaux, ni le cœur du plus grand. Source : annexe au projet de loi de finances.",
  },
  {
    slug: "peur-attentats-couleur-islamistes",
    title: "On a peur des attentats pour la couleur",
    themes: ["securite"],
    tags: ["terrorisme", "racisme"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "Autre décompte, autre champ. Europol additionne, pour l'Union européenne et pour une seule année, les attentats aboutis, échoués et déjoués déclarés par les États. Ce n'est pas le bilan français des attaques perpétrées depuis 2012, ni l'enquête de Trappes.",
    ],
    argumentaireCourt:
      "Le 23 octobre 2026, le parquet antiterroriste ouvre à Trappes une enquête pour assassinat terroriste, circonstance de race, d'ethnie, de nation ou de religion. Pas de jugement. Les 9 700 faits de 2025 sont surtout des injures.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase dit une peur. Elle ne dit pas qui a peur, ni que d'autres attaques n'existeraient pas. Le 23 octobre 2026, le parquet national antiterroriste ouvre une enquête sur les faits de Trappes pour assassinat et tentatives d'assassinat en relation avec une entreprise terroriste, avec la circonstance que les faits auraient été commis en raison de l'appartenance, vraie ou supposée, à une prétendue race, une ethnie, une nation ou une religion. Un homme est placé en garde à vue. Ce communiqué n'est pas un jugement.",
      "Le fichier annuel n'est pas cette enquête. En 2025, la police et la gendarmerie enregistrent 9 700 crimes et délits à caractère raciste, xénophobe ou antireligieux, et près de 6 700 contraventions. Ce sont surtout des injures, des provocations ou des diffamations. Depuis 2017, la couleur et la religion ne sont plus séparées.",
      "Un autre compte, celui des attaques terroristes islamistes, existe à côté : 50 attaques perpétrées depuis 2012, 274 morts, dans le relevé du 12 mars 2025. Il ne dit pas qui ne se sent concerné que par sa propre communauté. Aucune page ouverte ne mesure cela.",
    ],
    figures: [
      { value: "50", label: "Attaques islamistes depuis 2012", detail: "Compte du conseil du 12 mars 2025. Attaques perpétrées. Les projets déjoués sont à part : 86 depuis 2012." },
      { value: "274", label: "Morts, même compte", detail: "Plus de 800 blessés. La page de la DGSI écrit 275 morts depuis 2012. Les deux chiffres ne sont pas moyennés." },
      { value: "9 700", label: "Crimes et délits racistes, 2025", detail: "Police et gendarmerie. Plus près de 6 700 contraventions. 59 % des délits sont des injures, provocations ou diffamations." },
      { value: "23 oct. 2026", label: "Enquête ouverte à Trappes", detail: "Assassinat et tentatives, entreprise terroriste, circonstance de race, d'ethnie, de nation ou de religion. Garde à vue. Pas une condamnation." },
    ],
    facts: [
      {
        heading: "Un bilan d'attaques, pas une peur",
        paragraphs: [
          "Le 12 mars 2025, le compte rendu d'un conseil sur la lutte contre le terrorisme fait partir la séquence de mars 2012. Il compte 50 attaques terroristes islamistes perpétrées depuis, 274 morts et plus de 800 blessés. Il ajoute qu'après octobre 2023, 6 attaques ont été perpétrées, dont 3 mortelles. Ces 6 sont dans la séquence, pas un second total à additionner. Le même texte compte 86 attentats islamistes déjoués depuis 2012, dont 55 depuis 2017. Un projet déjoué n'est pas une attaque aboutie.",
          "La page de la DGSI sur l'état de la menace écrit, de son côté, que les attentats terroristes ont causé la mort de 275 personnes depuis 2012. Elle ne détaille pas ici le calendrier de ce total. 274 et 275 restent deux pages. La fiche n'en fait pas 274,5.",
        ],
      },
      {
        heading: "L'autre série n'est pas un attentat pour la couleur",
        paragraphs: [
          "Le 25 mars 2026, le ministère de l'Intérieur dit que la police et la gendarmerie ont enregistré, en 2025, 9 700 crimes et délits à caractère raciste, en hausse de 5 %, et près de 6 700 contraventions, en baisse de 6 %. Ensemble, plus de 16 400 infractions. Comme les années précédentes, la majorité des crimes et délits comme des contraventions sont des injures, provocations ou diffamations : 59 % des délits, et la quasi-totalité des contraventions. 10 100 victimes de crimes ou délits ont été enregistrées, et près de 5 100 personnes mises en cause.",
          "Depuis la loi du 27 janvier 2017, la qualification ne distingue plus ce qui vise une prétendue race, une nation, une ethnie, ou une religion. Le fichier de 2025 ne peut donc pas isoler « la couleur ». Il ne peut pas non plus dire que ces 9 700 faits sont des attentats. L'enquête de victimation, autre objet, compte plus de 1,7 million de personnes de 18 ans ou plus déclarant au moins une atteinte de ce type en 2023, et 3,5 % d'entre elles ont porté plainte. Le ressenti et l'enregistrement ne se convertissent pas.",
        ],
      },
      {
        heading: "Trappes est une enquête, pas un arrêt",
        paragraphs: [
          "Le 23 octobre 2026, le parquet national antiterroriste se saisit des faits de Trappes et ouvre une enquête de flagrance. Les chefs sont l'assassinat et les tentatives d'assassinat en relation avec une entreprise terroriste, avec la circonstance de l'appartenance vraie ou supposée à une prétendue race, une ethnie, une nation ou une religion, plus la détention d'une arme de catégorie A et l'association de malfaiteurs terroriste en vue de crimes contre les personnes. L'enquête est confiée à la SDAT, aux directions zonales de la police nationale et à la DGSI. Un homme est interpellé et placé en garde à vue. Le communiqué s'arrête là.",
          "Assassinat, dans le code, est un homicide avec préméditation. Le chef dit donc qu'une mort est dans l'enquête. Il ne dit pas la peine, ni le nombre de blessés, ni le mobile retenu à la fin. Aucun arrêt de condamnation n'est publié dans les sources ouvertes ici. Cette enquête n'entre pas dans les 50 attaques comptées le 12 mars 2025 : elle leur est postérieure.",
        ],
      },
    ],
    limits: [
      "50, 274 et plus de 800 viennent du compte rendu du 12 mars 2025. 275 vient d'une page de la DGSI. Cette fiche ne tranche pas l'écart d'une personne.",
      "86 projets déjoués ne s'ajoutent pas aux 50 attaques perpétrées. Les 6 attaques citées après octobre 2023 ne s'ajoutent pas non plus aux 50.",
      "9 700 n'est pas un nombre d'attentats, ni un nombre de morts. 59 % des délits de cette série sont des injures, provocations ou diffamations.",
      "Depuis 2017, couleur, origine et religion sont dans la même qualification. Trappes reprend cette circonstance. Le communiqué ne la réduit pas à la couleur de peau.",
      "Le communiqué du 23 octobre 2026 place un homme en garde à vue. Ce n'est pas un jugement, et ce n'est pas une ligne à ajouter aux 50 attaques du relevé de mars 2025.",
      "Dire que certaines personnes ne se sentent concernées que lorsque leur communauté est visée n'est pas dans ces pages. Quelques prises de parole vues en public ne sont pas un taux, et elles ne décrivent pas une communauté. La peur, elle non plus, n'y est pas mesurée.",
      "Le bilan des attaques islamistes ne décrit pas une population. Une autre fiche tient le classement annuel d'Europol, qui additionne aboutis, échoués et déjoués sur une seule année. Ce n'est pas le compte depuis 2012.",
    ],
    lectures: [
      {
        label: "La lecture qui retient la qualification",
        paragraphs: [
          "Elle retient que, le 23 octobre 2026, le parquet antiterroriste ouvre à Trappes une enquête pour assassinat et tentatives d'assassinat terroristes, avec la circonstance de race, d'ethnie, de nation ou de religion. Pour elle, la peur nomme un chef que le parquet a écrit.",
          "Elle n'a pas un jugement, ni le droit de transformer les 9 700 infractions de 2025 en attentats.",
        ],
      },
      {
        label: "La lecture qui s'arrête au fichier annuel",
        paragraphs: [
          "Elle retient que 59 % des délits de 2025 sont des injures, des provocations ou des diffamations, et que la loi ne sépare plus la couleur de la religion. Pour elle, une enquête ouverte n'est pas encore une série d'attentats, et « on a peur » n'est pas un taux.",
          "Elle ne peut pas dire que le parquet n'a pas retenu cette circonstance à Trappes. Les 50 attaques islamistes et les 274 morts du relevé de mars 2025 restent un autre compte.",
        ],
      },
    ],
    sources: [
      {
        title: "Bilan de la politique de lutte contre le terrorisme",
        publisher: "Compte rendu du conseil du 12 mars 2025, vie-publique",
        url: "https://www.vie-publique.fr/discours/297683-conseil-12032025-le-bilan-de-la-politique-de-lutte-contre-le-terrorisme",
        date: "12 mars 2025",
        note: "50 attaques terroristes islamistes perpétrées depuis 2012, 274 morts, plus de 800 blessés. 86 projets déjoués depuis 2012, dont 55 depuis 2017.",
      },
      {
        title: "L'état de la menace terroriste en France",
        publisher: "Direction générale de la sécurité intérieure",
        url: "https://www.dgsi.interieur.gouv.fr/dgsi-a-vos-cotes/lutte-contre-terrorisme/letat-de-menace-terroriste-en-france",
        date: "Page consultée en 2026",
        note: "275 morts depuis 2012. Autre page que le conseil du 12 mars 2025. Les deux totaux ne sont pas moyennés.",
      },
      {
        title: "Les atteintes à caractère raciste, xénophobe ou antireligieux en 2025",
        publisher: "Ministère de l'Intérieur",
        url: "https://www.interieur.gouv.fr/actualites/communiques-de-presse/atteintes-a-caractere-raciste-xenophobe-ou-antireligieux-en-2025",
        date: "25 mars 2026",
        note: "9 700 crimes et délits, près de 6 700 contraventions, 10 100 victimes. 59 % des délits sont des injures, provocations ou diffamations. Qualification unique depuis la loi du 27 janvier 2017.",
      },
      {
        title: "Communiqué sur les faits de Trappes",
        publisher: "Parquet national antiterroriste",
        url: "https://cdn-s-www.dna.fr/pdf/cb1e49fc-f652-46a6-b3e4-d565892570f6/document.pdf",
        date: "23 octobre 2026",
        note: "Enquête pour assassinat et tentatives d'assassinat en relation avec une entreprise terroriste, circonstance de race, d'ethnie, de nation ou de religion. Un homme en garde à vue. Pas un jugement.",
      },
    ],
    argumentaire:
      "« On a peur des attentats pour la couleur » dit une peur. Le 23 octobre 2026, le parquet national antiterroriste ouvre une enquête sur les faits de Trappes pour assassinat et tentatives d'assassinat en relation avec une entreprise terroriste, avec la circonstance de l'appartenance vraie ou supposée à une prétendue race, une ethnie, une nation ou une religion. Un homme est placé en garde à vue. Ce n'est pas une condamnation. En 2025, le ministère de l'Intérieur enregistre 9 700 crimes et délits racistes, xénophobes ou antireligieux : la majorité des délits sont des injures, des provocations ou des diffamations, et la loi ne sépare plus la couleur de la religion. À côté, le relevé du 12 mars 2025 compte 50 attaques terroristes islamistes depuis 2012 et 274 morts. Ce relevé ne dit pas qui ne se sent concerné que par sa communauté. La qualification de Trappes est écrite. Le jugement ne l'est pas. Sources : parquet national antiterroriste, ministère de l'Intérieur, vie-publique, DGSI.",
  },
  {
    slug: "relance-keynesienne-tout-regler",
    title: "La relance keynésienne va tout régler en France",
    themes: ["economie"],
    tags: ["relance", "keynésien", "multiplicateur", "importations", "euro", "1981", "Mitterrand"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "FMI : multiplicateurs budgétaires dépendent de l'ouverture, du cycle et de la composition ; souvent proches de 1 ou inférieurs en économie ouverte. Un stimulus n'est pas une solution complète « tout régler ».",
    ],
    argumentaireCourt:
      "« La relance keynésienne va tout régler en France » est trop catégorique. En 1981–82, une relance isolée a stimulé l'activité puis buté sur la contrainte extérieure (tournant de la rigueur, mars 1983). Le multiplicateur moyen des dépenses reste autour de 0,8 — positif, pas infini.",
    reviewed: "2026-11-29",
    summary: [
      "La phrase promet une relance budgétaire à la Keynes comme solution complète pour la France. Le modèle de manuel suppose souvent une économie assez fermée, où la demande supplémentaire reste chez soi.",
      "La France n'est pas cette économie. Dès 1981–1983, une relance isolée a stimulé la croissance puis buté sur le déficit extérieur — l'OFCE l'a chiffré à chaud, puis l'a rappelé en 2022. Aujourd'hui, l'Insee mesure encore des fuites vers l'import (18,7 % de la conso. ménages en 2015).",
      "La littérature revue par l'OFCE donne un multiplicateur moyen des dépenses publiques près de 0,8, avec une forte dispersion. Ce n'est ni zéro, ni « tout régler ». France Relance a eu des effets mesurés positifs — ce n'est pas la preuve d'une baguette magique.",
    ],
    figures: [
      {
        value: "≈ 0,8",
        label: "Multiplicateur moyen",
        detail:
          "Revue OFCE 2021 (Gechert 2015) : moyenne ≈ 0,85 sur plus de 1 000 estimations. Dispersion élevée.",
      },
      {
        value: "½",
        label: "Déficit ext. 1982",
        detail:
          "OFCE 1983 : sur ~40 Md F d'aggravation du déficit extérieur en 1982, environ la moitié liée à la politique économique, l'autre à la déflation mondiale et au dollar.",
      },
      {
        value: "18,7 %",
        label: "Conso. importée",
        detail: "Part importée de la consommation des ménages, 2015. Insee Première n° 1756.",
      },
      {
        value: "1,05",
        label: "France Relance (cumul)",
        detail:
          "Multiplicateur cumulé PIB 2020–2025 selon la note France Stratégie / OFCE (mars 2024). Effet, pas miracle.",
      },
    ],
    facts: [
      {
        heading: "Ce que dit le slogan",
        paragraphs: [
          "« Relance keynésienne » désigne, dans le débat militant, une hausse de dépense publique (ou une baisse d'impôts) pour soutenir la demande et l'emploi. La version absolue ajoute : ça suffit, en France, pour sortir de la crise, du chômage ou du déclin — sans conditions.",
          "La fiche ne juge pas un programme électoral ligne à ligne. Elle pèse la formule « va tout régler » face à ce que mesurent les multiplications de demande, les fuites d'import, et un précédent français déjà documenté.",
        ],
      },
      {
        heading: "Précédent français : 1981–1983",
        paragraphs: [
          "En 1981, le gouvernement engage une relance de la consommation populaire et de l'emploi alors que la plupart des partenaires mènent des politiques restrictives. Ce n'est pas un mythe polémique : Mitterrand le dit lui-même en conférence de presse (24 septembre 1981, vie-publique) — relance par la consommation, avec le risque d'inflation s'il n'y a que ça.",
          "L'OFCE, dès juin 1983 (Fonteneau & Muet), quantifie : la politique a stimulé la croissance d'environ 0,4 point en 1981 et 0,7 point en 1982. Ce n'est donc pas « zéro effet ». Mais l'aggravation du déficit extérieur en 1982 (~40 milliards de francs) résulte, selon le même bilan, pour moitié de la politique économique et pour moitié de la déflation mondiale et de la hausse du dollar. Le plan de rigueur de mars 1983 donne la priorité au rééquilibrage des échanges extérieurs.",
          "Le 23 mars 1983, Mitterrand reconnaît à la télévision le « déficit insupportable » du commerce extérieur et l'endettement qui en découle (vie-publique). L'OFCE, dans son ouvrage 2022 sur l'économie française, résume sans détour : cette relance isolée a buté sur la contrainte extérieure — déficits commerciaux et de paiements courants — obligeant à fermer la parenthèse avec le retour de la rigueur. « Tout régler » n'a pas tenu face à une économie ouverte et désynchronisée.",
        ],
      },
      {
        heading: "Économie ouverte : une partie de la demande sort",
        paragraphs: [
          "Dans la revue de l'OFCE sur le multiplicateur d'investissement public (2021), Le Garrec et Touzé rappellent un résultat standard : passer d'une économie fermée à une économie ouverte réduit le multiplicateur, parce qu'une partie de la hausse de demande est satisfaite par une hausse des importations. Le régime de change et le mode de financement (emprunt, impôt) changent aussi le résultat.",
          "L'Insee Première n° 1756 (consommation des ménages, 2015) chiffre cette ouverture côté panier : contenu importé de 18,7 % pour l'ensemble, 64,1 % pour les biens manufacturés, 9,4 % pour les services, 6,7 % pour l'administration, l'enseignement, la santé et l'action sociale. Une relance qui pousse l'achat de biens manufacturés et une relance qui pousse des services publics ne captent pas la même part de valeur ajoutée en France. Voir aussi la fiche « L'argent dépensé en France revient forcément… ».",
          "L'OFCE, dans ses prévisions, classe explicitement la propension marginale à importer comme un déterminant négatif du multiplicateur (tableau des déterminants, prévisions avril 2025).",
        ],
      },
      {
        heading: "Un multiplicateur positif n'est pas une baguette magique",
        paragraphs: [
          "La même revue OFCE 2021 retient, d'après la méta-analyse de Gechert (2015), une moyenne des multiplicateurs de dépenses autour de 0,85, avec un écart type élevé : les estimations vont d'environ −1,75 à 3,9. En crise, la littérature citée donne souvent des valeurs plus hautes (ordre 1,3 à 2,5 à court terme). « Moyen positif » ≠ « résout tout ».",
          "La note de synthèse France Stratégie sur France Relance (mars 2024), à partir de travaux OFCE, rapporte un impact de l'ordre de 1,2 point de PIB en 2021 et 1,4 en 2022 (écart à un scénario sans plan), puis un effet qui s'atténue. Sur 2020–2025, le multiplicateur cumulé retenu est de 1,05. Ce sont des effets de plan ciblé, calés sur un modèle — pas la preuve qu'une relance quelconque, à tout moment, règle chômage, industrie, dette et pouvoir d'achat d'un coup.",
        ],
      },
      {
        heading: "Cadre européen : la France n'est pas un manuel à frontière fermée",
        paragraphs: [
          "La politique monétaire de la zone euro est celle de la BCE, pas celle d'un Trésor français qui « imprime » pour financer une relance nationale. L'article 123 du TFUE interdit le crédit et l'achat direct de titres publics par les banques centrales nationales et la BCE. Ce n'est pas une évaluation d'efficacité : c'est une contrainte institutionnelle sur le financement monétaire direct.",
          "Les règles budgétaires européennes et le partage monétaire ne disent pas qu'aucune relance budgétaire n'est possible. Ils disent que la France n'est pas l'économie fermée, à monétaire nationale libre, du schéma de tableau noir le plus simple. « Tout régler » ignore ce cadre autant que les fuites d'import — et autant que le précédent 1981–1983, déjà sous contrainte de change (SME), avant l'euro.",
        ],
      },
    ],
    limits: [
      "La fiche ne nie pas qu'une relance budgétaire puisse soutenir l'activité. Elle refuse l'absolu « tout régler ».",
      "1981–1983 n'est pas un « échec total » : l'OFCE mesure un stimulus de croissance. C'est l'absolu « tout régler » qui bute sur la contrainte extérieure et le tournant de mars 1983.",
      "La moitié de l'aggravation 1982 du déficit extérieur attribuée à la politique (OFCE 1983) laisse l'autre moitié au contexte mondial — dollar, déflation. Ni le poncif ni un « échec pur » ne ferment ce partage.",
      "0,8 / 0,85 est une moyenne de littérature, pas le multiplicateur d'une mesure précise de 2026.",
      "18,7 % et 64,1 % décrivent 2015 (consommation des ménages). Ce n'est pas le taux de fuite d'un plan de relance donné.",
      "1,05 est un multiplicateur cumulé modèle pour France Relance 2020–2025 (note France Stratégie / OFCE). Autre objet qu'une relance générique.",
      "L'article 123 limite le financement monétaire direct. Il ne chiffre pas l'effet d'une relance financée par emprunt ou réallocation.",
      "Le débat sur la composition optimale (investissement, salaires, ciblage) reste ouvert — c'est précisément ce que « tout régler » ferme.",
    ],
    chart: {
      title: "Contenu importé de la consommation des ménages, 2015",
      unit: "%",
      note: "Insee Première n° 1756. Une hausse de demande sur les manufacturés fuit davantage qu'une hausse sur les services publics.",
      data: [
        { label: "Ensemble", value: 18.7 },
        { label: "Manufacturés", value: 64.1 },
        { label: "Services", value: 9.4 },
        { label: "Adm., santé", value: 6.7 },
      ],
    },
    sources: [
      {
        title: "Fiscal Monitor / Fiscal multipliers",
        publisher: "FMI",
        url: "https://www.imf.org/en/Publications/FM",
        date: "Cadre",
      },
      {
        title: "La politique économique depuis mai 1981 : un premier bilan",
        publisher: "Revue de l'OFCE n° 4",
        url: "https://www.persee.fr/doc/ofce_0751-6614_1983_num_4_1_945",
        date: "Juin 1983",
        note: "Fonteneau & Muet. Stimulus ≈ +0,4 pt PIB 1981, +0,7 pt 1982. Aggravation déficit extérieur 1982 (~40 Md F) : ~½ politique, ~½ contexte mondial. Priorité mars 1983 : rééquilibrage extérieur.",
      },
      {
        title: "Allocution télévisée — 23 mars 1983",
        publisher: "vie-publique / Élysée",
        url: "https://www.vie-publique.fr/discours/135017-allocution-televisee-de-m-francois-mitterrand-president-de-la-republiq",
        date: "23 mars 1983",
        note: "Mitterrand reconnaît le déficit « insupportable » du commerce extérieur et l'endettement ; objectifs : inflation comparable aux partenaires, équilibre du commerce extérieur en deux ans.",
      },
      {
        title: "Conférence de presse — relance par la consommation",
        publisher: "vie-publique / Élysée",
        url: "https://www.vie-publique.fr/discours/134420-conference-de-presse-de-m-francois-mitterrand-president-de-la-republiq",
        date: "24 septembre 1981",
        note: "Annonce explicite d'une relance par la consommation populaire, avec le risque d'inflation si elle reste isolée de l'investissement.",
      },
      {
        title: "L'économie française depuis un demi-siècle",
        publisher: "OFCE",
        url: "https://www.ofce.fr/pdf/ouvrage/2022-FR-03.pdf",
        date: "2022",
        note: "Relance isolée 1981 : butée sur la contrainte extérieure (déficits commerciaux et courants) → retour de la rigueur 1983.",
      },
      {
        title: "Le multiplicateur d'investissement public : une revue de littérature",
        publisher: "Revue de l'OFCE n° 175",
        url: "https://www.ofce.fr/pdf/revue/2021/03-175OFCE.pdf",
        date: "2021",
        note: "Le Garrec & Touzé. Économie ouverte : multiplicateur réduit via les importations. Moyenne Gechert ≈ 0,85 ; forte dispersion. Crise : ordres 1,3–2,5 cités.",
      },
      {
        title: "Le made in France de la consommation des ménages",
        publisher: "Insee Première n° 1756",
        url: "https://www.insee.fr/fr/statistiques/4166056",
        date: "Paru le 5 juin 2019",
        note: "Année 2015. Ensemble importé 18,7 %. Biens manufacturés 64,1 %. Services 9,4 %. Adm., enseignement, santé : 6,7 %.",
      },
      {
        title: "Note de synthèse — France Relance",
        publisher: "France Stratégie",
        url: "https://www.strategie-plan.gouv.fr/files/files/Publications/Rapport/note_de_synthese_-_france_relance_-_mars_2024.pdf",
        date: "Mars 2024",
        note: "Travaux OFCE : impact ≈ +1,2 pt PIB 2021, +1,4 pt 2022. Multiplicateur cumulé 2020–2025 ≈ 1,05. Effet qui s'atténue ensuite.",
      },
      {
        title: "Prévisions OFCE — déterminants du multiplicateur (défense)",
        publisher: "OFCE / IFE",
        url: "https://ife.eco/ofce/prev/prev2503/france/synthese.html",
        date: "Avril 2025",
        note: "Tableau : propension marginale à importer = effet négatif sur le multiplicateur. Multiplicateur retenu 0,8 pour le surplus défense 2026 dans cette prévision.",
      },
      {
        title: "Article 123 du TFUE",
        publisher: "Droit de l'UE",
        url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A12012E123",
        date: "Version consolidée",
        note: "Interdiction du crédit et de l'achat direct de titres de dette publique par la BCE et les BCN.",
      },
    ],
    argumentaire:
      "« La relance keynésienne va tout régler en France » est trop catégorique. Dès 1981–82, une relance isolée a stimulé la croissance (OFCE : ≈ +0,4 pt en 1981, +0,7 en 1982) puis buté sur la contrainte extérieure : environ la moitié de l'aggravation du déficit extérieur 1982 (~40 Md F) est attribuée à la politique, l'autre au contexte mondial — d'où le tournant de la rigueur (mars 1983), que Mitterrand assume publiquement. L'OFCE 2022 le résume ainsi. Aujourd'hui, l'Insee mesure encore 18,7 % de contenu importé dans la consommation des ménages (2015), 64,1 % pour les manufacturés. Le multiplicateur moyen des dépenses reste autour de 0,8–0,85 — positif, pas infini. France Relance (multiplicateur cumulé ≈ 1,05) montre qu'une relance peut compter, pas qu'elle règle tout. Sources : OFCE 1983 et 2022, vie-publique, Insee Première n° 1756, France Stratégie, TFUE.",
  },
  {
    slug: "relever-smic-trappe-bas-salaires",
    title: "Relever le SMIC crée une trappe à bas salaires",
    themes: ["travail", "economie"],
    tags: ["smic", "trappe", "allègements", "cotisations", "prime d'activité"],
    verdict: "partiellement-faux",
    solidity: 2,
    international: [
      "OCDE Employment Outlook / minimum wages : interactions entre salaire minimum, prestations et cotisations peuvent créer des trappes à bas salaires. Cadre de dosage — pas une interdiction de relever le SMIC.",
    ],
    argumentaireCourt:
      "Partiellement faux. Une zone de « trappe » existe — TME souvent à 75–80 % entre 1,2 et 2 SMIC — mais elle vient surtout du retrait des allègements et de la prime d'activité, pas du seul geste « relever le SMIC ».",
    reviewed: "2026-11-29",
    summary: [
      "Une partie du slogan touche juste : autour du SMIC, une zone de frein est documentée (hausses brutes qui rapportent peu en net, mobilité ralentie).",
      "Les rapports officiels le chiffrent : entre 1,2 et 2 SMIC, les taux marginaux effectifs atteignent souvent 75 à 80 %, du fait du retrait des allègements employeur et de la dégressivité de la prime d'activité. Le groupe d'experts SMIC (2025) y voit un ralentissement de la mobilité salariale.",
      "La suite est fausse : ce n'est pas « relever le SMIC » qui crée cette trappe. La pente des exonérations et du socio-fiscal crée le surcoût d'une promotion. Une hausse du minimum peut compresser la distribution — autre débat (fiche « Il faut fortement augmenter le SMIC »).",
    ],
    figures: [
      {
        value: "75–80 %",
        label: "Taux marginaux",
        detail:
          "Entre 1,2 et 2 SMIC selon le groupe d'experts SMIC (nov. 2025) : allègements qui se retirent + prime d'activité + entrée dans l'impôt.",
      },
      {
        value: "≈ 400 €",
        label: "Coût pour +100 € net",
        detail:
          "Même rapport : pour garantir 100 € de revenu disponible en plus, le surcoût employeur peut dépasser 400 € dans la zone critique.",
      },
      {
        value: "≈ 75 Md €",
        label: "Allègements 2024",
        detail: "Dispositifs généraux d'exonération, environ 2,5 % du PIB (groupe d'experts SMIC 2025).",
      },
      {
        value: "62,5 %",
        label: "SMIC / médian",
        detail: "Ratio 2024, plus élevé d'Europe selon le même rapport. Seuil indicatif UE : 60 %.",
      },
    ],
    facts: [
      {
        heading: "Ce que dit le slogan",
        paragraphs: [
          "« Relever le SMIC crée une trappe à bas salaires » circule comme un arrêt sur image : toute hausse du minimum légal enfermerait les salariés au plancher. La version courte en débat : « c'est une connerie, ça crée une trappe ».",
          "La fiche ne tranche pas s'il « faut » ou non un coup de pouce — voir « Il faut fortement augmenter le SMIC ». Elle pèse la causalité affichée : relever le SMIC = fabriquer la trappe.",
        ],
      },
      {
        heading: "Ce que les rapports appellent « trappe »",
        paragraphs: [
          "Le rapport Bozio-Wasmer (France Stratégie, octobre 2024) décrit une même réalité sous plusieurs mots : taux marginaux élevés, trappe à bas salaires, coût élevé pour augmenter le net, faible dynamique salariale. Il lie surtout ces effets à la forte dégressivité du barème des exonérations de cotisations et au retrait d'autres prestations. Il écrit aussi que la preuve causale empirique est délicate — sans pour autant clore le sujet : des taux marginaux autour de 80 % pour une part importante de salariés ne peuvent, selon lui, être sans effets dans la durée.",
          "Le groupe d'experts sur le SMIC (25 novembre 2025) consacre un chapitre aux trappes. Autour du SMIC, les allègements généraux réduisent fortement le coût du travail (environ 700 € par mois de moins pour l'employeur au niveau du SMIC, soit près d'un tiers). La distribution est comprimée, avec un pic entre 1,2 et 1,3 SMIC en 2023. Entre 1,2 et 2 SMIC, les taux marginaux effectifs dépassent souvent 75–80 %. Des microsimulations du rapport : une hausse de 100 € du salaire net peut ne rien ajouter au revenu disponible pour un surcoût de 242 € ; pour garantir +100 € de disponible, le coût employeur peut dépasser 400 €.",
          "Sur la mobilité : les salariés au SMIC progressent encore (+1,50 €/h à un an ; +3,50 €/h à cinq ans dans l'analyse citée), mais la progression ralentit nettement entre 1,2 et 2 SMIC — zone où les allègements se retirent et où la prime d'activité devient dégressive ou nulle. Ce n'est pas « personne ne sort du SMIC ». C'est un frein documenté juste au-dessus.",
        ],
      },
      {
        heading: "Ce que le slogan attribue à tort au seul SMIC",
        paragraphs: [
          "Le mécanisme central décrit par Bozio-Wasmer et le groupe d'experts, c'est la pente des allègements (et le socio-fiscal), pas le geste « relever le SMIC » pris isolément. Remonter le minimum légal peut compresser davantage les grilles et faire monter la facture des exonérations — le rapport 2025 note près de 75 milliards d'euros d'allègements en 2024, soit environ 2,5 % du PIB, dans un contexte de SMIC dynamique. Ce n'est pas la même phrase que « relever = créer la trappe ».",
          "Le groupe d'experts estime que les conditions ne sont pas réunies pour un coup de pouce au-delà de l'indexation légale, notamment parce que le SMIC est déjà à 62,5 % du salaire net médian (2024), au-dessus du repère de 60 %, avec des risques emploi pour les peu qualifiés quand le minimum colle au médian. C'est un argument d'emploi et de compression — distinct de « trappe créée par la hausse ».",
          "Leur recommandation prioritaire côté trappe : poursuivre la réforme des allègements (recentrer, abaisser le point de sortie vers 2 SMIC) pour rétablir de la mobilité, pas traiter toute revalorisation du minimum comme la cause unique de l'enfermement salarial.",
        ],
      },
    ],
    limits: [
      "La fiche ne dit pas qu'il « faut » relever le SMIC. Elle refuse l'équation « hausse = trappe » comme seul mécanisme.",
      "Bozio-Wasmer souligne que la preuve causale des trappes reste délicate. Le groupe d'experts 2025 y voit toutefois un frein de mobilité coïncidant avec les TME élevés.",
      "75–80 % et le cas-type +100 € / +400 € sont des ordres du rapport experts 2025, pas le résultat d'une hausse future précise.",
      "Le montant du SMIC, Mayotte, abattements jeunes et grilles de branche ne sont pas traités ici — voir la fiche « Il faut fortement augmenter le SMIC ».",
      "Le débat sur le niveau souhaitable du SMIC, l'emploi peu qualifié et la réforme des allègements reste ouvert une fois le slogan écarté.",
    ],
    chart: {
      title: "Taux marginaux effectifs indicatifs, zone 1,2–2 SMIC",
      unit: "%",
      note: "Groupe d'experts SMIC, nov. 2025. Ordres de grandeur fréquents dans la zone — pas le taux d'une hausse future du SMIC. Le mécanisme cité : retrait des allègements + prime d'activité + impôt.",
      data: [
        { label: "TME (souvent)", value: 75 },
        { label: "TME (peut dépasser)", value: 80 },
      ],
    },
    sources: [
      {
        title: "OECD Employment Outlook / Minimum wages",
        publisher: "OCDE",
        url: "https://www.oecd.org/en/topics/sub-issues/minimum-wages.html",
        date: "Cadre",
      },
      {
        title: "Rapport du groupe d'experts sur le SMIC",
        publisher: "Ministère du Travail",
        url: "https://travail-emploi.gouv.fr/sites/travail-emploi/files/2025-12/SMIC-RAPPORT-2025-25novembre-VF.pdf",
        date: "25 novembre 2025",
        note: "Chapitre trappes : TME 75–80 % entre 1,2 et 2 SMIC ; cas-types +100 € ; pic 1,2–1,3 SMIC ; allègements ≈ 75 Md € ; pas de coup de pouce recommandé au-delà de l'indexation.",
      },
      {
        title: "Les politiques d'exonérations de cotisations sociales : une inflexion nécessaire",
        publisher: "France Stratégie (Bozio & Wasmer)",
        url: "https://www.strategie-plan.gouv.fr/files/files/Publications/Rapport/rapport_vffff_241003.pdf",
        date: "Octobre 2024",
        note: "Trappe liée surtout à la dégressivité des allègements et aux retraits de prestations. Preuve causale délicate ; taux ~80 % jugés non anodins dans la durée. Priorité : réduire la pente.",
      },
      {
        title: "Les politiques d'exonérations de cotisations sociales",
        publisher: "vie-publique",
        url: "https://www.vie-publique.fr/rapport/295596-les-politiques-dexonerations-de-cotisations-sociales",
        date: "2024",
        note: "Fiche et PDF du même rapport. Concentration des salaires, surcoût d'augmentation sous 1,6 SMIC, démonstration empirique des trappes délicate.",
      },
      {
        title: "Note d'orientation sur les exonérations de cotisations sociales",
        publisher: "Haut Conseil des rémunérations (HCREP) / France Stratégie",
        url: "https://www.strategie-plan.gouv.fr/files/2024-12/hcrep_2024_note_orientation_16_decembre.pdf",
        date: "16 décembre 2024",
        note: "Trappe à bas salaire « probable » malgré la difficulté de démonstration empirique en France. Dégressivité jusqu'à 1,6 SMIC.",
      },
    ],
    argumentaire:
      "« Relever le SMIC crée une trappe à bas salaires » est partiellement faux. Vrai : une zone de frein existe entre 1,2 et 2 SMIC (TME souvent 75–80 %, mobilité ralentie — groupe d'experts SMIC 2025 ; cas-types où +100 € de net peuvent coûter plus de 400 € à l'employeur). Faux : ce n'est pas le geste « relever le SMIC » qui crée la trappe. Bozio-Wasmer et les experts désignent surtout la pente des allègements et du socio-fiscal. Compresser les grilles / alourdir les exonérations (~75 Md € en 2024) est un autre débat. Sources : groupe d'experts SMIC 2025, Bozio-Wasmer / France Stratégie, HCREP.",
  },
  {
    slug: "taxe-zucman-californie-prouve",
    title: "La Californie a déjà prouvé que la taxe Zucman ne marche pas",
    themes: ["fiscalite", "economie"],
    tags: ["zucman", "impôt fortune", "Californie", "exil fiscal", "Conseil constitutionnel"],
    verdict: "partiellement-vrai",
    solidity: 3,
    international: [
      "Prop. 40 (Californie, 2026) : one-shot 5 % sur le patrimoine > 1 Md$ — même famille (stock), paramètres différents ; rejetée aux urnes (~48–52). Prop. 30 (2012) : IR, pas fortune. AB 259 : fortune, jamais appliquée.",
    ],
    argumentaireCourt:
      "Partiellement vrai (trop absolu). Fond du risque solide (même famille d'impôt fortune, anticipation, liquidité) — mais Prop. 40 a été rejetée, jamais appliquée. « Déjà prouvé » et « 2 %/an = nationalisé en 50 ans » dépassent les séries.",
    reviewed: "2026-11-29",
    summary: [
      "Le fond du soupçon tient : taxer le stock des ultra-riches (Prop. 40 comme Zucman) peut déclencher anticipation, liquidité et menaces d'exil — le Sénat et la LAO le disent. Un plancher annuel à 2 % peut, sur la durée, coûter plus qu'un one-shot à 5 %.",
      "Le trompeur, c'est le « déjà prouvé ». Prop. 40 a été rejetée (~48–52) : pas de bilan d'application. Menaces pré-vote ≠ fuite mesurée post-impôt. « Si 5 % une fois fait fuir, alors 2 %/an encore plus » suppose ce que Prop. 40 n'a pas fourni.",
      "« Au bout de 50 ans c'est nationalisé » est faux en arithmétique simple : 2 % du stock restant chaque année, sans croissance, laisse ~(0,98)^50 ≈ 36 % du patrimoine initial — pas zéro. Avec croissance du patrimoine, l'érosion nette dépend du rendement. Charge lourde possible ≠ confiscation totale automatique.",
    ],
    figures: [
      {
        value: "2 % / an",
        label: "Zucman (stock)",
        detail: "Plancher annuel sur patrimoine net > 100 M€. Récurrent. ~1 800 foyers cités.",
      },
      {
        value: "5 % one-shot",
        label: "Prop. 40 (stock)",
        detail: "One-time sur patrimoine net > 1 Md$ (~200 personnes). Rejetée le 3 nov. 2026 (~48–52).",
      },
      {
        value: "rejetée",
        label: "Prop. 40",
        detail: "Pas d'application → pas de série de départs post-impôt fortune californien.",
      },
      {
        value: "+0,8 %",
        label: "Prop. 30 (IR)",
        detail: "Seul épisode californien chiffré sur données fiscales (Rauh & Shyu) — hausse d'IR 2012, pas fortune.",
      },
    ],
    facts: [
      {
        heading: "Ce que dit le slogan — et ce que répond souvent le débat",
        paragraphs: [
          "« La Californie a déjà prouvé… » — version courte : taxe fortune du même ordre, startupeurs ont fui, on projette Zucman. Variante fine : même famille, réaction probable, voire plus forte si 2 %/an plutôt qu'un one-shot.",
          "Verdict : plutôt vrai sur le sens du risque (famille d'impôt, anticipation, liquidité, charge cumulée possible) — trompeur dès qu'on parle de preuve californienne déjà mesurée, ou de « nationalisation » en 50 ans.",
        ],
      },
      {
        heading: "Ce qu'est (et n'est pas) la taxe Zucman en France",
        paragraphs: [
          "La proposition de loi instaurant un impôt plancher de 2 % sur le patrimoine des ultrariches a été adoptée par l'Assemblée nationale le 20 février 2025, puis rejetée par le Sénat le 12 juin 2025. Ce n'est pas un impôt en vigueur.",
          "Le dispositif calcule un plancher : 2 % du patrimoine net au-delà de 100 M€, moins IR, IFI et certains prélèvements sociaux déjà payés. Biens professionnels inclus. Soutiens : 15–25 Md €. Sénat : risques d'exil, de revente d'actions, censure faute de plafonnement.",
          "En novembre 2026, Zucman et le « Manifeste de Paris » relancent en outre un prélèvement exceptionnel de régularisation (exemple : 25 % sur les fortunes > 100 M€, ~250 Md € en France, étalé sur ~10 ans, avec déduction possible d'impôts déjà acquittés). Autre objet que le plancher annuel — encore plus agressif s'il était voté. Ce n'est pas non plus la loi.",
        ],
      },
      {
        heading: "Prop. 40 : même famille, pas le même ordre, pas appliquée",
        paragraphs: [
          "Proposition 40 (3 novembre 2026) aurait imposé un impôt fortune ponctuel de 5 % aux résidents californiens dont le patrimoine net dépassait 1 milliard de dollars au 1er janvier 2026 (~200 personnes). Revenus surtout pour la santé. Analyse LAO : recettes temporaires de dizaines de milliards ; possible baisse continue d'IR de moins de 1 milliard $/an si départs ou autres réponses. Le texte a été rejeté (~48 % oui, ~52 % non).",
          "Même famille que Zucman : on taxe le stock de patrimoine des ultra-riches, pas seulement le flux de revenus. Pas le même ordre : one-shot 5 % au-delà de 1 Md$ vs plancher annuel 2 % au-delà de 100 M€, sur ~9× plus de foyers. Sur 10 ans, 2 %/an composés peut dépasser un one-shot de 5 % — argument de charge cumulée, pas une équivalence de barème.",
          "AB 259 (fortune + exit, 2023–2024) a échoué au législatif. Prop. 30 (2012) reste le seul choc californien bien mesuré sur fichiers fiscaux — et c'est de l'IR (+1 à +3 pts), avec +0,8 % de départs du top vs tendance (Rauh & Shyu), pas une évacuation.",
        ],
      },
      {
        heading: "Ce qui penche « plutôt vrai » — et ce qui trompe",
        paragraphs: [
          "Plutôt vrai : même famille (stock des ultra-riches). Un 2 % annuel peut, sur longue période, prélever davantage qu'un one-shot de 5 % — d'où une anticipation et des menaces de départ plausibles (Prop. 40 avant vote ; Sénat sur Zucman ; histoire ISF en France). Les chiffrages de recettes varient justement parce que les comportements comptent (promoteurs ~15–25 Md € ; estimations plus prudentes souvent citées plus bas).",
          "Trompeur : « déjà prouvé ». Prop. 40 rejetée, non appliquée. « Si 5 % une fois fait fuir… » suppose une fuite post-impôt californienne qu'on n'a pas. « 2 %/an pendant 50 ans = nationalisé » : faux. Sans croissance, (0,98)^50 ≈ 36 % du stock initial reste ; avec croissance du patrimoine, l'érosion nette n'est pas 2 % × 50 = 100 %. Charge potentiellement très lourde ≠ confiscation totale automatique.",
          "Le débat utile : rendement net après comportements, liquidité, plafonnement constitutionnel, comparaison ISF/IFI — pas le slogan « Californie = preuve » ni le calcul « 50 ans = nationalisé ».",
        ],
      },
    ],
    limits: [
      "« Plutôt vrai » porte sur le sens du risque et de l'analogie de famille — pas sur un bilan d'échec déjà mesuré en Californie.",
      "Prop. 40 rejetée : pas de série post-impôt. Anticipation pré-vote ≠ calibrage Zucman.",
      "15–25 Md € (plancher) et ~250 Md € (régularisation 25 %) sont des fourchettes d'annonce, hors comportements.",
      "(0,98)^50 ≈ 36 % est une arithmétique illustrative sans rendement ni nouveaux apports — pas une prévision de patrimoine réel.",
      "+0,8 % (Rauh & Shyu) = Prop. 30 / IR. Le 25 % Manifeste de Paris n'est pas le texte voté à l'Assemblée en 2025.",
      "Le Conseil constitutionnel ne s'est pas prononcé sur Zucman 2025 (réf. 2012-654 DC pour le plafonnement).",
    ],
    chart: {
      title: "Deux objets distincts",
      unit: "",
      note: "Ordres de grandeur du débat. La « preuve » californienne citée porte surtout sur Prop. 30 (IR), pas sur un impôt fortune appliqué.",
      data: [
        { label: "Recette espérée Zucman (bas)", value: 15 },
        { label: "Recette espérée Zucman (haut)", value: 25 },
        { label: "IFI 2024 (DGFiP, Md €)", value: 2.2 },
      ],
    },
    sources: [
      {
        title: "Proposition de loi — impôt plancher 2 % (dossier)",
        publisher: "Assemblée nationale",
        url: "https://www.assemblee-nationale.fr/dyn/17/dossiers/impot_plancher_2_pour_cent_patrimoine_ultra_riches",
        date: "2025",
        note: "Adoption AN 20 février 2025 ; rejet Sénat 12 juin 2025 ; suite de navette.",
      },
      {
        title: "Proposition de loi instaurant un impôt plancher de 2 % — loi en clair",
        publisher: "Sénat",
        url: "https://www.senat.fr/travaux-parlementaires/textes-legislatifs/la-loi-en-clair/proposition-de-loi-instaurant-un-impot-plancher-de-2-sur-le-patrimoine-des-ultrariches.html",
        date: "12 juin 2025",
        note: "Rejet. Risques exil, liquidité, censure ; recettes 15–25 Md € citées.",
      },
      {
        title: "Décision n° 2012-654 DC",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/decision/2012/2012654DC.htm",
        date: "9 août 2012",
        note: "Imposition permanente du patrimoine à barème élevé : plafonnement (ou équivalent) requis.",
      },
      {
        title: "Behavioral Responses to State Income Taxation of High Earners: Evidence from California",
        publisher: "AEJ: Economic Policy (Rauh & Shyu)",
        url: "https://www.aeaweb.org/articles?id=10.1257%2Fpol.20200500",
        date: "2024",
        note: "Prop. 30 : +0,8 % de départs du top vs tendance ; érosion 45 % / 61 % du surplus (surtout marge intensive). IR, pas fortune — seul choc californien bien mesuré sur fichiers.",
      },
      {
        title: "Proposition 40 — analyse officielle",
        publisher: "Legislative Analyst's Office (Californie)",
        url: "https://lao.ca.gov/BallotAnalysis/Proposition?number=40&year=2026",
        date: "2026",
        note: "One-shot 5 % si patrimoine > 1 Md$ au 1er janv. 2026. Recettes temporaires ; possible baisse d'IR < 1 Md$/an. Rejetée aux urnes.",
      },
      {
        title: "Voter guide — Proposition 40",
        publisher: "CalMatters",
        url: "https://calmatters.org/california-voter-guide-2026/proposition-40-billionaire-tax/",
        date: "2026",
        note: "~200 milliardaires ; arguments pour/contre dont risque de départ.",
      },
      {
        title: "California AB 259 (wealth / exit tax)",
        publisher: "LegiScan / législature californienne",
        url: "https://legiscan.com/CA/text/AB259/id/2653091",
        date: "2023–2024",
        note: "Projet fortune + exit : échoué au législatif, non appliqué.",
      },
      {
        title: "Impôt de régularisation / Manifeste de Paris",
        publisher: "AFP / France 24",
        url: "https://www.france24.com/fr/info-en-continu/20261119-gabriel-zucman-pr%C3%B4ne-un-imp%C3%B4t-pour-r%C3%A9gulariser-les-impay%C3%A9s-des-milliardaires",
        date: "19 novembre 2026",
        note: "Proposition 25 % / ~250 Md € en sus du plancher 2 % — manifeste, pas la loi.",
      },
      {
        title: "Net wealth tax (formuesskatt)",
        publisher: "Skatteetaten (Norvège)",
        url: "https://www.skatteetaten.no/en/rates/wealth-tax/",
        date: "Barème 2024–2025",
        note: "≈ 1,0–1,1 % sur patrimoine net taxable — même famille (stock), pas Prop. 40 ni Zucman.",
      },
    ],
    argumentaire:
      "« La Californie a déjà prouvé que la taxe Zucman ne marche pas » est partiellement vrai (trop absolu). Vrai sur le fond du risque : Prop. 40 et Zucman taxent le stock des ultra-riches ; un 2 % annuel peut coûter plus qu'un 5 % one-shot sur la durée ; anticipation, liquidité et menaces d'exil sont documentées (LAO, Sénat, précédent ISF). Trop absolu : Prop. 40 a été rejetée (~48–52), jamais appliquée — pas de preuve d'échec mesuré. « 2 %/an pendant 50 ans = nationalisé » est faux : sans croissance, ~(0,98)^50 ≈ 36 % du stock reste, pas zéro. Sources : Assemblée, Sénat, LAO, CalMatters, AEJ Policy, AFP.",
  },
  {
    slug: "remettre-isf",
    title: "Il faut remettre l'ISF",
    themes: ["fiscalite", "economie"],
    tags: ["isf", "ifi", "fortune", "exil fiscal", "France Stratégie"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "Recettes ISF/IFI et départs de redevables sont français (DGFiP, comité France Stratégie). Pas une comparaison européenne des impôts fortune.",
    ],
    argumentaireCourt:
      "Trop catégorique. « Il faut » est un choix. L'ISF rapportait davantage que l'IFI (4,2 Md € en 2017 contre 2,2 Md € d'IFI en 2024), et les départs de redevables ont baissé après 2018 — mais aucun tableau ne dit qu'il « faut » le rétablir.",
    reviewed: "2026-11-29",
    summary: [
      "« Il faut remettre l'ISF » traite un choix de politique fiscale comme s'il sortait d'un tableau. Les séries disent autre chose : ce que rapportait l'ISF, ce que rapporte l'IFI, et ce qui a bougé côté départs / retours de redevables.",
      "En 2017, dernière année d'ISF, les recettes spontanées étaient d'environ 4,2 milliards d'euros. L'IFI 2024 atteint 2,2 milliards pour près de 186 000 foyers (DGFiP). Le comité France Stratégie estimait le coût du passage à l'IFI autour de 3,1 milliards en 2018, et vraisemblablement plus de 4 milliards en 2022 sous hypothèses de projection.",
      "Depuis l'IFI, les départs de redevables ont fortement baissé et les retours dépassent les départs — sur de petits effectifs (quelques centaines). Ce n'est ni « l'ISF était forcément bien », ni la preuve qu'il faut le remettre demain.",
    ],
    figures: [
      {
        value: "4,2 Md €",
        label: "ISF 2017",
        detail: "Recettes hors contrôle fiscal, dernière année d'ISF (comité France Stratégie).",
      },
      {
        value: "2,2 Md €",
        label: "IFI 2024",
        detail: "Montant total d'imposition, ≈ 186 000 foyers (DGFiP Statistiques, avril 2025).",
      },
      {
        value: "≈ 3,1 Md €",
        label: "Coût réforme 2018",
        detail: "Passage ISF → IFI, estimation comité France Stratégie (premier rapport 2019).",
      },
      {
        value: "retours > départs",
        label: "Depuis 2018",
        detail: "≈ 380 retours vs ≈ 260 départs / an en moyenne 2018–2021 (comité, 4e rapport). Petits effectifs.",
      },
    ],
    facts: [
      {
        heading: "Ce que dit le slogan",
        paragraphs: [
          "« Il faut remettre l'ISF » — parfois : « c'était bien, il faut le remettre » — glisse d'un jugement (« bien ») et d'une prescription (« faut ») vers un fait. Aucune série ne vote à la place du législateur.",
          "La fiche pèse ce que mesurent ISF et IFI : recettes, assiette, départs et retours de redevables. Elle ne dit pas quel impôt fortune serait « le bon ».",
        ],
      },
      {
        heading: "Ce que rapportait l'ISF, ce que rapporte l'IFI",
        paragraphs: [
          "Le comité d'évaluation des réformes de la fiscalité du capital (France Stratégie) retient environ 4,2 milliards d'euros de recettes d'ISF en 2017 (hors contrôle fiscal). L'IFI, première année 2018 : 1,29 milliard. En 2024, la DGFiP compte près de 186 000 foyers et 2,2 milliards d'euros d'imposition IFI — en hausse continue depuis 2018, mais encore une composante marginale des recettes de l'État (environ 0,5 % en 2024 selon la même note).",
          "Le coût budgétaire du remplacement, estimé autour de 3,1 milliards pour 2018 (premier rapport), serait vraisemblablement supérieur à 4 milliards en 2022 si l'on projette un ISF fictif croissant comme l'IFI (4e rapport, octobre 2023). L'Insee (2020), en microsimulation, situe le coût de court terme ISF→IFI + PFU autour de 3,5 milliards par an à comportements inchangés, avec des gains de niveau de vie concentrés en haut de distribution.",
          "Remettre un ISF « comme avant » n'est pas magiquement 4,2 milliards de 2017 : assiette, barème, plafonnement et comportements changeraient le résultat. Les séries disent qu'il y a eu un manque à gagner fiscal mesurable — pas que le rétablissement est une évidence.",
        ],
      },
      {
        heading: "Départs, retours : ce qui a bougé après 2018",
        paragraphs: [
          "Sous ISF, les départs de redevables étaient de l'ordre de plusieurs centaines à plus d'un millier certaines années (pic autour de 1 200 en 2013 dans les chroniques du comité). Avec l'IFI, le nombre de départs chute (cohérent aussi avec un champ d'assujettis beaucoup plus réduit : ~360 000 à l'ISF 2017 contre ~130 000 à l'IFI 2018, puis ~186 000 en 2024).",
          "Depuis 2018, le comité observe que les retours de foyers taxables à l'IFI dépassent chaque année les départs (environ 380 contre 260 en moyenne 2018–2021). L'enjeu budgétaire de ces flux reste de second ordre : quelques millions d'euros d'IFI, soit une fraction de pourcent des recettes. Une étude IPP citée par le comité suggère toutefois qu'en moyenne les entreprises dont l'actionnaire de référence quitte la France connaissent ensuite une évolution d'activité moins favorable — autre objet que le seul rendement de l'impôt fortune.",
          "Baisse des départs après suppression de l'ISF ≠ preuve que « l'ISF c'était bien ». Ce n'est pas non plus la preuve qu'il « faut » le remettre : c'est un arbitrage recettes / comportements / assiette (immobilier seul vs patrimoine plus large).",
        ],
      },
    ],
    limits: [
      "« Il faut » et « c'était bien » ne sont pas des propositions testables. Aucun tableau ne les tranche.",
      "4,2 Md € (2017) et 2,2 Md € (2024) ne sont pas le rendement d'un ISF rétabli en 2026.",
      "Les flux de départs/retours portent sur quelques centaines de foyers, pas sur l'ensemble des hauts patrimoines.",
      "Le comité souligne les limites d'attribution causale (conjoncture, autres réformes dont le PFU).",
      "Le débat sur le niveau d'imposition du capital, l'IFI élargi ou un autre outil reste ouvert une fois le slogan écarté — voir aussi la fiche sur la « preuve » californienne de la taxe Zucman.",
    ],
    chart: {
      title: "Recettes ISF / IFI (ordres de grandeur)",
      unit: "Md €",
      note: "ISF 2017 : comité France Stratégie. IFI 2018 et 2024 : comité / DGFiP. Pas une projection d'ISF rétabli.",
      data: [
        { label: "ISF 2017", value: 4.2 },
        { label: "IFI 2018", value: 1.29 },
        { label: "IFI 2024", value: 2.2 },
      ],
    },
    sources: [
      {
        title: "L'impôt sur la fortune immobilière en 2024",
        publisher: "DGFiP Statistiques n° 33",
        url: "https://www.impots.gouv.fr/sites/default/files/media/9_statistiques/0_etudes_et_stats/0_publications/dgfip_statistiques/2025/num33_04/dgfip_stats_ifi_2024.pdf",
        date: "Avril 2025",
        note: "≈ 186 000 foyers ; 2,2 Md € d'imposition ; ~0,5 % des recettes fiscales nettes de l'État.",
      },
      {
        title: "Comité d'évaluation — 4e rapport (fiscalité du capital)",
        publisher: "France Stratégie",
        url: "https://www.strategie-plan.gouv.fr/files/files/Publications/Rapport/fs-2023-rapport-isf-quatrieme_rapport_complet_17octobre_2.pdf",
        date: "Octobre 2023",
        note: "Coût ISF→IFI ; départs/retours ; IFI 2022 ≈ 1,83 Md € ; projection coût > 4 Md € en 2022.",
      },
      {
        title: "Comité d'évaluation — premier rapport",
        publisher: "France Stratégie",
        url: "https://www.strategie-plan.gouv.fr/files/files/Publications/Rapport/fs-2019-fiscalite-capital-01-10-2019.pdf",
        date: "Octobre 2019",
        note: "ISF 2017 ≈ 4,2 Md € ; IFI 2018 ≈ 1,3 Md € ; coût réforme ≈ 3,1 Md €.",
      },
      {
        title: "Complément — départs et retours des redevables IFI",
        publisher: "France Stratégie",
        url: "https://www.strategie-plan.gouv.fr/files/files/Actualites/2022-10-20%20-%20Fiscalit%C3%A9%20du%20capital%20-%20Actualisation%20des%20donn%C3%A9es/cerfc-2022_complement_2_departs_et_retours_des_redevables_ifi_19oct.pdf",
        date: "Octobre 2022",
        note: "Baisse des départs après 2018 ; chroniques 2011–2020.",
      },
      {
        title: "Effets des réformes 2018 de la fiscalité du capital",
        publisher: "Insee (Documents de travail)",
        url: "https://www.insee.fr/fr/statistiques/fichier/4652339/F2020-01.pdf",
        date: "Août 2020",
        note: "Microsimulation : coût ~3,5 Md €/an à court terme ; gains concentrés en haut de distribution.",
      },
      {
        title: "IFI 2024 — en bref",
        publisher: "vie-publique",
        url: "https://www.vie-publique.fr/en-bref/298327-impot-sur-la-fortune-immobiliere-186-000-foyers-redevables-en-2024",
        date: "2025",
        note: "Synthèse DGFiP : 186 000 foyers.",
      },
      {
        title: "Net wealth tax (formuesskatt)",
        publisher: "Skatteetaten (Norvège)",
        url: "https://www.skatteetaten.no/en/rates/wealth-tax/",
        date: "Barème 2024–2025",
        note: "Impôt fortune voisin ≈ 1,0–1,1 % — référence de débat, pas un « il faut » français.",
      },
    ],
    argumentaire:
      "« Il faut remettre l'ISF » est trop catégorique. « Il faut » est un choix. Ce que tiennent les séries : l'ISF rapportait environ 4,2 Md € en 2017 ; l'IFI 2024 est à 2,2 Md € pour près de 186 000 foyers (DGFiP). Le comité France Stratégie estime le coût du passage autour de 3,1 Md € en 2018, vraisemblablement plus de 4 Md € en 2022 sous projection. Depuis l'IFI, les départs de redevables ont baissé et les retours dépassent les départs — sur de petits effectifs, à enjeu budgétaire de second ordre. L'Insee situe les gains de court terme de la réforme en haut de la distribution. Rétablir l'ISF n'est pas magiquement le chiffre 2017, et aucun tableau ne dit qu'il « faut » le faire. Sources : DGFiP, France Stratégie, Insee.",
  },
];

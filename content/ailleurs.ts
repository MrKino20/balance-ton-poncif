import type { Ailleurs } from "@/lib/types";
import { AILLEURS_RESTE } from "@/content/ailleurs-reste";
import { AILLEURS_LOT_INTL } from "@/content/ailleurs-lot-intl";
import { AILLEURS_LOT_VOISINS } from "@/content/ailleurs-lot-voisins";

/**
 * Repères étrangers ouverts page à page.
 * Chaque entrée arme une vision. Aucune ne transporte le résultat en France.
 */
const AILLEURS_BASE: Record<string, Ailleurs[]> = {
  "statistiques-ethniques": [
    {
      pays: "Angleterre et pays de Galles",
      vision: "Une case ethnique permet de décrire",
      fait: "Le recensement pose une question d'appartenance ethnique depuis 1991. En 2021, 81,7 % des résidents se classent dans le grand groupe « White », et 9,3 % dans « Asian, Asian British or Asian Welsh ». C'est une case cochée par la personne.",
      url: "https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/ethnicity/bulletins/ethnicgroupenglandandwales/census2021",
      publisher: "Office for National Statistics",
      date: "29 novembre 2022",
    },
    {
      pays: "Angleterre et pays de Galles",
      vision: "La case ne donne pas la cause",
      fait: "La même page écrit que la composition change avec l'âge, la fécondité, la mortalité, les migrations, et aussi avec la façon dont les personnes choisissent de se déclarer d'un recensement à l'autre. La catégorie décrit. Elle ne livre pas, à elle seule, une cause.",
      url: "https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/ethnicity/bulletins/ethnicgroupenglandandwales/census2021",
      publisher: "Office for National Statistics",
      date: "29 novembre 2022",
    },
  ],
  "racisme-structurel": [
    {
      pays: "Angleterre, Écosse et pays de Galles",
      vision: "La vision structurelle",
      fait: "En 2022, parmi les actifs de 16 ans et plus, le chômage est de 3 % pour les personnes blanches, 7 % pour les personnes noires, 9 % pour le groupe pakistanais et bangladais réuni, et 4 % pour l'ensemble. Les pourcentages sont arrondis à l'unité.",
      url: "https://www.ethnicity-facts-figures.service.gov.uk/work-pay-and-benefits/unemployment-and-economic-inactivity/unemployment/latest",
      publisher: "Ethnicity facts and figures, gouvernement britannique",
      date: "Chiffres 2022, page mise à jour le 26 mars 2024",
    },
    {
      pays: "Angleterre, Écosse et pays de Galles",
      vision: "La vision de l'écart limité",
      fait: "Ce tableau est un chômage déclaré, pas un testing de CV, et pas un indice de racisme du pays. Les catégories sont celles du Royaume-Uni. L'écart existe dans cette page. Il ne dit pas le motif, ni ce que mesurerait la même question en France.",
      url: "https://www.ethnicity-facts-figures.service.gov.uk/work-pay-and-benefits/unemployment-and-economic-inactivity/unemployment/latest",
      publisher: "Ethnicity facts and figures, gouvernement britannique",
      date: "Chiffres 2022, page mise à jour le 26 mars 2024",
    },
  ],
  "pays-le-plus-taxe": [
    {
      pays: "Norvège",
      vision: "Un niveau proche existe déjà",
      fait: "Même définition OCDE, 2024 provisoire : la Norvège est à 40,2 % du PIB, 9e des 38. La France est à 43,5 %, 2e. L'écart est de quelques points, pas un autre monde. La moyenne des 38 est 34,1 %.",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/12/revenue-statistics-2025-country-notes_3708be73/norway_5f9a00a6/86bb17d8-en.pdf",
      publisher: "OCDE, Revenue Statistics 2025",
      date: "2024, provisoire",
    },
    {
      pays: "Norvège",
      vision: "S'en rapprocher ne copie pas le résultat",
      fait: "40,2 % n'est pas un modèle à faible impôt : la Norvège reste au-dessus de la moyenne. Le ratio ne dit pas les services rendus, ni ce que la France obtiendrait en se rapprochant de ce niveau. Les pays diffèrent.",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/12/revenue-statistics-2025-country-notes_3708be73/norway_5f9a00a6/86bb17d8-en.pdf",
      publisher: "OCDE, Revenue Statistics 2025",
      date: "2024, provisoire",
    },
  ],
  "france-neoliberale": [
    {
      pays: "Norvège",
      vision: "Le modèle cité n'est pas un pays peu prélevé",
      fait: "Le ratio impôts/PIB de l'OCDE, autre objet que les 57 % de dépenses, place la Norvège à 40,2 % en 2024 et la France à 43,5 %. Un pays souvent pris comme modèle libéral reste, dans cette table, un pays à prélèvements élevés.",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/12/revenue-statistics-2025-country-notes_3708be73/norway_5f9a00a6/86bb17d8-en.pdf",
      publisher: "OCDE, Revenue Statistics 2025",
      date: "2024, provisoire",
    },
  ],
  "augmenter-le-smic": [
    {
      pays: "Union européenne",
      vision: "Le minimum français est déjà haut dans le classement européen",
      fait: "Le groupe d'experts du ministère du Travail situe le SMIC français de 2024 à 62,5 % du salaire net médian, le ratio le plus élevé parmi les pays européens qu'il compare, et l'un des deux seuls de l'Union au-dessus à la fois de 60 % du médian et de 50 % du moyen. Le second pays n'est pas nommé.",
      url: "https://travail-emploi.gouv.fr/sites/travail-emploi/files/2025-12/SMIC-RAPPORT-2025-25novembre-VF.pdf",
      publisher: "Groupe d'experts sur le SMIC, ministère du Travail",
      date: "Rapport 2025, ratios 2024",
    },
    {
      pays: "Union européenne",
      vision: "Un classement de ratios n'est pas un montant à copier",
      fait: "Ces pourcentages comparent le minimum au salaire du pays, pas le pouvoir d'achat d'une heure entre pays. Être en haut du ratio ne dit pas ce que produirait une nouvelle hausse en France.",
      url: "https://travail-emploi.gouv.fr/sites/travail-emploi/files/2025-12/SMIC-RAPPORT-2025-25novembre-VF.pdf",
      publisher: "Groupe d'experts sur le SMIC, ministère du Travail",
      date: "Rapport 2025, ratios 2024",
    },
  ],
  "immigres-rapportent": [
    {
      pays: "Danemark",
      vision: "Par origine, le signe n'est pas le même",
      fait: "Ministère des Finances, 2019 (PDF révisé sept. 2023) : immigrés et descendants d'origine occidentale = +11 milliards de couronnes nets ; non occidentaux = −27 milliards. Dont MENAPT (Moyen-Orient, Afrique du Nord, Pakistan, Turquie) = −24 milliards ; autres non occidentaux = −3. Ensemble du groupe : −16 milliards. La moyenne « immigrés » est déjà une compensation entre tranches de signe opposé.",
      url: "https://fm.dk/media/5cnhiydz/indvandreres-nettobidrag-til-de-offentlige-finanser-i-2019_revideret-september-2023-a.pdf",
      publisher: "Finansministeriet",
      date: "2019 / PDF sept. 2023",
    },
    {
      pays: "Danemark",
      vision: "Un solde danois n'est pas un solde français",
      fait: "État-providence, composition des flux, règles d'accès aux prestations et nomenclature « occidental / non occidental / MENAPT » : le cadre n'est pas celui de l'Insee ni du tableau OCDE France. Le chiffre sert le débat (« ça se mesure par origine là-bas ») — pas un copié-collé sur Paris.",
      url: "https://fm.dk/udgivelser/2023/september/oekonomisk-analyse-indvandreres-nettobidrag-til-de-offentlige-finanser-i-2019-revideret-version-september-2023/",
      publisher: "Finansministeriet, page de synthèse",
      date: "29 septembre 2023",
    },
    {
      pays: "Belgique",
      vision: "UE et hors UE ne se valent pas non plus",
      fait: "Banque nationale de Belgique, 2020 (données 2016) : transferts nets de la 1re génération par rapport à la moyenne nationale = −1 224 €/an pour les nés dans l'UE, −2 506 €/an pour les nés hors UE. Chez les arrivés récents (0–5 ans) : +2 419 € (UE) contre −2 013 € (hors UE). Chiffres relatifs à la moyenne belge, pas un solde absolu isolé.",
      url: "https://www.nbb.be/doc/ts/publications/economicreview/2020/ecorev2020_special_digest_fr.pdf",
      publisher: "Banque nationale de Belgique",
      date: "Revue économique, novembre 2020",
    },
    {
      pays: "Belgique",
      vision: "L'écart passe surtout par l'emploi",
      fait: "La BNB écrit que la contribution hors UE est plus faible surtout via un taux d'emploi et des salaires plus bas — pas uniquement via des prestations reçues. En 2019 : ~71 % en emploi pour les nés UE (1re génération), ~54 % hors UE, contre un écart d'environ 12 points pour l'ensemble 1re génération vs natifs. Même levier que souligne l'OCDE.",
      url: "https://www.nbb.be/doc/ts/publications/economicreview/2020/ecorev2020_special_digest_fr.pdf",
      publisher: "Banque nationale de Belgique",
      date: "Revue économique, novembre 2020",
    },
    {
      pays: "Suède (OCDE)",
      vision: "À l'âge de forte activité, UE vs hors UE",
      fait: "OCDE, graphique 4.8, 25–54 ans, moyenne 2006–2018 : contributions des nés dans un autre pays de l'UE couvrent 179 % des dépenses qui leur sont consacrées ; hors UE, 109 %. Dans la plupart des pays européens de l'OCDE, l'écart UE / hors UE va dans le même sens.",
      url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2021/10/international-migration-outlook-2021_ea4f9277/da2bbd99-fr.pdf",
      publisher: "OCDE, Perspectives des migrations internationales 2021",
      date: "Moyenne 2006–2018",
    },
    {
      pays: "Europe de l'OCDE",
      vision: "Composition et emploi, pas un bloc unique",
      fait: "L'OCDE écrit que l'âge explique ~60 % des écarts entre pays ; que les travailleurs immigrés récents pèsent autrement que les motifs humanitaires ; et que combler l'écart d'emploi 25–54 ans (à âge et diplôme donnés) gagnerait plus de 0,5 pt de PIB en Belgique et en Suède, plus d'un tiers de point au Danemark, aux Pays-Bas, en Autriche et au Luxembourg — ~0,22 pt en France.",
      url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2021/10/international-migration-outlook-2021_ea4f9277/da2bbd99-fr.pdf",
      publisher: "OCDE, Perspectives des migrations internationales 2021, chapitre 4",
      date: "2021",
    },
  ],
  "immigration-enrichit-forcement": [
    {
      pays: "25 pays de l'OCDE",
      vision: "Une contribution positive se mesure ailleurs aussi",
      fait: "Le même tableau, moyenne des 25, nés à l'étranger, 2006-2018 : +1,56 % du PIB puis +0,88 % selon la colonne. « Enrichit » a, dans ces deux conventions, un signe positif en moyenne.",
      url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2021/10/international-migration-outlook-2021_ea4f9277/da2bbd99-fr.pdf",
      publisher: "OCDE, Perspectives des migrations internationales 2021",
      date: "Moyenne 2006-2018",
    },
    {
      pays: "25 pays de l'OCDE",
      vision: "« Forcément » ne tient pas non plus en moyenne",
      fait: "La troisième colonne de la moyenne est à −0,16 %. Le signe change avec la convention, en France comme dans la moyenne. Rien n'autorise à coller le chiffre d'un pays sur un autre.",
      url: "https://www.oecd.org/content/dam/oecd/fr/publications/reports/2021/10/international-migration-outlook-2021_ea4f9277/da2bbd99-fr.pdf",
      publisher: "OCDE, Perspectives des migrations internationales 2021",
      date: "Moyenne 2006-2018",
    },
  ],
  "attentats-islam": [
    {
      pays: "Union européenne",
      vision: "La catégorie djihadiste est réelle dans le tableau",
      fait: "Europol, 2024 : 24 attentats djihadistes sur 58, les plus meurtriers, 5 tués. Aboutis : France 2, Allemagne 2, Irlande 1, Pays-Bas 1. En 2025, 24 sur 45.",
      url: "https://www.europol.europa.eu/cms/sites/default/files/documents/EU_TE-SAT_2025.pdf",
      publisher: "Europol, TE-SAT",
      date: "Années 2024 et 2025",
    },
    {
      pays: "Union européenne",
      vision: "D'autres catégories sont dans le même tableau",
      fait: "En 2024, Europol compte aussi 21 attentats de gauche et anarchistes, 4 séparatistes, 1 de droite, 8 autres. L'Italie en déclare 20 toutes catégories, la France 14. Le classement ne décrit pas les musulmans, et le total européen n'est pas le bilan français depuis 2012.",
      url: "https://www.europol.europa.eu/cms/sites/default/files/documents/EU_TE-SAT_2025.pdf",
      publisher: "Europol, TE-SAT",
      date: "2024",
    },
  ],
  "sortie-nucleaire-100": [
    {
      pays: "Allemagne",
      vision: "Sortir du nucléaire ne donne pas 100 % de renouvelable",
      fait: "RTE, électricité 2024, première année pleine sans nucléaire : éolien 28 %, solaire 15 %, charbon encore environ 20 % après 24 % en 2023. Le nucléaire allemand est à 0. Ce n'est pas 100 %.",
      url: "https://assets.rte-france.com/analyse-et-donnees/2025-03/BE2024%20-%20Chapitre%20Europe.pdf",
      publisher: "RTE, chapitre Europe du bilan",
      date: "Allemagne 2024, France 2025",
    },
    {
      pays: "Allemagne",
      vision: "Le mix allemand ne prédit pas le mix français",
      fait: "La France, 2025, est à 19,6 gCO2eq/kWh et 0,1 % de charbon. L'Allemagne reste importatrice : le solde français vers l'Allemagne a été de 33 TWh en 2024. Deux années, deux réseaux. RTE n'en tire pas que le 100 % serait impossible, ni que le résultat allemand se recopierait.",
      url: "https://assets.rte-france.com/analyse-et-donnees/2025-03/BE2024%20-%20Chapitre%20Europe.pdf",
      publisher: "RTE, chapitre Europe du bilan",
      date: "Allemagne 2024, France 2025",
    },
  ],
  "nucleaire-marginal": [
    {
      pays: "Allemagne",
      vision: "Ailleurs, le nucléaire peut être à zéro",
      fait: "En 2024, l'électricité allemande n'a plus de nucléaire. Le charbon y pèse encore environ 20 %. Un pays proche a donc un mix où le nucléaire est absent.",
      url: "https://assets.rte-france.com/analyse-et-donnees/2025-03/BE2024%20-%20Chapitre%20Europe.pdf",
      publisher: "RTE, chapitre Europe du bilan",
      date: "2024",
    },
    {
      pays: "Allemagne",
      vision: "Ce zéro n'est pas le mix français",
      fait: "La France, 2025, est à 68,1 % de nucléaire dans son électricité. Le zéro allemand ne réécrit pas ce pourcentage, et 68,1 % de l'électricité n'est pas 68,1 % de toute l'énergie.",
      url: "https://analysesetdonnees.rte-france.com/bilan-electrique-2025/production",
      publisher: "RTE, bilan électrique 2025",
      date: "France 2025",
    },
  ],
  "nucleaire-dangereux-depasse": [
    {
      pays: "Allemagne",
      vision: "Un voisin a jugé la filière à arrêter",
      fait: "Les derniers réacteurs allemands ont été arrêtés le 15 avril 2023. En 2024, le nucléaire y est à 0 et le charbon encore autour de 20 % de l'électricité.",
      url: "https://assets.rte-france.com/analyse-et-donnees/2025-03/BE2024%20-%20Chapitre%20Europe.pdf",
      publisher: "RTE, chapitre Europe du bilan",
      date: "2023-2024",
    },
    {
      pays: "Allemagne",
      vision: "Arrêter n'est pas la preuve que c'est dépassé en France",
      fait: "Le tableau français de 2025 reste à 68,1 % de l'électricité. Le charbon allemand et le charbon français (0,1 %) ne se moyennent pas. Le danger n'est pas cette part.",
      url: "https://analysesetdonnees.rte-france.com/bilan-electrique-2025/production",
      publisher: "RTE, bilan électrique 2025",
      date: "2025",
    },
  ],
  "eolien-solaire-rien": [
    {
      pays: "Allemagne",
      vision: "L'éolien et le solaire peuvent être la première source",
      fait: "En Allemagne, en 2024, l'éolien est la première source d'électricité, à 28 %, et le solaire à 15 %. Ce n'est pas rien.",
      url: "https://assets.rte-france.com/analyse-et-donnees/2025-03/BE2024%20-%20Chapitre%20Europe.pdf",
      publisher: "RTE, chapitre Europe du bilan",
      date: "2024",
    },
    {
      pays: "Allemagne",
      vision: "Ce n'est pas pour autant toute l'électricité",
      fait: "Le charbon allemand reste autour de 20 % la même année. En France, 2025, l'éolien est à 9,1 % et le solaire à 6,0 %. Le voisin ne remplace pas le bilan français.",
      url: "https://assets.rte-france.com/analyse-et-donnees/2025-03/BE2024%20-%20Chapitre%20Europe.pdf",
      publisher: "RTE, chapitre Europe du bilan",
      date: "Allemagne 2024, France 2025",
    },
  ],
};

export const AILLEURS: Record<string, Ailleurs[]> = {
  ...AILLEURS_BASE,
  ...AILLEURS_RESTE,
  ...AILLEURS_LOT_INTL,
  ...AILLEURS_LOT_VOISINS,
};

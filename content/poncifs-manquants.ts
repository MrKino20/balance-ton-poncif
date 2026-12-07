import type { Poncif } from "@/lib/types";

/**
 * Phrases ajoutées le 15 novembre 2026.
 * Un jugement de valeur est « non établi », niveau 5 : deux lectures, le site n'en choisit pas une.
 * Une phrase chiffrée ne reçoit un autre badge que si une série ouverte la touche.
 */
export const PONCIFS_MANQUANTS: Poncif[] = [
  {
    slug: "islam-compatible-republique",
    title: "L'islam est compatible avec la République",
    themes: ["societe"],
    tags: ["islam", "laïcité", "1905", "coran", "hadith"],
    verdict: "partiellement-faux",
    solidity: 2,
    international: [
      "Les versets sont ceux de la traduction Hamidullah sur Quran.com. Le hadith est Sahih al-Bukhari 6922, page en anglais sur sunnah.com. Les articles mis en face sont le droit français. Pas un classement des pays, ni un comptage des personnes.",
    ],
    argumentaireCourt:
      "La phrase vise l'islam, les textes. Verset 5, 38 : couper la main, absente de l'article 131-1. Bukhari 6922 : tuer qui change de religion. Le 2, 256 dit « nulle contrainte ». Le oui global est partiellement faux.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase parle de l'islam, donc des textes, pas d'un comptage des personnes qui vivent en France.",
      "Une partie de la doctrine tient dans la République : le verset 2, 256 dit « Nulle contrainte en religion », et la loi de 1905 assure la liberté de conscience.",
      "Une autre partie ne tient pas dans les articles ouverts. Le verset 5, 38 dit de couper la main. L'article 131-1 liste la réclusion et la détention. Bukhari 6922 attribue au messager : tuer celui qui change de religion islamique.",
    ],
    figures: [
      {
        value: "6922",
        label: "Changer de religion",
        detail: "Bukhari, page anglaise : « Whoever changed his Islamic religion, then kill him. » Tuer qui change de religion islamique.",
      },
      {
        value: "2, 256",
        label: "Nulle contrainte",
        detail: "Hamidullah : « Nulle contrainte en religion ! » Le verset 109, 6 : « A vous votre religion, et à moi ma religion. »",
      },
      {
        value: "Article 1er",
        label: "République laïque",
        detail: "Égalité sans distinction de religion. Préambule de 1946 : droits égaux de la femme et de l'homme, dans tous les domaines.",
      },
      {
        value: "5, 38",
        label: "Une peine citée",
        detail: "Hamidullah : couper la main du voleur et de la voleuse. L'article 131-1 liste la réclusion et la détention.",
      },
    ],
    facts: [
      {
        heading: "Ce que la République écrit",
        paragraphs: [
          "L'article 1er de la Constitution dit la France indivisible, laïque, démocratique et sociale. Il assure l'égalité devant la loi de tous les citoyens sans distinction d'origine, de race ou de religion, et il respecte toutes les croyances. Le préambule de 1946, au bloc de constitutionnalité, dit que la loi garantit à la femme, dans tous les domaines, des droits égaux à ceux de l'homme.",
          "La loi du 9 décembre 1905 assure la liberté de conscience et le libre exercice des cultes, sous les restrictions édictées dans l'intérêt de l'ordre public. Elle ne reconnaît, ne salarie ni ne subventionne aucun culte. Elle ne nomme pas l'islam, et elle ne délivre pas un certificat de compatibilité.",
          "L'article 131-1 du code pénal énumère les peines criminelles encourues par les personnes physiques : la réclusion ou la détention criminelle, à perpétuité, de trente ans au plus, de vingt ans au plus, ou de quinze ans au plus. Couper la main et les cent coups de fouet ne sont pas dans cette liste.",
        ],
      },
      {
        heading: "Des versets qu'une lecture met en face de ces articles",
        paragraphs: [
          "Verset 33, 36, traduction Hamidullah : « Il n'appartient pas à un croyant ou à une croyante, une fois qu'Allah et Son messager ont décidé d'une chose d'avoir encore le choix dans leur façon d'agir. » Verset 5, 44, dernière phrase de la même traduction : « Et ceux qui ne jugent pas d'après ce qu'Allah a fait descendre, les voilà les mécréants. » Les phrases d'avant, dans ce verset, parlent de la Thora et des juges des Juifs. La fiche ne coupe pas la fin de ce début.",
          "Verset 4, 59, même traduction : obéir à Allah, au Messager « et à ceux d'entre vous qui détiennent le commandement ». La phrase suivante dit que, en cas de dispute, on renvoie l'affaire à Allah et au Messager. Verset 4, 34 : « Les hommes ont autorité sur les femmes », puis, pour celles dont on craint la désobéissance : « exhortez-les, éloignez-vous d'elles dans leurs lits et frappez-les. » Verset 2, 282, sur une dette écrite : deux hommes, ou, à défaut, un homme et deux femmes, « de sorte que si l'une d'elles s'égare, l'autre puisse lui rappeler. » Ce verset parle de cette dette. Il ne dit pas le témoignage en général.",
          "Verset 5, 38 : « Le voleur et la voleuse, à tous deux coupez la main. » Verset 24, 2 : « La fornicatrice et le fornicateur, fouettez-les chacun de cent coups de fouet. » Ce sont les mots de cette traduction. Les conditions que des juristes ajoutent ensuite ne sont pas ouvertes ici.",
        ],
      },
      {
        heading: "Des versets qu'une lecture lit comme une liberté",
        paragraphs: [
          "Verset 2, 256 : « Nulle contrainte en religion ! » Verset 109, 6 : « A vous votre religion, et à moi ma religion. » Verset 60, 8 : Allah « ne vous défend pas d'être bienfaisants et équitables envers ceux qui ne vous ont pas combattus pour la religion et ne vous ont pas chassés de vos demeures. »",
          "Ces trois versets sont dans le même livre que les précédents. Ils disent une liberté. Ils n'effacent pas les peines, ni le verset 4, 34, ni le verset 33, 36.",
        ],
      },
      {
        heading: "Le hadith 6922",
        paragraphs: [
          "Sahih al-Bukhari 6922, sur sunnah.com, est le récit d'Ikrima : des zanadiqa, que la page anglaise glose par « atheists », sont amenés à Ali, qui les brûle. Ibn Abbas dit qu'il ne les aurait pas brûlés, parce que le messager a interdit le châtiment par le feu, et qu'il les aurait tués selon cette phrase du messager : « Whoever changed his Islamic religion, then kill him. »",
          "La page est en anglais. La phrase dit de tuer celui qui change de religion islamique. La loi du 9 décembre 1905 assure, elle, la liberté de conscience. Quitter une religion n'est pas une peine de l'article 131-1.",
        ],
      },
    ],
    limits: [
      "Hamidullah est une traduction du sens. Un autre français peut choisir d'autres mots, surtout pour le verbe du verset 4, 34. La fiche cite cette édition, pas toutes.",
      "La phrase dit « l'islam », pas « les musulmans de France ». Cette fiche compare des règles écrites. Elle ne compte pas les personnes.",
      "Le 6922 est une phrase dans un récit sur Ali et Ibn Abbas. La fiche cite cette phrase. Elle n'ouvre pas tous les hadiths du recueil.",
      "L'article 131-1 liste les peines criminelles. Il ne liste pas toutes les peines complémentaires.",
      "Le verset 5, 44 commence par la Thora. Sa dernière phrase, dans cette traduction, est plus large. Les deux lectures s'en servent.",
    ],
    lectures: [
      {
        label: "La lecture des règles de la doctrine",
        paragraphs: [
          "Elle prend l'islam comme les versets et le hadith ouverts, pas comme un sondage. Le verset 5, 38 et le verset 24, 2 écrivent des peines que l'article 131-1 n'écrit pas. Le verset 4, 34 écrit une autorité des hommes et « frappez-les », là où le préambule de 1946 écrit des droits égaux. Le verset 33, 36 retire le choix une fois qu'Allah et le messager ont décidé. Bukhari 6922 dit de tuer qui change de religion islamique, là où la loi de 1905 assure la liberté de conscience.",
          "Pour elle, « compatible » pour l'ensemble est faux sur ces règles. Le verset 2, 256 reste dans le livre. Il ne rend pas ces autres règles identiques aux articles français.",
        ],
      },
      {
        label: "La lecture du culte libre",
        paragraphs: [
          "Elle retient le verset 2, 256, le verset 109, 6 et la loi de 1905. Pour elle, la doctrine contient une liberté, et la République garantit l'exercice du culte. Cette partie de la phrase tient.",
          "Elle ne peut pas faire disparaître le verset 5, 38, le verset 24, 2, le verset 4, 34, ni Bukhari 6922. Ce sont les mêmes textes.",
        ],
      },
    ],
    sources: [
      {
        title: "Constitution du 4 octobre 1958",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
        date: "Texte en vigueur",
        note: "Article 1er : République laïque. Égalité devant la loi sans distinction de religion. Respect de toutes les croyances.",
      },
      {
        title: "Préambule de la Constitution du 27 octobre 1946",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/preambule-de-la-constitution-du-27-octobre-1946",
        date: "27 octobre 1946",
        note: "« La loi garantit à la femme, dans tous les domaines, des droits égaux à ceux de l'homme. »",
      },
      {
        title: "Loi du 9 décembre 1905",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000508749",
        date: "9 décembre 1905",
        note: "Article 1er : liberté de conscience. Article 2 : la République ne reconnaît, ne salarie ni ne subventionne aucun culte.",
      },
      {
        title: "Article 131-1 du code pénal",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070719/LEGISCTA000006149819",
        date: "En vigueur depuis le 1er mars 1994",
        note: "Peines criminelles : réclusion ou détention, à perpétuité, trente ans, vingt ans ou quinze ans au plus.",
      },
      {
        title: "Sahih al-Bukhari 6922",
        publisher: "Sunnah.com",
        url: "https://sunnah.com/bukhari:6922",
        date: "Récit d'Ikrima, chapitre du murtadd",
        note: "Page en anglais. Ibn Abbas attribue au messager : « Whoever changed his Islamic religion, then kill him. »",
      },
      {
        title: "Verset 33, 36",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/les-coalises/36",
        date: "Traduction du sens",
        note: "Plus de choix dans la façon d'agir une fois qu'Allah et Son messager ont décidé.",
      },
      {
        title: "Verset 5, 44",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/la-table-servie/44",
        date: "Traduction du sens",
        note: "Le verset parle d'abord de la Thora. Dernière phrase : ceux qui ne jugent pas d'après ce qu'Allah a fait descendre sont les mécréants.",
      },
      {
        title: "Verset 4, 59",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/les-femmes/59",
        date: "Traduction du sens",
        note: "Obéir à ceux qui détiennent le commandement. En cas de dispute, renvoyer à Allah et au Messager.",
      },
      {
        title: "Verset 4, 34",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/les-femmes/34",
        date: "Traduction du sens",
        note: "« Les hommes ont autorité sur les femmes. » Puis : exhortez-les, éloignez-vous d'elles, « et frappez-les ».",
      },
      {
        title: "Verset 2, 282",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/la-vache/282",
        date: "Traduction du sens",
        note: "Dette écrite : deux hommes, ou un homme et deux femmes. Périmètre : cette dette, pas tout témoignage.",
      },
      {
        title: "Verset 5, 38",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/la-table-servie/38",
        date: "Traduction du sens",
        note: "« Le voleur et la voleuse, à tous deux coupez la main. »",
      },
      {
        title: "Verset 24, 2",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/la-lumiere/2",
        date: "Traduction du sens",
        note: "« Fouettez-les chacun de cent coups de fouet. »",
      },
      {
        title: "Verset 2, 256",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/la-vache/256",
        date: "Traduction du sens",
        note: "« Nulle contrainte en religion ! »",
      },
      {
        title: "Verset 109, 6",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/les-mecreants/6",
        date: "Traduction du sens",
        note: "« A vous votre religion, et à moi ma religion. »",
      },
      {
        title: "Verset 60, 8",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/leprouvee/8",
        date: "Traduction du sens",
        note: "Bienfaisance et équité envers ceux qui n'ont pas combattu pour la religion et n'ont pas chassé de leurs demeures.",
      },
    ],
    argumentaire:
      "« L'islam est compatible avec la République » vise la doctrine, pas un comptage de personnes. Le verset 2, 256 dit « Nulle contrainte en religion », et la loi de 1905 assure la liberté de conscience : cette partie tient. Le verset 5, 38 dit de couper la main, le verset 24, 2 cent coups, et l'article 131-1 liste la réclusion et la détention. Le verset 4, 34 écrit « frappez-les » là où le préambule de 1946 écrit des droits égaux. Bukhari 6922 dit de tuer qui change de religion islamique. Le oui pour l'ensemble est partiellement faux. Sources : Quran.com, Hamidullah, sunnah.com, Légifrance, Conseil constitutionnel.",
  },
  {
    slug: "musulmans-france-respect-republique",
    title: "Les musulmans en France ne respectent pas la République",
    themes: ["societe"],
    tags: ["islam", "musulmans", "république", "bon musulman", "teo"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "Pew 2013 (multi-pays) : majorités déclarées souvent favorables à la démocratie, avec écarts nets selon pays. Pas un score de « respect de la République » TeO2.",
    ],
    argumentaireCourt:
      "« Ne respectent pas » vise le groupe entier. TeO2, 18-59 ans, 2019-2020 : 58 % des musulmans prient au moins une fois par semaine, 21 % jamais. Aucune question ne dit le respect de la République. Le tribunal applique le code pénal.",
    reviewed: "2026-11-15",
    summary: [
      "La phrase vise les personnes qui se disent musulmanes, pas les versets. L'enquête TeO2 ne leur demande pas si elles respectent la République, ni quelle règle elles mettent en premier.",
      "Parmi elles, en 2019-2020, 58 % prient au moins une fois par semaine et 21 % ne prient jamais. 75 % disent respecter le jeûne strictement. Ce n'est pas une seule observance, et ce n'est pas l'application du code pénal.",
      "Un tribunal français applique l'article 131-1, pas les peines des versets. Cela dit la loi de l'institution. « Bon musulman » n'est pas une case de l'enquête.",
    ],
    figures: [
      { value: "10 %", label: "Se déclarent musulmans", detail: "18-59 ans, France métropolitaine, 2019-2020. Affiliation déclarée. Pas une note de respect." },
      { value: "58 %", label: "Prière hebdomadaire", detail: "Au moins une fois par semaine. 21 % ne prient jamais. Même enquête, personnes se déclarant musulmanes." },
      { value: "20 %", label: "Mosquée régulière", detail: "L'Insee écrit que seuls 20 % fréquentent régulièrement la mosquée. 75 % jeûnent strictement." },
      { value: "Pas de case", label: "« Respect » et « bon musulman »", detail: "Aucune question ouverte ici ne porte ces mots, ni le rang entre le Coran et la loi." },
    ],
    facts: [
      {
        heading: "Une pratique déclarée, pas un bloc",
        paragraphs: [
          "En 2019-2020, 10 % des 18-59 ans en France métropolitaine se déclarent musulmans. Parmi eux, 58 % prient au moins une fois par semaine et 21 % ne prient jamais. 75 % disent respecter strictement le jeûne de leur religion, 15 % « plus ou moins ». L'Insee écrit que seuls 20 % fréquentent régulièrement la mosquée, et que 76 % disent que la religion a beaucoup ou assez d'importance.",
          "Ces lignes décrivent des gestes déclarés. Elles ne disent pas que le groupe applique tous les versets, ni qu'il n'en applique aucun. Elles disent que l'observance mesurée n'est pas la même d'une personne à l'autre.",
        ],
      },
      {
        heading: "La loi que le tribunal applique",
        paragraphs: [
          "L'article 131-1 du code pénal liste les peines criminelles : réclusion ou détention. Couper la main et les cent coups n'y sont pas. Un tribunal français prononce ces peines-là, pour toute personne, quelle que soit la religion déclarée.",
          "Cela dit quelle règle l'institution écrit. Cela ne dit pas quelle règle chaque personne met au-dessus dans sa conscience. TeO2 ne pose pas la question « le Coran ou la loi ». Dire que les musulmans de France s'adaptent d'abord à la loi, ou d'abord au Coran, ajoute un rang que la page ne publie pas.",
        ],
      },
      {
        heading: "« Bon musulman » n'est pas mesuré",
        paragraphs: [
          "L'enquête demande une affiliation, une prière, un jeûne, une mosquée. Elle ne demande pas si la personne est un bon musulman. 91 % des personnes élevées dans une famille musulmane se déclarent encore de cette religion : c'est une transmission d'affiliation, pas une note de fidélité aux versets.",
          "Juger qu'appliquer les peines des versets serait le critère du bon musulman, ou qu'obéir à la loi civile le serait, sont deux définitions. Aucune n'est une colonne de TeO2. L'autre fiche compare les versets aux articles. Celle-ci ne reprend pas ce parallèle pour noter les personnes.",
        ],
      },
    ],
    limits: [
      "Champ : France métropolitaine, 18-59 ans, logement ordinaire, 2019-2020. Les questions de religion sont facultatives.",
      "Prière, jeûne et mosquée ne sont pas les versets pénaux. Ne pas appliquer un geste de prière n'est pas une mesure du respect de la République.",
      "La loi du tribunal n'est pas la réponse des personnes à « quelle règle d'abord ».",
      "« Un peu plus de 20 % » figure dans la comparaison des lieux de culte. La phrase sur les seuls musulmans dit 20 %. Les deux ne sont pas moyennés.",
    ],
    lectures: [
      {
        label: "La lecture du groupe entier",
        paragraphs: [
          "Elle lit « les musulmans » comme un seul sujet qui ne respecterait pas la République. TeO2 ne publie pas ce sujet. Elle publie 21 % qui ne prient jamais et 58 % qui prient au moins une fois par semaine, dans le même groupe déclaré.",
          "Elle ne peut pas transformer la prière en respect, ni l'absence de prière en rejet de la loi. Le code pénal, lui, est celui que le tribunal applique.",
        ],
      },
      {
        label: "La lecture du rang et du bon musulman",
        paragraphs: [
          "Elle cherche qui met le Coran au-dessus de la loi, ou l'inverse. Cette question n'est pas dans l'enquête. La variation des gestes montre seulement que tout le livre n'est pas déclaré comme une seule pratique.",
          "Elle peut appeler « bon musulman » celui qui suit les versets pénaux, ou celui qui vit sous la loi de 1905. L'enquête ne choisit pas. Une affiliation déclarée n'est pas cette note.",
        ],
      },
    ],
    sources: [
      {
        title: "The World's Muslims: Religion, Politics and Society",
        publisher: "Pew Research Center",
        url: "https://www.pewresearch.org/religion/2013/04/30/the-worlds-muslims-religion-politics-society-overview/",
        date: "2013",
        note: "Attitudes démocratie / religion. Pas TeO2 « respect République ».",
      },

      {
        title: "La diversité religieuse en France",
        publisher: "Insee, avec l'Ined",
        url: "https://www.insee.fr/fr/statistiques/6793308?sommaire=6793391",
        date: "TeO2, 2019-2020",
        note: "10 % se déclarent musulmans. Prière : 58 % au moins une fois par semaine, 21 % jamais. Jeûne strict : 75 %. Mosquée régulière : 20 %. Importance : 76 %. Transmission : 91 %.",
      },
      {
        title: "Article 131-1 du code pénal",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070719/LEGISCTA000006149819",
        date: "En vigueur depuis le 1er mars 1994",
        note: "Peines criminelles prononcées en France : réclusion ou détention. Pas les peines des versets.",
      },
    ],
    argumentaire:
      "« Les musulmans en France ne respectent pas la République » vise un groupe entier. TeO2, 18-59 ans, 2019-2020 : 58 % des personnes se déclarant musulmanes prient au moins une fois par semaine, 21 % jamais, 75 % jeûnent strictement. Aucune question ne mesure le respect de la République, ni le rang entre le Coran et la loi, ni le « bon musulman ». Le tribunal applique l'article 131-1. Le « ne respectent pas » pour tous dépasse la page. Sources : Insee, Légifrance.",
  },
  {
    slug: "moderniser-islam-plus-musulman",
    title: "Ceux qui modernisent l'islam ne sont pas de vrais musulmans",
    themes: ["societe"],
    tags: ["islam", "bon musulman", "immuable", "coran"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Versets cités dans la traduction Hamidullah sur Quran.com. Les hadiths 5133 et 6922 sont les pages anglaises de sunnah.com. TeO2 est la France métropolitaine. Pas un recensement mondial de qui serait un vrai musulman.",
    ],
    argumentaireCourt:
      "« Vrai » n'est pas une case. Le verset 15, 9 dit le Coran gardé. Le verset 2, 106 dit qu'un verset peut être abrogé. TeO2 note une affiliation, pas une fidélité. Les deux lectures restent ouvertes.",
    reviewed: "2026-11-15",
    summary: [
      "« Vrai musulman » et « moderniser » notent des personnes. Aucune enquête ouverte n'a cette case.",
      "Le verset 15, 9 dit que le Coran a été fait descendre et qu'il en est le gardien. Le verset 2, 106 dit qu'un verset peut être abrogé, ou fait oublier, et remplacé par un meilleur ou un semblable.",
      "Garder un texte n'est pas la même phrase que noter un croyant. L'autre fiche compare déjà certaines règles aux articles français. Celle-ci ne reprend pas ce parallèle pour exclure des personnes.",
    ],
    figures: [
      { value: "15, 9", label: "Le texte gardé", detail: "Hamidullah : « c'est Nous qui avons fait descendre le Coran, et c'est Nous qui en sommes gardien. »" },
      { value: "2, 106", label: "Un verset abrogé", detail: "Hamidullah : si un verset est abrogé ou fait oublier, un meilleur ou un semblable est apporté." },
      { value: "91 %", label: "Affiliation, pas une note", detail: "TeO2 : personnes élevées dans une famille musulmane qui se déclarent encore de cette religion." },
      { value: "Pas de case", label: "« Vrai »", detail: "Ni le Coran cité, ni TeO2, ne publient la liste de ceux qui ne seraient plus musulmans." },
    ],
    facts: [
      {
        heading: "Deux versets, deux objets",
        paragraphs: [
          "Verset 15, 9, Hamidullah : « En vérité, c'est Nous qui avons fait descendre le Coran, et c'est Nous qui en sommes gardien. » Le verset parle du texte. Il ne dit pas quelle personne, aujourd'hui, est un vrai musulman.",
          "Verset 2, 106, même traduction : « Si Nous abrogeons un verset quelconque ou que Nous le fassions oublier, Nous en apportons un meilleur, ou un semblable. » L'abrogation dont parle ce verset est dite par le livre lui-même. Elle ne dit pas qu'un lecteur peut retirer une règle pour l'accorder à une autre loi.",
        ],
      },
      {
        heading: "Des règles déjà ouvertes, pas une note",
        paragraphs: [
          "D'autres pages écrivent des règles précises. Le verset 4, 34 dit « frappez-les ». Le verset 24, 2 dit cent coups. Le verset 5, 38 dit de couper la main. Bukhari 6922 dit de tuer qui change de religion islamique. Le verset 23, 6 ne blâme pas le rapport avec l'épouse ou « les esclaves qu'ils possèdent ». Le verset 4, 24 interdit les femmes qui ont un mari, « sauf si elles sont vos esclaves en toute propriété ». Bukhari 5133, rapporté par Aïcha, page anglaise : le mariage à six ans, la consommation à neuf ans.",
          "Un programme qui affiche ces pages ne les rend pas plus vraies, ni moins. La source est la page du verset ou du hadith. Ces pages ne contiennent pas le mot « moderniser », ni le mot « vrai ». Elles ne disent pas non plus qu'un groupe reconnaît trois logiciels.",
        ],
      },
      {
        heading: "L'enquête ne note personne",
        paragraphs: [
          "TeO2, 18-59 ans, 2019-2020 : 91 % des personnes élevées dans une famille musulmane se déclarent encore de cette religion. Dans le même groupe déclaré, 58 % prient au moins une fois par semaine et 21 % ne prient jamais. C'est une affiliation et des gestes. Ce n'est pas une note de fidélité aux versets.",
        ],
      },
    ],
    limits: [
      "Le verset 15, 9 garde un texte. Il ne grade pas les croyants.",
      "Le verset 2, 106 ne dit pas qu'une réforme ultérieure est permise. Il dit qu'un verset peut être abrogé dans le livre.",
      "Bukhari 5133 donne deux âges dans un récit. Il ne dit pas l'âge légal du mariage en France.",
      "Le verset 4, 24 écrit une exception pour les esclaves possédées. Il n'écrit pas le mot « consentement », ni le mot « captive de guerre ».",
      "Aucune enquête ouverte ne dit que les musulmans reconnaissent trois programmes. Un logiciel compte ici seulement par la page du verset ou du hadith qu'on a ouverte.",
    ],
    lectures: [
      {
        label: "La lecture du texte non négociable",
        paragraphs: [
          "Elle prend le verset 15, 9 au sérieux : le livre est gardé. Elle y ajoute 4, 34, 24, 2, 5, 38, 4, 24, 23, 6, Bukhari 6922 et Bukhari 5133. Pour elle, les écarter afin de les accorder à une autre loi, c'est ne plus tenir ce que ces pages écrivent. « Plus vraiment musulman » est le nom qu'elle donne à cet écart.",
          "Le verset 2, 106 ne l'autorise pas à dire qu'un lecteur d'aujourd'hui abroge. L'abrogation y est dite du livre, pas du lecteur. Et elle ne peut pas faire de TeO2 une liste d'exclus : l'enquête ne publie pas cette liste.",
        ],
      },
      {
        label: "La lecture de l'affiliation",
        paragraphs: [
          "Elle sépare le texte gardé et la note sur les personnes. Le verset 15, 9 ne dit pas qui est vrai. Le verset 2, 106 montre que le livre parle lui-même d'un verset abrogé. TeO2 montre des personnes qui se déclarent de cette religion avec des pratiques différentes, sans les classer dehors.",
          "Elle ne peut pas conclure qu'écarter une règle laisse le texte intact. Les règles citées restent écrites. « Vrai » reste un jugement que ni le verset ni l'enquête ne rendent.",
        ],
      },
    ],
    sources: [
      {
        title: "Verset 15, 9",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/al-hijr/9",
        date: "Traduction du sens",
        note: "« C'est Nous qui avons fait descendre le Coran, et c'est Nous qui en sommes gardien. »",
      },
      {
        title: "Verset 2, 106",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/la-vache/106",
        date: "Traduction du sens",
        note: "Si un verset est abrogé ou fait oublier, un meilleur ou un semblable est apporté.",
      },
      {
        title: "Verset 4, 34",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/les-femmes/34",
        date: "Traduction du sens",
        note: "Règle déjà ouverte : autorité des hommes, puis « frappez-les ».",
      },
      {
        title: "Verset 5, 38",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/la-table-servie/38",
        date: "Traduction du sens",
        note: "Règle déjà ouverte : couper la main.",
      },
      {
        title: "Verset 24, 2",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/la-lumiere/2",
        date: "Traduction du sens",
        note: "Règle déjà ouverte : cent coups de fouet.",
      },
      {
        title: "Verset 4, 24",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/les-femmes/24",
        date: "Traduction du sens",
        note: "Femmes qui ont un mari, « sauf si elles sont vos esclaves en toute propriété ».",
      },
      {
        title: "Verset 23, 6",
        publisher: "Quran.com, Muhammad Hamidullah",
        url: "https://quran.com/fr/les-croyants/6",
        date: "Traduction du sens",
        note: "Pas de blâme pour l'épouse ou « les esclaves qu'ils possèdent ».",
      },
      {
        title: "Sahih al-Bukhari 5133",
        publisher: "Sunnah.com",
        url: "https://sunnah.com/bukhari:5133",
        date: "Récit d'Aïcha, chapitre du mariage des jeunes enfants",
        note: "Page en anglais. Mariage à six ans, consommation à neuf ans.",
      },
      {
        title: "Sahih al-Bukhari 6922",
        publisher: "Sunnah.com",
        url: "https://sunnah.com/bukhari:6922",
        date: "Récit d'Ikrima",
        note: "Page en anglais. Phrase déjà ouverte : tuer qui change de religion islamique.",
      },
      {
        title: "La diversité religieuse en France",
        publisher: "Insee, avec l'Ined",
        url: "https://www.insee.fr/fr/statistiques/6793308?sommaire=6793391",
        date: "TeO2, 2019-2020",
        note: "91 % de transmission d'affiliation. Prière : 58 % au moins une fois par semaine, 21 % jamais. Pas une note de fidélité.",
      },
    ],
    argumentaire:
      "« Ceux qui modernisent l'islam ne sont pas de vrais musulmans » note des personnes. Le verset 15, 9 dit le Coran gardé. Le verset 2, 106 dit qu'un verset peut être abrogé par le livre, pas par le lecteur. Les pages ouvertes écrivent aussi 4, 34, 4, 24, 23, 6, 24, 2, 5, 38, Bukhari 6922 et Bukhari 5133, mariage à six ans et consommation à neuf. TeO2 mesure une affiliation, pas une liste d'exclus. « Vrai » n'est pas une case. Les deux lectures restent ouvertes. Sources : Quran.com, Hamidullah, sunnah.com, Insee.",
  },
  {
    slug: "islamophobie-racisme-aujourdhui",
    title: "L'islamophobie est le racisme d'aujourd'hui",
    themes: ["societe"],
    tags: ["discrimination", "religion"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "FRA / ECRI : hostilité antimusulmane, antisémitisme et racisme anti-Noirs sont des objets voisins et distincts. Pas un seul « racisme d'aujourd'hui » qui remplacerait les autres motifs.",
    ],
    argumentaireCourt:
      "L'article 225-1 met la religion dans la même liste que l'ethnie, la nation et une prétendue race. Il ne dit pas que l'une a remplacé les autres, ni que c'est « le » racisme d'aujourd'hui.",
    reviewed: "2026-11-15",
    summary: [
      "L'article 225-1 définit une discrimination par une liste. L'appartenance ou la non-appartenance, vraie ou supposée, à une ethnie, une nation, une prétendue race ou une religion y figure dans la même énumération.",
      "« Est le racisme d'aujourd'hui » identifie une hostilité à une religion et la date comme celle qui a pris la place des autres. L'article ne fait ni cette identité, ni ce remplacement.",
    ],
    figures: [
      { value: "Même liste", label: "Article 225-1", detail: "Ethnie, nation, prétendue race, religion : une énumération. Pas une succession." },
      { value: "Ou non", label: "Appartenance et non-appartenance", detail: "Le critère est symétrique. Il ne réserve pas la victime." },
      { value: "Pas une date", label: "« D'aujourd'hui »", detail: "L'article ne dit pas qu'une hostilité a succédé aux autres." },
    ],
    facts: [
      {
        heading: "Une liste, pas une relève",
        paragraphs: [
          "L'article 225-1, en vigueur depuis le 1er septembre 2022, vise l'appartenance ou la non-appartenance, vraie ou supposée, à une ethnie, une nation, une prétendue race ou une religion déterminée. La religion est dans la liste. Elle n'y est pas écrite comme le nouveau nom de la race.",
          "Le mot de la phrase, « islamophobie », n'est pas dans cet article. L'article ne compte pas non plus les faits. Dire que cette hostilité est « le » racisme d'aujourd'hui ajoute une identité et une date que le texte ne porte pas.",
        ],
      },
    ],
    limits: [
      "Mettre la religion dans la liste ne dit pas que critiquer une doctrine est une discrimination. D'autres articles visent la provocation à la haine.",
      "Cette fiche n'a pas ouvert le décompte annuel des actes antireligieux. Il ne se confond pas avec cet article.",
      "« Racisme » dans la langue courante est plus large que le seul article 225-1.",
    ],
    lectures: [
      {
        label: "La lecture qui retient la même liste",
        paragraphs: [
          "Elle retient que la religion est un critère de discrimination au même titre que l'ethnie ou une prétendue race. Pour elle, viser des personnes pour leur religion entre dans le délit que la loi range à côté du critère racial.",
          "Elle ne peut pas en tirer que les autres critères ont disparu, ni que le mot de la phrase est celui du code.",
        ],
      },
      {
        label: "La lecture qui sépare les mots",
        paragraphs: [
          "Elle retient que l'article énumère des critères sans dire que l'un remplace les autres, et que « islamophobie » n'y est pas écrit. Pour elle, identifier une critique de doctrine et une discrimination raciale dépasse le texte.",
          "Elle ne peut pas dire que la religion est absente de la liste. Elle y est.",
        ],
      },
    ],
    sources: [
      {
        title: "Hate crime — FRA / ECRI",
        publisher: "FRA / Conseil de l'Europe (ECRI)",
        url: "https://fra.europa.eu/en/theme/hate-crime",
        date: "Cadre",
      },
      {
        title: "Article 225-1 du code pénal",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045391831",
        date: "En vigueur depuis le 1er septembre 2022",
        note: "Ethnie, nation, prétendue race ou religion, dans la même énumération. Appartenance ou non-appartenance.",
      },
    ],
    argumentaire:
      "« L'islamophobie est le racisme d'aujourd'hui » est trop catégorique. L'article 225-1 met la religion dans la même liste que l'ethnie, la nation et une prétendue race. Il ne dit pas que l'une a remplacé les autres, et il n'emploie pas le mot de la phrase. Source : Légifrance.",
  },
  {
    slug: "musulmans-majorite-moderes",
    title: "La majorité des musulmans sont modérés",
    themes: ["societe"],
    tags: ["islam", "sondage"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Pew (déjà dans le projet) : stocks et attitudes hétérogènes selon pays. Aucune livraison n'intitule une majorité « modérée » comme catégorie unique opérationnelle.",
    ],
    argumentaireCourt:
      "« Modérés » et « majorité » ne sont pas une case d'un tableau ouvert ici. Aucune page lue ne définit ce mot, ni ne donne la part des personnes qui y entreraient.",
    reviewed: "2026-11-15",
    summary: [
      "« La majorité » est une part. « Modérés » est un adjectif. Aucune des publications ouvertes pour les autres fiches ne croise les deux.",
      "Une pratique religieuse, une opinion sur la loi civile, ou un sentiment d'appartenance seraient d'autres questions. Les additionner sous un seul adjectif n'est pas fait dans ces pages.",
    ],
    figures: [
      { value: "Pas de case", label: "« Modérés »", detail: "Le mot n'est pas une ligne des tableaux ouverts." },
      { value: "Une part", label: "« La majorité »", detail: "Elle supposerait un seuil et une question. Ils ne sont pas ici." },
    ],
    facts: [
      {
        heading: "L'adjectif n'est pas une mesure",
        paragraphs: [
          "Dire qu'une majorité est modérée suppose une population, une question, et un seuil. Les pages ouvertes sur la religion dans le droit, ou sur les attaques, ne posent pas cette question.",
          "Deux personnes peuvent appeler « modéré » des réponses opposées. Tant que la question n'est pas citée, la phrase ne se confirme ni ne s'infirme.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas que la majorité serait l'inverse. Elle dit que l'adjectif n'est pas mesuré ici.",
      "Un sondage qui poserait une question précise serait une autre fiche. Il n'est pas ouvert.",
      "Les faits terroristes ne décrivent pas l'ensemble des personnes d'une religion. Une autre fiche tient le bilan des attaques.",
    ],
    lectures: [
      {
        label: "La lecture qui retient l'adjectif",
        paragraphs: [
          "Elle appelle modérées les personnes qui ne commettent pas de violence et qui vivent sous la loi civile. Pour elle, c'est la situation ordinaire, donc une majorité.",
          "Aucune page ouverte ne compte cette situation sous ce mot.",
        ],
      },
      {
        label: "La lecture qui demande la question",
        paragraphs: [
          "Elle refuse l'adjectif tant qu'une enquête ne dit pas quelle question a été posée, à qui, et avec quel seuil. Pour elle, « majorité modérée » peut recouvrir des réponses très différentes.",
          "Elle ne peut pas remplacer l'adjectif absent par un autre adjectif.",
        ],
      },
    ],
    sources: [
      {
        title: "Europe's Growing Muslim Population",
        publisher: "Pew Research Center",
        url: "https://www.pewresearch.org/religion/2017/11/29/europes-growing-muslim-population/",
        date: "2017",
      },
      {
        title: "Loi du 9 décembre 1905",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000508749",
        date: "9 décembre 1905",
        note: "Liberté de conscience et libre exercice des cultes. Pas une répartition des croyants selon un adjectif.",
      },
    ],
    argumentaire:
      "« La majorité des musulmans sont modérés » n'est pas établi par les pages ouvertes. « Modérés » n'y est pas une case, et « majorité » n'y a pas de seuil. La loi de 1905 garantit le libre exercice des cultes. Elle ne classe pas les croyants. Source : Légifrance.",
  },
  {
    slug: "separatisme-invente-par-la-droite",
    title: "Le séparatisme est inventé par la droite",
    themes: ["societe"],
    tags: ["séparatisme", "loi de 2021"],
    verdict: "non-etabli",
    solidity: 5,
    international: [
      "Europol TE-SAT : catégorie terrorisme ethno-nationaliste / séparatiste suivie en UE. RAN : prévention. Pas une invention datée d'un camp français.",
    ],
    argumentaireCourt:
      "« Inventé par la droite » nomme un camp. La consolidation de la loi de 1905 cite la loi n° 2021-1109 du 24 août 2021. Elle ne nomme pas un parti auteur.",
    reviewed: "2026-11-15",
    summary: [
      "La page consolidée de la loi du 9 décembre 1905 indique qu'un article a été créé par la loi n° 2021-1109 du 24 août 2021. Elle date un texte. Elle ne dit pas quel camp l'a inventé.",
      "« La droite » est un classement politique. Il n'est pas une signature sur cette page.",
    ],
    figures: [
      { value: "24 août 2021", label: "Loi citée", detail: "n° 2021-1109. La consolidation de la loi de 1905 l'indique comme auteur d'un article." },
      { value: "Pas un parti", label: "Ce que la page ne signe pas", detail: "Aucun camp n'y est nommé comme inventeur." },
    ],
    facts: [
      {
        heading: "Une date de loi, pas une étiquette",
        paragraphs: [
          "Sur Légifrance, la loi du 9 décembre 1905 consolidée mentionne la loi n° 2021-1109 du 24 août 2021 comme texte créateur d'une disposition. C'est une date et un numéro. Ce n'est pas le nom d'un parti.",
          "Appeler cette loi une invention de la droite, ou dire qu'elle n'a pas de majorité identifiable, sont deux classements. La page ne choisit pas entre eux.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas ce que la loi de 2021 interdit. Elle dit qui la page ne nomme pas.",
      "Elle ne classe pas le gouvernement de 2021. Ce classement est le jugement de la phrase.",
      "Des faits locaux peuvent exister avant le mot. Cette fiche ne les recense pas.",
    ],
    lectures: [
      {
        label: "La lecture qui classe la majorité de 2021",
        paragraphs: [
          "Elle range la majorité qui a voté la loi du 24 août 2021 dans le camp que la phrase appelle la droite. Pour elle, le mot « inventé » désigne cette origine politique.",
          "La page de loi ne porte pas ce classement.",
        ],
      },
      {
        label: "La lecture qui s'arrête au numéro",
        paragraphs: [
          "Elle retient un numéro, une date, et l'absence de nom de parti sur la consolidation. Pour elle, « inventé par la droite » ajoute un camp que le texte ne signe pas.",
          "Elle ne nie pas que la loi a été votée. Elle refuse l'étiquette.",
        ],
      },
    ],
    sources: [
      {
        title: "EU Terrorism Situation and Trend report 2026",
        publisher: "Europol",
        url: "https://www.europol.europa.eu/cms/sites/default/files/documents/EU-TE-SAT-2026.pdf",
        date: "2026",
        note: "Catégorie ethno-nationaliste / séparatiste. Pas une invention de parti FR.",
      },

      {
        title: "Loi du 9 décembre 1905, version consolidée",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000508749",
        date: "Consolidation consultée en 2026",
        note: "Une disposition y est indiquée comme créée par la loi n° 2021-1109 du 24 août 2021. Pas un nom de parti.",
      },
    ],
    argumentaire:
      "« Le séparatisme est inventé par la droite » n'est pas établi par la page de loi. La consolidation de la loi de 1905 cite la loi n° 2021-1109 du 24 août 2021. Elle ne nomme pas un camp. Le classement reste un jugement. Source : Légifrance.",
  },
  {
    slug: "voile-interdit-discriminatoire",
    title: "Interdire le voile à l'école ou dans l'espace public est discriminatoire",
    themes: ["societe"],
    tags: ["voile", "école", "visage"],
    verdict: "trop-categorique",
    solidity: 3,
    international: [
      "Belgique, Autriche, Québec : interdictions ou restrictions de certains signes religieux hors France. CEDH (S.A.S. c. France) : marge nationale possible sous conditions — pas un verdict unique « discriminatoire ».",
    ],
    argumentaireCourt:
      "Deux lois, deux objets. 15 mars 2004 : signes ostensibles à l'école publique. 11 octobre 2010 : dissimuler son visage dans l'espace public. Aucune des deux n'écrit « discriminatoire », et elles ne visent pas le même vêtement.",
    reviewed: "2026-11-15",
    summary: [
      "La loi du 15 mars 2004 vise, dans les écoles, collèges et lycées publics, les signes par lesquels les élèves manifestent ostensiblement une appartenance religieuse. Le Conseil d'État, le 27 septembre 2024, nomme le voile islamique parmi ces signes.",
      "La loi du 11 octobre 2010 dit qu'en espace public nul ne peut porter une tenue destinée à dissimuler son visage. Ce n'est pas l'interdiction de tout voile.",
      "« Discriminatoire » n'est pas le mot de ces deux textes. Les coller en une seule interdiction du voile dépasse leur périmètre.",
    ],
    figures: [
      { value: "15 mars 2004", label: "L'école publique", detail: "Signes qui manifestent ostensiblement une appartenance religieuse. Pas la rue." },
      { value: "11 oct. 2010", label: "Le visage", detail: "Tenue destinée à dissimuler le visage dans l'espace public. Pas tout foulard." },
      { value: "Deux objets", label: "Ce que la phrase fond", detail: "École et rue, foulard et visage, ne sont pas la même interdiction." },
    ],
    facts: [
      {
        heading: "Deux interdictions qui ne se recouvrent pas",
        paragraphs: [
          "L'article L. 141-5-1 du code de l'éducation, issu de la loi du 15 mars 2004, vise les écoles, collèges et lycées publics. Le Conseil d'État, le 27 septembre 2024, écrit que le voile ou le foulard islamique manifeste par son port une appartenance religieuse, au même titre qu'une kippa ou une grande croix.",
          "L'article 1er de la loi du 11 octobre 2010 dit que nul ne peut, dans l'espace public, porter une tenue destinée à dissimuler son visage. L'article 2 définit cet espace et prévoit des exceptions, dont la santé, les motifs professionnels, le sport, les fêtes et les manifestations artistiques ou traditionnelles. Un foulard qui laisse le visage visible n'est pas cette tenue.",
        ],
      },
    ],
    limits: [
      "« Discriminatoire » au sens de l'article 225-1 est une autre définition. Ces deux lois ne sont pas relues ici sous cet article.",
      "Cette fiche ne dit pas si l'interdiction est souhaitable. Elle dit ce que chaque loi vise.",
      "La rue, l'université et l'entreprise ne sont pas l'école de 2004.",
    ],
    lectures: [
      {
        label: "La lecture qui retient une distinction subie",
        paragraphs: [
          "Elle retient que ces lois visent des tenues portées surtout par des femmes d'une religion, et elle appelle cela une discrimination. Le mot n'est pas dans les articles cités.",
          "Elle ne peut pas faire de la loi de 2004 l'interdiction de tout voile dans la rue.",
        ],
      },
      {
        label: "La lecture qui sépare les deux textes",
        paragraphs: [
          "Elle retient une loi d'école sur les signes ostensibles, et une loi sur le visage dans l'espace public. Pour elle, « interdire le voile » fond deux objets, et « discriminatoire » n'est pas leur rédaction.",
          "Elle ne peut pas dire que le Conseil d'État n'a pas nommé le voile islamique. Il l'a nommé.",
        ],
      },
    ],
    sources: [
      {
        title: "S.A.S. c. France / fiche signes religieux",
        publisher: "CEDH",
        url: "https://www.echr.coe.int/documents/d/echr/fs_religious_symbols_fra",
        date: "Fiche / 2014",
      },
      {
        title: "Décision n° 487944",
        publisher: "Conseil d'État",
        url: "https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2024-09-27/487944",
        date: "27 septembre 2024",
        note: "Relit la loi du 15 mars 2004. Le voile islamique est nommé parmi les signes ostensibles.",
      },
      {
        title: "Loi n° 2010-1192 du 11 octobre 2010",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000022911670",
        date: "11 octobre 2010",
        note: "Article 1er : nul ne peut, dans l'espace public, porter une tenue destinée à dissimuler son visage.",
      },
    ],
    argumentaire:
      "« Interdire le voile à l'école ou dans l'espace public est discriminatoire » fond deux lois. Le 15 mars 2004 vise les signes ostensibles à l'école publique. Le Conseil d'État nomme le voile islamique parmi eux le 27 septembre 2024. Le 11 octobre 2010 vise le visage dissimulé dans l'espace public, pas tout foulard. Aucun de ces textes n'écrit « discriminatoire ». Sources : Conseil d'État, Légifrance.",
  },
  {
    slug: "freres-musulmans-marginaux",
    title: "Les Frères musulmans sont marginaux et n'ont aucune influence",
    themes: ["societe"],
    tags: ["Frères musulmans", "rapport"],
    verdict: "non-etabli",
    solidity: 4,
    international: ["Rapport français du ministère de l'Intérieur, 21 mai 2025. Pas un effectif européen."],
    argumentaireCourt:
      "Le 21 mai 2025, l'Intérieur publie un rapport sur les Frères musulmans et l'islamisme politique. La page de publication ne donne pas l'effectif. « Aucune influence » n'y est pas écrit.",
    reviewed: "2026-11-15",
    summary: [
      "Le 21 mai 2025, le ministère de l'Intérieur rend public un rapport intitulé « Frères musulmans et islamisme politique en France ».",
      "La page de publication dit qu'un groupe de hauts fonctionnaires a été missionné en avril 2024 pour documenter l'islamisme politique. Elle ne donne pas, dans le texte ouvert, un nombre de lieux, d'élèves ou de fidèles.",
      "« Marginaux » et « aucune influence » sont des tailles. Cette page ne les mesure pas. Les chiffres repris par la presse ne sont pas copiés ici.",
    ],
    figures: [
      { value: "21 mai 2025", label: "Publication", detail: "Rapport du ministère de l'Intérieur. Page de dossier de presse." },
      { value: "Avril 2024", label: "La mission", detail: "Hauts fonctionnaires chargés de documenter l'islamisme politique." },
      { value: "Pas sur la page", label: "L'effectif", detail: "La page ouverte ne donne pas le compte. La fiche ne prend pas celui des journaux." },
    ],
    facts: [
      {
        heading: "Un rapport publié, pas une taille copiée",
        paragraphs: [
          "La page du ministère, datée du 21 mai 2025, annonce la publication du rapport et dit que des hauts fonctionnaires ont été missionnés en avril 2024 pour documenter la réalité de l'islamisme politique. Publier un rapport dit que l'administration a jugé le sujet assez consistant pour le documenter. Cela ne dit pas la taille.",
          "« Aucune influence » serait un zéro. La page ouverte ne l'écrit pas. Reprendre un effectif lu dans un article, sans le rapport, inventerait la mesure. Cette fiche ne le fait pas.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas que la mouvance est large, ni qu'elle est négligeable. Elle dit que la page ouverte ne tranche pas ces mots.",
      "Les musulmans de France ne sont pas cette mouvance. Le rapport, tel que la page le présente, ne les confond pas.",
      "Un effectif figurant dans le rapport lui-même pourra être ajouté quand la page du rapport aura été lue. Pas avant.",
    ],
    lectures: [
      {
        label: "La lecture qui retient la commande",
        paragraphs: [
          "Elle retient qu'un rapport a été commandé en avril 2024 et publié en mai 2025. Pour elle, on ne documente pas ainsi une influence nulle.",
          "Elle n'a pas, sur la page ouverte, le droit de fixer un nombre.",
        ],
      },
      {
        label: "La lecture qui attend le compte",
        paragraphs: [
          "Elle retient que la page de publication ne donne pas d'effectif. Pour elle, « marginaux » et « aucune » restent des jugements tant que le rapport n'a pas été cité chiffre à chiffre.",
          "Elle ne peut pas transformer cette attente en une preuve d'absence.",
        ],
      },
    ],
    sources: [
      {
        title: "Publication du rapport sur les Frères musulmans",
        publisher: "Ministère de l'Intérieur",
        url: "https://www.interieur.gouv.fr/actualites/dossiers-de-presse/publication-du-rapport-freres-musulmans-et-islamisme-politique-en-france",
        date: "21 mai 2025",
        note: "Annonce la publication. Ne donne pas, dans la page ouverte, un effectif de lieux ou de personnes.",
      },
      {
        title: "Frères musulmans et islamisme politique en France",
        publisher: "vie-publique",
        url: "https://www.vie-publique.fr/rapport/298723-freres-musulmans-et-islamisme-politique-en-france",
        date: "Remis le 21 mai 2025",
        note: "Notice du rapport. Cette fiche n'en a pas copié les effectifs de presse.",
      },
    ],
    argumentaire:
      "« Les Frères musulmans sont marginaux et n'ont aucune influence » n'est pas tranché par la page ouverte. Le 21 mai 2025, l'Intérieur publie un rapport commandé en avril 2024. La page ne donne pas l'effectif, et elle n'écrit pas « aucune influence ». Les comptes de presse ne sont pas repris. Sources : ministère de l'Intérieur, vie-publique.",
  },
  {
    slug: "critiquer-islam-stigmatise",
    title: "Critiquer l'islam, c'est stigmatiser les musulmans",
    themes: ["societe"],
    tags: ["expression", "loi de 1881"],
    verdict: "trop-categorique",
    solidity: 2,
    international: [
      "CEDH : critique des doctrines religieuses protégée en principe ; appel à la haine envers des personnes pouvant être sanctionné. Les deux objets ne se fusionnent pas sous « stigmatiser ».",
    ],
    argumentaireCourt:
      "L'article 11 protège la libre communication, sauf les abus que la loi fixe. La loi de 1881 punit la provocation à la haine, la diffamation et l'injure. Critiquer une doctrine n'est pas ce seuil.",
    reviewed: "2026-11-15",
    summary: [
      "L'article 11 de 1789 protège la libre communication des pensées et des opinions. L'abus se répond dans les cas que la loi détermine.",
      "La loi du 29 juillet 1881 punit la provocation à la haine ou à la violence, la diffamation et l'injure, avec des cibles qu'elle décrit, dont la religion.",
      "« Critiquer, c'est stigmatiser » identifie toute critique d'une doctrine et une atteinte aux personnes. Ces textes séparent le propos licite et des délits nommés.",
    ],
    figures: [
      { value: "Article 11", label: "Le principe", detail: "Libre communication. L'abus, dans les cas déterminés par la loi." },
      { value: "Une liste", label: "Loi de 1881", detail: "Provocation à la haine, diffamation, injure. Pas toute critique." },
    ],
    facts: [
      {
        heading: "Le délit a un contenu",
        paragraphs: [
          "L'article 11 ne dit pas que critiquer une religion est une atteinte aux personnes. Il renvoie aux cas que la loi détermine.",
          "L'article 24 de la loi de 1881 vise la provocation à la discrimination, à la haine ou à la violence envers une personne ou un groupe à raison, notamment, de la religion. L'article 29 sépare la diffamation, qui impute un fait, et l'injure, qui est l'outrage sans imputation d'un fait. Une critique d'une doctrine qui n'entre pas dans ces cases n'est pas, par ces articles, une stigmatisation des personnes.",
        ],
      },
    ],
    limits: [
      "Cette fiche ne dit pas que tout propos sur une religion est licite. Elle dit que la loi ne les identifie pas tous à une atteinte aux personnes.",
      "Le sentiment d'être visé n'est pas le seuil écrit de ces articles.",
      "Une autre fiche tient la phrase « la liberté s'arrête là où elle blesse ».",
    ],
    lectures: [
      {
        label: "La lecture qui sépare doctrine et personnes",
        paragraphs: [
          "Elle retient l'article 11 et la liste de 1881. Pour elle, critiquer une doctrine reste licite tant que le propos n'est pas une provocation, une diffamation ou une injure au sens de la loi.",
          "La série des articles va dans ce sens. Elle ne couvre pas tous les propos possibles.",
        ],
      },
      {
        label: "La lecture qui identifie les deux",
        paragraphs: [
          "Elle dit qu'une critique publique d'une religion atteint les personnes qui s'en réclament. Les articles cités ne posent pas cette identité. Ils décrivent des délits.",
          "Elle a le ressenti. Elle n'a pas le texte.",
        ],
      },
    ],
    sources: [
      {
        title: "Fiche discours de haine / signes religieux",
        publisher: "CEDH",
        url: "https://www.echr.coe.int/documents/d/echr/fs_hate_speech_fra",
        date: "Fiche",
      },
      {
        title: "Déclaration de 1789",
        publisher: "Conseil constitutionnel",
        url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789",
        date: "26 août 1789",
        note: "Article 11 : libre communication, abus dans les cas déterminés par la loi.",
      },
      {
        title: "Loi du 29 juillet 1881 sur la liberté de la presse",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000877119",
        date: "Texte en vigueur",
        note: "Articles 24 et 29 : provocation à la haine, diffamation, injure. Pas toute critique d'une doctrine.",
      },
      {
        title: "Article 225-1 du code pénal",
        publisher: "Légifrance",
        url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045391831",
        date: "En vigueur depuis le 1er septembre 2022",
        note: "La discrimination vise des personnes, sur une liste. Ce n'est pas toute critique d'une doctrine.",
      },
    ],
    argumentaire:
      "« Critiquer l'islam, c'est stigmatiser les musulmans » est trop catégorique. L'article 11 protège la libre communication hors les abus que la loi détermine. La loi de 1881 punit des provocations, des diffamations et des injures, pas toute critique d'une doctrine. L'article 225-1 vise des distinctions entre personnes. Il n'identifie pas les deux. Sources : Conseil constitutionnel, Légifrance.",
  },
];

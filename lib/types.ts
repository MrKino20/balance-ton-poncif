export const THEMES = {
  economie: "Économie",
  travail: "Travail",
  fiscalite: "Fiscalité",
  immigration: "Immigration",
  securite: "Sécurité",
  societe: "Société",
  sante: "Santé",
  numerique: "Numérique",
  energie: "Énergie",
  education: "Éducation",
  environnement: "Environnement",
} as const;

export type ThemeId = keyof typeof THEMES;

export const VERDICTS = {
  faux: {
    /** Pente lisible pour l'utilisateur : vrai / faux / indéterminé */
    lean: "faux",
    leanLabel: "FAUX",
    label: "FAUX",
    hint: "La phrase, prise comme elle est dite, est contredite par les séries citées.",
  },
  "tres-exagere": {
    lean: "plutot-faux",
    leanLabel: "PLUTÔT FAUX",
    label: "TRÈS EXAGÉRÉ",
    hint: "Un ordre de grandeur réel est détaché de son périmètre de mesure.",
  },
  "partiellement-faux": {
    lean: "plutot-faux",
    leanLabel: "PLUTÔT FAUX",
    label: "EN PARTIE",
    hint: "Une partie de la phrase correspond à une règle réelle. La suite, non.",
  },
  "partiellement-vrai": {
    lean: "plutot-vrai",
    leanLabel: "PLUTÔT VRAI",
    /** Raccourci qui penche vrai, mais trop absolu / sans périmètre. */
    label: "TROP ABSOLU",
    hint: "Le fond penche vrai. La formulation absolue (« forcément », « tout », « uniquement ») dépasse ce que les séries tiennent — à nuancer.",
  },
  "trop-categorique": {
    lean: "plutot-faux",
    leanLabel: "PLUTÔT FAUX",
    /** Absolu qui fait basculer le raccourci du mauvais côté des séries. */
    label: "TROP CATÉGORIQUE",
    hint: "La formulation absolue ne tient pas face aux séries : le raccourci penche faux, pas seulement « trop fort ».",
  },
  "non-etabli": {
    lean: "indetermine",
    leanLabel: "NON TRANCHÉ",
    label: "NON ÉTABLI",
    hint: "Aucun indicateur officiel ne valide ni n'invalide la phrase dans ces termes. Souvent un vide ou un jugement vendu comme un fait.",
  },
} as const;

export type VerdictId = keyof typeof VERDICTS;

/** Badge / partage : « PLUTÔT FAUX · TROP CATÉGORIQUE » — la pente d'abord. */
export function verdictDisplayLabel(verdict: VerdictId): string {
  const item = VERDICTS[verdict];
  if (item.lean === "faux" || item.lean === "indetermine") return item.leanLabel;
  return `${item.leanLabel} · ${item.label}`;
}

export const SOLIDITY = {
  1: {
    label: "Consensus factuel",
    hint: "Mesure administrative ou scientifique répétée, peu sensible au choix de définition.",
    chip: "border-[#1f7a4d]/50 bg-[#1f7a4d]/15 text-[#9ee0bc]",
  },
  2: {
    label: "Très fortement démontré",
    hint: "Plusieurs publications sérieuses vont dans le même sens. Le résidu de débat ne renverse pas le résultat.",
    chip: "border-[#3d6fd8]/50 bg-[#3d6fd8]/15 text-[#b9cffd]",
  },
  3: {
    label: "Majoritairement étayé",
    hint: "Les données penchent d'un côté. Le débat porte sur la méthode, l'âge, le champ ou la causalité.",
    chip: "border-[#c4843a]/50 bg-[#c4843a]/15 text-[#f0c48a]",
  },
  4: {
    label: "Débattu",
    hint: "Les études ou les définitions ne tranchent pas. La fiche le dit, au lieu de choisir un camp.",
    chip: "border-white/15 bg-white/5 text-mist",
  },
  5: {
    label: "Jugement de valeur",
    hint: "La phrase est surtout morale ou politique — souvent stérile pour un débat. Les faits ne la confirment ni ne l'infirment : on le pointe clairement.",
    chip: "border-[#7a5cff]/40 bg-[#7a5cff]/15 text-[#d2c6ff]",
  },
} as const;

export type SolidityLevel = keyof typeof SOLIDITY;

export type Source = {
  title: string;
  publisher: string;
  url: string;
  date: string;
  note?: string;
};

export type KeyFigure = {
  value: string;
  label: string;
  detail: string;
  /**
   * Piste visuelle optionnelle. Sans elle, l'UI déduit une infographie
   * depuis la forme du chiffre (%, rang, montant, effectif…).
   */
  viz?: "share" | "rank" | "money" | "count" | "text";
};

export type FactBlock = {
  heading: string;
  paragraphs: string[];
};

export type ChartSpec = {
  title: string;
  unit: string;
  note: string;
  data: { label: string; value: number }[];
};

export type Lecture = {
  label: string;
  paragraphs: string[];
};

/**
 * Trois blocs obligatoires, quel que soit le niveau de solidité.
 * Onglet « faits » = ce que les séries tiennent aujourd'hui.
 * Onglet « vrai débat » = poncif + debunk + angles morts :
 * les questions encore ouvertes qui peuvent renforcer l'une ou l'autre
 * vision — pour déplacer le débat vers ce qui reste réellement à trancher.
 */
export type Visions = {
  /** Éléments de langage et arguments fallacieux du poncif */
  poncif: Lecture;
  /** Debunk ancré dans les séries et le périmètre */
  debunk: Lecture;
  /**
   * Angles morts : questions encore ouvertes sur le sujet.
   * Ni simple limite méthodologique (celle-ci reste dans l'onglet Faits),
   * ni camp : ce que ni le poncif ni le debunk ne peuvent encore clore.
   */
  anglesMorts: string[];
};

/**
 * Repère institutionnel / de modèle hors France.
 * Sert surtout le vrai débat (« ça marche ailleurs → on peut s'en rapprocher »),
 * pas un fait transplanté : jamais un copié-collé de régime fiscal, social ou énergétique.
 */
export type Ailleurs = {
  pays: string;
  vision: string;
  fait: string;
  url: string;
  publisher: string;
  date: string;
};

export type Poncif = {
  slug: string;
  title: string;
  themes: ThemeId[];
  tags: string[];
  verdict: VerdictId;
  solidity: SolidityLevel;
  summary: string[];
  /**
   * Notes hors France.
   * - Sujets universels (bio, santé, énergie, environnement) : peuvent rejoindre ou prolonger les Faits.
   * - Sujets de modèle / institutions : appui au débat, pas preuve que la France = ce pays.
   */
  international: string[];
  ailleurs?: Ailleurs[];
  argumentaireCourt: string;
  reviewed: string;
  figures: KeyFigure[];
  facts: FactBlock[];
  limits: string[];
  /** Forme canonique. Si absente, dérivée de `lectures` ou synthétisée. */
  visions?: Visions;
  /** Ancien format à deux lectures — migré au chargement vers `visions`. */
  lectures?: Lecture[];
  chart?: ChartSpec;
  sources: Source[];
  argumentaire: string;
};

export type PoncifResolved = Omit<Poncif, "visions"> & { visions: Visions };

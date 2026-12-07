import { buildAnglesMorts } from "@/lib/angles-morts";
import { VISIONS_COMPLEMENTS } from "@/content/visions-complements";
import { VERDICTS, type Poncif, type PoncifResolved, type Visions } from "@/lib/types";

function synthesizeVisions(poncif: Poncif): Visions {
  const verdict = VERDICTS[poncif.verdict];
  const firstFact = poncif.facts[0];
  const isEmptyJudgment = poncif.solidity === 5 || poncif.verdict === "non-etabli";

  const poncifParagraphs = isEmptyJudgment
    ? [
        `La formule « ${poncif.title} » se présente comme un constat. C'est surtout un jugement (ou un vide) vendu avec la confiance d'un tableau.`,
        `Pointer du doigt : elle ferme la discussion sans critère vérifiable — « tous », « forcément », « objectivement », « le Mal », « pourri ». ${verdict.hint}`,
        `Dans un débat, elle sert souvent à éviter d'ouvrir une source primaire. Tant qu'on reste là, on n'apprend rien et on ne tranche rien de constructif.`,
      ]
    : [
        `La formule « ${poncif.title} » circule encore avec des éléments de langage qui ferment la discussion avant d'ouvrir les sources.`,
        `On lui fait porter une conclusion nette — absolue, morale ou de priorité — comme si elle sortait d'un tableau. ${verdict.hint}`,
        firstFact
          ? `Dans le débat, ce raccourci évite souvent le périmètre rappelé sous « ${firstFact.heading} » : année, champ, définition, et ce que le chiffre ne dit pas.`
          : `Dans le débat, ce raccourci évite le périmètre : année, champ, définition, et ce que le chiffre ne dit pas.`,
      ];

  return {
    poncif: {
      label: isEmptyJudgment ? "Le piège du jugement / du vide" : "Ce que fait dire le poncif",
      paragraphs: poncifParagraphs,
    },
    debunk: {
      label: isEmptyJudgment ? "Pourquoi ça ne tient pas comme un fait" : "Ce que tiennent les séries",
      paragraphs:
        poncif.summary.length > 0
          ? poncif.summary
          : [poncif.argumentaireCourt, poncif.argumentaire].filter(Boolean),
    },
    anglesMorts: buildAnglesMorts(poncif),
  };
}

function normalizeVisions(
  poncif: Poncif,
  raw: Visions | (Omit<Visions, "anglesMorts"> & { ouvert?: string[]; anglesMorts?: string[] }),
): Visions | null {
  const angles = raw.anglesMorts ?? (raw as { ouvert?: string[] }).ouvert;
  if (!raw.poncif || !raw.debunk || !angles?.length) return null;
  return {
    poncif: raw.poncif,
    debunk: raw.debunk,
    // Toujours repasser en questions de fond (même si le contenu source était des limites)
    anglesMorts: buildAnglesMorts(poncif, angles),
  };
}

/** Garantit les 3 blocs sur chaque fiche, quel que soit le niveau. */
export function ensureVisions(poncif: Poncif): Visions {
  if (poncif.visions) {
    const normalized = normalizeVisions(poncif, poncif.visions);
    if (normalized) return normalized;
  }

  const complement = VISIONS_COMPLEMENTS[poncif.slug];
  if (complement) {
    const normalized = normalizeVisions(poncif, complement);
    if (normalized) return normalized;
  }

  if (poncif.lectures && poncif.lectures.length >= 2) {
    const [first, second] = poncif.lectures;
    return {
      poncif: {
        label: first.label || "Ce que fait dire le poncif",
        paragraphs: first.paragraphs,
      },
      debunk: {
        label: second.label || "Ce que tiennent les séries",
        paragraphs: second.paragraphs,
      },
      anglesMorts: buildAnglesMorts(poncif),
    };
  }

  if (poncif.lectures?.length === 1) {
    const only = poncif.lectures[0];
    const base = synthesizeVisions(poncif);
    return {
      poncif: {
        label: only.label || base.poncif.label,
        paragraphs: only.paragraphs,
      },
      debunk: base.debunk,
      anglesMorts: buildAnglesMorts(poncif),
    };
  }

  return synthesizeVisions(poncif);
}

export function resolvePoncif(poncif: Poncif): PoncifResolved {
  return { ...poncif, visions: ensureVisions(poncif) };
}

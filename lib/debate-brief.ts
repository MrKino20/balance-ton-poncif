import { verdictDisplayLabel, type PoncifResolved } from "@/lib/types";

export type DebateBrief = {
  poncif: string;
  fait: string;
  debat: string;
  texte: string;
};

/** Trois phrases prêtes pour une conversation — avant les onglets. */
export function buildDebateBrief(poncif: PoncifResolved): DebateBrief {
  const verdict = verdictDisplayLabel(poncif.verdict);
  const emptyJudgment = poncif.solidity === 5 || poncif.verdict === "non-etabli";
  const fait =
    poncif.argumentaireCourt.trim() ||
    poncif.summary[0] ||
    (emptyJudgment
      ? `Verdict ${verdict} : ce n'est pas un fait — c'est un jugement ou un vide présenté comme une évidence.`
      : `Verdict ${verdict} : les séries citées ne portent pas la formule telle quelle.`);
  const rawAngle = poncif.visions.anglesMorts[0] ?? "";
  const debat =
    cleanAngle(rawAngle) ||
    (emptyJudgment
      ? `Vrai débat : quels critères vérifiables (séries, textes, conséquences) remplaceraient ce slogan stérile ?`
      : `Une fois la formule écartée, reste ouvert ce que les séries ne tranchent pas encore autour de « ${poncif.title} ».`);

  const faitLabel = emptyJudgment ? `Ce que ça n'est pas (${verdict})` : `Ce que tiennent les séries (${verdict})`;
  const brief: DebateBrief = {
    poncif: `Poncif : « ${poncif.title} »`,
    fait: `${faitLabel} : ${fait}`,
    debat: debat.startsWith("Vrai débat") ? debat : `Vrai débat : ${debat}`,
    texte: "",
  };
  brief.texte = `${brief.poncif}\n${brief.fait}\n${brief.debat}`;
  return brief;
}

function cleanAngle(angle: string): string {
  return angle
    .replace(/^Angle encore ouvert\s*:\s*/i, "")
    .replace(/^Destination du débat\s*:\s*/i, "")
    .trim();
}

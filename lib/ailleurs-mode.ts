import type { Poncif, ThemeId } from "@/lib/types";

/** Mécanisme universel : la frontière ne change pas le fait. */
const THEMES_CHIFFRES: ThemeId[] = ["sante", "energie", "environnement"];

const TAG_CHIFFRES =
  /\b(oms|who|ipcc|giec|efsa|fda|aiea|unscear|an?ses|nih|cdc|lancet|biologie|vaccin|arn|ogm|pesticide|climat|nucl[eé]aire)\b/i;

const SOURCE_CHIFFRES =
  /\b(OMS|WHO|IPCC|GIEC|EFSA|FDA|AIEA|UNSCEAR|Anses|NIH|CDC|Lancet|IRRI|UNEP|PNUE|AIE)\b/;

export type AilleursMode = "chiffres" | "recul";

/**
 * Santé / climat / énergie / biologie → « leurs chiffres ».
 * Économie / institutions / immigration cadre → « avec du recul ».
 */
export function getAilleursMode(poncif: Pick<Poncif, "themes" | "tags" | "sources">): AilleursMode {
  if (poncif.themes.some((theme) => THEMES_CHIFFRES.includes(theme))) return "chiffres";
  if (poncif.tags.some((tag) => TAG_CHIFFRES.test(tag))) return "chiffres";
  if (poncif.sources.some((source) => SOURCE_CHIFFRES.test(`${source.publisher} ${source.title}`))) {
    return "chiffres";
  }
  return "recul";
}

export function ailleursHeading(mode: AilleursMode): string {
  return mode === "chiffres" ? "Ailleurs, leurs chiffres" : "Ailleurs, avec du recul";
}

export function ailleursIntro(mode: AilleursMode): string {
  if (mode === "chiffres") {
    return "Santé, biologie, énergie, climat : une source hors France peut étayer un fait universel — le mécanisme ne change pas de frontière. Le pays et le périmètre restent nommés.";
  }
  return "Économie, institutions, « modèles » de pays : l'exemple sert le débat — ça marche ailleurs, on peut s'en rapprocher — pas un copié-collé qui remplacerait le cadre français. Le pays et le périmètre restent nommés.";
}

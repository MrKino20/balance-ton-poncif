import { PONCIFS_CARICATURES } from "@/content/poncifs-caricatures";
import { PONCIFS as PONCIFS_BASE } from "@/content/poncifs";
import { PONCIFS_LACUNES } from "@/content/poncifs-lacunes";
import { PONCIFS_MANQUANTS } from "@/content/poncifs-manquants";
import { PONCIFS_NOUVEAUX } from "@/content/poncifs-nouveaux";
import { PONCIFS_SUITE } from "@/content/poncifs-suite";
import { PONCIFS_SHORTS_ECO } from "@/content/poncifs-shorts-eco";
import { PONCIFS_SHORTS_POL } from "@/content/poncifs-shorts-pol";
import { PONCIFS_SHORTS_EPENSER } from "@/content/poncifs-shorts-epenser";
import { PONCIFS_SHORTS_SALVE2 } from "@/content/poncifs-shorts-salve2";
import { PONCIFS_SHORTS_SANTE } from "@/content/poncifs-shorts-sante";
import { PONCIFS_SHORTS_NUMERIQUE } from "@/content/poncifs-shorts-numerique";
import { PONCIFS_SHORTS_SCILABUS } from "@/content/poncifs-shorts-scilabus";
import { PONCIFS_SHORTS_NUTRITION_MYTHES } from "@/content/poncifs-shorts-nutrition-mythes";
import { PONCIFS_SHORTS_ALCOOL_TABAC } from "@/content/poncifs-shorts-alcool-tabac";
import { PONCIFS_SHORTS_IMMIG } from "@/content/poncifs-shorts-immig";
import { PONCIFS_VIRAUX } from "@/content/poncifs-viraux";
import { SOLIDITY, THEMES, type PoncifResolved, type ThemeId } from "@/lib/types";
import { resolvePoncif } from "@/lib/visions";

const PONCIFS = [
  ...PONCIFS_BASE,
  ...PONCIFS_SUITE,
  ...PONCIFS_MANQUANTS,
  ...PONCIFS_LACUNES,
  ...PONCIFS_NOUVEAUX,
  ...PONCIFS_CARICATURES,
  ...PONCIFS_VIRAUX,
  ...PONCIFS_SHORTS_ECO,
  ...PONCIFS_SHORTS_SANTE,
  ...PONCIFS_SHORTS_NUMERIQUE,
  ...PONCIFS_SHORTS_POL,
  ...PONCIFS_SHORTS_SALVE2,
  ...PONCIFS_SHORTS_EPENSER,
  ...PONCIFS_SHORTS_SCILABUS,
  ...PONCIFS_SHORTS_NUTRITION_MYTHES,
  ...PONCIFS_SHORTS_ALCOOL_TABAC,
  ...PONCIFS_SHORTS_IMMIG,
].map(resolvePoncif);

export function getPoncifs(): PoncifResolved[] {
  return PONCIFS.map((item, index) => ({ item, index }))
    .sort((a, b) => a.item.solidity - b.item.solidity || a.index - b.index)
    .map(({ item }) => item);
}

/** Derniers ajouts / relectures — pour l'accueil. */
export function getLatestPoncifs(limit = 10): PoncifResolved[] {
  return [...PONCIFS]
    .sort((a, b) => {
      const byDate = b.reviewed.localeCompare(a.reviewed);
      if (byDate !== 0) return byDate;
      return a.slug.localeCompare(b.slug);
    })
    .slice(0, limit);
}

export function getPoncifCount(): number {
  return PONCIFS.length;
}

export function getPoncif(slug: string): PoncifResolved | undefined {
  return PONCIFS.find((item) => item.slug === slug);
}

export function getRelatedPoncifs(current: PoncifResolved, limit = 3): PoncifResolved[] {
  return [...PONCIFS]
    .filter((item) => item.slug !== current.slug)
    .map((item) => {
      const sharedThemes = item.themes.filter((theme) => current.themes.includes(theme)).length;
      const sameVerdict = item.verdict === current.verdict ? 1 : 0;
      const solidityGap = Math.abs(item.solidity - current.solidity);
      const score = sharedThemes * 4 + sameVerdict * 2 - solidityGap;
      return { item, score };
    })
    .sort((a, b) => {
      const byScore = b.score - a.score;
      if (byScore !== 0) return byScore;
      const byDate = b.item.reviewed.localeCompare(a.item.reviewed);
      if (byDate !== 0) return byDate;
      return a.item.slug.localeCompare(b.item.slug);
    })
    .slice(0, limit)
    .map(({ item }) => item);
}

export function getSourceCount(): number {
  return new Set(PONCIFS.flatMap((item) => item.sources.map((source) => source.url))).size;
}

export function formatReviewed(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00`));
}

export function searchPoncifs(query: string, theme: ThemeId | "tous" = "tous"): PoncifResolved[] {
  const needle = query.trim().toLocaleLowerCase("fr");
  return PONCIFS.filter((item) => {
    if (theme !== "tous" && !item.themes.includes(theme)) return false;
    if (!needle) return true;
    const haystack = [
      item.title,
      item.summary.join(" "),
      item.tags.join(" "),
      item.themes.map((id) => THEMES[id]).join(" "),
      SOLIDITY[item.solidity].label,
    ]
      .join(" ")
      .toLocaleLowerCase("fr");
    return haystack.includes(needle);
  });
}

import type { Metadata } from "next";
import { Catalog } from "@/components/catalog";
import { THEMES, type SolidityLevel, type ThemeId } from "@/lib/types";
import { getPoncifs } from "@/lib/poncifs";

export const metadata: Metadata = {
  title: "Tous les poncifs",
  description: "Dossiers filtrables par thème. Économie, travail, fiscalité, immigration, sécurité, société, santé, numérique, énergie.",
  alternates: { canonical: "/poncifs" },
};

export default async function PoncifsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; theme?: string; level?: string }>;
}) {
  const { q, theme, level } = await searchParams;
  const initialTheme: ThemeId | "tous" =
    theme && theme in THEMES ? (theme as ThemeId) : "tous";
  const initialLevel: SolidityLevel | "tous" =
    level === "1" || level === "2" || level === "3" || level === "4" || level === "5"
      ? (Number(level) as SolidityLevel)
      : "tous";

  return (
    <main className="shell mx-auto w-full max-w-6xl py-10 sm:py-16">
      <p className="text-xs font-bold tracking-[0.22em] text-accent uppercase">Index</p>
      <h1 className="font-display mt-3 max-w-3xl text-4xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
        Tous les poncifs
      </h1>
      <p className="mt-4 max-w-2xl text-mist">
        Filtres par thème et par niveau de solidité. Le texte cherche dans le titre, le résumé et les tags.
      </p>
      <div className="mt-8">
        <Catalog
          poncifs={getPoncifs()}
          initialQuery={q?.trim() ?? ""}
          initialTheme={initialTheme}
          initialLevel={initialLevel}
        />
      </div>
    </main>
  );
}

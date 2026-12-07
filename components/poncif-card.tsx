import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SolidityBadge } from "@/components/solidity-badge";
import { VerdictBadge } from "@/components/verdict-badge";
import { THEMES, type Poncif } from "@/lib/types";

export function PoncifCard({ poncif, index }: { poncif: Poncif; index: number }) {
  const visibleThemes = poncif.themes.slice(0, 2);
  const hiddenThemeCount = Math.max(poncif.themes.length - visibleThemes.length, 0);

  return (
    <Link
      href={`/poncifs/${poncif.slug}`}
      className="group relative flex h-full min-w-0 max-w-full flex-col overflow-hidden rounded-3xl border border-line bg-panel p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/70 hover:shadow-[0_24px_80px_-36px_rgba(142,170,239,0.85)] sm:p-6"
    >
      <span className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-accent/0 blur-2xl transition duration-500 group-hover:bg-accent/20" />
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
          <VerdictBadge verdict={poncif.verdict} />
          <SolidityBadge level={poncif.solidity} />
        </div>
        <span className="shrink-0 font-display text-xs font-bold tracking-[0.18em] text-mute">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h2 className="font-display mt-5 max-w-full text-xl leading-[1.15] font-extrabold tracking-tight break-words text-paper hyphens-auto sm:text-2xl sm:leading-[1.05]">
        « {poncif.title} »
      </h2>
      <div className="mt-4 min-w-0">
        <p className="text-[11px] font-bold tracking-[0.16em] text-accent uppercase">Ce que montre la fiche</p>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed break-words text-mist">{poncif.summary[0]}</p>
      </div>
      <div className="mt-6 flex min-w-0 flex-wrap gap-2">
        {visibleThemes.map((theme) => (
          <span key={theme} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] tracking-wide text-mute uppercase">
            {THEMES[theme]}
          </span>
        ))}
        {hiddenThemeCount > 0 ? (
          <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] tracking-wide text-mute uppercase">
            +{hiddenThemeCount}
          </span>
        ) : null}
      </div>
      <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-paper">
        Lire le dossier
        <ArrowUpRight className="h-4 w-4 shrink-0 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
      </span>
    </Link>
  );
}

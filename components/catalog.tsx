"use client";

import {
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { PoncifCard } from "@/components/poncif-card";
import { SOLIDITY, THEMES, type Poncif, type SolidityLevel, type ThemeId } from "@/lib/types";
import { cn } from "@/lib/utils";

const themeIds = Object.keys(THEMES) as ThemeId[];
const levels = [1, 2, 3, 4, 5] as SolidityLevel[];
const levelFilterLabels: Record<SolidityLevel, { short: string; full: string }> = {
  1: { short: "Factuel", full: "Consensus factuel" },
  2: { short: "Très démontré", full: "Très fortement démontré" },
  3: { short: "Maj. étayé", full: "Majoritairement étayé" },
  4: { short: "Débattu", full: "Débattu" },
  5: { short: "Jugement", full: "Jugement de valeur" },
};

function normalizeSearchText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/-/g, " ")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .toLocaleLowerCase("fr")
    .replace(/\s+/g, " ")
    .trim();
}

function matchesSearchQuery(haystack: string, query: string) {
  const normalizedHaystack = normalizeSearchText(haystack);
  const terms = normalizeSearchText(query).split(" ").filter(Boolean);
  if (terms.length === 0) return true;
  return terms.every((term) => normalizedHaystack.includes(term));
}

export function Catalog({
  poncifs,
  initialQuery = "",
  initialTheme = "tous",
  initialLevel = "tous",
}: {
  poncifs: Poncif[];
  initialQuery?: string;
  initialTheme?: ThemeId | "tous";
  initialLevel?: SolidityLevel | "tous";
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(initialQuery);
  const [theme, setTheme] = useState<ThemeId | "tous">(initialTheme);
  const [level, setLevel] = useState<SolidityLevel | "tous">(initialLevel);

  const results = useMemo(() => {
    return poncifs.filter((item) => {
      if (theme !== "tous" && !item.themes.includes(theme)) return false;
      if (level !== "tous" && item.solidity !== level) return false;
      if (!query.trim()) return true;
      const haystack = [
        item.title,
        item.summary.join(" "),
        item.tags.join(" "),
        item.themes.map((id) => THEMES[id]).join(" "),
        SOLIDITY[item.solidity].label,
        `niveau ${item.solidity}`,
      ]
        .join(" ");
      return matchesSearchQuery(haystack, query);
    });
  }, [poncifs, query, theme, level]);

  const hasActiveFilters = query.trim().length > 0 || theme !== "tous" || level !== "tous";

  useEffect(() => {
    const params = new URLSearchParams();
    const trimmedQuery = query.trim();
    if (trimmedQuery) params.set("q", trimmedQuery);
    if (theme !== "tous") params.set("theme", theme);
    if (level !== "tous") params.set("level", String(level));
    const nextQuery = params.toString();
    const currentQuery = typeof window !== "undefined" ? window.location.search.replace(/^\?/, "") : "";
    if (nextQuery === currentQuery) return;
    const nextUrl = nextQuery ? `${pathname}?${nextQuery}` : pathname;
    router.replace(nextUrl, { scroll: false });
  }, [level, pathname, query, router, theme]);

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-mute" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filtrer par titre, thème ou niveau"
          className="h-14 w-full rounded-2xl border border-line bg-panel pr-4 pl-12 text-base text-paper placeholder:text-mute focus:border-accent"
          aria-label="Filtrer les dossiers"
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-mute">
          Recherche par titre, thème, mot-clé, verdict ou niveau de solidité.
        </p>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTheme("tous");
              setLevel("tous");
            }}
            className="rounded-full border border-line px-3 py-1.5 text-sm font-medium text-mist transition hover:border-accent hover:text-paper"
          >
            Réinitialiser
          </button>
        ) : null}
      </div>

      <ChipRail
        className="mt-4"
        label="Thèmes"
        activeKey={theme}
        items={[
          { key: "tous", label: "Tous", onSelect: () => setTheme("tous") },
          ...themeIds.map((id) => ({
            key: id,
            label: THEMES[id],
            onSelect: () => setTheme(id),
          })),
        ]}
      />

      <ChipRail
        className="mt-3"
        label="Niveau de solidité"
        activeKey={String(level)}
        items={[
          { key: "tous", label: "Tous les niveaux", onSelect: () => setLevel("tous") },
          ...levels.map((id) => ({
            key: String(id),
            label: (
              <>
                <span className="sm:hidden">{levelFilterLabels[id].short}</span>
                <span className="hidden sm:inline">{levelFilterLabels[id].full}</span>
              </>
            ),
            ariaLabel: levelFilterLabels[id].full,
            title: levelFilterLabels[id].full,
            onSelect: () => setLevel(id),
          })),
        ]}
      />

      <p className="mt-4 text-sm text-mute" aria-live="polite">
        {`${results.length} fiche${results.length > 1 ? "s" : ""}`}
      </p>
      {results.length === 0 ? (
        <p className="mt-6 rounded-3xl border border-dashed border-line px-6 py-16 text-center text-mist">
          Aucun dossier dans ce filtre.
        </p>
      ) : (
        <div className="mt-6 grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((poncif) => (
            <div key={poncif.slug} className="min-w-0">
              <PoncifCard poncif={poncif} index={poncifs.indexOf(poncif)} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

type ChipItem = { key: string; label: ReactNode; onSelect: () => void; ariaLabel?: string; title?: string };

function ChipRail({
  items,
  activeKey,
  label,
  className,
}: {
  items: ChipItem[];
  activeKey: string;
  label: string;
  className?: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const animFrameRef = useRef(0);
  const [edges, setEdges] = useState({ left: false, right: false });
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });
  /** Bloque le click synthétique juste après un vrai drag — sans bloquer un clic normal. */
  const suppressClickRef = useRef(false);
  /** Évite un double centrage quand le clic a déjà lancé l'anim. */
  const skipAutoCenterRef = useRef(false);

  const updateEdges = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setIsOverflowing(max > 2);
    setEdges({
      left: rail.scrollLeft > 2,
      right: max > 2 && rail.scrollLeft < max - 2,
    });
  }, []);

  /** Glisse scrollLeft avec easing — le `behavior: smooth` natif saute dès qu'un re-render React arrive. */
  const animateRailTo = useCallback((targetLeft: number, duration = 420) => {
    const rail = railRef.current;
    if (!rail) return;
    const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
    const to = Math.max(0, Math.min(max, targetLeft));
    const from = rail.scrollLeft;
    if (Math.abs(to - from) < 0.5) return;

    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    const start = performance.now();
    const delta = to - from;
    // easeOutCubic — glisse nette type YouTube
    const ease = (t: number) => 1 - (1 - t) ** 3;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      rail.scrollLeft = from + delta * ease(t);
      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        animFrameRef.current = 0;
      }
    };
    animFrameRef.current = requestAnimationFrame(step);
  }, []);

  /**
   * Pattern YouTube : centrer le chip cliqué dans le viewport (glisse), clamp aux bords.
   */
  const centerChipInRail = useCallback(
    (button: HTMLElement) => {
      const rail = railRef.current;
      if (!rail) return;
      const max = rail.scrollWidth - rail.clientWidth;
      if (max <= 2) return;
      const railRect = rail.getBoundingClientRect();
      const btnRect = button.getBoundingClientRect();
      const btnCenterInContent =
        rail.scrollLeft + (btnRect.left - railRect.left) + btnRect.width / 2;
      animateRailTo(btnCenterInContent - rail.clientWidth / 2);
    },
    [animateRailTo],
  );

  const endPointerSession = useCallback((pointerId?: number) => {
    const rail = railRef.current;
    if (pointerId != null && rail?.hasPointerCapture(pointerId)) {
      rail.releasePointerCapture(pointerId);
    }
    const didDrag = dragRef.current.moved;
    dragRef.current = { active: false, pointerId: -1, startX: 0, startScrollLeft: 0, moved: false };
    setIsDragging(false);
    if (didDrag) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }
  }, []);

  useLayoutEffect(() => {
    updateEdges();
    const frame = window.requestAnimationFrame(updateEdges);
    return () => window.cancelAnimationFrame(frame);
  }, [updateEdges]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const onScroll = () => updateEdges();
    rail.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(() => updateEdges());
    ro.observe(rail);
    window.addEventListener("resize", updateEdges);
    return () => {
      rail.removeEventListener("scroll", onScroll);
      ro.disconnect();
      window.removeEventListener("resize", updateEdges);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [updateEdges]);

  useEffect(() => {
    if (skipAutoCenterRef.current) {
      skipAutoCenterRef.current = false;
      return;
    }
    const index = items.findIndex((item) => item.key === activeKey);
    const btn = btnRefs.current[index];
    if (btn) centerChipInRail(btn);
    // volontairement pas `items` : nouvelle référence à chaque render parent = re-centrage / saut
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKey, centerChipInRail]);

  return (
    <div className={cn("relative", className)}>
      <div className="relative overflow-hidden">
        <div
          ref={railRef}
          role="tablist"
          aria-label={label}
          onPointerDown={(event) => {
            // Touch : scroll natif. Souris : drag seulement si la rail déborde.
            if (event.pointerType === "touch" || event.button !== 0) return;
            const rail = railRef.current;
            if (!rail || rail.scrollWidth <= rail.clientWidth + 2) return;
            // Ne pas capturer ici : sinon le click n'atteint plus les boutons.
            dragRef.current = {
              active: true,
              pointerId: event.pointerId,
              startX: event.clientX,
              startScrollLeft: rail.scrollLeft,
              moved: false,
            };
          }}
          onPointerMove={(event) => {
            const rail = railRef.current;
            const drag = dragRef.current;
            if (!rail || !drag.active || drag.pointerId !== event.pointerId) return;
            const delta = event.clientX - drag.startX;
            if (!drag.moved && Math.abs(delta) > 6) {
              drag.moved = true;
              setIsDragging(true);
              try {
                rail.setPointerCapture(event.pointerId);
              } catch {
                /* ignore */
              }
            }
            if (!drag.moved) return;
            if (animFrameRef.current) {
              cancelAnimationFrame(animFrameRef.current);
              animFrameRef.current = 0;
            }
            event.preventDefault();
            rail.scrollLeft = drag.startScrollLeft - delta;
          }}
          onPointerUp={(event) => endPointerSession(event.pointerId)}
          onPointerCancel={(event) => endPointerSession(event.pointerId)}
          className={cn(
            "chip-rail flex w-full gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            isOverflowing && (isDragging ? "cursor-grabbing select-none" : "cursor-grab"),
          )}
        >
          {items.map((item, index) => {
            const active = item.key === activeKey;
            return (
              <button
                key={item.key}
                ref={(node) => {
                  btnRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={item.ariaLabel}
                title={item.title}
                onClick={(event) => {
                  if (suppressClickRef.current || dragRef.current.moved) {
                    event.preventDefault();
                    event.stopPropagation();
                    return;
                  }
                  const button = event.currentTarget;
                  // Mesure + glisse AVANT le setState (évite le saut de layout)
                  if (item.key !== activeKey) skipAutoCenterRef.current = true;
                  centerChipInRail(button);
                  item.onSelect();
                }}
                className={cn(
                  "min-w-max shrink-0 whitespace-nowrap rounded-full border px-3 py-2 text-center text-sm transition-colors",
                  active
                    ? "border-transparent bg-paper text-ink"
                    : "border-line bg-panel text-mist hover:border-white/20 hover:text-paper",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div
          aria-hidden
          className={cn("chip-rail-fade chip-rail-fade--left", edges.left && "is-visible")}
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2.5} />
        </div>
        <div
          aria-hidden
          className={cn("chip-rail-fade chip-rail-fade--right", edges.right && "is-visible")}
        >
          <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
        </div>
      </div>
      {isOverflowing ? (
        <p className="mt-1 px-1 text-[11px] tracking-[0.08em] text-mute uppercase sm:hidden">Faire glisser</p>
      ) : null}
    </div>
  );
}

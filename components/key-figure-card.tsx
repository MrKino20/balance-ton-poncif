"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { KeyFigure } from "@/lib/types";
import { parseFigureValue } from "@/lib/parse-figure";
import { cn } from "@/lib/utils";

type KeyFigureCardProps = {
  figure: KeyFigure;
  peers?: KeyFigure[];
};

function useInViewOnce<T extends Element>(threshold = 0.45) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [visible, threshold]);

  return { ref, visible };
}

function ShareViz({ value }: { value: number }) {
  const clamped = Math.max(0, Math.min(value, 100));
  const r = 34;
  const c = 2 * Math.PI * r;
  const { ref, visible } = useInViewOnce<HTMLDivElement>();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(clamped);
      return;
    }
    const start = performance.now();
    const duration = 900;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      setShown(Math.round(clamped * eased * 10) / 10);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, clamped]);

  const offset = visible ? c - (clamped / 100) * c : c;

  return (
    <div ref={ref} className="relative mx-auto h-[88px] w-[88px]" aria-hidden>
      <svg viewBox="0 0 88 88" className="h-full w-full -rotate-90">
        <circle cx="44" cy="44" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
        <circle
          cx="44"
          cy="44"
          r={r}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="ring-fill"
        />
      </svg>
      <span className="font-display absolute inset-0 flex items-center justify-center text-sm font-bold text-paper tabular-nums">
        {shown.toLocaleString("fr-FR", { maximumFractionDigits: 1 })}%
      </span>
    </div>
  );
}

function RankViz({ position, of }: { position: number; of: number }) {
  const slots = Math.min(of, 12);
  const step = of / slots;
  const { ref, visible } = useInViewOnce<HTMLDivElement>();
  const width = visible ? Math.max(4, ((of - position + 1) / of) * 100) : 0;

  return (
    <div ref={ref} className="space-y-2" aria-hidden>
      <div className="flex h-3 overflow-hidden rounded-full bg-white/8">
        <div className="bar-fill h-full rounded-full bg-accent" style={{ width: `${width}%` }} />
      </div>
      <div className="flex justify-between gap-0.5">
        {Array.from({ length: slots }, (_, i) => {
          const rankAt = Math.round(i * step) + 1;
          const active = Math.abs(rankAt - position) < step / 2 || i === position - 1;
          return (
            <span
              key={i}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-500",
                visible && active ? "bg-accent" : "bg-white/10",
              )}
            />
          );
        })}
      </div>
      <p className="text-center text-[11px] tracking-wide text-mute uppercase">
        Rang {position} / {of}
      </p>
    </div>
  );
}

function BarViz({ ratio, tone = "accent" }: { ratio: number; tone?: "accent" | "amber" }) {
  const { ref, visible } = useInViewOnce<HTMLDivElement>();
  const width = visible ? Math.max(4, Math.min(ratio * 100, 100)) : 0;
  return (
    <div ref={ref} className="h-3 overflow-hidden rounded-full bg-white/8" aria-hidden>
      <div
        className={cn("bar-fill h-full rounded-full", tone === "amber" ? "bg-amber" : "bg-accent")}
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

function BlocksViz({ filled, total = 10 }: { filled: number; total?: number }) {
  const n = Math.max(0, Math.min(Math.round(filled), total));
  const { ref, visible } = useInViewOnce<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className="grid grid-cols-10 gap-1" aria-hidden>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={cn(
            "aspect-square rounded-[3px] transition-colors duration-500 motion-ok",
            visible && i < n ? "bg-accent" : "bg-white/8",
          )}
          style={{ transitionDelay: visible && i < n ? `${i * 45}ms` : "0ms" }}
        />
      ))}
    </div>
  );
}

/** Mini histogramme de secours — monte barre par barre */
function SparkBarsViz() {
  const heights = [0.35, 0.55, 0.8, 0.45, 0.65, 0.92];
  const { ref, visible } = useInViewOnce<HTMLDivElement>(0.35);
  return (
    <div ref={ref} className="flex h-[72px] items-end gap-1" aria-hidden>
      {heights.map((h, i) => (
        <span
          key={i}
          className={cn(
            "col-fill flex-1 rounded-t-md",
            i === heights.length - 1 ? "flex-[1.2] bg-accent/70" : "bg-white/10",
          )}
          style={{
            height: visible ? `${h * 100}%` : "0%",
            transitionDelay: visible ? `${i * 55}ms` : "0ms",
          }}
        />
      ))}
    </div>
  );
}

function peerMax(peers: KeyFigure[] | undefined, kind: "money" | "count"): number {
  if (!peers?.length) return 0;
  let max = 0;
  for (const peer of peers) {
    const parsed = parseFigureValue(peer.value);
    if (parsed.kind === kind) max = Math.max(max, parsed.value);
  }
  return max;
}

export function KeyFigureCard({ figure, peers }: KeyFigureCardProps) {
  const parsed = parseFigureValue(figure.value);

  let viz: ReactNode = <SparkBarsViz />;

  if (parsed.kind === "share") {
    viz = <ShareViz value={parsed.value} />;
  } else if (parsed.kind === "rank") {
    viz = <RankViz position={parsed.position} of={parsed.of} />;
  } else if (parsed.kind === "money") {
    const max = peerMax(peers, "money") || parsed.value;
    const ratio = max > 0 ? parsed.value / max : 0;
    viz = (
      <div className="space-y-3">
        <BlocksViz filled={ratio * 10} />
        <BarViz ratio={ratio} tone="amber" />
      </div>
    );
  } else if (parsed.kind === "count") {
    const max = peerMax(peers, "count") || parsed.value;
    const ratio = max > 0 ? Math.min(parsed.value / max, 1) : 0;
    viz = (
      <div className="space-y-3">
        <BarViz ratio={ratio} />
        <p className="text-[11px] tracking-wide text-mute uppercase">
          Échelle relative aux autres chiffres de la fiche
        </p>
      </div>
    );
  }

  return (
    <article className="flex h-full flex-col rounded-3xl border border-line bg-panel p-5">
      <div className="min-h-[88px]">{viz}</div>
      <p className="font-display mt-4 text-3xl font-extrabold tracking-tight text-paper">{figure.value}</p>
      <p className="mt-2 text-sm font-semibold text-paper">{figure.label}</p>
      <p className="mt-1 flex-1 text-sm leading-relaxed text-mute">{figure.detail}</p>
    </article>
  );
}

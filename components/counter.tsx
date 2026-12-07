"use client";

import { useEffect, useRef, useState } from "react";

export function Counter({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let frame = 0;
    let started = false;
    let cancelled = false;

    const run = () => {
      if (started || cancelled) return;
      started = true;
      setShown(0);

      const start = performance.now();
      const duration = 1600;

      const tick = (now: number) => {
        if (cancelled) return;
        const progress = Math.min(1, (now - start) / duration);
        // linéaire-ish : on lit vraiment le décompte
        const eased = progress < 1 ? 1 - (1 - progress) ** 1.6 : 1;
        setShown(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };

      frame = requestAnimationFrame(tick);
    };

    // Déjà visible au mount ?
    const rect = node.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh && rect.bottom > 0) {
      run();
      return () => {
        cancelled = true;
        cancelAnimationFrame(frame);
      };
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(node);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [value]);

  return (
    <div ref={ref} className="min-w-0">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        <p className="font-display text-4xl font-extrabold tracking-tight text-paper tabular-nums sm:text-5xl">
          {shown.toLocaleString("fr-FR")}
        </p>
      </div>
      <p className="mt-1 text-sm text-mute">{label}</p>
    </div>
  );
}

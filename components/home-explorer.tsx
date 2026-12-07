"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Counter } from "@/components/counter";
import { PoncifCard } from "@/components/poncif-card";
import type { Poncif } from "@/lib/types";

export function HomeExplorer({
  latest,
  totalCount,
  sourceCount,
}: {
  latest: Poncif[];
  totalCount: number;
  sourceCount: number;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function goToCatalog(event?: React.FormEvent) {
    event?.preventDefault();
    const needle = query.trim();
    router.push(needle ? `/poncifs?q=${encodeURIComponent(needle)}` : "/poncifs");
  }

  return (
    <div>
      <section className="shell mx-auto w-full max-w-6xl pt-10 pb-6 sm:pt-20">
        <p className="text-xs font-bold tracking-[0.22em] text-accent uppercase">Fact-checking sans tribune</p>
        <h1 className="font-display mt-4 max-w-4xl text-[2.35rem] leading-[0.95] font-extrabold tracking-tight text-paper sm:text-7xl lg:text-8xl">
          Balance le Poncif.
          <span className="block text-accent">La source en face.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
          Chaque fiche part d&apos;une phrase exacte, la confronte aux publications de l&apos;Insee, des ministères,
          de la DGFiP, de RTE ou de l&apos;OCDE — puis te donne trois phrases pour déplacer le débat vers ce qui reste
          vraiment ouvert.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-6 border-y border-white/10 py-6 sm:max-w-xl">
          <Counter value={totalCount} label="poncifs au dossier" />
          <Counter value={sourceCount} label="sources distinctes" />
        </div>

        <form onSubmit={goToCatalog} className="relative mt-8 block">
          <label className="block">
            <span className="sr-only">Rechercher un poncif, un thème ou un mot</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-mute" />
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="SMIC, impôts, nucléaire…"
              className="h-14 w-full rounded-2xl border border-line bg-panel pr-[5.75rem] pl-11 text-base text-paper shadow-[0_0_0_1px_rgba(255,255,255,0.02)] transition placeholder:text-mute focus:border-accent focus:shadow-[0_0_0_4px_rgba(168,180,212,0.18)] sm:h-16 sm:pr-28 sm:pl-12 sm:text-lg"
            />
          </label>
          <button
            type="submit"
            className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full bg-paper px-3 py-2 text-xs font-semibold text-ink transition hover:bg-white sm:right-3 sm:px-4 sm:text-sm"
          >
            Chercher
          </button>
        </form>
        <p className="mt-2 text-xs text-mute">
          La recherche ouvre l&apos;index complet — filtres thème et niveau inclus.
        </p>
      </section>

      <section className="shell mx-auto w-full max-w-6xl py-8" aria-labelledby="derniers-title">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-accent uppercase">Récents</p>
            <h2 id="derniers-title" className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Derniers poncifs
            </h2>
            <p className="mt-1 max-w-xl text-sm text-mute">
              Les {latest.length} ajouts / relectures les plus récents. Le catalogue complet reste sur Dossiers.
            </p>
          </div>
          <Link
            href="/poncifs"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-line px-4 text-sm font-semibold transition hover:border-accent hover:text-paper"
          >
            Voir tout l&apos;index
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {latest.map((poncif, index) => (
            <motion.div
              key={poncif.slug}
              className="min-w-0"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(index, 8) * 0.04 }}
            >
              <PoncifCard poncif={poncif} index={index} />
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 rounded-3xl border border-line bg-panel/60 px-5 py-10 text-center sm:px-6">
          <p className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
            {totalCount - latest.length}+ autres dossiers à explorer
          </p>
          <p className="max-w-md text-sm leading-relaxed text-mist">
            Filtre par thème, niveau de solidité, ou cherche une phrase exacte dans tout le catalogue.
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/poncifs"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-paper px-5 font-semibold text-ink transition hover:bg-white"
            >
              Aller voir le reste
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/methode"
              className="inline-flex h-12 items-center justify-center rounded-full border border-line px-5 font-semibold transition hover:border-accent"
            >
              Lire la méthode
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

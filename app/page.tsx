import Link from "next/link";
import { HomeExplorer } from "@/components/home-explorer";
import { getLatestPoncifs, getPoncifCount, getSourceCount } from "@/lib/poncifs";

export default function HomePage() {
  const latest = getLatestPoncifs(9);
  const totalCount = getPoncifCount();

  return (
    <main>
      <HomeExplorer latest={latest} totalCount={totalCount} sourceCount={getSourceCount()} />

      <section className="shell mx-auto w-full max-w-6xl py-12 sm:py-14">
        <p className="text-xs font-bold tracking-[0.22em] text-amber uppercase">En 30 secondes</p>
        <h2 className="font-display mt-3 max-w-3xl text-3xl leading-none font-extrabold tracking-tight sm:text-5xl">
          Comment s&apos;en servir pour nuancer un débat
        </h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              n: "01",
              t: "Copie les 3 phrases",
              d: "Poncif \u2192 fait \u2192 vrai débat. C'est le brief en haut de chaque fiche.",
            },
            {
              n: "02",
              t: "Écarte le slogan",
              d: "Pas pour gagner un camp : pour sortir de la formule absolue.",
            },
            {
              n: "03",
              t: "Pose l'angle mort",
              d: "La question encore ouverte — là où le débat utile peut enfin commencer.",
            },
          ].map((step) => (
            <li key={step.n} className="rounded-3xl border border-line bg-panel p-5">
              <p className="font-display text-xs font-bold tracking-[0.18em] text-amber">{step.n}</p>
              <h3 className="font-display mt-2 text-xl font-extrabold tracking-tight">{step.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{step.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="shell mx-auto grid w-full max-w-6xl gap-6 pb-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-xs font-bold tracking-[0.22em] text-accent uppercase">Méthode</p>
          <h2 className="font-display mt-3 text-4xl leading-none font-extrabold tracking-tight sm:text-5xl">
            D&apos;abord les faits. Ensuite le vrai débat.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mist">
            Un verdict « faux » n&apos;est posé que lorsque la phrase, prise comme elle est dite, est contredite par la
            publication citée. Puis chaque dossier expose le poncif, le debunk, et les angles morts : ce qui reste
            réellement à débattre, une fois la formule écartée.
          </p>
        </div>
        <div className="flex flex-col justify-end gap-3">
          <Link
            href="/methode"
            className="inline-flex h-12 items-center justify-center rounded-full bg-paper px-5 font-semibold text-ink transition hover:bg-white"
          >
            Lire la méthode
          </Link>
          <Link
            href="/poncifs"
            className="inline-flex h-12 items-center justify-center rounded-full border border-line px-5 font-semibold transition hover:border-accent"
          >
            Tous les dossiers
          </Link>
        </div>
      </section>
    </main>
  );
}

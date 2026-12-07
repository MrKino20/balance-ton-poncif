import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DebateBriefCard } from "@/components/debate-brief";
import { FactChart } from "@/components/fact-chart";
import { FiguresBoard } from "@/components/figures-board";
import { PoncifCard } from "@/components/poncif-card";
import { PoncifTabs } from "@/components/poncif-tabs";
import { ShareBar } from "@/components/share-bar";
import { SolidityBadge } from "@/components/solidity-badge";
import { VerdictBadge } from "@/components/verdict-badge";
import { AILLEURS } from "@/content/ailleurs";
import { ailleursHeading, ailleursIntro, getAilleursMode } from "@/lib/ailleurs-mode";
import { buildDebateBrief } from "@/lib/debate-brief";
import { formatReviewed, getPoncif, getPoncifs, getRelatedPoncifs } from "@/lib/poncifs";
import { THEMES } from "@/lib/types";
import { absoluteUrl, SITE } from "@/lib/utils";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getPoncifs().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const poncif = getPoncif(slug);
  if (!poncif) return { title: "Dossier introuvable" };
  const description = poncif.summary[0];
  const url = `/poncifs/${poncif.slug}`;
  const image = absoluteUrl(`/poncifs/${poncif.slug}/opengraph-image`);
  return {
    title: poncif.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: poncif.title,
      description,
      type: "article",
      url,
      images: [{ url: image, width: 1200, height: 630, alt: `Dossier — ${poncif.title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `« ${poncif.title} »`,
      description,
      images: [image],
    },
  };
}

export default async function PoncifPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const poncif = getPoncif(slug);
  if (!poncif) notFound();
  const orderedPoncifs = getPoncifs();

  const url = absoluteUrl(`/poncifs/${poncif.slug}`);
  const ailleursNotes = poncif.ailleurs ?? AILLEURS[poncif.slug];
  const ailleursMode = getAilleursMode(poncif);
  const { visions } = poncif;
  const brief = buildDebateBrief(poncif);
  const related = getRelatedPoncifs(poncif, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: poncif.title,
    description: poncif.summary[0],
    dateModified: poncif.reviewed,
    inLanguage: "fr-FR",
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: SITE.name },
    citation: poncif.sources.map((source) => source.url),
  };

  return (
    <main className="shell mx-auto w-full max-w-3xl py-10 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="text-xs font-bold tracking-[0.22em] text-accent uppercase">
        {poncif.themes.map((theme) => THEMES[theme]).join(" · ")}
      </p>
      <h1 className="font-display mt-4 text-4xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
        « {poncif.title} »
      </h1>
      <div className="mt-6 flex flex-col items-start gap-3">
        <SolidityBadge level={poncif.solidity} withHint />
        <VerdictBadge verdict={poncif.verdict} withHint />
      </div>

      {poncif.solidity === 5 || poncif.verdict === "non-etabli" ? (
        <p className="mt-5 rounded-2xl border border-[#7a5cff]/35 bg-[#7a5cff]/10 px-4 py-3 text-sm leading-relaxed text-[#d2c6ff]">
          Attention : cette formule ne repose pas sur une série qui la tranche. C&apos;est souvent un{" "}
          <span className="font-semibold text-paper">vide</span> ou un{" "}
          <span className="font-semibold text-paper">jugement stérile</span> vendu comme un fait — on le pointe pour
          pouvoir enfin débattre sur des critères vérifiables.
        </p>
      ) : null}

      <DebateBriefCard brief={brief} />

      <details className="mt-6 rounded-3xl border border-line bg-panel/60 p-4 sm:p-5">
        <summary className="font-display cursor-pointer text-base font-extrabold tracking-tight text-paper">
          Lire le résumé complet
        </summary>
        <div className="mt-4 space-y-3 border-l-2 border-accent pl-4 text-base leading-relaxed text-paper sm:text-lg">
          {poncif.summary.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </details>

      <PoncifTabs
        faits={
          <>
            <section aria-labelledby="faits-chiffres">
              <h2 id="faits-chiffres" className="font-display text-2xl font-extrabold tracking-tight">
                Les faits principaux
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-mute">
                Chaque métrique est visualisée pour se lire d&apos;un coup d&apos;œil — part, rang, montant ou
                ordre de grandeur — sans changer le chiffre publié.
              </p>
              <div className="mt-4">
                <FiguresBoard figures={poncif.figures} />
              </div>
            </section>

            {poncif.chart ? (
              <div className="mt-6">
                <FactChart chart={poncif.chart} />
              </div>
            ) : null}

            <div className="mt-10 space-y-8">
              <h2 className="font-display text-2xl font-extrabold tracking-tight">Ce que disent les données</h2>
              {poncif.facts.map((block) => (
                <section key={block.heading}>
                  <h3 className="font-display text-xl font-extrabold tracking-tight">{block.heading}</h3>
                  <div className="mt-3 space-y-3 text-base leading-relaxed text-mist">
                    {block.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <section className="mt-10 rounded-3xl border border-amber/30 bg-amber/5 p-5 sm:p-6">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-amber">
                Ce que ces chiffres ne disent pas
              </h2>
              <ul className="mt-3 space-y-3 text-sm leading-relaxed text-mist">
                {poncif.limits.map((limit) => (
                  <li key={limit}>{limit}</li>
                ))}
              </ul>
            </section>

            <section className="mt-10" aria-labelledby="sources">
              <h2 id="sources" className="font-display text-2xl font-extrabold tracking-tight">
                Sources
              </h2>
              <ol className="mt-4 space-y-3">
                {poncif.sources.map((source, index) => (
                  <li key={source.url} className="rounded-3xl border border-line bg-panel p-5">
                    <p className="text-xs font-bold tracking-[0.16em] text-accent uppercase">
                      {String(index + 1).padStart(2, "0")} · {source.publisher}
                    </p>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block font-display text-lg leading-snug font-bold text-paper underline decoration-accent/60 underline-offset-4 hover:decoration-accent"
                    >
                      {source.title}
                    </a>
                    <p className="mt-2 text-sm text-mute">{source.date}</p>
                    {source.note ? <p className="mt-2 text-sm leading-relaxed text-mist">{source.note}</p> : null}
                  </li>
                ))}
              </ol>
            </section>
          </>
        }
        visions={
          <>
            <section aria-labelledby="visions">
              <h2 id="visions" className="font-display text-2xl font-extrabold tracking-tight">
                Poncif, debunk, puis le vrai débat
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-mute">
                L&apos;onglet Faits a posé ce que les séries tiennent. Ici on expose encore les éléments de langage du
                poncif, on les confronte au debunk — puis on nomme les <span className="text-paper">angles morts</span> :
                ce qui peut renforcer l&apos;une ou l&apos;autre vision, et que personne ne peut encore clore. Le but :
                déplacer la discussion vers ce qui reste réellement à débattre.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <article className="rounded-3xl border border-line bg-panel p-5">
                  <p className="text-xs font-bold tracking-[0.16em] text-amber uppercase">Le poncif</p>
                  <h3 className="font-display mt-2 text-lg font-extrabold tracking-tight">{visions.poncif.label}</h3>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-mist">
                    {visions.poncif.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>
                <article className="rounded-3xl border border-line bg-panel p-5">
                  <p className="text-xs font-bold tracking-[0.16em] text-accent uppercase">Le debunk</p>
                  <h3 className="font-display mt-2 text-lg font-extrabold tracking-tight">{visions.debunk.label}</h3>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-mist">
                    {visions.debunk.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              </div>
            </section>

            <section
              className="mt-10 rounded-3xl border border-amber/35 bg-amber/[0.07] p-5 sm:p-7"
              aria-labelledby="angles-morts"
            >
              <p className="text-xs font-bold tracking-[0.18em] text-amber uppercase">Destination du débat</p>
              <h2 id="angles-morts" className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Les angles morts
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-mist sm:text-base">
                Une fois le poncif reconnu, il reste des questions que le debunk ne ferme pas non plus. Ce sont elles
                qui peuvent encore renforcer une vision ou l&apos;autre — et vers lesquelles le débat utile peut se
                déplacer.
              </p>
              <ol className="mt-5 space-y-4">
                {visions.anglesMorts.map((item, index) => (
                  <li
                    key={item}
                    className="rounded-2xl border border-line/80 bg-ink/40 px-4 py-3 sm:px-5"
                  >
                    <p className="text-[11px] font-bold tracking-[0.16em] text-amber uppercase">
                      Question {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-paper sm:text-base">{item}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-10" aria-labelledby="ailleurs">
              <h2 id="ailleurs" className="font-display text-2xl font-extrabold tracking-tight">
                {ailleursHeading(ailleursMode)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-mute">{ailleursIntro(ailleursMode)}</p>
              {ailleursNotes?.length ? (
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {ailleursNotes.map((note) => (
                    <article key={`${note.pays}-${note.vision}`} className="rounded-3xl border border-line bg-panel p-5">
                      <p className="text-xs font-bold tracking-[0.16em] text-accent uppercase">{note.pays}</p>
                      <h3 className="font-display mt-2 text-lg font-extrabold tracking-tight">{note.vision}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-mist">{note.fait}</p>
                      <a
                        href={note.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 block text-sm font-semibold text-paper underline decoration-accent/60 underline-offset-4 hover:decoration-accent"
                      >
                        {note.publisher}
                      </a>
                      <p className="mt-1 text-xs text-mute">{note.date}</p>
                    </article>
                  ))}
                </div>
              ) : poncif.international.length === 0 ? (
                <p className="mt-4 text-sm leading-relaxed text-mist">
                  Aucun repère hors France n&apos;est encore ouvert sur cette fiche. Le dossier s&apos;appuie sur les
                  sources déjà citées — françaises ou internationales — dans l&apos;onglet Faits.
                </p>
              ) : null}
              {poncif.international.length > 0 ? (
                <div className="mt-4 space-y-3 text-base leading-relaxed text-mist">
                  {poncif.international.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}
            </section>
          </>
        }
      />

      <div className="mt-10">
        <ShareBar
          title={poncif.title}
          verdict={poncif.verdict}
          argumentaire={poncif.argumentaire}
          court={poncif.argumentaireCourt}
          brief={brief.texte}
          url={url}
        />
      </div>

      {related.length > 0 ? (
        <section className="mt-12" aria-labelledby="a-lire-aussi">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">Prolonger la lecture</p>
              <h2 id="a-lire-aussi" className="font-display text-2xl font-extrabold tracking-tight">
                À lire aussi
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-mute">
              Dossiers proches par thème, verdict ou niveau de débat.
            </p>
          </div>
          <div className="mt-5 grid min-w-0 gap-4 lg:grid-cols-3">
            {related.map((item) => (
              <div key={item.slug} className="min-w-0">
                <PoncifCard poncif={item} index={orderedPoncifs.findIndex((entry) => entry.slug === item.slug)} />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <p className="mt-10 text-sm text-mute">
        Dernière mise à jour : {formatReviewed(poncif.reviewed)}.{" "}
        <Link
          href={`/signaler?type=erreur&fiche=${poncif.slug}`}
          className="text-paper underline decoration-accent underline-offset-4"
        >
          Signaler une erreur
        </Link>
        {" · "}
        <Link
          href={`/signaler?type=enrichir&fiche=${poncif.slug}`}
          className="text-paper underline decoration-accent underline-offset-4"
        >
          Enrichir cette fiche
        </Link>
        {" · "}
        <Link href="/signaler?type=nouveau" className="text-paper underline decoration-accent underline-offset-4">
          Proposer un poncif
        </Link>
        .
      </p>
    </main>
  );
}

import type { Metadata } from "next";
import { ReportForm, type ContributionKind } from "@/components/report-form";
import { getPoncifs } from "@/lib/poncifs";

export const metadata: Metadata = {
  title: "Signaler ou proposer",
  description:
    "Signaler une erreur, enrichir une fiche, ou proposer un poncif manquant. Le rapport n'est pas stocké sur le serveur.",
  alternates: { canonical: "/signaler" },
};

const KIND_ALIASES: Record<string, ContributionKind> = {
  erreur: "erreur",
  enrichir: "enrichir",
  nouveau: "nouveau",
  suggestion: "nouveau",
  proposer: "nouveau",
};

export default async function SignalerPage({
  searchParams,
}: {
  searchParams: Promise<{ fiche?: string; type?: string }>;
}) {
  const { fiche, type } = await searchParams;
  const poncifs = getPoncifs().map((item) => ({ slug: item.slug, title: item.title }));
  const initialKind = (type && KIND_ALIASES[type]) || "erreur";

  return (
    <main className="shell mx-auto w-full max-w-3xl min-w-0 overflow-x-clip py-10 sm:py-16">
      <p className="text-xs font-bold tracking-[0.22em] text-accent uppercase">Contribution</p>
      <h1 className="font-display mt-3 text-4xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
        Signaler ou proposer
      </h1>
      <p className="mt-5 text-base leading-relaxed text-mist">
        Trois portes. Corriger un chiffre ou un lien. Enrichir une fiche (source, angle, repère international). Ou
        balancer un poncif qui circule et qui n&apos;a pas encore de dossier. Rien n&apos;est stocké ici : le formulaire
        prépare un texte à coller / envoyer.
      </p>
      <ul className="mt-5 space-y-2 text-sm leading-relaxed text-mute">
        <li>
          <span className="text-paper">Erreur</span> — la source citée ne dit pas ce que la fiche affirme.
        </li>
        <li>
          <span className="text-paper">Enrichir</span> — une primaire manque, un ailleurs utile, un angle mort.
        </li>
        <li>
          <span className="text-paper">Nouveau poncif</span> — la phrase exacte suffit pour démarrer ; les sources
          viennent ensuite.
        </li>
      </ul>
      <div className="mt-8 w-full min-w-0">
        <ReportForm poncifs={poncifs} initialSlug={fiche} initialKind={initialKind} />
      </div>
    </main>
  );
}

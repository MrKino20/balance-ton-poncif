import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col justify-center py-20">
      <p className="text-xs font-bold tracking-[0.22em] text-accent uppercase">404</p>
      <h1 className="font-display mt-3 text-5xl font-extrabold tracking-tight">Ce dossier n&apos;existe pas.</h1>
      <p className="mt-4 max-w-md text-mist">L&apos;adresse ne correspond à aucune fiche publiée.</p>
      <Link
        href="/poncifs"
        className="mt-8 inline-flex h-12 w-fit items-center rounded-full bg-accent px-5 font-semibold text-ink"
      >
        Voir les dossiers
      </Link>
    </main>
  );
}

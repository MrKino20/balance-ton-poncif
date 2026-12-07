import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 pb-[env(safe-area-inset-bottom,0px)]">
      <div className="shell flex w-full max-w-6xl flex-col gap-6 py-10 text-sm text-mute sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-base font-bold text-paper">Balance ton poncif</p>
          <p className="mt-1 max-w-md leading-relaxed">
            On pèse ce qui circule. La source en face — sans tribune.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <Link href="/methode" className="hover:text-paper">
            Méthode
          </Link>
          <Link href="/poncifs" className="hover:text-paper">
            Tous les dossiers
          </Link>
          <Link href="/signaler" className="hover:text-paper">
            Signaler ou proposer
          </Link>
          <Link href="/signaler?type=nouveau" className="hover:text-paper">
            Nouveau poncif
          </Link>
        </div>
      </div>
    </footer>
  );
}

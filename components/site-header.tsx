"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/poncifs", label: "Dossiers" },
  { href: "/methode", label: "Méthode" },
  { href: "/signaler", label: "Contribuer" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const panelId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    // Zéro changement de layout (pas de position:fixed, pas de padding, pas d'overflow:hidden) :
    // on bloque uniquement les gestes de scroll du fond → plus de saut horizontal.
    const blockScroll = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest?.("[data-menu-scroll]")) return;
      event.preventDefault();
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("wheel", blockScroll, { passive: false });
    document.addEventListener("touchmove", blockScroll, { passive: false });
    window.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("wheel", blockScroll);
      document.removeEventListener("touchmove", blockScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const menu =
    open && mounted
      ? createPortal(
          <div
            className="site-menu-portal fixed inset-0 z-[60] md:hidden"
            id={panelId}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              className="menu-backdrop absolute inset-0 bg-ink/80 backdrop-blur-sm"
              aria-label="Fermer le menu"
              onClick={() => setOpen(false)}
            />
            <div
              className="relative z-10 border-b border-white/10 bg-panel shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)]"
              data-menu-scroll
            >
              <div className="shell flex h-14 max-w-6xl items-center justify-between gap-3">
                <Link
                  href="/"
                  className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-offset-4"
                  aria-label="Balance ton Poncif — accueil"
                  onClick={() => setOpen(false)}
                >
                  <Image
                    src="/poncif-logo.png"
                    alt=""
                    width={40}
                    height={40}
                    className="h-9 w-9 rounded-lg border border-white/10"
                    priority
                  />
                </Link>
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-paper transition hover:border-accent"
                  aria-label="Fermer le menu"
                  onClick={() => setOpen(false)}
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>
              <nav className="menu-panel shell flex max-w-6xl flex-col gap-1 pb-4" aria-label="Navigation mobile">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-2xl px-4 py-3.5 text-base font-semibold text-paper transition hover:bg-white/5"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <header className="site-header fixed top-0 right-0 left-0 z-50 border-b border-white/5 bg-ink/85 backdrop-blur-xl">
        <div className="shell flex h-14 max-w-6xl items-center justify-between gap-3 sm:h-16">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-offset-4"
            aria-label="Balance ton Poncif — accueil"
          >
            <Image
              src="/poncif-logo.png"
              alt=""
              width={40}
              height={40}
              className="h-9 w-9 rounded-lg border border-white/10 sm:hidden"
              priority
            />
            <span className="font-display hidden text-base font-extrabold tracking-tight sm:inline">
              <span className="text-paper">Balance ton </span>
              <span className="text-accent">Poncif</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-mist transition hover:bg-white/5 hover:text-paper"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-paper transition hover:border-accent md:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </header>
      {/* Réserve la hauteur du header fixed */}
      <div className="h-14 sm:h-16" aria-hidden />
      {menu}
    </>
  );
}

"use client";

import { useState } from "react";
import { Check, Copy, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { verdictDisplayLabel, type VerdictId } from "@/lib/types";

export function ShareBar({
  title,
  verdict,
  argumentaire,
  court,
  brief,
  url,
}: {
  title: string;
  verdict: VerdictId;
  argumentaire: string;
  court: string;
  brief?: string;
  url: string;
}) {
  const [copied, setCopied] = useState<"court" | "brief" | null>(null);
  const [copyError, setCopyError] = useState("");
  const label = verdictDisplayLabel(verdict);
  const tweet = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${court}`)}&url=${encodeURIComponent(url)}`;
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${argumentaire}\n\n${url}`)}`;
  const telegram = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(argumentaire)}`;
  const linkedin = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  async function copyText(text: string, kind: "court" | "brief") {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("clipboard");
      }
      setCopied(kind);
      setCopyError("");
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      if (ok) {
        setCopied(kind);
        setCopyError("");
      } else {
        const node = document.getElementById("argumentaire-texte");
        if (node) {
          const range = document.createRange();
          range.selectNodeContents(node);
          const selection = window.getSelection();
          selection?.removeAllRanges();
          selection?.addRange(range);
        }
        setCopied(null);
        setCopyError("La copie automatique a été bloquée. Le texte est sélectionné : Ctrl+C.");
      }
    }
    window.setTimeout(() => setCopied(null), 1800);
  }

  return (
    <div className="rounded-3xl border border-line bg-panel-2 p-5 sm:p-6" aria-label={`Argumentaire pour ${title}`}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display text-xl font-extrabold tracking-tight">Argumentaire prêt à copier</h2>
        <p className="text-xs tracking-[0.14em] text-mute uppercase">{court.length} caractères · {label}</p>
      </div>
      <p id="argumentaire-texte" className="mt-4 text-sm leading-relaxed whitespace-pre-wrap text-paper">
        {court}
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button onClick={() => copyText(`${court}\n\n${url}`, "court")} variant="solid" size="lg">
          {copied === "court" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied === "court" ? "Copié" : "Copier l'argumentaire"}
        </Button>
        {brief ? (
          <Button onClick={() => copyText(`${brief}\n\n${url}`, "brief")} variant="line" size="lg">
            {copied === "brief" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied === "brief" ? "Brief copié" : "Copier les 3 phrases"}
          </Button>
        ) : null}
        <div className="flex flex-wrap gap-2">
          <ShareLink href={tweet} label="X" />
          <ShareLink href={whatsapp} label="WhatsApp" />
          <ShareLink href={telegram} label="Telegram" icon={<Send className="h-4 w-4" />} />
          <ShareLink href={linkedin} label="LinkedIn" icon={<Linkedin className="h-4 w-4" />} />
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-mute">
        Les 3 phrases déplacent le débat. L&apos;argumentaire court + X restent pour le constat. WhatsApp et Telegram
        envoient la version longue.
      </p>
      <details className="mt-4">
        <summary className="cursor-pointer text-sm font-semibold text-mist">Version longue</summary>
        <p className="mt-3 text-sm leading-relaxed whitespace-pre-wrap text-mute">{argumentaire}</p>
      </details>
      {copyError ? <p className="mt-2 text-sm text-accent">{copyError}</p> : null}
    </div>
  );
}

function ShareLink({ href, label, icon }: { href: string; label: string; icon?: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-panel px-4 text-sm font-semibold text-paper transition hover:border-accent"
    >
      {icon}
      {label}
    </a>
  );
}

"use client";

import { useState } from "react";
import { Check, Copy, MessageSquareText } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { DebateBrief as Brief } from "@/lib/debate-brief";

export function DebateBriefCard({ brief }: { brief: Brief }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(brief.texte);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const area = document.createElement("textarea");
      area.value = brief.texte;
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  const lines = [
    { step: "01", label: "Poncif", text: brief.poncif.replace(/^Poncif\s*:\s*/i, "") },
    {
      step: "02",
      label: "Faits",
      text: brief.fait
        .replace(/^Ce que tiennent les séries[^:]*:\s*/i, "")
        .replace(/^Ce que ça n'est pas[^:]*:\s*/i, ""),
    },
    { step: "03", label: "Vrai débat", text: brief.debat.replace(/^Vrai débat\s*:\s*/i, "") },
  ];

  return (
    <section
      className="mt-8 rounded-3xl border border-accent/30 bg-white/[0.03] p-5 sm:p-6"
      aria-labelledby="brief-debat"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">30 secondes</p>
          <h2 id="brief-debat" className="font-display mt-2 flex items-center gap-2 text-xl font-extrabold tracking-tight sm:text-2xl">
            <MessageSquareText className="h-5 w-5 text-accent" aria-hidden />
            Trois phrases pour le débat
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-mute">
            À coller dans une conversation : reconnaître le slogan, poser le fait, déplacer vers l&apos;angle encore
            ouvert. Les onglets ci-dessous développent si l&apos;autre demande les sources.
          </p>
        </div>
        <Button onClick={copy} variant="solid" size="md" className="shrink-0">
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copié" : "Copier le brief"}
        </Button>
      </div>
      <ol className="mt-5 space-y-3">
        {lines.map((line, index) => (
          <li
            key={line.step}
            className="brief-line rounded-2xl border border-line bg-ink/50 p-4"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <p className="text-[11px] font-bold tracking-[0.16em] text-mute uppercase">
              {line.step} · {line.label}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-paper sm:text-base">{line.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Poncif } from "@/lib/types";
import { SITE } from "@/lib/utils";

export type ContributionKind = "erreur" | "enrichir" | "nouveau";

const FORM_NAME = "contribution";
const MAX_SOURCES = 5;

const KINDS: { id: ContributionKind; label: string; hint: string }[] = [
  {
    id: "erreur",
    label: "Erreur sur une fiche",
    hint: "Chiffre, date, périmètre ou lien qui ne colle pas à la source citée.",
  },
  {
    id: "enrichir",
    label: "Enrichir une fiche",
    hint: "Source primaire, repère international, angle mort ou précision manquante.",
  },
  {
    id: "nouveau",
    label: "Proposer un poncif",
    hint: "Une phrase qui circule et que le site n'a pas encore balancée.",
  },
];

function kindLabel(kind: ContributionKind) {
  return KINDS.find((item) => item.id === kind)?.label ?? kind;
}

function isViableSourceUrl(raw: string) {
  try {
    const url = new URL(raw.trim());
    return (url.protocol === "https:" || url.protocol === "http:") && Boolean(url.hostname.includes("."));
  } catch {
    return false;
  }
}

export function ReportForm({
  poncifs,
  initialSlug,
  initialKind = "erreur",
}: {
  poncifs: Pick<Poncif, "slug" | "title">[];
  initialSlug?: string;
  initialKind?: ContributionKind;
}) {
  const [kind, setKind] = useState<ContributionKind>(
    KINDS.some((item) => item.id === initialKind) ? initialKind : "erreur",
  );
  const [slug, setSlug] = useState(
    initialSlug && poncifs.some((item) => item.slug === initialSlug) ? initialSlug : poncifs[0]?.slug ?? "",
  );
  const [phrase, setPhrase] = useState("");
  const [sources, setSources] = useState<string[]>([""]);
  const [message, setMessage] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok">("idle");

  const needsFiche = kind === "erreur" || kind === "enrichir";
  const ficheTitle = poncifs.find((item) => item.slug === slug)?.title ?? slug;
  const cleanedSources = sources.map((item) => item.trim()).filter(Boolean);

  const report = useMemo(() => {
    const lines = [`Contribution — ${SITE.name}`, `Type : ${kindLabel(kind)}`];

    if (needsFiche) {
      lines.push(`Fiche : ${ficheTitle}`, `Adresse : /poncifs/${slug}`);
    } else {
      lines.push(`Phrase proposée : ${phrase.trim() || "non précisée"}`);
    }

    lines.push(
      `Sources :`,
      ...(cleanedSources.length ? cleanedSources.map((url, index) => `  ${index + 1}. ${url}`) : ["  (aucune)"]),
      `Contact : ${emailAddress || "non précisé"}`,
      "",
      message.trim(),
    );

    return lines.join("\n");
  }, [cleanedSources, emailAddress, ficheTitle, kind, message, needsFiche, phrase, slug]);

  function updateSource(index: number, value: string) {
    setSources((prev) => prev.map((item, i) => (i === index ? value : item)));
  }

  function addSource() {
    setSources((prev) => (prev.length >= MAX_SOURCES ? prev : [...prev, ""]));
  }

  function removeSource(index: number) {
    setSources((prev) => (prev.length <= 1 ? prev : prev.filter((_, i) => i !== index)));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (kind === "nouveau" && phrase.trim().length < 8) {
      setError("Écrivez la phrase / le slogan exact que vous entendez circuler (au moins 8 caractères).");
      setStatus("idle");
      return;
    }

    const minLen = kind === "erreur" ? 20 : 15;
    if (message.trim().length < minLen) {
      setError(
        kind === "erreur"
          ? "Décrivez l'erreur en au moins 20 caractères, avec le chiffre contesté."
          : kind === "enrichir"
            ? "Précisez ce qu'il faudrait ajouter (source, angle, chiffre) — au moins 15 caractères."
            : "Ajoutez un court contexte : où vous l'avez entendu, pourquoi ça mérite une fiche — au moins 15 caractères.",
      );
      setStatus("idle");
      return;
    }

    if (cleanedSources.length === 0) {
      setError("Ajoutez au moins une source viable (lien http/https vers une page concrète).");
      setStatus("idle");
      return;
    }

    const invalid = cleanedSources.find((url) => !isViableSourceUrl(url));
    if (invalid) {
      setError(`Source non viable : « ${invalid} ». Utilisez une URL complète (https://…).`);
      setStatus("idle");
      return;
    }

    setError("");
    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const sourceJoined = cleanedSources.join("\n");
    formData.set("form-name", FORM_NAME);
    formData.set("kind", kind);
    formData.set("slug", needsFiche ? slug : "");
    formData.set("fiche_title", needsFiche ? ficheTitle : "");
    formData.set("phrase", needsFiche ? "" : phrase.trim());
    formData.set("source", sourceJoined);
    formData.set("message", message.trim());
    formData.set("email", emailAddress.trim());
    formData.set("report", report);

    try {
      const body = new URLSearchParams();
      for (const [key, value] of formData.entries()) {
        body.append(key, String(value));
      }

      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus("ok");
      setPhrase("");
      setSources([""]);
      setMessage("");
      setEmailAddress("");
    } catch {
      setStatus("idle");
      setError("L'envoi a échoué. Réessaie dans un instant, ou vérifie que Forms est activé sur Netlify.");
    }
  }

  const messageLabel =
    kind === "erreur" ? "Erreur constatée" : kind === "enrichir" ? "Ce qu'il faudrait ajouter" : "Contexte et piste";

  const messagePlaceholder =
    kind === "erreur"
      ? "Le chiffre, la page, et ce que la source dit à la place."
      : kind === "enrichir"
        ? "Ex. : ajouter telle page OCDE / OMS, préciser un périmètre, ouvrir un angle mort…"
        : "Où ça circule, pourquoi c'est trompeur.";

  const sourceLabel =
    kind === "erreur"
      ? "Source qui contredit la fiche (obligatoire)"
      : kind === "enrichir"
        ? "Source primaire à intégrer (obligatoire)"
        : "Source / piste primaire (obligatoire)";

  if (status === "ok") {
    return (
      <div className="rounded-3xl border border-accent/40 bg-accent/10 p-6 sm:p-8">
        <p className="font-display text-xl font-extrabold tracking-tight text-paper">Merci — c&apos;est envoyé.</p>
        <p className="mt-2 text-sm leading-relaxed text-mist">
          Ta contribution est arrivée. On la lira dès que possible.
        </p>
        <button
          type="button"
          className="mt-5 inline-flex h-11 items-center justify-center rounded-full border border-line px-4 text-sm font-semibold transition hover:border-accent"
          onClick={() => setStatus("idle")}
        >
          Envoyer une autre contribution
        </button>
      </div>
    );
  }

  return (
    <form name={FORM_NAME} method="POST" onSubmit={onSubmit} className="grid w-full min-w-0 gap-5">
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="fiche_title" value={needsFiche ? ficheTitle : ""} />
      <input type="hidden" name="report" value={report} />
      <input type="hidden" name="source" value={cleanedSources.join("\n")} />

      <p className="hidden" aria-hidden="true">
        <label>
          Ne pas remplir
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <fieldset className="w-full min-w-0">
        <legend className="text-sm text-mist">Que voulez-vous faire ?</legend>
        <div className="mt-3 flex w-full min-w-0 flex-col gap-2 sm:flex-row sm:items-stretch">
          {KINDS.map((item) => {
            const active = kind === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setKind(item.id);
                  setError("");
                }}
                className={`box-border flex min-h-[6.5rem] min-w-0 flex-1 basis-0 flex-col rounded-2xl border px-4 py-3 text-left transition ${
                  active
                    ? "border-accent/60 bg-accent/10 text-paper shadow-[inset_0_0_0_1px_rgba(142,170,239,0.4)]"
                    : "border-line bg-panel text-mist hover:border-white/20 hover:text-paper"
                }`}
                aria-pressed={active}
              >
                <span className="font-display block text-sm font-extrabold tracking-tight">{item.label}</span>
                <span className="mt-1 block flex-1 text-xs leading-relaxed text-mute">{item.hint}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {needsFiche ? (
        <label className="grid w-full min-w-0 gap-2 overflow-hidden text-sm">
          <span className="text-mist">Fiche concernée</span>
          <select
            name="slug"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            className="h-12 w-full min-w-0 max-w-full rounded-2xl border border-line bg-panel px-3 text-paper"
          >
            {poncifs.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <label className="grid w-full min-w-0 gap-2 text-sm">
          <span className="text-mist">Phrase / slogan à balancer</span>
          <input
            name="phrase"
            value={phrase}
            onChange={(event) => setPhrase(event.target.value)}
            required
            placeholder="Ex. : « Les OGM, c’est du poison »"
            className="h-12 w-full min-w-0 rounded-2xl border border-line bg-panel px-3 text-paper placeholder:text-mute"
          />
        </label>
      )}

      {!needsFiche ? <input type="hidden" name="slug" value="" /> : null}
      {needsFiche ? <input type="hidden" name="phrase" value="" /> : null}

      <div className="grid w-full min-w-0 gap-2 text-sm">
        <span className="text-mist">{sourceLabel}</span>
        <div className="grid gap-2">
          {sources.map((value, index) => (
            <div key={index} className="flex min-w-0 items-center gap-2">
              <input
                value={value}
                onChange={(event) => updateSource(index, event.target.value)}
                placeholder="https://www.insee.fr/..."
                inputMode="url"
                required={index === 0}
                className="h-12 min-w-0 flex-1 rounded-2xl border border-line bg-panel px-3 text-paper placeholder:text-mute"
              />
              {sources.length > 1 ? (
                <button
                  type="button"
                  onClick={() => removeSource(index)}
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line text-mute transition hover:border-amber hover:text-amber"
                  aria-label={`Retirer la source ${index + 1}`}
                >
                  <Minus className="h-4 w-4" aria-hidden />
                </button>
              ) : null}
            </div>
          ))}
        </div>
        {sources.length < MAX_SOURCES ? (
          <button
            type="button"
            onClick={addSource}
            className="inline-flex h-10 w-fit items-center gap-1.5 rounded-full border border-line px-3 text-xs font-semibold text-mist transition hover:border-accent hover:text-paper"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden />
            Ajouter une source
          </button>
        ) : null}
      </div>

      <label className="grid w-full min-w-0 gap-2 text-sm">
        <span className="text-mist">{messageLabel}</span>
        <textarea
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={6}
          required
          placeholder={messagePlaceholder}
          className="w-full min-w-0 rounded-2xl border border-line bg-panel px-3 py-3 text-paper placeholder:text-mute"
        />
      </label>

      <label className="grid w-full min-w-0 gap-2 text-sm">
        <span className="text-mist">E-mail pour la réponse, facultatif</span>
        <input
          name="email"
          value={emailAddress}
          onChange={(event) => setEmailAddress(event.target.value)}
          type="email"
          className="h-12 w-full min-w-0 rounded-2xl border border-line bg-panel px-3 text-paper"
        />
      </label>

      {error ? <p className="text-sm text-amber">{error}</p> : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={status === "sending"}>
          {status === "sending"
            ? "Envoi…"
            : kind === "nouveau"
              ? "Envoyer la proposition"
              : kind === "enrichir"
                ? "Envoyer l'enrichissement"
                : "Envoyer le signalement"}
        </Button>
      </div>

      <p className="text-sm leading-relaxed text-mute">
        Une opinion sans source reste une opinion — au moins un lien http/https concret est requis (Insee, OMS, Anses,
        page officielle…). Tu peux en ajouter plusieurs.
      </p>
    </form>
  );
}

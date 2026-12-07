"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type TabId = "faits" | "visions";

type PoncifTabsProps = {
  faits: ReactNode;
  visions: ReactNode;
};

const TABS: { id: TabId; label: string; hint: string }[] = [
  { id: "faits", label: "Les faits", hint: "Séries & périmètre" },
  { id: "visions", label: "Le vrai débat", hint: "Poncif → debunk → angles morts" },
];

export function PoncifTabs({ faits, visions }: PoncifTabsProps) {
  const [active, setActive] = useState<TabId>("faits");
  const baseId = useId();
  const isRight = active === "visions";

  return (
    <div className="mt-10">
      <p className="mb-3 text-sm leading-relaxed text-mute">
        Après le brief : les séries d&apos;abord, puis l&apos;onglet qui déplace la conversation.
      </p>

      <div role="tablist" aria-label="Contenu de la fiche" className="tab-switch">
        <span className={cn("tab-switch__pill", isRight && "is-right")} aria-hidden />

        {TABS.map((tab) => {
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${baseId}-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              className={cn(
                "tab-switch__btn font-display px-3 py-2 text-sm font-bold tracking-tight sm:px-4 sm:py-2.5 sm:text-base",
                selected ? "text-ink" : "text-mist hover:text-paper",
              )}
            >
              <span className="block truncate">{tab.label}</span>
              <span
                className={cn(
                  "mt-0.5 block truncate text-[10px] font-semibold tracking-normal sm:text-[11px]",
                  selected ? "text-ink/55" : "text-mute",
                )}
              >
                {tab.hint}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel-faits`}
        aria-labelledby={`${baseId}-faits`}
        hidden={active !== "faits"}
        className="mt-8"
      >
        {faits}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel-visions`}
        aria-labelledby={`${baseId}-visions`}
        hidden={active !== "visions"}
        className="mt-8"
      >
        {visions}
      </div>
    </div>
  );
}

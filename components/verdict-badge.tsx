import { VERDICTS, verdictDisplayLabel, type VerdictId } from "@/lib/types";
import { cn } from "@/lib/utils";

const tones: Record<VerdictId, string> = {
  faux: "border-white/20 bg-white/8 text-paper",
  "tres-exagere": "border-amber/40 bg-amber/10 text-amber",
  "partiellement-faux": "border-amber/40 bg-amber/10 text-amber",
  "partiellement-vrai": "border-accent/40 bg-accent/10 text-accent",
  "trop-categorique": "border-amber/35 bg-amber/10 text-amber",
  "non-etabli": "border-white/15 bg-white/5 text-mist",
};

export { verdictDisplayLabel };

export function VerdictBadge({
  verdict,
  className,
  withHint = false,
}: {
  verdict: VerdictId;
  className?: string;
  withHint?: boolean;
}) {
  const item = VERDICTS[verdict];
  return (
    <span className={cn("inline-flex max-w-full flex-col gap-1", className)}>
      <span
        className={cn(
          "inline-flex max-w-full items-center rounded-full border px-2.5 py-1 font-display text-left text-[10px] leading-snug font-bold tracking-[0.08em] break-words whitespace-normal sm:text-[11px] sm:tracking-[0.14em]",
          tones[verdict],
        )}
      >
        {verdictDisplayLabel(verdict)}
      </span>
      {withHint ? <span className="max-w-full text-sm leading-relaxed break-words text-mute">{item.hint}</span> : null}
    </span>
  );
}

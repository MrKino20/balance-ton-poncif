import { SOLIDITY, type SolidityLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SolidityBadge({
  level,
  withHint = false,
}: {
  level: SolidityLevel;
  withHint?: boolean;
}) {
  const item = SOLIDITY[level];
  return (
    <span className="inline-flex max-w-full flex-col gap-1">
      <span
        className={cn(
          "inline-flex max-w-full items-center rounded-full border px-2.5 py-1 text-left text-[10px] leading-snug font-bold tracking-[0.08em] break-words whitespace-normal uppercase sm:text-[11px] sm:tracking-[0.12em]",
          item.chip,
        )}
      >
        Niveau {level} · {item.label}
      </span>
      {withHint ? <span className="text-sm leading-relaxed break-words text-mute">{item.hint}</span> : null}
    </span>
  );
}

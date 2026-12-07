export type ParsedFigure =
  | { kind: "share"; value: number; display: string }
  | { kind: "rank"; position: number; of: number; display: string }
  | { kind: "money"; value: number; unit: "€" | "k€" | "M€" | "Md€" | "G$"; display: string }
  | { kind: "count"; value: number; display: string }
  | { kind: "text"; display: string };

function parseFrNumber(raw: string): number | null {
  const cleaned = raw
    .replace(/≈|~|environ/gi, "")
    .replace(/\s/g, "")
    .replace(",", ".")
    .replace(/[^\d.-]/g, "");
  if (!cleaned || cleaned === "-" || cleaned === ".") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export function parseFigureValue(value: string): ParsedFigure {
  const display = value.trim();

  const rank = display.match(/^(\d+)\s*e\s*\/\s*(\d+)/i);
  if (rank) {
    return { kind: "rank", position: Number(rank[1]), of: Number(rank[2]), display };
  }

  const slash = display.match(/^(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)/);
  if (slash) {
    const a = parseFrNumber(slash[1]);
    const b = parseFrNumber(slash[2]);
    if (a != null && b != null && b > 0) {
      return { kind: "share", value: (a / b) * 100, display };
    }
  }

  if (/%/.test(display)) {
    const n = parseFrNumber(display.replace(/%/g, ""));
    if (n != null) return { kind: "share", value: Math.max(0, Math.min(n, 100)), display };
  }

  if (/Md€|milliards?\s*d['’]?euros?/i.test(display)) {
    const n = parseFrNumber(display);
    if (n != null) return { kind: "money", value: n, unit: "Md€", display };
  }
  if (/G\$|Md\$/i.test(display)) {
    const n = parseFrNumber(display);
    if (n != null) return { kind: "money", value: n, unit: "G$", display };
  }
  if (/M€|millions?\s*d['’]?euros?/i.test(display)) {
    const n = parseFrNumber(display);
    if (n != null) return { kind: "money", value: n, unit: "M€", display };
  }
  if (/€/.test(display)) {
    const n = parseFrNumber(display);
    if (n != null) {
      if (n >= 1000) return { kind: "money", value: n / 1000, unit: "k€", display };
      return { kind: "money", value: n, unit: "€", display };
    }
  }

  if (/million/i.test(display)) {
    const n = parseFrNumber(display);
    if (n != null) return { kind: "count", value: n * 1_000_000, display };
  }

  const plain = parseFrNumber(display);
  if (plain != null && /[\d]/.test(display) && display.length < 24) {
    return { kind: "count", value: plain, display };
  }

  return { kind: "text", display };
}

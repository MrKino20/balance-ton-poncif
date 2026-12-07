import type { Poncif } from "@/lib/types";

const SKIP =
  /^(cette fiche ne|on ne moyenne|on cite ici|les deux (chiffres|pages|publications)|mayotte|le champ est|les estimations)/i;

/**
 * Transforme des limites méthodologiques en questions de fond —
 * ce vers quoi le débat peut se déplacer une fois le poncif écarté.
 */
export function buildAnglesMorts(poncif: Poncif, existing?: string[]): string[] {
  const raw = (existing?.length ? existing : poncif.limits).map(stripPrefix).filter(Boolean);
  const questions: string[] = [];

  for (const item of raw) {
    if (SKIP.test(item)) continue;
    const q = toDebateQuestion(item, poncif.title);
    if (q && !questions.some((x) => nearDup(x, q))) questions.push(q);
    if (questions.length >= 4) break;
  }

  if (questions.length === 0) {
    questions.push(
      `Une fois « ${poncif.title} » écarté, quel critère devrait départager les lectures restantes — intensité, cause, ou choix de politique — et quelle série primaire manque encore pour le trancher ?`,
    );
  }

  // Toujours une question « destination » si on n'en a que des limites reformulées
  if (questions.length < 2) {
    questions.push(
      `Qu'est-ce qui resterait encore légitimement contestable si les deux camps acceptaient les chiffres déjà cités sur « ${poncif.title} » ?`,
    );
  }

  return questions.slice(0, 4);
}

function stripPrefix(s: string): string {
  return s
    .replace(/^Angle encore ouvert\s*:\s*/i, "")
    .replace(/^Destination du débat\s*:\s*/i, "")
    .trim()
    .replace(/\.$/, "");
}

function toDebateQuestion(limit: string, title: string): string | null {
  const t = limit.trim();
  if (!t) return null;

  if (/^(quelle|quel|quels|quelles|comment|pourquoi|jusqu|dans quelle|faut-il|peut-on|que )/i.test(t)) {
    return /[?？]$/.test(t) ? t : `${t} ?`;
  }

  // Causalité / mécanisme
  if (/cause|causal|pourquoi|effet|lien/i.test(t)) {
    return `Quelle cause (ou quel mécanisme) reste encore ouverte autour de « ${title} », une fois le slogan écarté — et quelle publication pourrait l’isoler ?`;
  }

  // Intensité / seuil / « combien »
  if (/souhaitable|trop|pas assez|niveau|seuil|intensité|combien|montant/i.test(t)) {
    return `Quel niveau ou quelle intensité serait encore à débattre pour « ${title} », les séries ne donnant qu’un point de repère, pas un objectif ?`;
  }

  // Définition / périmètre
  if (/définition|périmètre|n'est pas la même|ne se confond|selon le/i.test(t)) {
    return `Sous quelle définition ou quel périmètre le désaccord sur « ${title} » continue-t-il — et que faudrait-il publier pour le refermer ?`;
  }

  // Choix politique
  if (/choix|il faut|politique|recommand/i.test(t)) {
    return `Quel arbitrage de politique publique reste ouvert sur « ${title} », une fois accepté que le tableau ne vote pas à la place des citoyens ?`;
  }

  // Mesure manquante
  if (/n'est pas|ne (sont|dit|disent|mesure|mesurent|tranche|tranchent|publie|ouvrent|fournit)/i.test(t)) {
    const soft = t.charAt(0).toLocaleLowerCase("fr") + t.slice(1);
    return `Que faudrait-il mesurer encore, sachant que ${soft} — pour que le débat sur « ${title} » avance au-delà du poncif ?`;
  }

  return `Sur « ${title} », une fois les séries lues : ${t.charAt(0).toLocaleLowerCase("fr")}${t.slice(1)} — qu'est-ce qui reste alors réellement à trancher ?`;
}

function nearDup(a: string, b: string): boolean {
  const norm = (s: string) => s.toLocaleLowerCase("fr").replace(/[^a-z0-9àâäéèêëïîôùûüç ]/gi, "").slice(0, 80);
  return norm(a) === norm(b) || norm(a).includes(norm(b).slice(0, 50)) || norm(b).includes(norm(a).slice(0, 50));
}

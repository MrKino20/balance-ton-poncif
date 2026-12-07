import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE = {
  name: "Balance ton poncif",
  short: "BTP",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://detruistonponcif.fr",
  tagline: "Balance le poncif. La source en face.",
  description:
    "Les phrases trop catégoriques, confrontées aux séries officielles. Chiffres, périmètre, deux lectures. Pas de tribune.",
  locale: "fr_FR",
} as const;

export function absoluteUrl(path = "/") {
  const base = SITE.url.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

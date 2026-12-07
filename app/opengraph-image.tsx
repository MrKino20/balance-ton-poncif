import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { SITE } from "@/lib/utils";

export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOg({
    kicker: SITE.name,
    title: SITE.tagline,
    footer: "Séries officielles · pas de tribune",
  });
}

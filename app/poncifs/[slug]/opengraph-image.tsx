import { getPoncif } from "@/lib/poncifs";
import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { verdictDisplayLabel } from "@/lib/types";
import { SITE } from "@/lib/utils";

export const alt = `Dossier — ${SITE.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const poncif = getPoncif(slug);
  return renderOg({
    kicker: poncif ? verdictDisplayLabel(poncif.verdict) : "Dossier",
    title: poncif ? `« ${poncif.title} »` : "Dossier introuvable",
    footer: `${SITE.name} · sources primaires`,
  });
}

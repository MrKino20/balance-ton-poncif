import type { MetadataRoute } from "next";
import { getLatestPoncifs, getPoncifs } from "@/lib/poncifs";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestReviewed = getLatestPoncifs(1)[0]?.reviewed ?? "2026-11-08";
  const lastModified = new Date(`${latestReviewed}T12:00:00.000Z`);
  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/poncifs"), lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/methode"), lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/signaler"), lastModified, changeFrequency: "yearly", priority: 0.3 },
    ...getPoncifs().map((item) => ({
      url: absoluteUrl(`/poncifs/${item.slug}`),
      lastModified: new Date(`${item.reviewed}T12:00:00.000Z`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

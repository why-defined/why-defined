import type { MetadataRoute } from "next";
import { definitions } from "@/lib/definitions";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.siteUrl,
      lastModified: new Date("2026-07-28"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.siteUrl}/contribute`,
      lastModified: new Date("2026-07-28"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  return [
    ...staticRoutes,
    ...definitions.map((definition) => ({
      url: `${siteConfig.siteUrl}/definitions/${definition.slug}`,
      lastModified: new Date(definition.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

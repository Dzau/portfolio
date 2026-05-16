import type { MetadataRoute } from "next";
import { getCaseStudies } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const caseStudies = getCaseStudies().map((p) => ({
    url: `${site.url}/projects/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: site.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${site.url}/archive`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    ...caseStudies,
  ];
}

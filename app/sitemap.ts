export const dynamic = "force-static";
// Regenerate hourly, in step with the project pages, so projects published in Supabase are listed.
export const revalidate = 3600;

import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { getPortfolioProjects, staticProjectSlugs } from "@/lib/projects-source";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/about", "/services", "/projects", "/faqs", "/support", "/contact", "/privacy-policy", "/terms"];

  // Every project with a detail page: published Supabase projects (when configured) plus the static
  // projects, which always render as a fallback. Live websites open externally and have no detail page.
  const published = (await getPortfolioProjects()).filter((p) => !p.externalUrl);
  const updated = new Map(published.map((p) => [p.id, p.updatedAt] as const));
  const projectSlugs = [...new Set([...published.map((p) => p.id), ...staticProjectSlugs()])];

  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...projectSlugs.map((slug) => {
      const lastModified = updated.get(slug); // only a genuine date from Supabase `updated_at`
      return {
        url: `${site.url}/projects/${slug}`,
        ...(lastModified ? { lastModified: new Date(lastModified) } : {}),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      };
    }),
  ];
}

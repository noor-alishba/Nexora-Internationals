export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { allProjects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/projects", "/faqs", "/support", "/contact", "/privacy-policy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...allProjects.map((p) => ({ url: `${site.url}/projects/${p.id}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}

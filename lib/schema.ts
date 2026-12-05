/**
 * Structured data (JSON-LD) for search engines and AI assistants.
 *
 * Built only from information already published on the site (data/site.ts,
 * data/services.ts, project data). Nothing here invents an address, founding
 * date, social profile or registration detail: optional fields appear only
 * when they are filled in data/site.ts.
 */
import { site } from "@/data/site";
import { services, type Service } from "@/data/services";
import type { Project } from "@/data/projects";

export const ORG_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;

/** Absolute URL for a site path ("" or "/about"). Encodes spaces in local asset paths. */
export const absoluteUrl = (path: string) => (path && path !== "/" ? new URL(path, `${site.url}/`).href : site.url);

const socialProfiles = () => Object.values(site.socials).filter(Boolean);

/** Organization + WebSite — rendered once, on every page, from the root layout. */
export function siteGraph() {
  const sameAs = socialProfiles();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: site.name,
        alternateName: site.alternateNames,
        url: site.url,
        logo: {
          "@type": "ImageObject",
          url: `${site.url}/images/nexora-logo-full.png`,
        },
        description: site.description,
        email: site.contact.email,
        telephone: site.contact.phoneHref,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: site.contact.supportEmail,
          telephone: site.contact.phoneHref,
          availableLanguage: ["English"],
        },
        knowsAbout: services.map((s) => s.title),
        ...(sameAs.length ? { sameAs } : {}),
        ...(site.contact.address ? { address: site.contact.address } : {}),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: site.name,
        alternateName: site.alternateNames,
        url: site.url,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

/** BreadcrumbList that mirrors the visible breadcrumb (Home + crumbs). */
export function breadcrumbSchema(crumbs: { href: string; label: string }[]) {
  const items = [{ href: "", label: "Home" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href),
    })),
  };
}

/** Service page: the service, its listed capabilities, provided by the organization. */
export function serviceSchema(s: Service) {
  const url = absoluteUrl(`/services/${s.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: s.title,
    serviceType: s.title,
    description: s.intro,
    url,
    provider: { "@id": ORG_ID, "@type": "Organization", name: site.name, url: site.url },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${s.title} capabilities`,
      itemListElement: s.capabilities.map((c) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: c.title, description: c.text },
      })),
    },
  };
}

/**
 * Project detail page.
 * • Open-source projects → SoftwareSourceCode (with the GitHub repository).
 * • Client design work → CreativeWork (with the cover image).
 */
export function projectSchema(p: Project) {
  const url = absoluteUrl(`/projects/${p.id}`);
  const image = p.cover?.src ?? p.images?.[0]?.src;
  const base = {
    "@context": "https://schema.org",
    "@id": `${url}#work`,
    name: p.title,
    headline: p.title,
    description: p.description || p.summary,
    abstract: p.summary || undefined,
    url,
    genre: p.category,
    keywords: p.tech.length ? p.tech.join(", ") : undefined,
    creator: { "@id": ORG_ID, "@type": "Organization", name: site.name, url: site.url },
    ...(image ? { image: absoluteUrl(image) } : {}),
    ...(p.updatedAt ? { dateModified: p.updatedAt } : {}),
  };
  if (p.kind === "github" && p.repoUrl) {
    return { ...base, "@type": "SoftwareSourceCode", codeRepository: p.repoUrl };
  }
  return { ...base, "@type": "CreativeWork" };
}

/** Serialise JSON-LD safely for a <script> tag (escapes "<" so content can't close the tag). */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

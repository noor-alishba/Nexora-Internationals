/**
 * ─────────────────────────────────────────────────────────────
 *  NEXORA INTERNATIONALS — CENTRAL SITE CONFIGURATION
 *  Change contact details, socials and company info HERE ONLY.
 *  Every page, the footer, the contact page and the structured
 *  data (SEO) read from this file.
 * ─────────────────────────────────────────────────────────────
 */

export const site: {
  name: string; shortName: string; domain: string; url: string; tagline: string; description: string;
  contact: { email: string; supportEmail: string; phone: string; phoneHref: string; whatsapp: string; whatsappUrl: string; address: string };
  socials: Record<"linkedin" | "x" | "instagram" | "facebook" | "github", string>;
  foundedNote: string;
} = {
  name: "Nexora Internationals",
  shortName: "Nexora",
  /** Set NEXT_PUBLIC_SITE_URL in Vercel to your real domain (e.g. https://www.yourdomain.com). */
  domain: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.nexora-internationals.com").replace(/^https?:\/\//, "").replace(/\/$/, ""),
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.nexora-internationals.com").replace(/\/$/, ""),
  tagline: "The Next Era of Growth & Innovation",
  description:
    "Nexora Internationals builds AI solutions, intelligent automation, custom software and high-performance websites that help businesses work faster and grow with confidence.",

  /**
   * OFFICIAL CONTACT DETAILS.
   * One email and one phone / WhatsApp number are used everywhere
   * (header, footer, contact page, support page, CTA band, SEO data).
   */
  contact: {
    email: "Nexora.internationals@gmail.com",
    supportEmail: "Nexora.internationals@gmail.com",
    phone: "03206476075",
    phoneHref: "+923206476075",
    whatsapp: "03206476075", // shown on the site; the link below is used for clicks
    whatsappUrl: "https://wa.me/923206476075",
    address: "", // leave empty to hide
  },

  /** Leave a URL empty ("") to hide that icon everywhere. */
  socials: {
    linkedin: "",
    x: "",
    instagram: "",
    facebook: "",
    github: "",
  },

  foundedNote: "", // optional, e.g. "Founded 2026"
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
] as const;

export const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
] as const;

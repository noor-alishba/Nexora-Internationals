import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { legalLinks, navLinks, site } from "@/data/site";
import { services } from "@/data/services";
import SocialIcons from "@/components/ui/SocialIcons";
import { WhatsAppBadge } from "@/components/ui/WhatsAppIcon";
import Marquee from "@/components/ui/Marquee";
import { Star } from "@/components/ui/Star";
import { portfolioProjects } from "@/data/projects";

/** Ticker: project names only — the part of each title before " — " (no services, no personal names), each once. */
const projectNames = Array.from(new Set(portfolioProjects.map((p) => p.title.split(" — ")[0].trim())));

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-50" />

      <div className="relative border-b border-white/10 bg-red py-5">
        <Marquee duration={projectNames.length * 3.6}>
          {projectNames.map((t) => (
            <span key={t} className="flex items-center gap-8 px-8 font-display text-2xl font-bold uppercase tracking-tight md:text-3xl">
              {t} <Star className="h-5 w-5 text-white" />
            </span>
          ))}
        </Marquee>
      </div>

      <div className="container-site relative grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Image src="/images/nexora-logo-full-white.png" alt={site.name} width={900} height={274} className="h-auto w-64" />
          <p className="mt-6 max-w-sm leading-relaxed text-white/65">{site.description}</p>
          <SocialIcons className="mt-7" />
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="mb-5 font-mono text-[11px] uppercase tracking-[0.22em] text-red-300">Company</h2>
          <ul className="space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="link-underline text-white/75 hover:text-white">{l.label}</Link></li>
            ))}
            <li><Link href="/support" className="link-underline text-white/75 hover:text-white">Support</Link></li>
          </ul>
        </nav>

        <nav aria-label="Services" className="lg:col-span-3">
          <h2 className="mb-5 font-mono text-[11px] uppercase tracking-[0.22em] text-red-300">Services</h2>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className="link-underline text-white/75 hover:text-white">{s.title}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="mb-5 font-mono text-[11px] uppercase tracking-[0.22em] text-red-300">Contact</h2>
          <ul className="space-y-4 text-white/80">
            <li><a href={`mailto:${site.contact.email}`} className="flex items-start gap-3 break-all hover:text-white"><Mail className="mt-0.5 h-4 w-4 text-red" />{site.contact.email}</a></li>
            <li><a href={`tel:${site.contact.phoneHref}`} className="flex items-start gap-3 hover:text-white"><Phone className="mt-0.5 h-4 w-4 text-red" />{site.contact.phone}</a></li>
            <li>
              <a href={site.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={`Chat on WhatsApp: ${site.contact.whatsapp}`} className="group flex items-center gap-3 hover:text-white">
                <WhatsAppBadge className="h-7 w-7 transition-opacity duration-300 group-hover:opacity-90" />
                <span>WhatsApp · {site.contact.whatsapp}</span>
              </a>
            </li>
            {site.contact.address && <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-red" />{site.contact.address}</li>}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-7 text-sm text-white/50 md:flex-row">
          <p>© {year} {site.name}. All rights reserved.</p>
          <ul className="flex gap-6">
            {legalLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

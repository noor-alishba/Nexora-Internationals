import { Suspense } from "react";
import { Mail, Phone, MapPin, LifeBuoy } from "lucide-react";
import { WhatsAppIcon, WHATSAPP_GREEN } from "@/components/ui/WhatsAppIcon";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import Reveal from "@/components/animations/Reveal";
import Accordion from "@/components/ui/Accordion";
import SocialIcons from "@/components/ui/SocialIcons";
import { site } from "@/data/site";
import { faqs } from "@/data/faqs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us",
  description: "Contact Nexora Internationals about AI solutions, automation, software or web development. Send a message and our team will reply promptly.",
  path: "/contact",
});

export default function ContactPage() {
  const cards = [
    { icon: Mail, label: "Email us", value: site.contact.email, href: `mailto:${site.contact.email}`, color: "" },
    { icon: Phone, label: "Call us", value: site.contact.phone, href: `tel:${site.contact.phoneHref}`, color: "" },
    ...(site.contact.whatsappUrl ? [{ icon: WhatsAppIcon, label: "WhatsApp — tap to chat", value: site.contact.whatsapp, href: site.contact.whatsappUrl, color: WHATSAPP_GREEN }] : []),
    ...(site.contact.address ? [{ icon: MapPin, label: "Location", value: site.contact.address, href: "", color: "" }] : []),
  ];

  return (
    <>
      <PageHero eyebrow="Contact Us" crumbs={[{ href: "/contact", label: "Contact" }]} title="Let's start a *conversation*." intro="Tell us about your project, idea or challenge. We'll review it and reply with clear next steps." />

      <section className="section noise relative overflow-hidden bg-navy-900 text-white">
        <div aria-hidden className="bg-circuit absolute inset-0 opacity-60" />
        <div className="container-site relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Reveal>
              <h2 className="text-display-md">Talk to the Nexora team.</h2>
              <p className="mt-5 max-w-md leading-relaxed text-white/70">Whether you need an AI assistant, an automated workflow, a custom application or a new website — we're ready to help.</p>
            </Reveal>
            <ul className="mt-10 space-y-3">
              {cards.map(({ icon: Icon, label, value, href, color }, i) => {
                const inner = (
                  <>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-red text-white transition-transform duration-300 group-hover:scale-105" style={color ? { backgroundColor: color } : undefined}><Icon className={color ? "h-6 w-6" : "h-5 w-5"} /></span>
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">{label}</span>
                      <span className="mt-1 block break-all text-lg font-medium">{value}</span>
                    </span>
                  </>
                );
                return (
                  <Reveal as="li" key={label} delay={i * 0.06}>
                    {href ? (
                      <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} data-sound-hover className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-red hover:bg-white/[0.07]">{inner}</a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">{inner}</div>
                    )}
                  </Reveal>
                );
              })}
            </ul>
            <SocialIcons className="mt-8" />
            <Reveal delay={0.2}>
              <Link href="/support" className="mt-8 inline-flex items-center gap-2 text-white/70 hover:text-white"><LifeBuoy className="h-4 w-4 text-red" /> Existing client? Visit Support</Link>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="relative rounded-[28px] border border-white/10 bg-navy-950 p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,.7)] md:p-10">
              <div aria-hidden className="absolute -top-px left-10 right-10 flex h-[3px]">
                <span className="flex-[3] bg-red" /><span className="flex-1 bg-white" /><span className="flex-[2] bg-blue-500" />
              </div>
              <h2 className="text-2xl tracking-tight md:text-3xl">Send us a message</h2>
              <p className="mb-8 mt-2 text-white/60">Share a few details and we will get back to you as soon as possible.</p>
              <Suspense fallback={<div className="h-[520px]" />}>
                <ContactForm />
              </Suspense>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-site grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <h2 className="text-display-md text-navy-900">Before you write.</h2>
          </div>
          <Accordion items={[faqs[12], faqs[11], faqs[13], faqs[2]]} />
        </div>
      </section>
    </>
  );
}

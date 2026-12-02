import { LifeBuoy, Mail, Bug, Wrench, ClipboardList, Phone } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import TiltCard from "@/components/cards/TiltCard";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";
import { site } from "@/data/site";
import { WhatsAppBadge } from "@/components/ui/WhatsAppIcon";
import { faqs } from "@/data/faqs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Support",
  description: "Technical support for Nexora Internationals clients — how to report an issue, what to include, and how to reach our team.",
  path: "/support",
});

const types = [
  { icon: Bug, title: "Report an issue", text: "Something not working as expected? Tell us what happened and we'll investigate." },
  { icon: Wrench, title: "Maintenance & updates", text: "Content changes, dependency updates, improvements and new features." },
  { icon: LifeBuoy, title: "General help", text: "Questions about using a system, workflow or website we delivered." },
];

const checklist = [
  "Your name, company and the project or system affected",
  "What happened and what you expected to happen",
  "When it started and whether it happens every time",
  "Screenshots, error messages or links if available",
  "How urgent it is for your business",
];

export default function SupportPage() {
  return (
    <>
      <PageHero eyebrow="Technical Support" crumbs={[{ href: "/support", label: "Support" }]} title="Help when you *need* it." intro="Support and maintenance for the websites, software, automations and AI systems we deliver." />

      <section className="section bg-paper">
        <div className="container-site">
          <SectionHeading eyebrow="How We Can Help" title="Support *options*." className="mb-14" />
          <div className="grid gap-5 md:grid-cols-3">
            {types.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <TiltCard className={i === 1 ? "h-full rounded-3xl bg-red p-8 text-white" : "h-full rounded-3xl bg-navy-900 p-8 text-white"}>
                  <Icon className={i === 1 ? "h-10 w-10 text-white" : "h-10 w-10 text-red"} strokeWidth={1.6} />
                  <h3 className="mt-8 text-2xl tracking-tight">{title}</h3>
                  <p className="mt-3 text-white/75">{text}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Submitting a Request" title="What to *include*." intro="The more detail you share, the faster we can resolve your request." />
            <ul className="mt-10 space-y-3">
              {checklist.map((c, i) => (
                <Reveal as="li" key={c} delay={i * 0.05} className="flex items-start gap-4 rounded-2xl border border-navy-900/10 bg-paper p-4">
                  <ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-red" />
                  <span className="text-navy-900/80">{c}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={0.1}>
            <div className="noise relative h-full overflow-hidden rounded-[28px] bg-navy-950 p-10 text-white">
              <div aria-hidden className="bg-grid-dark absolute inset-0" />
              <div className="relative">
                <h2 className="text-display-sm">Reach the support team</h2>
                <ul className="mt-8 space-y-4 text-lg">
                  <li><a className="flex items-center gap-3 hover:text-red-300" href={`mailto:${site.contact.supportEmail}`} style={{ overflowWrap: "anywhere" }}><Mail className="h-5 w-5 text-red" />{site.contact.supportEmail}</a></li>
                  <li><a className="flex items-center gap-3 hover:text-red-300" href={site.contact.whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsAppBadge className="h-7 w-7" />WhatsApp · {site.contact.whatsapp}</a></li>
                  <li><a className="flex items-center gap-3 hover:text-red-300" href={`tel:${site.contact.phoneHref}`}><Phone className="h-5 w-5 text-red" />{site.contact.phone}</a></li>
                </ul>
                <div className="mt-10"><Button href="/contact?service=Technical%20Support" sound="cta">Open a Support Request</Button></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-site grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <SectionHeading eyebrow="Support FAQs" title="Quick *answers*." />
          <Accordion items={faqs.filter((f) => f.category === "Support" || f.category === "Working Together")} />
        </div>
      </section>
    </>
  );
}

import PageHero from "@/components/sections/PageHero";
import ServiceCard from "@/components/cards/ServiceCard";
import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProcessSection from "@/components/sections/ProcessSection";
import TechStack from "@/components/sections/TechStack";
import CtaBand from "@/components/sections/CtaBand";
import { services } from "@/data/services";
import { Check } from "lucide-react";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services",
  description: "AI development, intelligent automation, software and web development, IT solutions, business process automation and digital transformation from Nexora Internationals.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        crumbs={[{ href: "/services", label: "Services" }]}
        title="Everything you need to *build,* *automate* and scale."
        intro="Eight connected services delivered by one accountable team — so your AI, automation, software and website work together from day one."
      />

      <section className="section bg-paper">
        <div className="container-site">
          <h2 className="sr-only">Our services</h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.08} className={i === 0 || i === 1 ? "lg:col-span-3" : "lg:col-span-2"}>
                <ServiceCard service={s} index={i} large={i < 2} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* detailed rundown */}
      <section className="section bg-white">
        <div className="container-site">
          <SectionHeading eyebrow="Capabilities" title="What each service *includes*." className="mb-16" />
          <div className="divide-y divide-navy-900/10 border-y border-navy-900/10">
            {services.map((s, i) => (
              <Reveal key={s.slug}>
                <article id={s.slug} className="grid gap-8 py-12 lg:grid-cols-[0.15fr_0.8fr_1fr]">
                  <span className="font-mono text-sm text-red">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-display-sm text-navy-900">{s.title}</h3>
                    <p className="mt-4 leading-relaxed text-navy-900/65">{s.intro}</p>
                    <a href={`/services/${s.slug}`} className="link-underline mt-5 inline-block font-display font-semibold text-red">Service details →</a>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-blue-600">Capabilities</p>
                      <ul className="space-y-2">{s.capabilities.map((c) => <li key={c.title} className="flex gap-2 text-navy-900/80"><Check className="mt-1 h-4 w-4 shrink-0 text-red" />{c.title}</li>)}</ul>
                    </div>
                    <div>
                      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-blue-600">Business benefits</p>
                      <ul className="space-y-2">{s.benefits.map((b) => <li key={b} className="flex gap-2 text-navy-900/80"><Check className="mt-1 h-4 w-4 shrink-0 text-blue-600" />{b}</li>)}</ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection dark />
      <TechStack />
      <CtaBand title="Not sure which service *fits*?" text="Describe your challenge and we'll recommend the right combination — no obligation." />
    </>
  );
}

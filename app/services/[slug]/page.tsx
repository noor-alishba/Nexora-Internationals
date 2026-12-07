import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import ServiceVisual from "@/components/cards/ServiceVisual";
import TiltCard from "@/components/cards/TiltCard";
import CtaBand from "@/components/sections/CtaBand";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";
import ProjectMedia from "@/components/cards/ProjectMedia";
import { getService, services } from "@/data/services";
import type { Project } from "@/data/projects";
import { getProjectBySlug } from "@/lib/projects-source";
import { faqs } from "@/data/faqs";
import { pageMeta } from "@/lib/seo";
import { jsonLd, serviceSchema } from "@/lib/schema";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.title, description: s.intro, path: `/services/${s.slug}` });
}

const faqMap: Record<string, string[]> = {
  "ai-solutions": ["AI Solutions"],
  "intelligent-automation": ["Automation"],
  "business-process-automation": ["Automation"],
  "software-development": ["Web & Software"],
  "web-development": ["Web & Software"],
  "custom-technology-solutions": ["Working Together"],
  "it-solutions": ["Support"],
  "digital-transformation": ["Working Together"],
};

export default async function ServiceDetail({ params }: Params) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const idx = services.findIndex((x) => x.slug === s.slug);
  const related = [1, 2, 3].map((k) => services[(idx + k) % services.length]);
  const relatedFaqs = faqs.filter((f) => faqMap[s.slug]?.includes(f.category)).slice(0, 4);
  const relatedProjects = (await Promise.all((s.relatedProjects ?? []).map((slug) => getProjectBySlug(slug)))).filter((p): p is Project => Boolean(p));

  return (
    <>
      <PageHero eyebrow={`Service ${String(idx + 1).padStart(2, "0")}`} crumbs={[{ href: "/services", label: "Services" }, { href: `/services/${s.slug}`, label: s.title }]} title={s.title} intro={s.intro} />

      <section className="section bg-white">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Overview" title="Built around *your* outcome." />
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-navy-900/70">{s.description.map((d) => <p key={d}>{d}</p>)}</div>
              <ul className="mt-8 flex flex-wrap gap-2">{s.tags.map((t) => <li key={t} className="chip border-navy-900/15 text-navy-900/75">{t}</li>)}</ul>
              <div className="mt-10"><Button href={`/contact?service=${encodeURIComponent(s.title)}`} sound="cta">Discuss This Service</Button></div>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className="noise relative overflow-hidden rounded-[28px] bg-navy-950 p-10">
              <div aria-hidden className="bg-grid-dark absolute inset-0" />
              <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-red/30 blur-[90px]" />
              <ServiceVisual type={s.visual} className="relative mx-auto h-auto w-full max-w-md" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section noise overflow-hidden bg-navy-950 text-white">
        <div aria-hidden className="bg-circuit absolute inset-0 opacity-70" />
        <div className="container-site relative">
          <SectionHeading dark eyebrow="Capabilities" title="What we *deliver*." className="mb-14" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {s.capabilities.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 0.08}>
                <TiltCard className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                  <span className="font-mono text-sm text-red">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 text-xl tracking-tight">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/65">{c.text}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Business Benefits" title="Why it *matters*." />
            <ul className="mt-10 space-y-4">
              {s.benefits.map((b, i) => (
                <Reveal as="li" key={b} delay={i * 0.06} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-red text-white"><Check className="h-4 w-4" /></span>
                  <span className="pt-1 text-lg text-navy-900">{b}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Our Approach" title="How we *deliver* it." />
            <ol className="mt-10 grid gap-3">
              {s.approach.map((a, i) => (
                <Reveal as="li" key={a} delay={i * 0.06} className="flex items-center gap-5 rounded-2xl border border-navy-900/10 bg-white p-5">
                  <span className="font-display text-3xl font-bold text-blue-600">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg font-medium text-navy-900">{a}</span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {relatedFaqs.length > 0 && (
        <section className="section bg-white">
          <div className="container-site grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <SectionHeading eyebrow="FAQs" title="Common *questions*." />
            <Accordion items={relatedFaqs} />
          </div>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section className="section noise overflow-hidden bg-navy-950 text-white">
          <div aria-hidden className="bg-grid-dark absolute inset-0" />
          <div className="container-site relative">
            <SectionHeading dark eyebrow="Related Projects" title="See it in *practice*." className="mb-12" />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 0.08}>
                  <Link href={`/projects/${p.id}`} data-sound-hover className="group block overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition-colors hover:border-red">
                    <span className="relative block aspect-[480/310] overflow-hidden">
                      <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]">
                        <ProjectMedia project={p} sizes="(min-width: 1024px) 400px, (min-width: 768px) 46vw, 92vw" />
                      </span>
                    </span>
                    <span className="flex items-center justify-between gap-4 p-6">
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-blue-300">{p.category}</span>
                        <span className="mt-2 block font-display text-lg font-semibold tracking-tight text-white">{p.title}</span>
                      </span>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-red text-white transition-transform group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section bg-paper">
        <div className="container-site">
          <SectionHeading eyebrow="Related Services" title="Often paired *with* this." className="mb-12" />
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/services/${r.slug}`} data-sound-hover className="group flex items-center justify-between gap-4 rounded-3xl border border-navy-900/10 bg-white p-7 transition-colors hover:border-red hover:bg-navy-900">
                <span className="font-display text-xl font-semibold tracking-tight text-navy-900 transition-colors group-hover:text-white">{r.title}</span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-red text-white transition-transform group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`Ready to start your ${s.title.split(" ").map((w) => `*${w}*`).join(" ")} project?`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceSchema(s))} />
    </>
  );
}

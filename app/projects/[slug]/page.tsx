import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ExternalLink, FileCode2, Images, MapPin, PenTool } from "lucide-react";
import { GithubIcon as Github } from "@/components/ui/GithubIcon";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import ImageReveal from "@/components/animations/ImageReveal";
import CtaBand from "@/components/sections/CtaBand";
import ProjectMedia, { isScreenshot } from "@/components/cards/ProjectMedia";
import ProjectVisual from "@/components/cards/ProjectVisual";
import FlipCard from "@/components/gallery/FlipCard";
import ProjectGallery from "@/components/gallery/ProjectGallery";
import { getPortfolioProjects, getProjectBySlug, staticProjectSlugs } from "@/lib/projects-source";
import { services } from "@/data/services";
import { pageMeta } from "@/lib/seo";
import { jsonLd, projectSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";

export const revalidate = 3600;

export function generateStaticParams() {
  return staticProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProjectBySlug(slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.summary, path: `/projects/${p.id}` });
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProjectBySlug(slug);
  if (!p) notFound();

  // live websites open externally and have no detail page, so prev / next skips them
  const list = (await getPortfolioProjects()).filter((x) => !x.externalUrl);
  const idx = list.findIndex((x) => x.id === p.id);
  const prev = idx >= 0 ? list[(idx - 1 + list.length) % list.length] : undefined;
  const next = idx >= 0 ? list[(idx + 1) % list.length] : undefined;
  const isClient = p.kind === "client";
  // services whose published work this project demonstrates (mapping lives in data/services.ts)
  const relatedServices = services.filter((s) => s.relatedProjects?.includes(p.id));

  return (
    <>
      <PageHero
        eyebrow={p.category}
        crumbs={[{ href: "/projects", label: "Projects" }, { href: `/projects/${p.id}`, label: p.title }]}
        title={p.title}
        intro={p.summary}
        titleClassName="text-display-lg"
      />

      {/* overview */}
      <section className="section bg-paper">
        <div className="container-site grid gap-14 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <ImageReveal className="relative mb-12 aspect-[16/10] overflow-hidden rounded-[26px] shadow-[0_40px_80px_-40px_rgba(7,20,51,.6)] ring-1 ring-navy-900/10">
              <ProjectMedia project={p} priority sizes="(min-width: 1024px) 760px, 92vw" />
            </ImageReveal>
            <Reveal>
              <h2 className="font-display text-2xl font-bold tracking-tight text-navy-900">Overview</h2>
              <p className="mt-5 text-lg leading-relaxed text-navy-900/80">{p.description}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-navy-900">{isClient ? "What was designed" : "Key features"}</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-[15px] text-navy-900/80"><Check className="mt-0.5 h-4 w-4 shrink-0 text-red" />{f}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <aside className="noise relative overflow-hidden rounded-[28px] bg-navy-950 p-8 text-white lg:sticky lg:top-28">
              <div aria-hidden className="bg-grid-dark absolute inset-0" />
              <div className="relative">
                <dl className="space-y-5">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">Project type</dt>
                    <dd className="mt-1 flex items-center gap-2 font-medium">
                      {isClient ? <><PenTool className="h-4 w-4 text-red" /> Client project · {p.service ?? "UI/UX Design"}</> : <><Github className="h-4 w-4" /> Open-source GitHub project</>}
                    </dd>
                  </div>
                  {relatedServices.length > 0 && (
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">{relatedServices.length > 1 ? "Related services" : "Related service"}</dt>
                      <dd className="mt-1">
                        <ul className="space-y-1">
                          {relatedServices.map((s) => (
                            <li key={s.slug}>
                              <Link href={`/services/${s.slug}`} className="link-underline font-medium text-white transition-colors hover:text-red-300">{s.title}</Link>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  )}
                  {p.client && (
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">Client</dt>
                      <dd className="mt-1 font-medium">{p.client}</dd>
                    </div>
                  )}
                  {p.location && (
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">Market</dt>
                      <dd className="mt-1 flex items-center gap-2 font-medium"><MapPin className="h-4 w-4 text-red" />{p.location}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">Category</dt>
                    <dd className="mt-1 font-medium">{p.category}</dd>
                  </div>
                  {p.images?.length ? (
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">Gallery</dt>
                      <dd className="mt-1 flex items-center gap-2 font-medium"><Images className="h-4 w-4 text-red" />{p.images.length} images</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">{isClient ? "Skills & tools" : "Technology"}</dt>
                    <dd className="mt-3">
                      <ul className="flex flex-wrap gap-1.5">
                        {p.tech.map((t) => <li key={t} className="chip border-white/15 text-white/80">{t}</li>)}
                      </ul>
                    </dd>
                  </div>
                </dl>
                <div className="mt-8 flex flex-col gap-3">
                  {isClient && (
                    <a href="#gallery" className="inline-flex items-center justify-center gap-2 rounded-full bg-red px-5 py-3 font-display text-sm font-semibold text-white transition hover:bg-red-700">
                      <Images className="h-4 w-4" /> Explore the gallery
                    </a>
                  )}
                  {p.repoUrl && (
                    <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" data-sound="cta" className="inline-flex items-center justify-center gap-2 rounded-full bg-red px-5 py-3 font-display text-sm font-semibold text-white transition hover:bg-red-700">
                      <Github className="h-4 w-4" /> GitHub Repository
                    </a>
                  )}
                  {p.sourceUrl && (
                    <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 font-display text-sm font-semibold transition hover:bg-white/10">
                      <FileCode2 className="h-4 w-4" /> View Source File
                    </a>
                  )}
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 font-display text-sm font-semibold transition hover:bg-white/10">
                      <ExternalLink className="h-4 w-4" /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* gallery */}
      <section id="gallery" className="section noise scroll-mt-20 overflow-hidden bg-navy-950 text-white">
        <div aria-hidden className="bg-grid-dark absolute inset-0" />
        <div className="container-site relative">
          {isClient && p.images?.length ? (
            <>
              <SectionHeading
                dark
                eyebrow="Project Gallery"
                title={`${p.images.length} ${p.images.length === 1 ? "design" : "designs"}, *flipped* open.`}
                intro={isScreenshot(p) ? "Hover a card on desktop — or tap it on mobile — to flip it. Open any page to scroll the full-length design." : "Hover a card on desktop — or tap it on mobile — to flip it. Open any design to view it full size."}
                className="mb-16"
              />
              <ProjectGallery images={p.images} title={p.title} client={p.client} location={p.location} tools={p.tech} position={isScreenshot(p) ? "top" : "center"} />
            </>
          ) : (
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <SectionHeading dark eyebrow="How It Works" title="From input to *outcome*." intro="Hover — or tap — the card to flip between the illustration and the pipeline behind it." />
              <Reveal delay={0.1}>
                <FlipCard
                  className="aspect-[480/310] w-full"
                  label={`${p.title} pipeline`}
                  front={<ProjectVisual project={p} />}
                  back={
                    <div className="relative flex h-full flex-col justify-center p-7">
                      <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-60" />
                      <div className="relative">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-red-300">Pipeline</p>
                        <ol className="mt-4 flex flex-wrap items-center gap-1.5">
                          {p.pipeline.map((step, k) => (
                            <li key={step} className="flex items-center gap-1.5">
                              <span className={cn("rounded-full px-3 py-1 font-mono text-[11px]", k === p.pipeline.length - 1 ? "bg-red text-white" : "bg-white/10 text-white")}>{step}</span>
                              {k < p.pipeline.length - 1 && <span aria-hidden className="text-red">→</span>}
                            </li>
                          ))}
                        </ol>
                        <ul className="mt-6 flex flex-wrap gap-1.5">
                          {p.tech.map((t) => <li key={t} className="chip border-white/15 text-white/75">{t}</li>)}
                        </ul>
                      </div>
                    </div>
                  }
                />
              </Reveal>
            </div>
          )}
        </div>
      </section>

      {/* previous / next */}
      {prev && next && (
        <nav aria-label="More projects" className="border-t border-navy-900/10 bg-white">
          <div className="container-site grid gap-px sm:grid-cols-2">
            <Link href={`/projects/${prev.id}`} className="group flex items-center gap-4 py-10 pr-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-navy-900/15 text-navy-900 transition-colors group-hover:border-red group-hover:bg-red group-hover:text-white"><ArrowLeft className="h-5 w-5" /></span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-navy-900/50">Previous project</span>
                <span className="block truncate font-display text-xl font-bold text-navy-900">{prev.title}</span>
              </span>
            </Link>
            <Link href={`/projects/${next.id}`} className="group flex items-center justify-end gap-4 py-10 pl-6 text-right">
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-navy-900/50">Next project</span>
                <span className="block truncate font-display text-xl font-bold text-navy-900">{next.title}</span>
              </span>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-red text-white transition group-hover:translate-x-1"><ArrowRight className="h-5 w-5" /></span>
            </Link>
          </div>
        </nav>
      )}

      <CtaBand title="Want something like this *built* for you?" />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(projectSchema(p))} />
    </>
  );
}

import Link from "next/link";
import { GithubIcon as Github } from "@/components/ui/GithubIcon";
import { ArrowUpRight, FileCode2, ExternalLink, Check, Images, MapPin } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import ProjectDeck from "@/components/cards/ProjectDeck";
import ProjectMedia from "@/components/cards/ProjectMedia";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import ImageReveal from "@/components/animations/ImageReveal";
import CtaBand from "@/components/sections/CtaBand";
import { getPortfolioProjects } from "@/lib/projects-source";
import { cn } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Projects",
  description:
    "Projects by Nexora Internationals: website UI/UX, packaging, branding, logo, print and social media design for clients, plus SOC-Aid agentic AI, vulnerability triage, n8n automations and generative-AI tools on GitHub.",
  path: "/projects",
});

export const revalidate = 3600;

export default async function ProjectsPage() {
  const projects = await getPortfolioProjects();

  return (
    <>
      <PageHero
        eyebrow="Projects / Portfolio"
        crumbs={[{ href: "/projects", label: "Projects" }]}
        title="Client design work and open-source code."
        intro="Client work in website UI/UX, packaging, branding, logos, print and social media — alongside open repositories in agentic AI, cybersecurity, generative AI and workflow automation. Open any project for its full gallery or source."
      />

      <section className="section noise overflow-hidden bg-navy-950 text-white" aria-label="Interactive project deck">
        <div aria-hidden className="bg-grid-dark absolute inset-0" />
        <div className="container-site relative">
          <h2 className="sr-only">Interactive project deck</h2>
          <ProjectDeck projects={projects} />
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-site">
          <SectionHeading eyebrow="Project Details" title="Inside each *build*." intro={`All ${projects.length} projects — what each one is, who it was for, and the design or technology behind it.`} className="mb-20" />
          <div className="space-y-24">
            {projects.map((p, i) => {
              const isClient = p.kind === "client";
              const ext = p.externalUrl;
              const detail = ext ?? `/projects/${p.id}`;
              const out = ext ? { target: "_blank", rel: "noopener noreferrer" } : {};
              return (
                <article key={p.id} id={p.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <ImageReveal className={cn(i % 2 && "lg:order-2")}>
                    <div className="group relative overflow-hidden rounded-[26px] shadow-[0_40px_80px_-40px_rgba(7,20,51,.6)] ring-1 ring-navy-900/10">
                      <Link href={detail} {...out} aria-label={ext ? `${p.title} — open website in a new tab` : `${p.title} — view project`} className="relative block aspect-[480/310] transition-transform duration-700 group-hover:scale-[1.03]">
                        <ProjectMedia project={p} sizes="(min-width: 1024px) 640px, 92vw" />
                      </Link>
                      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-navy-950/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur">
                        {ext ? "Live website" : isClient ? `Client · ${p.service ?? "UI/UX Design"}` : "GitHub · Open source"}
                      </span>
                    </div>
                  </ImageReveal>
                  <Reveal delay={0.1}>
                    <div className="flex items-center gap-4">
                      <span className="font-display text-5xl font-bold tracking-tighter text-red">{p.number}</span>
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600">{p.category}</span>
                    </div>
                    <h2 className="mt-5 text-display-md text-navy-900">
                      <Link href={detail} {...out} className="link-underline">{p.title}</Link>
                    </h2>
                    {isClient && (p.client || p.location) && (
                      <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-navy-900/60">
                        {p.client && <span>{p.client}</span>}
                        {p.location && <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-red" />{p.location}</span>}
                      </p>
                    )}
                    {p.description && <p className="mt-5 leading-relaxed text-navy-900/70">{p.description}</p>}

                    {ext ? null : isClient ? (
                      <div className="mt-7">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-navy-900/50">{(p.service ?? "UI/UX Design") === "UI/UX Design" ? "Key pages designed" : "Deliverables"}</p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {p.pipeline.map((page) => <li key={page} className="rounded-full bg-navy-900 px-3 py-1 font-mono text-[11px] text-white">{page}</li>)}
                        </ul>
                      </div>
                    ) : (
                      <div className="mt-7 flex flex-wrap items-center gap-1.5" aria-label="How it works">
                        {p.pipeline.map((step, k) => (
                          <span key={step} className="flex items-center gap-1.5">
                            <span className={cn("rounded-full px-3 py-1 font-mono text-[11px]", k === p.pipeline.length - 1 ? "bg-red text-white" : "bg-navy-900 text-white")}>{step}</span>
                            {k < p.pipeline.length - 1 && <span aria-hidden className="text-red">→</span>}
                          </span>
                        ))}
                      </div>
                    )}

                    {p.features.length > 0 && (
                      <ul className="mt-7 grid gap-2 sm:grid-cols-2">
                        {p.features.map((f) => <li key={f} className="flex gap-2 text-[15px] text-navy-900/80"><Check className="mt-0.5 h-4 w-4 shrink-0 text-red" />{f}</li>)}
                      </ul>
                    )}
                    {p.tech.length > 0 && (
                      <ul className="mt-6 flex flex-wrap gap-2" aria-label={isClient ? "Skills & tools" : "Technologies"}>
                        {p.tech.map((t) => <li key={t} className="chip border-navy-900/15 text-navy-900/75">{t}</li>)}
                      </ul>
                    )}
                    <div className="mt-8 flex flex-wrap gap-3">
                      {ext ? (
                        <a href={ext} target="_blank" rel="noopener noreferrer" data-sound="cta" className="inline-flex items-center gap-2 rounded-full bg-red px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-red-700">
                          <ExternalLink className="h-4 w-4" /> Visit Website
                        </a>
                      ) : isClient ? (
                        <Link href={detail} data-sound="cta" className="group/cta inline-flex items-center gap-2 rounded-full bg-red px-5 py-3 font-display text-sm font-semibold text-white transition hover:bg-red-700">
                          <Images className="h-4 w-4" /> View Project Gallery{p.images?.length ? ` (${p.images.length})` : ""}
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
                        </Link>
                      ) : (
                        <>
                          {p.repoUrl && (
                            <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" data-sound="cta" className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-3 font-display text-sm font-semibold text-white transition hover:bg-red">
                              <Github className="h-4 w-4" /> GitHub Repository
                            </a>
                          )}
                          <Link href={detail} className="inline-flex items-center gap-2 rounded-full border border-navy-900/20 px-5 py-3 font-display text-sm font-semibold text-navy-900 transition hover:border-red hover:text-red">
                            <ArrowUpRight className="h-4 w-4" /> Project Details
                          </Link>
                          {p.sourceUrl && (
                            <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-navy-900/20 px-5 py-3 font-display text-sm font-semibold text-navy-900 transition hover:border-red hover:text-red">
                              <FileCode2 className="h-4 w-4" /> Source File
                            </a>
                          )}
                          {p.liveUrl && (
                            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-navy-900/20 px-5 py-3 font-display text-sm font-semibold text-navy-900">
                              <ExternalLink className="h-4 w-4" /> Live Demo
                            </a>
                          )}
                        </>
                      )}
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand title="Want something like this *built* for you?" />
    </>
  );
}

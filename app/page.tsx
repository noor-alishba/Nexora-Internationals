import Link from "next/link";
import { ArrowUpRight, Bot, Workflow, Code2, Globe2 } from "lucide-react";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/ui/Marquee";
import { Star } from "@/components/ui/Star";
import ScrubText from "@/components/animations/ScrubText";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceStack from "@/components/cards/ServiceStack";
import ProjectDeck from "@/components/cards/ProjectDeck";
import WhyChoose from "@/components/sections/WhyChoose";
import TechStack from "@/components/sections/TechStack";
import Industries from "@/components/sections/Industries";
import ProcessSection from "@/components/sections/ProcessSection";
import Accordion from "@/components/ui/Accordion";
import CtaBand from "@/components/sections/CtaBand";
import Button from "@/components/ui/Button";
import Reveal from "@/components/animations/Reveal";
import SplitReveal from "@/components/animations/SplitReveal";
import { services } from "@/data/services";
import { getHomeProjects } from "@/lib/projects-source";
import { portfolioProjects } from "@/data/projects";
import { faqs } from "@/data/faqs";
import { pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({
    title: "AI, Automation & Software Development",
    description:
      "Nexora Internationals builds AI solutions, intelligent automation, custom software and high-performance websites for businesses ready to grow.",
    path: "",
  }),
  title: { absolute: "Nexora Internationals | AI, Automation & Software Development" },
};

/** Top ticker: client project titles exactly as stored in the project data (incl. the live websites), each once. */
const tickerTitles = Array.from(new Set(portfolioProjects.filter((p) => p.kind === "client").map((p) => p.title)));
/** Same scroll speed as the original 6-item ticker (38s): the duration grows with the length of the text. */
const TICKER_BASE = ["Artificial Intelligence", "Intelligent Automation", "Software Development", "Web Development", "IT Solutions", "Digital Transformation"];
const tickerWidth = (list: string[]) => list.reduce((sum, t) => sum + t.length + 6, 0);
const tickerDuration = Math.round((38 * tickerWidth(tickerTitles)) / tickerWidth(TICKER_BASE));

const solutions = [
  { icon: Bot, title: "Work smarter with AI", text: "Assistants, agents and models that read, analyse and draft — with your team in control." },
  { icon: Workflow, title: "Automate the busywork", text: "Workflows that move, clean and report on your data without copy-paste." },
  { icon: Code2, title: "Software that fits", text: "Custom tools and platforms shaped around how your business really runs." },
  { icon: Globe2, title: "Win online", text: "Fast, persuasive websites that turn visitors into conversations." },
];

export default async function HomePage() {
  const projects = await getHomeProjects();
  return (
    <>
      <Hero />

      {/* client project ticker */}
      <div className="relative z-10 -mt-px border-y border-white/10 bg-red py-5 text-white">
        <Marquee duration={tickerDuration}>
          {tickerTitles.map((t) => (
            <span key={t} className="flex items-center gap-8 px-8 font-display text-xl font-bold uppercase tracking-tight md:text-2xl">
              {t} <Star className="h-4 w-4" />
            </span>
          ))}
        </Marquee>
      </div>

      {/* company introduction — scroll storytelling */}
      <section id="intro" className="section overflow-hidden bg-white">
        <div aria-hidden className="bg-grid-light absolute inset-0" />
        <div className="container-site relative grid gap-14 lg:grid-cols-[0.35fr_1fr]">
          <Reveal>
            <p className="eyebrow text-blue-600">Who We Are</p>
            <div className="mt-8 hidden gap-1.5 lg:flex" aria-hidden>
              <span className="h-28 w-3 rounded-full bg-red" />
              <span className="h-28 w-3 rounded-full bg-navy-900/10" />
              <span className="h-28 w-3 rounded-full bg-blue-600" />
            </div>
          </Reveal>
          <div>
            <ScrubText
              className="font-display text-display-sm font-semibold leading-[1.2] text-navy-900 md:text-[2.6rem]"
              text="Nexora Internationals is a technology company that turns ideas into *working* *systems.* We combine artificial intelligence, automation and modern software engineering to help businesses remove manual work, make sense of their data and present themselves with confidence — built with American standards of quality and delivered to clients worldwide."
            />
            <Reveal delay={0.1}>
              <div className="mt-12 flex flex-wrap gap-4">
                <Button href="/about" variant="navy">More About Us</Button>
                <Button href="/projects" variant="outline-dark">See Our Projects</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* services overview — scroll-stacked cards */}
      <section className="section bg-paper" aria-labelledby="services-heading">
        <div className="container-site">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
            <SectionHeading eyebrow="What We Do" title="Eight services, *one* standard." intro="Every service is delivered by one accountable team, from strategy to support." />
            <Reveal>
              <Button href="/services" variant="outline-dark">All Services</Button>
            </Reveal>
          </div>
          <ServiceStack services={services} />
        </div>
      </section>

      {/* operating statement — plain solid dark red */}
      <section className="relative overflow-hidden bg-red py-24 text-white md:py-36">
        <div className="container-site relative">
          <p className="eyebrow mb-8 text-white">Operating Principle</p>
          <SplitReveal text="Build. *Automate.* Scale." accentClass="text-navy-900" className="text-[clamp(3.5rem,13vw,13rem)] font-bold leading-[0.88] tracking-[-0.05em]" />
          <Reveal delay={0.2}>
            <p className="mt-10 max-w-2xl text-lg text-white/85 md:text-xl">We build the right system, automate what slows you down, and engineer it to scale as you grow.</p>
          </Reveal>
        </div>
      </section>

      {/* selected projects — swapping card deck */}
      <section className="section noise overflow-hidden bg-navy-950 text-white" aria-labelledby="work-heading">
        <div aria-hidden className="bg-grid-dark absolute inset-0" />
        <div className="container-site relative">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
            <SectionHeading dark eyebrow="Selected Work" title="Recent client and open-source work." intro="Client website UI/UX design, plus real repositories in agentic AI, cybersecurity, generative AI and workflow automation." />
            <Reveal><Button href="/projects" variant="outline-light">View All Projects</Button></Reveal>
          </div>
          <ProjectDeck projects={projects} />
        </div>
      </section>

      <WhyChoose />

      {/* business solutions */}
      <section className="section bg-white">
        <div className="container-site">
          <SectionHeading eyebrow="Business Solutions" title="Technology that solves *business* problems." intro="We start with the outcome you need — then choose the technology that gets you there." className="mb-16" />
          <div className="grid gap-px overflow-hidden rounded-3xl border border-navy-900/10 bg-navy-900/10 md:grid-cols-2 lg:grid-cols-4">
            {solutions.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} className="h-full">
                <div data-sound-hover className="group relative h-full bg-white p-8 transition-colors duration-500 hover:bg-navy-900">
                  <Icon className="h-10 w-10 text-red transition-colors duration-500 group-hover:text-white" strokeWidth={1.6} />
                  <h3 className="mt-10 text-2xl tracking-tight text-navy-900 transition-colors group-hover:text-white">{title}</h3>
                  <p className="mt-3 leading-relaxed text-navy-900/65 transition-colors group-hover:text-white/70">{text}</p>
                  <span aria-hidden className="absolute bottom-0 left-0 h-1 w-0 bg-red transition-[width] duration-500 group-hover:w-full" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TechStack />
      <Industries />
      <ProcessSection />

      {/* FAQ preview */}
      <section className="section bg-paper">
        <div className="container-site grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="FAQs" title="Questions, *answered*." intro="Quick answers to what clients ask most. Can't find yours? Just ask us." />
            <Reveal delay={0.1}>
              <Link href="/faqs" className="group mt-10 inline-flex items-center gap-3 font-display font-semibold text-navy-900">
                <span className="link-underline">View all FAQs</span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-red text-white transition-transform group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
              </Link>
            </Reveal>
          </div>
          <Accordion items={[faqs[0], faqs[3], faqs[6], faqs[11], faqs[14]]} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

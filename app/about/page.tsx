import { Target, Telescope, Lightbulb, ShieldCheck, Users, Scale, Rocket, Cpu, RefreshCw } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrubText from "@/components/animations/ScrubText";
import Reveal from "@/components/animations/Reveal";
import TiltCard from "@/components/cards/TiltCard";
import WhyChoose from "@/components/sections/WhyChoose";
import ProcessSection from "@/components/sections/ProcessSection";
import CtaBand from "@/components/sections/CtaBand";
import NetworkCanvas from "@/components/animations/NetworkCanvas";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us",
  description: "Meet Nexora Internationals — an American-inspired technology company building AI, automation, software and web solutions with clarity, security and craft.",
  path: "/about",
});

const values = [
  { icon: ShieldCheck, title: "Integrity", text: "We say what we'll do, do what we say, and are honest about what technology can and can't do." },
  { icon: Lightbulb, title: "Innovation with purpose", text: "New technology earns its place by solving a real problem — never for its own sake." },
  { icon: Users, title: "Human in control", text: "Automation and AI should support people's judgement, not quietly replace it." },
  { icon: Scale, title: "Quality without shortcuts", text: "Clean code, tested logic and documentation are part of every delivery." },
  { icon: RefreshCw, title: "Continuous improvement", text: "We review, measure and refine — our work and our own methods." },
  { icon: Rocket, title: "Client success first", text: "We measure ourselves by the outcomes our clients achieve." },
];

const approach = [
  { k: "Listen first", v: "We understand the business problem before discussing tools." },
  { k: "Start small, prove value", v: "Prototypes and staged delivery reduce risk and show progress early." },
  { k: "Build to last", v: "Maintainable architecture and documentation mean you're never locked in." },
  { k: "Stay accountable", v: "One team owns the outcome from discovery through support." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Nexora"
        crumbs={[{ href: "/about", label: "About" }]}
        title="We engineer the *next* *era* of business technology."
        intro="Nexora Internationals is a technology company focused on AI, intelligent automation, software and web development — helping businesses work faster, smarter and with more confidence."
      />

      {/* who we are */}
      <section className="section overflow-hidden bg-white">
        <div aria-hidden className="bg-grid-light absolute inset-0" />
        <div className="container-site relative grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who We Are" title="A technology partner with an *American* standard." />
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-navy-900/70">
                <p>We started Nexora with a simple belief: powerful technology should be practical, understandable and within reach of every ambitious business — not only the largest enterprises.</p>
                <p>Our team builds across the full modern stack: large-language-model applications and AI agents, n8n and code-based automation, Python and Node.js backends, and fast, polished websites built with Next.js. Our project work spans agentic AI for security operations, vulnerability prioritisation, generative-AI tools and data-cleaning pipelines.</p>
                <p>Inspired by American values of innovation, openness and enterprise, we serve clients internationally with the same commitment to quality.</p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="relative">
            <div className="noise relative h-full min-h-[420px] overflow-hidden rounded-[28px] bg-navy-950">
              <div aria-hidden className="bg-grid-dark absolute inset-0" />
              <NetworkCanvas className="absolute inset-0 h-full w-full" density={0.8} />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <p className="max-w-sm font-display text-3xl font-bold leading-tight tracking-tight text-white">AI, automation and software that work together.</p>
              </div>
              <div aria-hidden className="absolute right-0 top-0 flex h-full w-4 flex-col">
                {Array.from({ length: 13 }).map((_, i) => <span key={i} className={i % 2 ? "flex-1 bg-white" : "flex-1 bg-red"} />)}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* mission & vision */}
      <section className="section bg-paper">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <Reveal>
            <TiltCard className="h-full rounded-[28px] bg-red p-10 text-white md:p-14">
              <div aria-hidden className="absolute inset-0 opacity-[0.1]" style={{ backgroundImage: "repeating-linear-gradient(0deg,#fff 0 18px,transparent 18px 36px)" }} />
              <div className="relative">
                <Target className="h-12 w-12" strokeWidth={1.5} />
                <p className="mt-10 font-mono text-xs uppercase tracking-[0.22em] text-white/75">Our Mission</p>
                <h2 className="mt-4 text-display-sm">To make advanced technology practical, trustworthy and accessible — so every business can automate smarter, decide faster and grow with confidence.</h2>
              </div>
            </TiltCard>
          </Reveal>
          <Reveal delay={0.1}>
            <TiltCard className="h-full rounded-[28px] bg-navy-900 p-10 text-white md:p-14">
              <div aria-hidden className="bg-stars absolute inset-0 opacity-30" />
              <div className="relative">
                <Telescope className="h-12 w-12 text-red" strokeWidth={1.5} />
                <p className="mt-10 font-mono text-xs uppercase tracking-[0.22em] text-blue-300">Our Vision</p>
                <h2 className="mt-4 text-display-sm">To be a trusted international technology partner known for AI and automation that people understand, rely on and are proud to use.</h2>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {/* values */}
      <section className="section bg-white">
        <div className="container-site">
          <SectionHeading eyebrow="Our Values" title="Principles that *guide* every build." className="mb-16" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={(i % 3) * 0.08}>
                <div data-sound-hover className="group relative h-full overflow-hidden rounded-3xl border border-navy-900/10 bg-paper p-8 transition-colors duration-500 hover:border-red">
                  <Icon className="h-9 w-9 text-red" strokeWidth={1.6} />
                  <h3 className="mt-6 text-2xl tracking-tight text-navy-900">{title}</h3>
                  <p className="mt-3 leading-relaxed text-navy-900/65">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* technology philosophy */}
      <section className="section noise overflow-hidden bg-navy-950 text-white">
        <div aria-hidden className="bg-circuit absolute inset-0 opacity-80" />
        <div className="container-site relative grid gap-14 lg:grid-cols-[0.4fr_1fr]">
          <Reveal>
            <p className="eyebrow text-blue-300">Technology Philosophy</p>
            <Cpu className="mt-10 hidden h-24 w-24 text-red lg:block" strokeWidth={1} />
          </Reveal>
          <ScrubText
            className="font-display text-display-sm font-semibold leading-[1.25] text-white md:text-[2.4rem]"
            text="We believe the best technology is *explainable.* Deterministic logic handles what must be predictable, AI handles what benefits from judgement, and people approve what matters. Every system we build should be understood by the team that uses it."
          />
        </div>
      </section>

      {/* innovation + digital transformation */}
      <section className="section bg-white">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-[28px] border border-navy-900/10 bg-paper p-10">
              <p className="eyebrow text-blue-600">Innovation</p>
              <h2 className="mt-6 text-display-sm text-navy-900">Exploring what's next — responsibly.</h2>
              <p className="mt-5 leading-relaxed text-navy-900/70">We actively build with emerging tools — agent frameworks like LangGraph, fast inference on Groq, open models such as Llama, and workflow engines like n8n — and bring only proven approaches into client work.</p>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="h-full rounded-[28px] bg-blue-600 p-10 text-white">
              <p className="eyebrow text-white/80">Digital Transformation</p>
              <h2 className="mt-6 text-display-sm">Modernisation in achievable steps.</h2>
              <p className="mt-5 leading-relaxed text-white/80">We help organisations move from spreadsheets and disconnected tools to integrated, automated and AI-ready operations — one valuable stage at a time.</p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* business approach */}
      <section className="section bg-paper">
        <div className="container-site">
          <SectionHeading eyebrow="Business Approach" title="How we *work* with you." className="mb-14" />
          <ul className="grid gap-px overflow-hidden rounded-3xl bg-navy-900/10 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.k} delay={i * 0.08} className="bg-white p-8">
                <span aria-hidden className="block h-[3px] w-10 bg-red" />
                <h3 className="mt-8 text-2xl tracking-tight text-navy-900">{a.k}</h3>
                <p className="mt-3 text-navy-900/65">{a.v}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <WhyChoose />
      <ProcessSection />
      <CtaBand title="Let's build what's *next* — together." />
    </>
  );
}

"use client";

import { useEffect, useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

export const processSteps = [
  { title: "Discover", text: "We learn your goals, users, systems and constraints, and define what success looks like." },
  { title: "Plan & Design", text: "Architecture, user experience and a clear scope with milestones you can see." },
  { title: "Build", text: "Iterative development with regular demos, so you see progress and steer early." },
  { title: "Test & Launch", text: "Functional, performance and security checks before a smooth go-live." },
  { title: "Support & Grow", text: "Monitoring, fixes and improvements as your business and users evolve." },
];

/** Working process with a red line that draws itself as you scroll. */
export default function ProcessSection({ dark = false }: { dark?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 65%", scrub: true } });
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((s) => {
        gsap.from(s, { opacity: 0.2, x: 30, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: s, start: "top 75%", toggleActions: "play none none reverse" } });
        gsap.fromTo(s.querySelector("[data-dot]"), { backgroundColor: "rgba(139,30,45,0)" }, { backgroundColor: "#8B1E2D", scrollTrigger: { trigger: s, start: "top 65%", toggleActions: "play none none reverse" } });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className={dark ? "section bg-navy-950 text-white" : "section bg-white"}>
      <div className="container-site grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading dark={dark} eyebrow="Working Process" title="From first call to *launch* — and beyond." intro="A clear, collaborative process keeps projects on track, on budget and free of surprises." />
        </div>
        <div ref={root} className="relative pl-12">
          <span aria-hidden className={dark ? "absolute left-[15px] top-2 h-full w-px bg-white/15" : "absolute left-[15px] top-2 h-full w-px bg-navy-900/15"} />
          <span data-line aria-hidden className="absolute left-[14px] top-2 h-full w-[3px] origin-top bg-red" />
          <ol className="space-y-14">
            {processSteps.map((s, i) => (
              <li key={s.title} data-step className="relative">
                <span data-dot aria-hidden className="absolute -left-12 top-1 grid h-8 w-8 place-items-center rounded-full border-2 border-red bg-transparent font-mono text-[11px] font-bold text-white">
                  <span className={dark ? "" : "mix-blend-difference"}>{i + 1}</span>
                </span>
                <h3 className={dark ? "text-display-sm text-white" : "text-display-sm text-navy-900"}>{s.title}</h3>
                <p className={dark ? "mt-3 max-w-lg leading-relaxed text-white/65" : "mt-3 max-w-lg leading-relaxed text-navy-900/65"}>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

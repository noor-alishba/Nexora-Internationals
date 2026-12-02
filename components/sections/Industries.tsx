"use client";

import { useEffect, useRef } from "react";
import { HeartPulse, Landmark, ShoppingBag, GraduationCap, Building2, ShieldCheck, Truck, Megaphone } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

const industries = [
  { icon: Building2, name: "Professional Services", text: "Automate admin, reporting and client onboarding." },
  { icon: ShoppingBag, name: "E-commerce & Retail", text: "Order, inventory and customer-data workflows plus fast storefronts." },
  { icon: HeartPulse, name: "Healthcare", text: "Scheduling, document handling and data tools with privacy in mind." },
  { icon: Landmark, name: "Finance", text: "Data validation, reporting automation and risk-scoring tools." },
  { icon: ShieldCheck, name: "Cybersecurity & IT", text: "Alert triage, vulnerability prioritisation and security reporting." },
  { icon: GraduationCap, name: "Education", text: "Learning platforms, AI assistants and admin automation." },
  { icon: Truck, name: "Logistics", text: "File, CSV and data-pipeline automation across systems." },
  { icon: Megaphone, name: "Marketing & Media", text: "AI copywriting, content generation and lead workflows." },
];

/** Pinned horizontal-scroll section on desktop; a swipeable row on touch. */
export default function Industries() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = section.current, t = track.current;
    if (!s || !t || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const dist = () => t.scrollWidth - window.innerWidth + 96;
      gsap.to(t, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: s, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className="relative overflow-hidden bg-blue-600 py-24 text-white lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
      <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-60" />
      <div aria-hidden className="absolute right-0 top-0 h-full w-1/3 bg-[linear-gradient(90deg,transparent,rgba(139,30,45,.35))]" />
      <div className="container-site relative mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="max-w-2xl text-display-lg">Built for the way your industry works.</h2>
        </div>
        <p className="max-w-sm text-white/75">Our AI, automation and software services adapt to the processes and regulations of each sector.</p>
      </div>
      <div className="relative overflow-x-auto pb-4 lg:overflow-visible lg:pb-0 [scrollbar-width:none]">
        <div ref={track} className="flex w-max gap-5 px-5 sm:px-8 lg:px-12">
          {industries.map(({ icon: Icon, name, text }) => (
            <article key={name} data-sound-hover className="group relative flex h-[340px] w-[280px] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-navy-950/40 p-7 transition-colors duration-500 hover:bg-red md:w-[320px]">
              <Icon className="h-12 w-12 text-red transition-colors duration-500 group-hover:text-white" strokeWidth={1.5} />
              <div>
                <h3 className="text-2xl tracking-tight">{name}</h3>
                <p className="mt-3 text-white/70 group-hover:text-white/90">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

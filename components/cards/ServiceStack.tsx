"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import type { Service } from "@/data/services";
import ServiceVisual from "@/components/cards/ServiceVisual";
import { gsap } from "@/lib/gsap";
import { cn, prefersReducedMotion } from "@/lib/utils";

const themes = [
  "bg-navy-900 text-white",
  "bg-red text-white",
  "bg-blue-600 text-white",
  "bg-navy-800 text-white",
];

/**
 * Scroll-stacking service cards: each card pins under the header and the
 * previous ones scale down & dim behind it — a layered stack built by scrolling.
 */
export default function ServiceStack({ services }: { services: Service[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        gsap.to(card.querySelector("[data-stack-inner]"), {
          scale: 0.9,
          opacity: 0.55,
          ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 20%", scrub: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative">
      {services.map((s, i) => (
        <div key={s.slug} data-stack-card className="sticky pb-8" style={{ top: `calc(100px + ${i * 14}px)` }}>
          <article data-stack-inner className={cn("relative origin-top overflow-hidden rounded-[28px] p-7 md:p-12", themes[i % themes.length])}>
            <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-40" />
            {i % 4 === 1 && <div aria-hidden className="bg-stars absolute inset-0 opacity-25" />}
            <div className="relative grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
              <div>
                <div className="flex items-center gap-4 font-mono text-sm">
                  <span className="text-white/60">{String(i + 1).padStart(2, "0")}</span>
                  <span className="h-px w-10 bg-white/40" />
                  <span className="uppercase tracking-[0.2em] text-white/80">{s.tags[0]}</span>
                </div>
                <h3 className="mt-6 text-display-md">{s.title}</h3>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{s.short}</p>
                <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                  {s.capabilities.slice(0, 4).map((c) => (
                    <li key={c.title} className="flex items-start gap-2.5 text-[15px] text-white/90">
                      <Check className={cn("mt-0.5 h-4 w-4 shrink-0", i % 4 === 1 ? "text-white" : "text-red")} /> {c.title}
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}`} className="group mt-9 inline-flex items-center gap-3 font-display font-semibold" data-sound-hover>
                  <span className="link-underline">Explore service</span>
                  <span className={cn("grid h-10 w-10 place-items-center rounded-full transition-transform group-hover:rotate-45", i % 4 === 1 ? "bg-white text-red" : "bg-red text-white")}>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
              <div className="relative hidden aspect-[32/28] rounded-2xl border border-white/10 bg-black/10 md:block">
                <ServiceVisual type={s.visual} className="h-full w-full" />
              </div>
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}

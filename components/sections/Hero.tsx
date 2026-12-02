"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import NetworkCanvas from "@/components/animations/NetworkCanvas";
import HorizonBackdrop from "@/components/sections/HorizonBackdrop";
import SplitReveal from "@/components/animations/SplitReveal";
import Button from "@/components/ui/Button";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

const words = ["AI agents", "automation workflows", "custom software", "web platforms", "digital transformation"];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [w, setW] = useState(0);
  const reduce = useReducedMotionSafe();

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setW((v) => (v + 1) % words.length), 2400);
    return () => window.clearInterval(id);
  }, [reduce]);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // ── intro: the arrow constellation draws itself, then its nodes light up
      const trace = el.querySelector<SVGPathElement>("[data-hero-trace]");
      if (trace) {
        const len = trace.getTotalLength();
        gsap.fromTo(trace, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.8, delay: 0.6, ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset" });
      }
      gsap.from("[data-hero-node]", { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.6, stagger: 0.09, delay: 0.9, ease: "back.out(2.4)" });
      gsap.from("[data-hero-branch]", { opacity: 0, duration: 0.8, stagger: 0.08, delay: 1.6 });
      gsap.from("[data-hero-beam] > *", { opacity: 0, duration: 2.2, delay: 0.3, stagger: 0.4, ease: "power2.out" });
      gsap.from("[data-hero-floor]", { opacity: 0, yPercent: 25, duration: 1.6, delay: 0.2, ease: "power3.out" });

      // ── scroll parallax (scrubbed to the hero leaving the viewport)
      const st = { trigger: el, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-hero-content]", { yPercent: 18, opacity: 0.2, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-arrow]", { yPercent: -14, xPercent: 4, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-beam]", { xPercent: 18, opacity: 0.35, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-horizon]", { y: -60, opacity: 0.4, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-stripes]", { xPercent: -12, ease: "none", scrollTrigger: st });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="noise relative flex min-h-[100svh] items-center overflow-hidden bg-navy-950 pb-32 pt-36 text-white" aria-label="Introduction">
      <div aria-hidden className="bg-grid-dark absolute inset-0" />
      <NetworkCanvas className="absolute inset-0 h-full w-full" density={0.85} />

      <HorizonBackdrop />

      {/* stripes band */}
      <div data-hero-stripes aria-hidden className="absolute bottom-0 right-0 flex w-[58%] flex-col gap-1.5 opacity-90">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={i % 2 ? "h-1.5 bg-white/80" : "h-1.5 bg-red"} style={{ marginLeft: `${i * 6}%` }} />
        ))}
      </div>

      <div data-hero-content className="container-site relative">
        <SplitReveal
          as="h1"
          immediate
          delay={0.45}
          text="Technology for the *next* *era* of growth & innovation."
          className="max-w-[16ch] text-display-xl"
        />

        <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.8 }} className="mt-10 grid max-w-5xl gap-10 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-white/75 md:text-xl">
              Nexora Internationals designs and builds AI solutions, intelligent automation, custom software and high-performance websites for businesses ready to move faster.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/contact" sound="cta">Start Your Project</Button>
              <Button href="/services" variant="outline-light">Explore Services</Button>
            </div>
          </div>
          <div className="border-l-2 border-red pl-6" aria-live="off">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">We build</p>
            <div className="relative mt-2 h-10 overflow-hidden md:h-12">
              <AnimatePresence mode="popLayout">
                <motion.p
                  key={words[w]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute font-display text-2xl font-bold tracking-tight text-white md:text-3xl"
                >
                  {words[w]}<span className="text-red">.</span>
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      <a href="#intro" className="absolute bottom-10 left-5 hidden sm:left-8 lg:left-12 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/50 hover:text-white md:flex" aria-label="Scroll to content">
        Scroll
        <span className="grid h-10 w-6 place-items-start justify-center rounded-full border border-white/30 pt-2">
          <motion.span animate={reduce ? {} : { y: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity }}><ArrowDown className="h-3 w-3" /></motion.span>
        </span>
      </a>
    </section>
  );
}

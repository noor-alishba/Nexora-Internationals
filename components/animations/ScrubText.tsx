"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn, prefersReducedMotion } from "@/lib/utils";

/** Scroll-based storytelling paragraph: words light up as you scroll through it. */
export default function ScrubText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-sw]"),
        { opacity: 0.16 },
        { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } },
      );
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <p ref={ref} className={cn(className)}>
      {text.split(" ").map((w, i) => {
        const accent = w.startsWith("*");
        return (
          <span key={i} data-sw className={cn(accent && "text-red")}>
            {w.replace(/\*/g, "")}{" "}
          </span>
        );
      })}
    </p>
  );
}

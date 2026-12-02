"use client";

import { useEffect, useRef, type ElementType } from "react";
import { gsap } from "@/lib/gsap";
import { cn, prefersReducedMotion } from "@/lib/utils";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** words wrapped in *asterisks* get the accent class */
  accentClass?: string;
  delay?: number;
  immediate?: boolean;
};

/** Split-text heading: each word slides up from a mask when it enters the viewport. */
export default function SplitReveal({ text, as: Tag = "h2", className, accentClass = "text-red", delay = 0, immediate }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const words = el.querySelectorAll<HTMLElement>("[data-w]");
    const ctx = gsap.context(() => {
      gsap.set(words, { yPercent: 110, rotate: 4 });
      gsap.to(words, {
        yPercent: 0,
        rotate: 0,
        duration: 1.05,
        ease: "power4.out",
        stagger: 0.06,
        delay,
        scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [delay, immediate]);

  const parts = text.split(" ");
  return (
    <Tag ref={ref} className={cn("text-balance", className)} aria-label={text.replace(/\*/g, "")}>
      {parts.map((w, i) => {
        const m = w.match(/^\*(.+)\*([.,!?:;—]*)$/);
        const accent = !!m;
        const clean = m ? m[1] : w.replace(/\*/g, "");
        const tail = m ? m[2] : "";
        return (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <span data-w className="inline-block will-change-transform">
              <span className={cn(accent && accentClass)}>{clean}</span>
              {tail}
              {i < parts.length - 1 ? "\u00A0" : ""}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}

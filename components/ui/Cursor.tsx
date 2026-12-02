"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { isFinePointer, prefersReducedMotion } from "@/lib/utils";

/** Cursor-following ring + dot. Grows over interactive elements, shows labels via data-cursor="View". */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion() || !ring.current || !dot.current) return;
    const r = ring.current;
    const d = dot.current;
    r.style.opacity = "1";
    d.style.opacity = "1";
    const xr = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3" });
    const yr = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3" });
    const xd = gsap.quickTo(d, "x", { duration: 0.08 });
    const yd = gsap.quickTo(d, "y", { duration: 0.08 });

    const move = (e: PointerEvent) => {
      xr(e.clientX); yr(e.clientY); xd(e.clientX); yd(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const labelled = t.closest<HTMLElement>("[data-cursor]");
      const interactive = t.closest("a,button,[role='button'],input,select,textarea,label");
      if (labelled) {
        r.dataset.state = "label";
        if (label.current) label.current.textContent = labelled.dataset.cursor ?? "";
      } else if (interactive) {
        r.dataset.state = "hover";
      } else {
        r.dataset.state = "";
      }
    };
    const leave = () => { r.style.opacity = "0"; d.style.opacity = "0"; };
    const enter = () => { r.style.opacity = "1"; d.style.opacity = "1"; };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="cursor-ring group pointer-events-none fixed left-0 top-0 z-[100] -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-red opacity-0 mix-blend-difference transition-[width,height,margin,background-color,border-color] duration-300 data-[state=hover]:-ml-8 data-[state=hover]:-mt-8 data-[state=hover]:h-16 data-[state=hover]:w-16 data-[state=hover]:border-white data-[state=label]:-ml-12 data-[state=label]:-mt-12 data-[state=label]:h-24 data-[state=label]:w-24 data-[state=label]:border-red data-[state=label]:bg-red data-[state=label]:mix-blend-normal"
      >
        <span ref={label} className="font-mono text-[10px] font-semibold uppercase tracking-widest text-white opacity-0 transition-opacity group-data-[state=label]:opacity-100" />
      </div>
      <div ref={dot} aria-hidden className="cursor-ring pointer-events-none fixed left-0 top-0 z-[101] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-red opacity-0" />
    </>
  );
}

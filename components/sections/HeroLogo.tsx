"use client";

import { useEffect, useRef } from "react";
import { mountHeroOrbits } from "@/components/sections/hero-orbits";
import { cn } from "@/lib/utils";

/**
 * Home hero emblem — the approved final logo (public/images/nexora-logo-final.jpg) rebuilt in 3D:
 * the Nexora mark as a solid object inside tilted orbits carrying technology labels.
 * The animation lives in hero-orbits.ts; this component only gives it a square stage.
 */
export default function HeroLogo({ className }: { className?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!stage.current) return;
    return mountHeroOrbits(stage.current);
  }, []);
  return (
    <div
      ref={stage}
      role="img"
      aria-label="Nexora Internationals logo inside orbits labelled Artificial Intelligence, AI Automation, Web Development, Software Development, Digital Transformation and Intelligent Solutions"
      className={cn("relative aspect-square w-full select-none [isolation:isolate]", className)}
    />
  );
}

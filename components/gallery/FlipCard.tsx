"use client";

import { useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Premium 3D flip card.
 * • Desktop (hover + fine pointer): flips on hover and on keyboard focus.
 * • Touch: tap the front to flip, "Flip back" to return.
 * • Reduced motion: the flip becomes an instant swap (globals.css).
 * Styles: .flip-card / .flip-inner / .flip-face / .flip-back in styles/globals.css.
 */
export default function FlipCard({
  front,
  back,
  label,
  className,
}: {
  front: ReactNode;
  back: ReactNode;
  /** Accessible name, e.g. "Home page". */
  label: string;
  className?: string;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className={cn("flip-card group relative", className)} data-flipped={flipped}>
      <div className="flip-inner h-full w-full">
        <div className="flip-face overflow-hidden rounded-[22px] bg-navy-900 shadow-[0_30px_60px_-30px_rgba(4,10,28,.75)] ring-1 ring-white/10">
          {front}
          <button
            type="button"
            className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-offset-[-4px]"
            aria-label={`Show details: ${label}`}
            aria-expanded={flipped}
            data-sound="swap"
            onClick={() => setFlipped(true)}
          />
        </div>
        <div className="flip-face flip-back overflow-hidden rounded-[22px] bg-navy-950 text-white shadow-[0_30px_60px_-30px_rgba(4,10,28,.75)] ring-1 ring-white/15">
          {back}
          <button
            type="button"
            onClick={() => setFlipped(false)}
            data-sound="swap"
            className="flip-touch-only absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Flip back
          </button>
        </div>
      </div>
    </div>
  );
}

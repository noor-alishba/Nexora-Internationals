import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Infinite marquee — content is duplicated so the loop is seamless. Pauses on hover. */
export default function Marquee({ children, className, reverse, fast }: { children: ReactNode; className?: string; reverse?: boolean; fast?: boolean }) {
  return (
    <div className={cn("group relative flex overflow-hidden", className)}>
      <div
        className={cn("flex w-max shrink-0 group-hover:[animation-play-state:paused]", fast ? "animate-marquee-fast" : "animate-marquee")}
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>{children}</div>
      </div>
    </div>
  );
}

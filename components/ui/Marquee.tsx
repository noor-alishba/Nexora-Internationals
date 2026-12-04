import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Infinite marquee — content is duplicated so the loop is seamless. Pauses on hover. */
/** `duration` (seconds) overrides the preset speed — use it for long content so the scroll speed stays comfortable. */
export default function Marquee({ children, className, reverse, fast, duration }: { children: ReactNode; className?: string; reverse?: boolean; fast?: boolean; duration?: number }) {
  return (
    <div className={cn("group relative flex overflow-hidden", className)}>
      <div
        className={cn("flex w-max shrink-0 group-hover:[animation-play-state:paused]", fast ? "animate-marquee-fast" : "animate-marquee")}
        style={reverse || duration ? { ...(reverse ? { animationDirection: "reverse" as const } : {}), ...(duration ? { animationDuration: `${duration}s` } : {}) } : undefined}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>{children}</div>
      </div>
    </div>
  );
}

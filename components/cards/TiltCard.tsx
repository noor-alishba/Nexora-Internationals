import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Card wrapper (kept for its existing call sites).
 * The former cursor-following tilt and red spotlight glow were removed: the site has no
 * effects that follow the mouse. Hover feedback inside cards stays visual only.
 */
export default function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div data-sound-hover className={cn("group relative overflow-hidden", className)}>
      {children}
    </div>
  );
}

"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "red" | "white" | "outline-light" | "outline-dark" | "navy";

const styles: Record<Variant, string> = {
  red: "bg-red text-white hover:bg-red-700 shadow-[0_10px_40px_-10px_rgba(139,30,45,.7)]",
  white: "bg-white text-navy-900 hover:bg-blue-100",
  navy: "bg-navy-900 text-white hover:bg-navy-800",
  "outline-light": "border border-white/30 text-white hover:border-white hover:bg-white/10",
  "outline-dark": "border border-navy-900/25 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white",
};

type Props = {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean;
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  sound?: "click" | "cta";
  ariaLabel?: string;
};

/**
 * Button — hover feedback is visual only (colour, background, border, shadow and the arrow swap);
 * the button itself never moves, scales or shifts layout. Plays UI sound via SoundProvider.
 */
export default function Button({
  href,
  children,
  variant = "red",
  className,
  icon,
  external,
  type = "button",
  disabled,
  onClick,
  sound = "click",
  ariaLabel,
}: Props) {
  // The arrow marks the primary call-to-action only; secondary buttons stay plain.
  const showIcon = icon ?? sound === "cta";
  const inner = (
    <span
      className={cn(
        "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-4 font-display text-[15px] font-semibold tracking-tight transition-colors duration-300",
        styles[variant],
        disabled && "pointer-events-none opacity-60",
        className,
      )}
    >
      <span className="relative z-10">{children}</span>
      {showIcon && (
        <span className="relative z-10 grid h-5 w-5 place-items-center overflow-hidden">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-5 group-hover/btn:translate-x-5" />
          <ArrowUpRight className="absolute h-4 w-4 -translate-x-5 translate-y-5 transition-transform duration-300 group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" />
        </span>
      )}
    </span>
  );

  const wrapper = "inline-block";
  if (href) {
    if (external)
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={wrapper} data-sound={sound} aria-label={ariaLabel}>
          {inner}
        </a>
      );
    return (
      <Link href={href} className={wrapper} data-sound={sound} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={wrapper} data-sound={sound} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}

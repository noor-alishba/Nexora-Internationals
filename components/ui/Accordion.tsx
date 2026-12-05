"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { playSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

type Item = { q: string; a: string };

export default function Accordion({ items, dark, defaultOpen = 0 }: { items: Item[]; dark?: boolean; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();

  return (
    <ul className={cn("divide-y border-y", dark ? "divide-white/10 border-white/10" : "divide-navy-900/10 border-navy-900/10")}>
      {items.map((it, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <li key={it.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-panel`}
                id={`${id}-btn`}
                data-sound="none"
                data-sound-hover
                onClick={() => {
                  setOpen(isOpen ? null : i);
                  playSound(isOpen ? "close" : "open");
                }}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className={cn("font-display text-lg font-semibold tracking-tight transition-colors md:text-xl", dark ? "text-white" : "text-navy-900", isOpen && "text-red")}>{it.q}</span>
                <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500", isOpen ? "rotate-[135deg] border-red bg-red text-white" : dark ? "border-white/20 text-white group-hover:border-red" : "border-navy-900/20 text-navy-900 group-hover:border-red")}>
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            {/* Always rendered so every answer is in the initial HTML (search engines, AI crawlers, FAQ schema).
                Same open/close animation as before; a closed panel is collapsed, inert and hidden from screen readers. */}
            <motion.div
              id={`${id}-panel`}
              role="region"
              aria-labelledby={`${id}-btn`}
              aria-hidden={!isOpen}
              inert={!isOpen}
              initial={false}
              animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <p className={cn("max-w-3xl pb-7 pr-14 leading-relaxed", dark ? "text-white/70" : "text-navy-900/70")}>{it.a}</p>
            </motion.div>
          </li>
        );
      })}
    </ul>
  );
}

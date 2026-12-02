"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { ProjectImage } from "@/data/projects";

/**
 * Full-screen viewer for long page screenshots: scroll the full design top to bottom,
 * ← / → to move between images, Esc to close. Focus moves into the dialog and back on close.
 */
export default function Lightbox({
  images,
  index,
  onClose,
  onIndex,
  title,
}: {
  images: ProjectImage[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
  title: string;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const open = index !== null;
  const n = images.length;

  const step = useCallback((d: 1 | -1) => index !== null && onIndex((index + d + n) % n), [index, n, onIndex]);

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
      returnFocus.current?.focus?.();
    };
  }, [open, onClose, step]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [index]);

  const img = index !== null ? images[index] : null;

  return (
    <AnimatePresence>
      {img && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} — ${img.label}`}
          className="fixed inset-0 z-[200] flex flex-col bg-navy-950/95 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          data-lenis-prevent
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 text-white sm:px-6">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-red-300">{String(index! + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</p>
              <p className="truncate font-display text-lg font-bold">{img.label}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 hover:bg-white hover:text-navy-900"><ArrowLeft className="h-5 w-5" /></button>
              <button type="button" onClick={() => step(1)} aria-label="Next image" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 hover:bg-white hover:text-navy-900"><ArrowRight className="h-5 w-5" /></button>
              <button ref={closeRef} type="button" onClick={onClose} aria-label="Close viewer" data-sound="close" className="grid h-11 w-11 place-items-center rounded-full bg-red text-white hover:bg-red-700"><X className="h-5 w-5" /></button>
            </div>
          </div>
          <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <motion.div key={img.src} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="mx-auto w-full max-w-5xl px-3 py-6 sm:px-6">
              <Image src={img.src} alt={img.alt} width={img.width ?? 1600} height={img.height ?? 1200} sizes="(min-width: 1100px) 1024px, 100vw" className="h-auto w-full rounded-xl shadow-2xl" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

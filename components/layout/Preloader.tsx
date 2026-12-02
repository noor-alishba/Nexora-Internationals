"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { prefersReducedMotion } from "@/lib/utils";

/** Creative loading transition — shown once per session, never blocks content for crawlers. */
export default function Preloader() {
  const [show, setShow] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("nexora-loaded") === "1"; } catch {}
    if (seen || prefersReducedMotion()) return;
    setShow(true);
    const start = performance.now();
    const dur = 1500;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => {
        setShow(false);
        try { sessionStorage.setItem("nexora-loaded", "1"); } catch {}
      }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-navy-950"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <div className="bg-grid-dark absolute inset-0 opacity-70" />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Image src="/images/nexora-wordmark-white.png" alt="" width={640} height={115} priority className="relative h-10 w-auto md:h-14" />
          </motion.div>
          <div className="relative mt-10 h-[3px] w-64 overflow-hidden rounded bg-white/10">
            <div className="flex h-full" style={{ width: `${pct}%` }}>
              <span className="flex-[3] bg-red" /><span className="flex-1 bg-white" /><span className="flex-[2] bg-blue-500" />
            </div>
          </div>
          <p className="relative mt-4 font-mono text-xs tracking-[0.3em] text-white/60">LOADING {pct.toString().padStart(3, "0")}%</p>
          <div className="absolute bottom-0 left-0 h-1/2 w-full bg-gradient-to-t from-red/15 to-transparent" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

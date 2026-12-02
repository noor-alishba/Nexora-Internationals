"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { motion } from "framer-motion";

/** Smooth page transition: content rises in while a red/blue wipe clears the screen. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotionSafe();
  return (
    <>
      {!reduce && (
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[90] origin-top bg-red"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[89] origin-top bg-navy-900"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
          />
        </>
      )}
      <motion.div initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </motion.div>
    </>
  );
}

"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { motion } from "framer-motion";
import type { ServiceVisual as V } from "@/data/services";

/** Animated technology illustration per service (SVG + Framer Motion). */
export default function ServiceVisual({ type, className = "" }: { type: V; className?: string }) {
  const reduce = useReducedMotionSafe();
  const loop = (d = 3, delay = 0) => (reduce ? { duration: 0 } : { duration: d, repeat: Infinity, ease: "easeInOut" as const, delay });
  const W = "#FFFFFF", R = "#8B1E2D", B = "#8DB0FF";

  const content = (() => {
    switch (type) {
      case "neural": {
        const layers = [[60, 100, 140, 180, 220], [80, 130, 180, 230].map((y) => y - 10), [100, 160, 220].map((y) => y - 20)];
        const xs = [60, 160, 260];
        return (
          <g>
            {layers.slice(0, -1).map((l, li) => l.map((y1) => layers[li + 1].map((y2) => (
              <line key={`${li}-${y1}-${y2}`} x1={xs[li]} y1={y1} x2={xs[li + 1]} y2={y2} stroke={B} strokeOpacity=".25" />
            ))))}
            {layers.map((l, li) => l.map((y, i) => (
              <motion.circle key={`${li}-${y}`} cx={xs[li]} cy={y} r={li === 2 ? 9 : 7} fill={li === 2 && i === 1 ? R : W}
                animate={{ opacity: [0.4, 1, 0.4] }} transition={loop(2.4, (li * 5 + i) * 0.15)} />
            )))}
            <motion.circle cx="0" cy="0" r="4" fill={R} animate={reduce ? {} : { cx: [60, 160, 260], cy: [140, 120, 140] }} transition={loop(2.2)} />
          </g>
        );
      }
      case "flow":
        return (
          <g>
            {[[40, 80], [140, 80], [240, 80], [140, 190], [240, 190]].map(([x, y], i) => (
              <g key={i}>
                <rect x={x} y={y} width="62" height="44" rx="10" fill={i === 2 ? R : "rgba(255,255,255,.1)"} stroke={W} strokeOpacity=".35" />
                <circle cx={x + 16} cy={y + 22} r="5" fill={i === 2 ? W : B} />
                <rect x={x + 26} y={y + 19} width="24" height="6" rx="3" fill={W} opacity=".6" />
              </g>
            ))}
            {["M102 102 H140", "M202 102 H240", "M171 124 V190", "M202 212 H240"].map((d, i) => (
              <g key={d}>
                <path d={d} stroke={W} strokeOpacity=".4" strokeWidth="2" />
                <motion.path d={d} stroke={R} strokeWidth="3" strokeDasharray="8 60" animate={{ strokeDashoffset: [68, 0] }} transition={{ ...loop(1.2, i * 0.3), ease: "linear" }} />
              </g>
            ))}
          </g>
        );
      case "code":
        return (
          <g fontFamily="JetBrains Mono, monospace" fontSize="12">
            <rect x="30" y="40" width="260" height="200" rx="14" fill="rgba(255,255,255,.07)" stroke={W} strokeOpacity=".2" />
            {[["def", "triage(alert):"], ["  risk", "= score(alert)"], ["  if", "risk >= 80:"], ["    return", "\"CRITICAL\""], ["  return", "review(risk)"]].map(([a, b], i) => (
              <motion.text key={i} x="50" y={78 + i * 30} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={reduce ? {} : { delay: i * 0.25, duration: 0.4, repeat: Infinity, repeatDelay: 3, repeatType: "reverse" }}>
                <tspan fill={R}>{a}</tspan> <tspan fill={W}>{b}</tspan>
              </motion.text>
            ))}
            <motion.rect x="50" y="210" width="8" height="14" fill={R} animate={{ opacity: [1, 0, 1] }} transition={loop(1)} />
          </g>
        );
      case "browser":
        return (
          <g>
            <rect x="30" y="40" width="260" height="200" rx="14" fill="rgba(255,255,255,.08)" stroke={W} strokeOpacity=".25" />
            <rect x="30" y="40" width="260" height="26" rx="14" fill="rgba(255,255,255,.1)" />
            {[R, W, B].map((c, i) => <circle key={i} cx={48 + i * 14} cy="53" r="4" fill={c} />)}
            <motion.rect x="50" y="84" height="16" rx="4" fill={W} animate={{ width: [60, 180, 60] }} transition={loop(4)} />
            <rect x="50" y="108" width="120" height="8" rx="4" fill={W} opacity=".4" />
            <motion.rect x="50" y="130" width="90" height="28" rx="14" fill={R} animate={{ scale: [1, 1.06, 1] }} transition={loop(2)} style={{ transformOrigin: "95px 144px" }} />
            {[0, 1, 2].map((i) => <rect key={i} x={50 + i * 78} y="174" width="70" height="48" rx="8" fill="rgba(255,255,255,.12)" />)}
          </g>
        );
      case "blocks":
        return (
          <g>
            {[[110, 60], [170, 95], [50, 95], [110, 130], [170, 165], [50, 165], [110, 200]].map(([x, y], i) => (
              <motion.g key={i} animate={reduce ? {} : { y: [0, -8, 0] }} transition={loop(3, i * 0.2)}>
                <path d={`M${x} ${y} l50 -25 l50 25 l-50 25z`} fill={i === 3 ? R : "rgba(255,255,255,.85)"} />
                <path d={`M${x} ${y} l50 25 v28 l-50 -25z`} fill={i === 3 ? "#B0141F" : "#8DB0FF"} />
                <path d={`M${x + 100} ${y} l-50 25 v28 l50 -25z`} fill={i === 3 ? "#7d0f17" : "#1E4DB7"} />
              </motion.g>
            ))}
          </g>
        );
      case "server":
        return (
          <g>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(70 ${60 + i * 62})`}>
                <rect width="180" height="48" rx="10" fill="rgba(255,255,255,.1)" stroke={W} strokeOpacity=".3" />
                {[0, 1, 2, 3].map((j) => <rect key={j} x={18 + j * 18} y="18" width="10" height="12" rx="2" fill={W} opacity=".5" />)}
                <motion.circle cx="150" cy="24" r="6" fill={i === 1 ? R : "#34D399"} animate={{ opacity: [1, 0.25, 1] }} transition={loop(1.2, i * 0.4)} />
              </g>
            ))}
            <path d="M260 84 h20 v124 h-20" stroke={B} fill="none" strokeOpacity=".5" />
            <g transform="translate(248 196) scale(.8)">
              <motion.path d="M0 -30 l30 12 v22 c0 18-14 28-30 34 c-16-6-30-16-30-34 v-22z" fill={R} stroke={W} strokeWidth="2" animate={reduce ? {} : { scale: [1, 1.08, 1] }} transition={loop(2.5)} />
            </g>
          </g>
        );
      case "process":
        return (
          <g>
            <motion.g animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "130px 140px" }}>
              <circle cx="130" cy="140" r="58" fill="none" stroke={W} strokeWidth="18" strokeDasharray="14 10" />
              <circle cx="130" cy="140" r="30" fill={R} />
            </motion.g>
            <motion.g animate={reduce ? {} : { rotate: -360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "222px 88px" }}>
              <circle cx="222" cy="88" r="32" fill="none" stroke={B} strokeWidth="12" strokeDasharray="9 7" />
              <circle cx="222" cy="88" r="12" fill={W} />
            </motion.g>
            <motion.path d="M200 200 l40 0 l-12 -10 M240 200 l-12 10" stroke={R} strokeWidth="3" fill="none" animate={{ x: [0, 12, 0] }} transition={loop(1.6)} />
          </g>
        );
      case "transform":
        return (
          <g>
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.rect key={i} x={50 + i * 46} width="32" rx="6" fill={i === 4 ? R : i % 2 ? B : W} opacity={0.4 + i * 0.15}
                animate={{ height: [40 + i * 30, 50 + i * 32, 40 + i * 30], y: [230 - (40 + i * 30), 230 - (50 + i * 32), 230 - (40 + i * 30)] }} transition={loop(2.5, i * 0.15)} />
            ))}
            <motion.path d="M50 180 C 110 170, 150 120, 270 50" stroke={R} strokeWidth="3" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={reduce ? {} : { duration: 2, repeat: Infinity, repeatDelay: 1 }} />
            <path d="M255 46 l18 2 l-6 16" stroke={R} strokeWidth="3" fill="none" />
          </g>
        );
    }
  })();

  return (
    <svg viewBox="0 0 320 280" className={className} aria-hidden>
      {content}
    </svg>
  );
}

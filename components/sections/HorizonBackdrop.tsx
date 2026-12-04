/**
 * "Network Horizon" hero backdrop (approved Concept 2).
 *
 * Layers, back to front:
 *   1. diagonal light beams           [data-hero-beam]
 *   2. red / blue ambient lighting
 *   3. 3D perspective grid floor       [data-hero-floor]   (CSS animated, scrolls toward the viewer)
 *   4. glowing blue horizon line       [data-hero-horizon]
 *   5. Nexora arrow constellation      [data-hero-arrow]   (nodes rising up-right, echoing the logo's arrow,
 *                                                           with red data packets travelling along it)
 *
 * Pure SVG + CSS — no extra canvas or library. Hero.tsx drives the GSAP intro and scroll parallax
 * through the data attributes. Reduced-motion users get the static composition (globals.css).
 */

const path = [
  [20, 900], [120, 800], [220, 690], [320, 575], [420, 455], [510, 340], [590, 220],
] as const;
const d = `M${path.map(([x, y]) => `${x} ${y}`).join("L")}`;

const branches = [
  [320, 575, 440, 612], [420, 455, 318, 398], [220, 690, 138, 640], [510, 340, 604, 420], [420, 455, 552, 500], [120, 800, 230, 842],
] as const;

export default function HorizonBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {/* 1 · diagonal light beams */}
      <div data-hero-beam className="absolute inset-0">
        <div className="absolute -top-[35%] right-[6%] h-[170%] w-[24rem] rotate-[38deg] bg-[linear-gradient(90deg,transparent,rgba(141,176,255,.11),transparent)] blur-2xl" />
        <div className="absolute -top-[35%] right-[30%] h-[170%] w-[9rem] rotate-[38deg] animate-shimmer bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.05),transparent)] blur-xl" />
      </div>

      {/* 2 · ambient lighting */}
      <div className="absolute right-[2%] top-[8%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(139,30,45,.45),transparent_70%)] md:h-80 md:w-80" />
      <div className="absolute left-[18%] top-[22%] h-24 w-24 animate-float rounded-full bg-blue-500/30 blur-3xl" />
      <div className="absolute bottom-[26%] right-[14%] h-32 w-32 animate-float rounded-full bg-red/25 blur-3xl [animation-delay:-4s]" />

      {/* 3 · perspective grid floor */}
      <div
        data-hero-floor
        className="absolute inset-x-0 bottom-0 h-[40%] overflow-hidden [perspective:520px] [mask-image:linear-gradient(to_top,#000_15%,transparent_95%)] [-webkit-mask-image:linear-gradient(to_top,#000_15%,transparent_95%)]"
      >
        <div className="bg-floor-grid absolute -left-1/2 -right-1/2 -top-[120%] bottom-0 origin-bottom animate-floor [transform:rotateX(70deg)]" />
      </div>

      {/* 4 · horizon line */}
      <div
        data-hero-horizon
        className="absolute inset-x-0 bottom-[39%] h-px animate-shimmer bg-[linear-gradient(90deg,transparent,rgba(141,176,255,.75)_30%,rgba(141,176,255,.75)_70%,transparent)] shadow-[0_0_28px_6px_rgba(47,107,255,.35)]"
      />

      {/* 5 · arrow constellation */}
      <div data-hero-arrow className="absolute inset-y-0 right-0 w-full opacity-40 sm:opacity-60 md:w-[62%] md:opacity-100 lg:w-[52%] lg:opacity-30">
        <svg viewBox="0 0 700 960" preserveAspectRatio="xMaxYMid meet" className="h-full w-full">
          <defs>
            <linearGradient id="nx-arrow" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#2F6BFF" stopOpacity=".1" />
              <stop offset="1" stopColor="#8B1E2D" />
            </linearGradient>
            <radialGradient id="nx-tip">
              <stop offset="0" stopColor="#A12A38" stopOpacity=".7" />
              <stop offset="1" stopColor="#8B1E2D" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="590" cy="220" r="80" fill="url(#nx-tip)" className="animate-shimmer" />

          {branches.map(([x1, y1, x2, y2], i) => (
            <g key={i} data-hero-branch>
              <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="rgba(141,176,255,.35)" strokeWidth="1" />
              <circle cx={x2} cy={y2} r="2.5" fill="#8DB0FF" />
            </g>
          ))}

          <path data-hero-trace d={d} stroke="url(#nx-arrow)" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* red data packets travelling up the arrow */}
          <path d={d} stroke="#A12A38" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeDasharray="6 150" className="animate-dash" />
          <path d={d} stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="3 192" className="animate-dash-slow" />
          <path d="M550 214L600 210L596 260" stroke="#8B1E2D" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

          {path.map(([x, y], i) => (
            <g key={i} data-hero-node>
              <circle cx={x} cy={y} r="14" fill="none" stroke="rgba(141,176,255,.3)" />
              <circle cx={x} cy={y} r={i % 2 ? 4 : 3} fill={i % 3 === 0 ? "#8B1E2D" : "#FFFFFF"} />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

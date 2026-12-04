/**
 * Nexora hero emblem — the approved final logo: the Nexora X-and-arrow mark inside tilted
 * elliptical orbits carrying technology labels (matches public/images/nexora-logo-final.jpg).
 *
 * Built as a live 3D scene, not a picture:
 *   • the mark is a solid object: the original artwork on the front face plus a stack of thin
 *     silhouette layers behind it (one colour, masked to the mark's outline) that form its edge,
 *     a light sheen that moves as it turns, and a soft ground shadow
 *   • four elliptical orbits; the near half of each is drawn in front of the mark, the far half behind
 *   • six technology labels and small nodes ride the orbits, dimming and shrinking as they pass behind
 *
 * Motion (one requestAnimationFrame loop, paused while off-screen or the tab is hidden):
 *   • idle: the mark turns gently in 3D and floats; labels travel round their orbits
 *   • cursor over the emblem: the mark turns toward the cursor, the orbit system tilts with it
 *     and the orbits slow down; it eases back when the cursor leaves
 *   • touch: idle motion only; prefers-reduced-motion → a single still frame
 */

export type Cleanup = () => void;

export const MARK = "/images/nexora-mark.png"; // 656 × 529, transparent

export const TECH_LABELS = [
  "Artificial Intelligence",
  "AI Automation",
  "Web Development",
  "Software Development",
  "Digital Transformation",
  "Intelligent Solutions",
];

const C = {
  navy950: "#040A1C",
  navy900: "#071433",
  blue300: "#8DB0FF",
  blue500: "#2F6BFF",
  red: "#8B1E2D",
  red500: "#A12A38",
};


/* ───────────────────────────── helpers ───────────────────────────── */

function el<K extends keyof HTMLElementTagNameMap>(tag: K, css: string, parent?: Element, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.style.cssText = css;
  if (text) node.textContent = text;
  if (parent) parent.appendChild(node);
  return node;
}

const prefersReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const ease = (dt: number, rate: number) => 1 - Math.exp(-dt * rate);

/** One rAF loop; pauses when the root is off-screen or the tab is hidden. Reduced motion → one frame. */
function runLoop(root: HTMLElement, frame: (t: number, dt: number) => void, reduce: boolean): Cleanup {
  if (reduce) {
    frame(0, 0);
    return () => {};
  }
  let raf = 0;
  let last = performance.now();
  let t = 0;
  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(root);
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!visible || document.hidden) return;
    t += dt;
    frame(t, dt);
  };
  raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
  };
}

function listen<K extends keyof HTMLElementEventMap>(target: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void, bag: Cleanup[]) {
  target.addEventListener(type, fn as EventListener, { passive: true });
  bag.push(() => target.removeEventListener(type, fn as EventListener));
}

/** Technology label chip (dot + uppercase mono text). */
function chip(parent: HTMLElement, label: string, dot: string, fontPx: number): HTMLDivElement {
  const c = el(
    "div",
    `position:absolute;left:0;top:0;display:inline-flex;align-items:center;gap:${fontPx * 0.7}px;white-space:nowrap;` +
      `padding:${fontPx * 0.55}px ${fontPx * 1.1}px;border-radius:999px;background:rgba(7,20,51,.86);` +
      `border:1px solid rgba(141,176,255,.35);box-shadow:0 8px 24px -10px rgba(0,0,0,.6);color:#fff;` +
      `font:500 ${fontPx}px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;` +
      `will-change:transform,opacity;pointer-events:none;`,
    parent,
  );
  el("span", `width:${fontPx * 0.55}px;height:${fontPx * 0.55}px;border-radius:50%;background:${dot};box-shadow:0 0 ${fontPx}px ${dot};flex:none`, c);
  el("span", "", c, label);
  return c;
}

function chipFont(root: HTMLElement) {
  return clamp(root.clientWidth / 54, 8.5, 11.5);
}

function softLight(parent: HTMLElement, inset = "14%") {
  el("div", `position:absolute;inset:${inset};border-radius:50%;background:radial-gradient(circle,rgba(47,107,255,.22),transparent 68%);pointer-events:none;`, parent);
}


/** Solid 3D Nexora mark: artwork face + masked edge layers + moving sheen. */
function solidMark(parent: HTMLElement, widthPct: number, z: number) {
  const wrap = el(
    "div",
    `position:absolute;left:${50 - widthPct / 2}%;top:50%;width:${widthPct}%;aspect-ratio:656/529;transform:translateY(-50%);z-index:${z};perspective:900px;`,
    parent,
  );
  const body = el("div", "position:absolute;inset:0;transform-style:preserve-3d;will-change:transform;", wrap);
  const mask = `-webkit-mask-image:url(${MARK});mask-image:url(${MARK});-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;`;
  const LAYERS = 10;
  for (let i = LAYERS; i >= 1; i--) {
    const k = i / LAYERS; // 1 = deepest
    const r = Math.round(14 - 9 * k), g = Math.round(30 - 18 * k), b = Math.round(78 - 44 * k);
    el("div", `position:absolute;inset:0;${mask}background:rgb(${r},${g},${b});transform:translateZ(${-i * 1.4}px);`, body);
  }
  const face = el("div", "position:absolute;inset:0;transform:translateZ(0.5px);", body);
  const img = el("img", "position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;user-select:none;", face);
  img.src = MARK;
  img.alt = "Nexora Internationals logo";
  img.draggable = false;
  const sheen = el(
    "div",
    `position:absolute;inset:0;${mask}background-image:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.28) 50%,transparent 65%);background-size:260% 100%;background-position:50% 0;mix-blend-mode:screen;pointer-events:none;`,
    face,
  );
  const shadow = el("div", "position:absolute;left:14%;right:14%;bottom:-16%;height:12%;border-radius:50%;background:rgba(0,0,0,.55);filter:blur(16px);transform:translateZ(-30px);pointer-events:none;", body);
  return {
    set(yaw: number, pitch: number, lift: number) {
      body.style.transform = `translateY(${lift}px) rotateX(${pitch}deg) rotateY(${yaw}deg)`;
      sheen.style.backgroundPosition = `${50 - Math.sin((yaw * Math.PI) / 180) * 160}% 0`;
      shadow.style.opacity = String(0.85 - Math.abs(lift) / 40);
    },
  };
}

type Orbit = { a: number; b: number; rot: number; drift: number; speed: number; front: SVGPathElement; back: SVGPathElement; labels: { node: HTMLDivElement; phase: number }[]; dots: { node: HTMLSpanElement; phase: number }[] };

export function mountHeroOrbits(root: HTMLElement): Cleanup {
  const reduce = prefersReduced();
  const bag: Cleanup[] = [];
  const svgNS = "http://www.w3.org/2000/svg";
  softLight(root, "18%");

  const mkSvg = (z: number) => {
    const s = document.createElementNS(svgNS, "svg");
    s.style.cssText = `position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:${z};pointer-events:none;`;
    root.appendChild(s);
    return s;
  };
  const backSvg = mkSvg(1);
  const mark = solidMark(root, 44, 2);
  const frontSvg = mkSvg(3);
  const labelLayer = el("div", "position:absolute;inset:0;pointer-events:none;", root);

  // same orbit layout as the approved logo image
  const font = chipFont(root);
  const spec = [
    { a: 0.42, b: 0.15, rot: -16, drift: 3, speed: 0.16, labels: [0, 3] },
    { a: 0.39, b: 0.19, rot: 26, drift: 4, speed: -0.13, labels: [1, 4] },
    { a: 0.33, b: 0.11, rot: -58, drift: 3, speed: 0.2, labels: [2, 5] },
    { a: 0.5, b: 0.3, rot: 6, drift: 2, speed: 0.08, labels: [] as number[] },
  ];
  const dotColors = [C.blue300, C.red500, "#ffffff"];
  const orbits: Orbit[] = spec.map((s, i) => {
    const back = document.createElementNS(svgNS, "path");
    back.setAttribute("fill", "none");
    back.setAttribute("stroke", i === 3 ? "rgba(141,176,255,.16)" : "rgba(141,176,255,.3)");
    back.setAttribute("stroke-width", i === 3 ? "1" : "1.2");
    if (i === 3) back.setAttribute("stroke-dasharray", "3 6");
    backSvg.appendChild(back);
    const front = document.createElementNS(svgNS, "path");
    front.setAttribute("fill", "none");
    front.setAttribute("stroke", i === 3 ? "rgba(141,176,255,.3)" : "rgba(141,176,255,.75)");
    front.setAttribute("stroke-width", i === 3 ? "1" : "1.6");
    front.setAttribute("stroke-linecap", "round");
    if (i === 3) front.setAttribute("stroke-dasharray", "3 6");
    frontSvg.appendChild(front);
    return {
      ...s,
      back,
      front,
      labels: s.labels.map((li, k) => ({ node: chip(labelLayer, TECH_LABELS[li], k ? C.red500 : C.blue300, font), phase: k * Math.PI + i * 0.9 })),
      dots: [0, 1].map((k) => ({
        node: el("span", `position:absolute;left:0;top:0;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:${dotColors[(i + k) % 3]};box-shadow:0 0 10px ${dotColors[(i + k) % 3]};`, labelLayer),
        phase: k * Math.PI + Math.PI / 2 + i,
      })),
    };
  });

  // cursor (fine pointers): turn toward it, tilt the orbit system, slow the orbits
  let tx = 0, ty = 0, cx = 0, cy = 0;
  let slow = 1, slowTarget = 1;
  if (finePointer()) {
    listen(root, "pointermove", (e) => {
      const r = root.getBoundingClientRect();
      tx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
      ty = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1);
      slowTarget = 0.35;
    }, bag);
    listen(root, "pointerleave", () => { tx = 0; ty = 0; slowTarget = 1; }, bag);
  }

  const place = (o: Orbit, theta: number, W: number, H: number, rot: number, bMul: number) => {
    const ex = Math.cos(theta) * o.a * W;
    const ey = Math.sin(theta) * o.b * bMul * W;
    const r = (rot * Math.PI) / 180;
    return { x: W / 2 + ex * Math.cos(r) - ey * Math.sin(r), y: H / 2 + ex * Math.sin(r) + ey * Math.cos(r), depth: Math.sin(theta) };
  };
  const arc = (o: Orbit, from: number, to: number, W: number, H: number, rot: number, bMul: number) => {
    let d = "";
    for (let k = 0; k <= 48; k++) {
      const p = place(o, from + ((to - from) * k) / 48, W, H, rot, bMul);
      d += `${k ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    }
    return d;
  };

  let clock = 0;
  const stop = runLoop(
    root,
    (t, dt) => {
      const k = ease(dt, 4);
      cx += (tx - cx) * k;
      cy += (ty - cy) * k;
      slow += (slowTarget - slow) * ease(dt, 3);
      clock += dt * slow;
      const W = root.clientWidth, H = root.clientHeight;
      // idle 3D turn (as in the approved preview) blended with the cursor
      const idle = 1 - Math.min(1, Math.hypot(cx, cy));
      const yaw = Math.sin(t * 0.6) * 18 * idle + cx * 32;
      const pitch = Math.sin(t * 0.45) * 5 * idle - cy * 18;
      mark.set(yaw, pitch, Math.sin(t * 1.1) * 5);
      // tilting toward the viewer opens the ellipses (bMul), turning sideways swings them (rot)
      const bMul = clamp(1 + cy * 0.55, 0.45, 1.6);
      orbits.forEach((o) => {
        const rot = o.rot + Math.sin(t * 0.25 + o.a * 10) * o.drift + cx * 9;
        o.back.setAttribute("d", arc(o, 0, Math.PI * 2, W, H, rot, bMul));
        o.front.setAttribute("d", arc(o, 0, Math.PI, W, H, rot, bMul)); // sin θ > 0 → the half nearer the viewer
        o.labels.forEach((l) => {
          const p = place(o, l.phase + clock * o.speed, W, H, rot, bMul);
          const f = (p.depth + 1) / 2;
          l.node.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-50%) scale(${0.82 + 0.18 * f})`;
          l.node.style.opacity = String(0.4 + 0.6 * f);
          l.node.style.zIndex = p.depth > 0 ? "4" : "1";
        });
        o.dots.forEach((d) => {
          const p = place(o, d.phase + clock * o.speed * 1.6, W, H, rot, bMul);
          d.node.style.transform = `translate(${p.x}px,${p.y}px)`;
          d.node.style.opacity = String(0.35 + 0.65 * ((p.depth + 1) / 2));
          d.node.style.zIndex = p.depth > 0 ? "4" : "1";
        });
      });
    },
    reduce,
  );

  return () => {
    stop();
    bag.forEach((c) => c());
    root.replaceChildren();
  };
}

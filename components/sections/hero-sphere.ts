/**
 * Nexora hero emblem — "technology sphere" (the approved Preview 4 from /logo-previews, unchanged).
 *
 * A slowly turning wireframe sphere (meridians, latitude rings, red equator), a network of linked
 * nodes, two inclined outer orbits with travelling nodes, the original Nexora mark at the centre,
 * and six technology labels pinned to points on the sphere that turn with it.
 * The cursor over the emblem tilts and turns the sphere; it eases back when the cursor leaves.
 * Two canvases (behind / in front of the mark) give real depth ordering. One rAF loop, paused
 * while off-screen or the tab is hidden; prefers-reduced-motion → a single still frame.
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

/** Bare Nexora mark (no disc), centred, `widthPct` of the stage. */
function bareMark(parent: HTMLElement, widthPct: number, z: number) {
  const wrap = el(
    "div",
    `position:absolute;left:${50 - widthPct / 2}%;top:50%;width:${widthPct}%;aspect-ratio:656/529;transform:translateY(-50%);z-index:${z};`,
    parent,
  );
  const img = el("img", "width:100%;height:100%;object-fit:contain;display:block;filter:drop-shadow(0 18px 24px rgba(0,0,0,.5));user-select:none;", wrap);
  img.src = MARK;
  img.alt = "Nexora Internationals logo";
  img.draggable = false;
  return wrap;
}

function softLight(parent: HTMLElement, inset = "14%") {
  el("div", `position:absolute;inset:${inset};border-radius:50%;background:radial-gradient(circle,rgba(47,107,255,.22),transparent 68%);pointer-events:none;`, parent);
}

export function mountSphere(root: HTMLElement): Cleanup {
  const reduce = prefersReduced();
  const bag: Cleanup[] = [];
  softLight(root, "20%");
  const mkCanvas = (z: number) => el("canvas", `position:absolute;inset:0;width:100%;height:100%;z-index:${z};pointer-events:none;`, root);
  const backCv = mkCanvas(1);
  bareMark(root, 40, 2);
  const frontCv = mkCanvas(3);
  const labelLayer = el("div", "position:absolute;inset:0;pointer-events:none;", root);
  const bctx = backCv.getContext("2d")!;
  const fctx = frontCv.getContext("2d")!;

  // fibonacci points for the network, each linked to its two nearest neighbours
  const N = 42;
  const pts: [number, number, number][] = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = i * Math.PI * (3 - Math.sqrt(5));
    pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
  }
  const links: [number, number][] = [];
  pts.forEach((p, i) => {
    const near = pts
      .map((q, j) => ({ j, d: (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    near.forEach(({ j }) => i < j && links.push([i, j]));
  });

  const font = chipFont(root);
  const labelPts: { node: HTMLDivElement; p: [number, number, number] }[] = TECH_LABELS.map((text, i) => {
    const lat = [-0.55, 0.35, -0.1, 0.6, 0.05, -0.4][i];
    const lon = (i / TECH_LABELS.length) * Math.PI * 2 + 0.4;
    const r = Math.cos(lat) * 1.22;
    return { node: chip(labelLayer, text, i % 2 ? C.red500 : C.blue300, font), p: [Math.cos(lon) * r, Math.sin(lat) * 1.22, Math.sin(lon) * r] };
  });

  let W = 0, H = 0;
  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = root.clientWidth;
    H = root.clientHeight;
    for (const cv of [backCv, frontCv]) {
      cv.width = W * dpr;
      cv.height = H * dpr;
      cv.getContext("2d")!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  };
  size();
  const ro = new ResizeObserver(size);
  ro.observe(root);

  let tx = 0, ty = 0, cx = 0, cy = 0;
  if (finePointer()) {
    listen(root, "pointermove", (e) => {
      const r = root.getBoundingClientRect();
      tx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
      ty = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1);
    }, bag);
    listen(root, "pointerleave", () => { tx = 0; ty = 0; }, bag);
  }

  let yawBase = 0.6;
  const stop = runLoop(
    root,
    (t, dt) => {
      const k = ease(dt, 3);
      cx += (tx - cx) * k;
      cy += (ty - cy) * k;
      yawBase += dt * 0.22;
      const yaw = yawBase + cx * 0.9;
      const pitch = -0.32 + cy * 0.4;
      const R = W * 0.33;
      const f = R * 3.2;
      const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const proj = (x: number, y: number, z: number) => {
        const x1 = x * cyw + z * syw;
        const z1 = -x * syw + z * cyw;
        const y2 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        const s = f / (f - z2 * R);
        return { x: W / 2 + x1 * R * s, y: H / 2 + y2 * R * s, z: z2 };
      };
      bctx.clearRect(0, 0, W, H);
      fctx.clearRect(0, 0, W, H);

      const stroke = (pts3: [number, number, number][], color: (a: number) => string, width: number, scale = 1) => {
        for (let i = 0; i < pts3.length - 1; i++) {
          const a = proj(pts3[i][0] * scale, pts3[i][1] * scale, pts3[i][2] * scale);
          const b = proj(pts3[i + 1][0] * scale, pts3[i + 1][1] * scale, pts3[i + 1][2] * scale);
          const z = (a.z + b.z) / 2;
          const ctx = z >= 0 ? fctx : bctx;
          ctx.strokeStyle = color(z >= 0 ? 0.25 + 0.45 * z : 0.12 + 0.12 * (1 + z));
          ctx.lineWidth = width;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      };
      const circle = (fn: (u: number) => [number, number, number], n = 80) => Array.from({ length: n + 1 }, (_, i) => fn((i / n) * Math.PI * 2));

      // meridians + latitude rings
      for (let m = 0; m < 6; m++) {
        const lon = (m / 6) * Math.PI;
        stroke(circle((u) => [Math.cos(u) * Math.cos(lon), Math.sin(u), Math.cos(u) * Math.sin(lon)]), (a) => `rgba(141,176,255,${a * 0.7})`, 1);
      }
      for (const lat of [-0.75, -0.38, 0, 0.38, 0.75]) {
        const r = Math.cos(lat), y = Math.sin(lat);
        stroke(circle((u) => [Math.cos(u) * r, y, Math.sin(u) * r]), (a) => (lat === 0 ? `rgba(161,42,56,${a + 0.15})` : `rgba(141,176,255,${a * 0.6})`), lat === 0 ? 1.6 : 1);
      }
      // two outer orbit paths, inclined, with travelling nodes
      const orbitPts = (inc: number, rot: number) =>
        circle((u) => {
          const x = Math.cos(u), z = Math.sin(u);
          const y1 = -z * Math.sin(inc), z1 = z * Math.cos(inc);
          return [x * Math.cos(rot) - y1 * Math.sin(rot), x * Math.sin(rot) + y1 * Math.cos(rot), z1];
        }, 120);
      const o1 = orbitPts(1.25, 0.35), o2 = orbitPts(1.05, -0.6);
      stroke(o1, (a) => `rgba(255,255,255,${a * 0.7})`, 1.2, 1.32);
      stroke(o2, (a) => `rgba(47,107,255,${a + 0.1})`, 1.4, 1.45);

      // network links + nodes
      links.forEach(([i, j]) => {
        const a = proj(pts[i][0], pts[i][1], pts[i][2]);
        const b = proj(pts[j][0], pts[j][1], pts[j][2]);
        const z = (a.z + b.z) / 2;
        const ctx = z >= 0 ? fctx : bctx;
        ctx.strokeStyle = `rgba(141,176,255,${z >= 0 ? 0.2 + 0.35 * z : 0.08})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });
      pts.forEach((p, i) => {
        const a = proj(p[0], p[1], p[2]);
        const ctx = a.z >= 0 ? fctx : bctx;
        ctx.fillStyle = i % 7 === 0 ? `rgba(161,42,56,${0.5 + 0.5 * Math.max(a.z, 0)})` : `rgba(255,255,255,${a.z >= 0 ? 0.45 + 0.5 * a.z : 0.2})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.z >= 0 ? 1.6 + a.z * 1.4 : 1.2, 0, Math.PI * 2);
        ctx.fill();
      });
      // travelling nodes on the outer orbits
      ([[o1, 1.32, "#ffffff", 0.08], [o2, 1.45, C.red500, -0.06]] as const).forEach(([path, sc, col, sp2]) => {
        for (let q = 0; q < 2; q++) {
          const idx = Math.floor((((t * sp2 + q * 0.5) % 1) + 1) % 1 * (path.length - 1));
          const a = proj(path[idx][0] * sc, path[idx][1] * sc, path[idx][2] * sc);
          const ctx = a.z >= 0 ? fctx : bctx;
          ctx.fillStyle = col;
          ctx.shadowColor = col;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(a.x, a.y, a.z >= 0 ? 3.4 : 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // labels follow their points on the sphere, staying upright and readable
      labelPts.forEach(({ node, p }) => {
        const a = proj(p[0], p[1], p[2]);
        const fz = (a.z + 1) / 2;
        node.style.transform = `translate(${a.x}px,${a.y}px) translate(-50%,-50%) scale(${0.8 + 0.2 * fz})`;
        node.style.opacity = String(0.3 + 0.7 * fz);
        node.style.zIndex = a.z >= 0 ? "4" : "1";
      });
    },
    reduce,
  );

  return () => {
    stop();
    ro.disconnect();
    bag.forEach((c) => c());
    root.replaceChildren();
  };
}

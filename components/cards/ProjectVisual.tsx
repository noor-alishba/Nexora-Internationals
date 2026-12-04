import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Illustrated project previews drawn in SVG from what each repository actually does
 * (pipelines, scoring weights, file types…). They are diagrams, not screenshots.
 * To use real screenshots later, add `image` to a project and render <Image> instead.
 */

const palette = {
  navy: { bg: "#071433", panel: "#0B1F4D", line: "rgba(141,176,255,.25)", text: "#FFFFFF", sub: "rgba(255,255,255,.55)", accent: "#8B1E2D", accent2: "#8DB0FF" },
  red: { bg: "#C8161F", panel: "#8B1E2D", line: "rgba(255,255,255,.3)", text: "#FFFFFF", sub: "rgba(255,255,255,.7)", accent: "#071433", accent2: "#FFFFFF" },
  blue: { bg: "#1E4DB7", panel: "#2F6BFF", line: "rgba(255,255,255,.28)", text: "#FFFFFF", sub: "rgba(255,255,255,.7)", accent: "#8B1E2D", accent2: "#FFFFFF" },
  white: { bg: "#F5F7FC", panel: "#FFFFFF", line: "rgba(16,42,102,.14)", text: "#071433", sub: "rgba(7,20,51,.55)", accent: "#8B1E2D", accent2: "#1E4DB7" },
};

export default function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  const c = palette[project.theme];
  const font = "JetBrains Mono, monospace";

  const body = (() => {
    switch (project.visual) {
      case "site":
        // live website — a browser window with the project title only (no screenshot available)
        return (
          <g>
            <rect x="40" y="44" width="400" height="230" rx="12" fill={c.panel} stroke={c.line} />
            <rect x="40" y="44" width="400" height="30" rx="12" fill={c.bg} opacity=".55" />
            <circle cx="58" cy="59" r="4" fill={c.accent2} opacity=".7" />
            <circle cx="72" cy="59" r="4" fill={c.accent2} opacity=".45" />
            <circle cx="86" cy="59" r="4" fill={c.accent2} opacity=".25" />
            <rect x="110" y="51" width="250" height="16" rx="8" fill={c.bg} opacity=".6" />
            <text x="240" y="168" textAnchor="middle" fontSize="30" fontWeight="700" fill={c.text} fontFamily="Space Grotesk Variable, sans-serif">{project.title}</text>
            <text x="240" y="194" textAnchor="middle" fontSize="11" letterSpacing="2" fill={c.sub} fontFamily={font}>LIVE WEBSITE</text>
            <rect x="190" y="214" width="100" height="28" rx="14" fill={c.accent} />
            <text x="240" y="232" textAnchor="middle" fontSize="11" fill="#FFFFFF" fontFamily={font}>Visit site ↗</text>
          </g>
        );
      case "soc":
        return (
          <g>
            {project.pipeline.map((step, i) => (
              <g key={step} transform={`translate(30 ${40 + i * 34})`}>
                <rect width="170" height="26" rx="13" fill={i === 6 ? c.accent : c.panel} stroke={c.line} />
                <circle cx="14" cy="13" r="4" fill={i === 6 ? "#fff" : c.accent2} />
                <text x="26" y="17" fontSize="10.5" fill={c.text} fontFamily={font}>{step}</text>
                {i < 6 && <line x1="14" y1="26" x2="14" y2="34" stroke={c.line} strokeWidth="2" />}
              </g>
            ))}
            <g transform="translate(320 150)">
              <circle r="86" fill="none" stroke={c.line} strokeWidth="14" />
              <circle r="86" fill="none" stroke={c.accent} strokeWidth="14" strokeDasharray="450 540" strokeLinecap="round" transform="rotate(-90)" />
              <text textAnchor="middle" y="-6" fontSize="40" fontWeight="700" fill={c.text} fontFamily="Space Grotesk Variable, sans-serif">≥80</text>
              <text textAnchor="middle" y="18" fontSize="11" fill={c.sub} fontFamily={font}>CRITICAL RISK</text>
              <text textAnchor="middle" y="36" fontSize="9" fill={c.sub} fontFamily={font}>score capped at 100</text>
            </g>
            <g transform="translate(240 262)">
              <rect width="170" height="30" rx="6" fill={c.panel} stroke={c.line} />
              <text x="12" y="19" fontSize="10" fill={c.text} fontFamily={font}>👤 Analyst approval required</text>
            </g>
          </g>
        );
      case "vuln": {
        const w = [["CVSS Severity", 40], ["Internet Exposure", 20], ["Production Env", 15], ["Business Criticality", 15], ["Sensitive Data", 10]] as const;
        return (
          <g>
            <text x="30" y="46" fontSize="11" fill={c.sub} fontFamily={font}>CONTEXTUAL RISK WEIGHTS</text>
            {w.map(([label, v], i) => (
              <g key={label} transform={`translate(30 ${66 + i * 34})`}>
                <text y="10" fontSize="11" fill={c.text} fontFamily={font}>{label}</text>
                <rect y="16" width="250" height="8" rx="4" fill={c.line} />
                <rect y="16" width={v * 6.2} height="8" rx="4" fill={c.accent2} />
                <text x="262" y="24" fontSize="11" fill={c.text} fontFamily={font}>{v}%</text>
              </g>
            ))}
            {[["CRITICAL", "80–100"], ["HIGH", "60–79"], ["MEDIUM", "40–59"], ["LOW", "0–39"]].map(([l, r], i) => (
              <g key={l} transform={`translate(330 ${56 + i * 50})`}>
                <rect width="110" height="40" rx="8" fill={i === 0 ? c.accent : c.panel} stroke={c.line} />
                <text x="12" y="17" fontSize="10.5" fontWeight="700" fill="#fff" fontFamily={font}>{l}</text>
                <text x="12" y="31" fontSize="9.5" fill="rgba(255,255,255,.75)" fontFamily={font}>{r}</text>
              </g>
            ))}
            <g transform="translate(30 250)">
              {["JSON", "CSV", "PDF", "Summary"].map((t, i) => (
                <g key={t} transform={`translate(${i * 68} 0)`}>
                  <rect width="60" height="26" rx="13" fill="none" stroke={c.text} strokeOpacity=".5" />
                  <text x="30" y="17" textAnchor="middle" fontSize="10" fill={c.text} fontFamily={font}>{t}</text>
                </g>
              ))}
            </g>
          </g>
        );
      }
      case "files": {
        const files = [["photo.jpg", "jpg"], ["report.pdf", "pdf"], ["data.csv", "csv"], ["image.png", "png"]];
        return (
          <g>
            <rect x="30" y="40" width="150" height="220" rx="12" fill={c.panel} stroke={c.line} />
            <text x="46" y="64" fontSize="10" fill={c.sub} fontFamily={font}>/organize_input</text>
            {files.map(([f], i) => (
              <g key={f} transform={`translate(46 ${80 + i * 42})`}>
                <rect width="118" height="32" rx="6" fill={c.bg} stroke={c.line} />
                <text x="10" y="20" fontSize="10.5" fill={c.text} fontFamily={font}>{f}</text>
              </g>
            ))}
            <g transform="translate(196 140)">
              <rect width="60" height="36" rx="18" fill={c.accent} />
              <text x="30" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff" fontFamily={font}>n8n</text>
            </g>
            {files.map(([, ext], i) => (
              <g key={ext}>
                <path d={`M256 158 C 290 158, 290 ${70 + i * 58}, 320 ${70 + i * 58}`} stroke={c.accent} strokeWidth="1.6" fill="none" strokeDasharray="4 4" />
                <g transform={`translate(320 ${50 + i * 58})`}>
                  <path d="M0 6 a6 6 0 0 1 6-6 h28 l8 8 h68 a6 6 0 0 1 6 6 v26 a6 6 0 0 1-6 6 h-104 a6 6 0 0 1-6-6z" fill={c.accent2} opacity=".9" />
                  <text x="14" y="28" fontSize="12" fontWeight="700" fill="#fff" fontFamily={font}>{ext}/</text>
                </g>
              </g>
            ))}
          </g>
        );
      }
      case "csv":
        return (
          <g>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${30 + i * 14} ${50 + i * 26})`}>
                <rect width="140" height="110" rx="10" fill={c.panel} stroke={c.line} />
                <text x="12" y="22" fontSize="10" fill={c.text} fontFamily={font}>file_{i + 1}.csv</text>
                {[0, 1, 2, 3].map((r) => <rect key={r} x="12" y={34 + r * 16} width={110 - r * 12} height="6" rx="3" fill={c.line} />)}
              </g>
            ))}
            <path d="M200 150 H 250" stroke={c.accent2} strokeWidth="2" markerEnd="url(#arr)" />
            {["Combine", "Clean", "Dedupe", "Validate"].map((s, i) => (
              <g key={s} transform={`translate(258 ${70 + i * 38})`}>
                <rect width="82" height="28" rx="14" fill={i === 2 ? c.accent : "transparent"} stroke={c.accent2} />
                <text x="41" y="18" textAnchor="middle" fontSize="10" fill={c.text} fontFamily={font}>{s}</text>
              </g>
            ))}
            <g transform="translate(360 90)">
              <rect width="90" height="120" rx="10" fill="#fff" />
              <rect width="90" height="26" rx="10" fill="#1D6F42" />
              <text x="45" y="17" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily={font}>.XLSX</text>
              {[0, 1, 2, 3, 4].map((r) => <rect key={r} x="10" y={36 + r * 15} width="70" height="7" rx="2" fill="#D6E9DD" />)}
            </g>
          </g>
        );
      case "chat":
        return (
          <g fontFamily={font}>
            {[
              { me: true, t: "Remember my project is in n8n." },
              { me: false, t: "Got it — your project uses n8n." },
              { me: true, t: "Which tool am I using again?" },
              { me: false, t: "You mentioned n8n earlier." },
            ].map((m, i) => (
              <g key={i} transform={`translate(${m.me ? 190 : 30} ${44 + i * 56})`}>
                <rect width="250" height="40" rx="14" fill={m.me ? c.accent : c.panel} stroke={c.line} />
                <text x="14" y="25" fontSize="11" fill="#fff">{m.t}</text>
              </g>
            ))}
            <g transform="translate(30 270)">
              <rect width="200" height="22" rx="11" fill="rgba(255,255,255,.14)" />
              <text x="12" y="15" fontSize="9.5" fill="#fff">memory · llama-3.1-8b-instant</text>
            </g>
          </g>
        );
      case "writer":
        return (
          <g fontFamily={font}>
            {["LinkedIn", "Instagram", "Email"].map((p, i) => (
              <g key={p} transform={`translate(${30 + i * 96} 40)`}>
                <rect width="88" height="28" rx="14" fill={i === 0 ? c.accent : "transparent"} stroke={c.line} />
                <text x="44" y="18" textAnchor="middle" fontSize="10.5" fill={c.text}>{p}</text>
              </g>
            ))}
            <rect x="30" y="86" width="290" height="160" rx="12" fill={c.panel} stroke={c.line} />
            {[240, 260, 200, 250, 150, 220].map((w, i) => <rect key={i} x="48" y={108 + i * 21} width={w} height="7" rx="3.5" fill={i === 0 ? c.accent : c.line} />)}
            <g transform="translate(340 86)">
              <text fontSize="10" fill={c.sub} y="10">TONE</text>
              {["Professional", "Friendly", "Exciting", "Luxury", "Casual"].map((t, i) => (
                <g key={t} transform={`translate(0 ${22 + i * 26})`}>
                  <circle cx="6" cy="6" r="5" fill={i === 0 ? c.accent : "none"} stroke={c.text} strokeOpacity=".6" />
                  <text x="18" y="10" fontSize="10" fill={c.text}>{t}</text>
                </g>
              ))}
            </g>
            <g transform="translate(30 262)">
              <text fontSize="9.5" fill={c.sub}>temperature</text>
              <rect x="90" y="-6" width="120" height="4" rx="2" fill={c.line} /><circle cx="160" cy="-4" r="6" fill={c.accent} />
            </g>
          </g>
        );
      case "image":
        return (
          <g fontFamily={font}>
            <rect x="30" y="40" width="130" height="220" rx="12" fill="rgba(0,0,0,.18)" />
            {["Resolution", "Aspect", "Images", "Style"].map((l, i) => (
              <g key={l} transform={`translate(44 ${60 + i * 48})`}>
                <text fontSize="9.5" fill="rgba(255,255,255,.7)">{l}</text>
                <rect y="8" width="102" height="22" rx="6" fill="rgba(255,255,255,.15)" />
              </g>
            ))}
            {[[180, 40, 120, 120], [310, 40, 140, 70], [310, 120, 140, 140], [180, 170, 120, 90]].map(([x, y, w, h], i) => (
              <g key={i}>
                <rect x={x} y={y} width={w} height={h} rx="10" fill={["#071433", "#FFFFFF", "#1E4DB7", "#071433"][i]} />
                <circle cx={x + w * 0.65} cy={y + h * 0.35} r={Math.min(w, h) * 0.14} fill={i === 1 ? "#8B1E2D" : "#fff"} opacity=".9" />
                <path d={`M${x} ${y + h - 10} L ${x + w * 0.35} ${y + h * 0.55} L ${x + w * 0.6} ${y + h - 18} L ${x + w} ${y + h * 0.5} V ${y + h - 10} Z`} fill={i === 1 ? "#1E4DB7" : "#8B1E2D"} opacity=".85" />
              </g>
            ))}
          </g>
        );
    }
  })();

  return (
    <svg viewBox="0 0 480 310" className={cn("h-full w-full", className)} role="img" aria-label={`Illustration of ${project.title}`}>
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10z" fill={c.accent2} />
        </marker>
        <pattern id={`grid-${project.id}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke={c.line} strokeWidth=".6" />
        </pattern>
      </defs>
      <rect width="480" height="310" fill={c.bg} />
      <rect width="480" height="310" fill={`url(#grid-${project.id})`} opacity=".6" />
      <g>
        <circle cx="20" cy="18" r="4" fill="#8B1E2D" />
        <circle cx="34" cy="18" r="4" fill="#FFFFFF" opacity=".85" />
        <circle cx="48" cy="18" r="4" fill="#2F6BFF" />
      </g>
      {body}
    </svg>
  );
}

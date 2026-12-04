"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { GithubIcon as Github } from "@/components/ui/GithubIcon";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, type PanInfo } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, FileCode2, ExternalLink, Images, Pause, Play, PenTool } from "lucide-react";
import type { Project } from "@/data/projects";
import ProjectMedia from "@/components/cards/ProjectMedia";
import { playSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 5500;

/**
 * Premium stacked / swapping project deck.
 * - layered cards with depth, scale and rotation
 * - front card flies out and tucks behind the stack on swap
 * - drag / swipe, arrow keys, buttons, numbered index and autoplay (pauses on hover, focus or off-screen)
 * Works with any number of projects — client UI/UX projects show their real cover image,
 * GitHub projects their SVG illustration.
 */
export default function ProjectDeck({ projects, dark = true }: { projects: Project[]; dark?: boolean }) {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [flying, setFlying] = useState<string | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { amount: 0.35 });
  const reduce = useReducedMotionSafe();
  const n = projects.length;

  const go = useCallback(
    (d: 1 | -1, silent = false) => {
      setDir(d);
      setActive((a) => {
        if (d === 1) setFlying(projects[a]?.id ?? null);
        return (a + d + n) % n;
      });
      if (!silent) playSound("swap");
    },
    [n, projects],
  );

  useEffect(() => {
    if (!flying) return;
    const id = window.setTimeout(() => setFlying(null), 900);
    return () => window.clearTimeout(id);
  }, [flying]);

  const jump = (i: number) => {
    if (i === active) return;
    setDir(i > active ? 1 : -1);
    setFlying(null);
    setActive(i);
    playSound("swap");
  };

  useEffect(() => {
    if (paused || userPaused || !inView || reduce || n < 2) return;
    const id = window.setTimeout(() => go(1, true), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, userPaused, inView, reduce, go, n]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 500) go(info.offset.x < 0 ? 1 : -1);
  };

  if (!n) return null;
  const p = projects[active];

  return (
    <div
      ref={wrap}
      className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* ── Details of the active project ─────────────────────── */}
      <div className="order-2 lg:order-1" aria-live="polite">
        <div className="mb-8 flex items-center gap-4 font-mono text-sm">
          <span className={cn("text-5xl font-bold tracking-tighter", "text-red")}>{p.number}</span>
          <span className={cn(dark ? "text-white/40" : "text-navy-900/40")}>/ {String(n).padStart(2, "0")}</span>
          <span className={cn("ml-2 h-px flex-1", dark ? "bg-white/15" : "bg-navy-900/15")} />
        </div>
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={p.id}
            custom={dir}
            initial={reduce ? false : { opacity: 0, y: 30 * dir }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -30 * dir }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className={cn("font-mono text-xs uppercase tracking-[0.2em]", dark ? "text-blue-300" : "text-blue-600")}>{p.category}</p>
            <h3 className={cn("mt-4 text-display-md", dark ? "text-white" : "text-navy-900")}>{p.title}</h3>
            {p.summary && <p className={cn("mt-5 max-w-xl text-lg leading-relaxed", dark ? "text-white/70" : "text-navy-900/70")}>{p.summary}</p>}
            {p.tech.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                {p.tech.map((t) => (
                  <li key={t} className={cn("chip", dark ? "border-white/15 text-white/80" : "border-navy-900/15 text-navy-900/80")}>{t}</li>
                ))}
              </ul>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              {p.externalUrl ? (
                <a href={p.externalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-red px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-red-700" data-sound="cta">
                  <ExternalLink className="h-4 w-4" /> Visit Website
                </a>
              ) : p.kind === "client" ? (
                <Link href={`/projects/${p.id}`} className="group/cta inline-flex items-center gap-2 rounded-full bg-red px-5 py-3 font-display text-sm font-semibold text-white transition hover:bg-red-700" data-sound="cta">
                  <Images className="h-4 w-4" /> View Project Gallery
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
                </Link>
              ) : (
                <>
                  {p.repoUrl && (
                    <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-red px-5 py-3 font-display text-sm font-semibold text-white transition hover:bg-red-700" data-sound="cta">
                      <Github className="h-4 w-4" /> GitHub Repository
                    </a>
                  )}
                  <Link href={`/projects/${p.id}`} className={cn("inline-flex items-center gap-2 rounded-full border px-5 py-3 font-display text-sm font-semibold transition", dark ? "border-white/25 text-white hover:bg-white/10" : "border-navy-900/25 text-navy-900 hover:bg-navy-900 hover:text-white")}>
                    <ArrowUpRight className="h-4 w-4" /> Project Details
                  </Link>
                </>
              )}
              {p.sourceUrl && (
                <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" className={cn("inline-flex items-center gap-2 rounded-full border px-5 py-3 font-display text-sm font-semibold transition", dark ? "border-white/25 text-white hover:bg-white/10" : "border-navy-900/25 text-navy-900 hover:bg-navy-900 hover:text-white")}>
                  <FileCode2 className="h-4 w-4" /> View Source File
                </a>
              )}
              {p.liveUrl && (
                <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={cn("inline-flex items-center gap-2 rounded-full border px-5 py-3 font-display text-sm font-semibold", dark ? "border-white/25 text-white" : "border-navy-900/25 text-navy-900")}>
                  <ExternalLink className="h-4 w-4" /> Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* controls */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => go(-1)} data-sound="none" aria-label="Previous project" className={cn("grid h-12 w-12 place-items-center rounded-full border transition", dark ? "border-white/20 text-white hover:bg-white hover:text-navy-900" : "border-navy-900/20 text-navy-900 hover:bg-navy-900 hover:text-white")}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(1)} data-sound="none" aria-label="Next project" className="grid h-12 w-12 place-items-center rounded-full bg-red text-white transition hover:bg-red-700">
            <ArrowRight className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => setUserPaused((v) => !v)} aria-label={userPaused ? "Resume autoplay" : "Pause autoplay"} className={cn("grid h-12 w-12 place-items-center rounded-full border transition", dark ? "border-white/20 text-white/70 hover:text-white" : "border-navy-900/20 text-navy-900/70")}>
            {userPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
          <div className="ml-2 flex flex-wrap gap-1.5" role="tablist" aria-label="Choose project">
            {projects.map((pr, i) => (
              <button
                key={pr.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`${pr.number} ${pr.title}`}
                data-sound="none"
                onClick={() => jump(i)}
                className={cn(
                  "relative h-9 min-w-9 overflow-hidden rounded-full px-2.5 font-mono text-[11px] transition",
                  i === active ? "bg-white text-navy-900" : dark ? "bg-white/10 text-white/60 hover:bg-white/20" : "bg-navy-900/10 text-navy-900/60",
                )}
              >
                {pr.number}
                {i === active && !paused && !userPaused && inView && !reduce && (
                  <motion.span key={`bar-${active}`} className="absolute bottom-0 left-0 h-[3px] bg-red" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }} />
                )}
              </button>
            ))}
          </div>
        </div>
        <p className={cn("mt-4 font-mono text-[11px] uppercase tracking-widest", dark ? "text-white/35" : "text-navy-900/40")}>Drag, swipe or use ← → keys</p>
      </div>

      {/* ── The stacked deck ─────────────────────────────────── */}
      <div
        className="relative order-1 mx-auto aspect-[480/440] w-full max-w-[620px] outline-none lg:order-2"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Project cards"
        onKeyDown={onKey}
        style={{ perspective: 1400 }}
      >
        {projects.map((pr, i) => {
          const depth = (i - active + n) % n;
          const wasFront = flying === pr.id;
          const visible = depth < 4 || wasFront;
          const front = depth === 0;
          return (
            <motion.article
              key={pr.id}
              className={cn("absolute inset-x-0 top-[17%] mx-auto w-[92%] overflow-hidden rounded-[22px] shadow-[0_40px_80px_-30px_rgba(0,0,0,.65)] ring-1", dark ? "ring-white/15" : "ring-navy-900/10", front ? "cursor-grab active:cursor-grabbing" : "pointer-events-none")}
              style={{ transformOrigin: "50% 0%" }}
              initial={false}
              animate={
                reduce
                  ? { opacity: front ? 1 : 0, zIndex: n - depth }
                  : wasFront
                    ? {
                        x: ["0%", "75%", "0%"],
                        y: [0, -30, -depth * 30],
                        rotate: [0, 16, depth % 2 ? 3 : -3],
                        scale: [1, 0.95, 1 - depth * 0.07],
                        zIndex: [n + 1, n + 1, 0],
                        opacity: [1, 1, depth < 4 ? 1 - depth * 0.12 : 0],
                      }
                    : {
                        x: "0%",
                        y: -depth * 30,
                        rotate: depth === 0 ? 0 : depth % 2 ? 2.5 : -2.5,
                        scale: 1 - depth * 0.07,
                        zIndex: n - depth,
                        opacity: visible ? 1 - depth * 0.12 : 0,
                        filter: depth === 0 ? "brightness(1)" : `brightness(${1 - depth * 0.15})`,
                      }
              }
              transition={wasFront ? { duration: 0.85, times: [0, 0.45, 1], ease: [0.65, 0, 0.35, 1] } : { type: "spring", stiffness: 160, damping: 22 }}
              drag={front && !reduce ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDragEnd={onDragEnd}
              aria-hidden={!front}
            >
              <div className="relative aspect-[480/310] w-full select-none">
                <ProjectMedia project={pr} priority={i === 0} />
              </div>
              <div className={cn("flex items-center justify-between gap-4 px-5 py-4", pr.theme === "white" ? "bg-white text-navy-900" : "bg-navy-950 text-white")}>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-red">{pr.number} · {pr.category}</p>
                  <p className="truncate font-display text-lg font-bold tracking-tight">{pr.title}</p>
                </div>
                {pr.externalUrl ? <ExternalLink className="h-5 w-5 shrink-0 opacity-60" aria-label="Live website" /> : pr.kind === "client" ? <PenTool className="h-5 w-5 shrink-0 opacity-60" aria-label="UI/UX design project" /> : <Github className="h-5 w-5 shrink-0 opacity-60" />}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

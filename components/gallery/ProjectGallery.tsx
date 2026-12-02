"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2, MapPin, PenTool } from "lucide-react";
import type { ProjectImage } from "@/data/projects";
import FlipCard from "@/components/gallery/FlipCard";
import Lightbox from "@/components/gallery/Lightbox";
import Reveal from "@/components/animations/Reveal";

/**
 * A project's own gallery: one 3D flip card per supplied image (any count).
 * Front = the actual design; back = what it is + a button to view the full-size image.
 */
export default function ProjectGallery({
  images,
  title,
  client,
  location,
  tools,
  position = "top",
}: {
  /** object-position for the card fronts: "top" for long page screenshots, "center" for product shots. */
  position?: "top" | "center";
  images: ProjectImage[];
  title: string;
  client?: string;
  location?: string;
  tools: string[];
}) {
  const [open, setOpen] = useState<number | null>(null);
  const n = images.length;

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label={`${title} — ${n} images`}>
        {images.map((img, i) => (
          <Reveal as="li" key={img.src} delay={(i % 3) * 0.08} className="aspect-[4/5]">
            <FlipCard
              className="h-full"
              label={img.label}
              front={
                <>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw"
                    className={`object-cover ${position === "top" ? "object-top" : "object-center"} transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]`}
                  />
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950/90 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-red-300">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</p>
                      <p className="truncate font-display text-lg font-bold">{img.label}</p>
                    </div>
                    <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/80 backdrop-blur">Flip</span>
                  </div>
                </>
              }
              back={
                <div className="relative flex h-full flex-col p-7">
                  <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-60" />
                  <div className="relative flex h-full flex-col">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-red-300">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</p>
                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">{img.label}</h3>
                    <p className="mt-2 text-sm text-white/65">{title}</p>
                    <ul className="mt-5 space-y-2 text-sm text-white/75">
                      {client && <li className="flex items-center gap-2"><PenTool className="h-4 w-4 text-red" />{client}</li>}
                      {location && <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-red" />{location}</li>}
                    </ul>
                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Skills & tools">
                      {tools.map((t) => <li key={t} className="chip border-white/15 text-white/75">{t}</li>)}
                    </ul>
                    <button
                      type="button"
                      onClick={() => setOpen(i)}
                      data-sound="open"
                      className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-red px-5 py-3 font-display text-sm font-semibold text-white transition hover:bg-red-700"
                    >
                      <Maximize2 className="h-4 w-4" /> View full design
                    </button>
                  </div>
                </div>
              }
            />
          </Reveal>
        ))}
      </ul>
      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onIndex={setOpen} title={title} />
    </>
  );
}

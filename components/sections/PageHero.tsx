import SplitReveal from "@/components/animations/SplitReveal";
import Reveal from "@/components/animations/Reveal";
import NetworkCanvas from "@/components/animations/NetworkCanvas";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

type Props = { eyebrow: string; title: string; intro: string; crumbs: { href: string; label: string }[]; titleClassName?: string };

/** Inner-page hero: navy, live network canvas, red stripe edge, breadcrumb, page label. */
export default function PageHero({ eyebrow, title, intro, crumbs, titleClassName = "text-display-xl" }: Props) {
  return (
    <section className="noise relative overflow-hidden bg-navy-950 pb-20 pt-40 text-white md:pb-28 md:pt-48">
      <div aria-hidden className="bg-grid-dark absolute inset-0" />
      <NetworkCanvas className="absolute inset-0 h-full w-full opacity-70" density={0.6} />
      <div aria-hidden className="stripes-rw absolute bottom-0 right-0 h-2 w-1/2 opacity-90" />
      <div className="container-site relative">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3" />
                  {i === crumbs.length - 1 ? <span aria-current="page" className="text-red-300">{c.label}</span> : <Link href={c.href} className="hover:text-white">{c.label}</Link>}
                </li>
              ))}
            </ol>
          </nav>
          <p className="eyebrow mb-7 text-blue-300">{eyebrow}</p>
        </Reveal>
        <SplitReveal as="h1" text={title} accentClass="" immediate delay={0.35} className={`max-w-5xl ${titleClassName}`} />
        <Reveal delay={0.5}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">{intro}</p>
        </Reveal>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />
    </section>
  );
}

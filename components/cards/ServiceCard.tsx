import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import ServiceVisual from "@/components/cards/ServiceVisual";
import TiltCard from "@/components/cards/TiltCard";
import { cn } from "@/lib/utils";

const tones = ["bg-navy-900", "bg-red", "bg-blue-600", "bg-navy-800"];

export default function ServiceCard({ service, index, large }: { service: Service; index: number; large?: boolean }) {
  return (
    <TiltCard className={cn("h-full rounded-[28px] text-white", tones[index % tones.length])}>
      <Link href={`/services/${service.slug}`} className="relative flex h-full flex-col p-8 md:p-10" data-cursor="Explore">
        <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-40" />
        <div className="relative flex items-start justify-between">
          <span className="font-mono text-sm text-white/60">{String(index + 1).padStart(2, "0")}</span>
          <span className={cn("grid h-11 w-11 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45", index % 4 === 1 ? "bg-white text-red" : "bg-red text-white")}>
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
        <div className={cn("relative mx-auto my-6 w-full", large ? "max-w-[300px]" : "max-w-[230px]")}>
          <ServiceVisual type={service.visual} className="h-auto w-full transition-transform duration-700 group-hover:scale-105" />
        </div>
        <div className="relative mt-auto">
          <h3 className="text-2xl tracking-tight md:text-3xl">{service.title}</h3>
          <p className="mt-3 leading-relaxed text-white/75">{service.short}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {service.tags.map((t) => <li key={t} className="chip border-white/25 text-white/85">{t}</li>)}
          </ul>
        </div>
      </Link>
    </TiltCard>
  );
}

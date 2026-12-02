import { ShieldCheck, Gauge, Layers, Eye, Handshake, Bot } from "lucide-react";
import TiltCard from "@/components/cards/TiltCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";

export const reasons = [
  { icon: Bot, title: "AI that's actually useful", text: "We apply AI where it removes real work — and tell you honestly when a simpler solution is better." },
  { icon: Eye, title: "Explainable by design", text: "Deterministic logic, clear scoring and human approval steps make our systems transparent and trustworthy." },
  { icon: Layers, title: "One team, end to end", text: "Strategy, design, engineering, automation and AI under one roof — no hand-offs between vendors." },
  { icon: ShieldCheck, title: "Security-minded", text: "Our security tooling work shapes how we handle keys, data and access on every project." },
  { icon: Gauge, title: "Built for performance", text: "Fast websites, efficient workflows and code that scales with your growth." },
  { icon: Handshake, title: "Transparent partnership", text: "Clear scope, regular demos and documentation you own. You always know where things stand." },
];

export default function WhyChoose({ dark = true }: { dark?: boolean }) {
  return (
    <section className={dark ? "section noise overflow-hidden bg-navy-950 text-white" : "section bg-white"}>
      {dark && <div aria-hidden className="bg-circuit absolute inset-0 opacity-70" />}
      <div className="container-site relative">
        <SectionHeading dark={dark} eyebrow="Why Choose Nexora" title="Why clients work with Nexora." className="mb-16" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <TiltCard className={dark ? "h-full rounded-3xl border border-white/10 bg-white/[0.04] p-8" : "h-full rounded-3xl border border-navy-900/10 bg-paper p-8"}>
                <div className="relative">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-red text-white shadow-[0_10px_30px_-8px_rgba(139,30,45,.7)]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className={dark ? "mt-7 text-2xl tracking-tight text-white" : "mt-7 text-2xl tracking-tight text-navy-900"}>{title}</h3>
                  <p className={dark ? "mt-3 leading-relaxed text-white/65" : "mt-3 leading-relaxed text-navy-900/65"}>{text}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import Button from "@/components/ui/Button";
import SplitReveal from "@/components/animations/SplitReveal";
import Reveal from "@/components/animations/Reveal";
import { Star } from "@/components/ui/Star";
import { site } from "@/data/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Big red closing call-to-action with stars & stripes texture. */
export default function CtaBand({ title = "Have a project worth *building* well?", text = "Tell us what you want to achieve. We'll come back with a clear, practical plan." }: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-red py-24 text-white md:py-32">
      <div aria-hidden className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "repeating-linear-gradient(0deg,#fff 0 22px,transparent 22px 44px)" }} />
      <div aria-hidden className="absolute -left-10 top-0 h-full w-[42%] bg-navy-900 [clip-path:polygon(0_0,100%_0,78%_100%,0_100%)]">
        <div className="bg-stars h-full w-full opacity-40" />
      </div>
      <div className="container-site relative grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="hidden lg:flex lg:flex-wrap lg:gap-5">
          {Array.from({ length: 9 }).map((_, i) => (
            <Star key={i} className="h-10 w-10 text-white" />
          ))}
        </div>
        <div>
          <SplitReveal text={title} accentClass="" className="text-display-lg" />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-lg text-white/85">{text}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/contact" variant="white" sound="cta">Start Your Project</Button>
              <Button href={`mailto:${site.contact.email}`} variant="outline-light" external icon={false}>{site.contact.email}</Button>
              <a href={site.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-4 font-display text-[15px] font-semibold tracking-tight text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,.45)] transition-transform duration-300 hover:-translate-y-0.5">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

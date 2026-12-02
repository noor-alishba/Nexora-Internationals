import SplitReveal from "@/components/animations/SplitReveal";
import Reveal from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

type Props = {
  /** Internal section label — kept for reference, not displayed (titles already name the section). */
  eyebrow?: string;
  title: string;
  intro?: string;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
};

export default function SectionHeading({ title, intro, dark, align = "left", className, as = "h2" }: Props) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <SplitReveal as={as} text={title} accentClass="" className={cn("text-display-lg", dark ? "text-white" : "text-navy-900")} />
      {intro && (
        <Reveal delay={0.15}>
          <p className={cn("mt-7 max-w-2xl text-lg leading-relaxed", dark ? "text-white/70" : "text-navy-900/70", align === "center" && "mx-auto")}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

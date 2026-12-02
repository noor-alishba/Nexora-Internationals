import Marquee from "@/components/ui/Marquee";
import SectionHeading from "@/components/ui/SectionHeading";

/** Technologies taken from Nexora's real project repositories + the website stack. */
const rowA = ["Python", "LangGraph", "LangChain", "Groq", "Llama 3.1", "OpenAI gpt-oss", "Streamlit", "Gradio", "Pydantic", "Pandas", "scikit-learn", "ReportLab"];
const rowB = ["n8n", "Node.js", "Express.js", "JavaScript", "TypeScript", "Next.js", "React", "Tailwind CSS", "GSAP", "Framer Motion", "Pytest", "GitHub"];

export default function TechStack() {
  return (
    <section className="section overflow-hidden bg-paper">
      <div aria-hidden className="bg-grid-light absolute inset-0" />
      <div className="container-site relative mb-16">
        <SectionHeading eyebrow="Technology & Innovation" title="A modern, *production-grade* stack." intro="These are the tools behind our shipped projects — chosen for reliability, speed and long-term maintainability." />
      </div>
      <div className="relative space-y-4">
        <Marquee>
          {rowA.map((t) => (
            <span key={t} className="mx-2 rounded-2xl border border-navy-900/10 bg-white px-7 py-5 font-display text-xl font-semibold tracking-tight text-navy-900 shadow-sm md:text-2xl">{t}</span>
          ))}
        </Marquee>
        <Marquee reverse>
          {rowB.map((t, i) => (
            <span key={t} className={i % 3 === 0 ? "mx-2 rounded-2xl bg-red px-7 py-5 font-display text-xl font-semibold tracking-tight text-white md:text-2xl" : "mx-2 rounded-2xl bg-navy-900 px-7 py-5 font-display text-xl font-semibold tracking-tight text-white md:text-2xl"}>{t}</span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

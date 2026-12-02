import PageHero from "@/components/sections/PageHero";
import FaqExplorer from "@/components/sections/FaqExplorer";
import CtaBand from "@/components/sections/CtaBand";
import { faqs } from "@/data/faqs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "FAQs",
  description: "Answers about Nexora Internationals' AI solutions, automation, web and software development, working process, project requirements and technical support.",
  path: "/faqs",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqsPage() {
  return (
    <>
      <PageHero eyebrow="Frequently Asked Questions" crumbs={[{ href: "/faqs", label: "FAQs" }]} title="Everything you *want* to know." intro="Services, AI, automation, development, how we work together and technical support — all in one place." />
      <section className="section bg-paper">
        <div aria-hidden className="bg-grid-light absolute inset-0" />
        <div className="container-site relative"><FaqExplorer /></div>
      </section>
      <CtaBand title="Still have a *question*?" text="Send us a message and a real person will get back to you." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}

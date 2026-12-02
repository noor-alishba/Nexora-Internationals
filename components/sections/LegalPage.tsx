import PageHero from "@/components/sections/PageHero";

export type LegalSection = { h: string; p: string[] };

export default function LegalPage({ title, path, label, updated, sections }: { title: string; path: string; label: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" crumbs={[{ href: path, label }]} title={title} intro={`Last updated: ${updated}`} />
      <section className="section bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-[0.3fr_1fr]">
          <nav aria-label="On this page" className="hidden lg:sticky lg:top-32 lg:block lg:self-start">
            <ol className="space-y-2 border-l-2 border-navy-900/10 pl-5 text-sm">
              {sections.map((s, i) => <li key={s.h}><a href={`#s${i}`} className="text-navy-900/60 hover:text-red">{s.h}</a></li>)}
            </ol>
          </nav>
          <div className="max-w-3xl space-y-12">
            {sections.map((s, i) => (
              <section key={s.h} id={`s${i}`} className="scroll-mt-28">
                <h2 className="text-display-sm text-navy-900"><span className="mr-3 font-mono text-base text-red">{String(i + 1).padStart(2, "0")}</span>{s.h}</h2>
                {s.p.map((p) => <p key={p} className="mt-4 leading-relaxed text-navy-900/75">{p}</p>)}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import Accordion from "@/components/ui/Accordion";
import { faqCategories, faqs, type FaqCategory } from "@/data/faqs";
import { cn } from "@/lib/utils";

export default function FaqExplorer() {
  const [cat, setCat] = useState<FaqCategory | "All">("All");
  const [q, setQ] = useState("");
  const list = useMemo(
    () => faqs.filter((f) => (cat === "All" || f.category === cat) && (q.trim() === "" || (f.q + f.a).toLowerCase().includes(q.toLowerCase()))),
    [cat, q],
  );
  return (
    <div className="grid gap-12 lg:grid-cols-[0.32fr_1fr]">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <label className="relative block">
          <span className="sr-only">Search questions</span>
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-900/40" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions…" className="w-full rounded-full border border-navy-900/15 bg-white py-3.5 pl-11 pr-4 outline-none transition focus:border-red" />
        </label>
        <div className="mt-6 flex flex-wrap gap-2 lg:flex-col" role="tablist" aria-label="FAQ categories">
          {(["All", ...faqCategories] as const).map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={cn("relative rounded-full px-5 py-2.5 text-left text-sm font-medium transition-colors", cat === c ? "text-white" : "text-navy-900/70 hover:text-navy-900")}
            >
              {cat === c && <motion.span layoutId="faq-cat" className="absolute inset-0 rounded-full bg-red" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <h2 className="sr-only">Frequently asked questions</h2>
        {list.length ? (
          <Accordion key={cat + q} items={list} />
        ) : (
          <p className="rounded-2xl bg-white p-8 text-navy-900/70">No questions match your search. Try another word, or ask us directly on the contact page.</p>
        )}
      </div>
    </div>
  );
}

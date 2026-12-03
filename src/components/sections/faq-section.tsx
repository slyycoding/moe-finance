import { Plus } from "lucide-react";
import { FAQS } from "@/lib/site";

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-16 sm:py-24" style={{ backgroundColor: "var(--bg)" }}>
      <div className="container grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-3">Questions</p>
          <h2 id="faq-title" className="section-title mb-4">Frequently asked</h2>
          <p className="text-base leading-relaxed" style={{ color: "var(--text-body)" }}>
            Something else on your mind? Moe is happy to answer it on a quick call.
          </p>
        </div>

        <div className="card divide-y" style={{ borderColor: "var(--border)" }}>
          {FAQS.map(({ q, a }) => (
            <details key={q} className="faq group px-5 sm:px-6" style={{ borderColor: "var(--border)" }}>
              <summary className="flex items-center justify-between gap-4 py-5 text-base sm:text-[1.0625rem] font-semibold" style={{ color: "var(--text)" }}>
                {q}
                <Plus className="faq-icon w-5 h-5 flex-shrink-0" style={{ color: "var(--navy)" }} aria-hidden />
              </summary>
              <p className="pb-5 -mt-1 text-[0.9375rem] leading-relaxed" style={{ color: "var(--text-body)" }}>
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

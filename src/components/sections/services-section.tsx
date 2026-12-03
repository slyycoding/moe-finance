import Link from "next/link";
import { Home, RefreshCcw, Key, Car, Briefcase, ShieldCheck, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/site";

const icons = {
  "home-loans": Home,
  refinancing: RefreshCcw,
  "first-home-buyers": Key,
  "vehicle-finance": Car,
  "business-finance": Briefcase,
  "specialist-lending": ShieldCheck,
} as const;

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-16 sm:py-24" style={{ backgroundColor: "var(--bg)" }}>
      <div className="container">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="eyebrow mb-3">What we do</p>
          <h2 id="services-title" className="section-title mb-4">Finance for every stage of life</h2>
          <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-body)" }}>
            From your first home to growing your business — the right loan, with the right lender, structured properly.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ slug, title, desc, formValue }) => {
            const Icon = icons[slug];
            return (
              <li key={slug}>
                <Link
                  href={`/contact/?type=${encodeURIComponent(formValue)}`}
                  className="card card-hover group flex h-full flex-col p-6"
                >
                  <span className="icon-tile mb-5" aria-hidden>
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-lg font-semibold mb-2">{title}</h3>
                  <p className="text-[0.9375rem] leading-relaxed flex-1 mb-5" style={{ color: "var(--text-body)" }}>
                    {desc}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: "var(--navy)" }}>
                    Enquire about {title.toLowerCase()}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

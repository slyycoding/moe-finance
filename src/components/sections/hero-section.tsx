import Link from "next/link";
import { Phone, Check, GraduationCap, Languages, MapPin } from "lucide-react";
import { SITE, STATS } from "@/lib/site";

const assurances = [
  "Free, no-obligation consultation",
  "One broker from first call to settlement",
  "Decisions typically within 24–48 hours",
];

const credentials = [
  { icon: GraduationCap, text: "Diploma of Finance & Mortgage Broking" },
  { icon: Languages, text: "English & Arabic speaking" },
  { icon: MapPin, text: "Melbourne based · Australia-wide" },
];

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative pt-[calc(var(--header-h)+3rem)] pb-16 sm:pt-[calc(var(--header-h)+4.5rem)] sm:pb-24"
      style={{ backgroundColor: "var(--navy)", backgroundImage: "radial-gradient(ellipse 70% 60% at 85% 0%, rgba(37,55,165,0.55), transparent)" }}
    >
      <div className="container grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-5">Finance broker · Melbourne</p>
          <h1
            id="hero-title"
            className="text-[2.25rem] leading-[1.08] sm:text-5xl lg:text-[3.5rem] font-bold mb-6"
            style={{ color: "#fff" }}
          >
            The right loan, from a broker who <span style={{ color: "var(--gold)" }}>works for you.</span>
          </h1>
          <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "rgba(255,255,255,0.78)" }}>
            Home loans, refinancing, vehicle and business finance. Moe compares 65+ lenders, handles the paperwork
            and stays with you long after settlement.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <Link href="/contact/" className="btn btn-gold btn-lg">
              Book a free call
            </Link>
            <a href={SITE.phoneHref} className="btn btn-ghost-light btn-lg">
              <Phone className="w-4 h-4" aria-hidden />
              {SITE.phoneDisplay}
            </a>
          </div>

          <ul className="space-y-2.5">
            {assurances.map((a) => (
              <li key={a} className="flex items-center gap-2.5 text-[0.9375rem]" style={{ color: "rgba(255,255,255,0.82)" }}>
                <Check className="w-4 h-4 flex-shrink-0" style={{ color: "var(--gold)" }} strokeWidth={2.5} aria-hidden />
                {a}
              </li>
            ))}
          </ul>
        </div>

        {/* Trust panel */}
        <div
          className="rounded-2xl p-6 sm:p-8"
          style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)" }}
        >
          <dl className="grid grid-cols-3 gap-4 pb-6 mb-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.14)" }}>
            {STATS.map(({ value, label }) => (
              <div key={label} className="text-center">
                <dt className="sr-only">{label}</dt>
                <dd className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--gold)" }}>
                  {value}
                </dd>
                <dd className="text-xs sm:text-sm mt-1" style={{ color: "rgba(255,255,255,0.7)" }} aria-hidden>
                  {label}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-sm font-semibold text-white mb-1">{SITE.broker}</p>
          <p className="text-sm mb-4" style={{ color: "rgba(255,255,255,0.7)" }}>
            Principal Broker, Moe Financial
          </p>
          <ul className="space-y-3">
            {credentials.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm" style={{ color: "rgba(255,255,255,0.82)" }}>
                <Icon className="w-4 h-4 flex-shrink-0" style={{ color: "var(--gold)" }} aria-hidden />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

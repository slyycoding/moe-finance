import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

const credentials = [
  "Diploma of Finance & Mortgage Broking",
  "Certificate IV in Finance & Mortgage Broking",
  "4+ years in Australian finance and lending",
  "Access to 65+ banks and specialist lenders",
  "Bilingual — English and Arabic",
];

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-16 sm:py-24" style={{ backgroundColor: "var(--bg)" }}>
      <div className="container grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16 items-start">
        <div>
          <p className="eyebrow mb-3">About Moe</p>
          <h2 id="about-title" className="section-title mb-6">A broker who treats your goals like his own</h2>
          <div className="space-y-4 text-base sm:text-[1.0625rem] leading-relaxed" style={{ color: "var(--text-body)" }}>
            <p>
              Mohammed Elsayyed — known as Moe — is a Melbourne-based finance broker with over four years of experience
              helping Australians access the right lending.
            </p>
            <p>
              After qualifying as a Business Manager at one of Australia&apos;s largest automotive dealership groups, Moe
              launched his own brokerage in 2022. Today the business runs almost entirely on referrals — clients come back,
              and bring family and friends with them.
            </p>
            <p>
              Moe is known for the deals others walk away from: self-employed borrowers, complex income and credit-impaired
              applicants. His approach is simple — it is never just a &ldquo;no&rdquo;; there is always an option worth exploring.
            </p>
          </div>
        </div>

        <aside className="card p-6 sm:p-8" aria-label="Credentials">
          <h3 className="text-lg font-semibold mb-5">Qualifications & experience</h3>
          <ul className="space-y-3.5 mb-7">
            {credentials.map((c) => (
              <li key={c} className="flex items-start gap-3 text-[0.9375rem]" style={{ color: "var(--text-body)" }}>
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color: "var(--navy)" }} aria-hidden />
                {c}
              </li>
            ))}
          </ul>
          <Link href="/contact/" className="btn btn-navy w-full">
            Talk to Moe
          </Link>
        </aside>
      </div>
    </section>
  );
}

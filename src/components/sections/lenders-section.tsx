import { LENDERS } from "@/lib/site";

/** Static lender panel — replaces the infinite marquee and imitation bank logos. */
export function LendersSection() {
  return (
    <section aria-labelledby="lenders-title" className="py-10 sm:py-12" style={{ backgroundColor: "#fff", borderBottom: "1px solid var(--border)" }}>
      <div className="container">
        <h2 id="lenders-title" className="text-center text-xs font-semibold uppercase tracking-[0.14em] mb-6" style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", letterSpacing: "0.14em" }}>
          Access to 65+ lenders, including
        </h2>
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 sm:gap-x-10">
          {LENDERS.map((name) => (
            <li key={name} className="text-base sm:text-lg font-semibold" style={{ color: "#64748b" }}>
              {name}
            </li>
          ))}
        </ul>
        <p className="text-center text-xs mt-6" style={{ color: "var(--text-muted)" }}>
          Panel examples only. Lender availability may vary.
        </p>
      </div>
    </section>
  );
}

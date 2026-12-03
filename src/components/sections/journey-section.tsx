const steps = [
  {
    title: "Free consultation",
    desc: "A short call to understand your goals, income and timeframe. No jargon, no obligation.",
  },
  {
    title: "Compare lenders",
    desc: "Moe matches you with the best fit from 65+ banks and specialist lenders.",
  },
  {
    title: "Application & approval",
    desc: "Your application is structured and lodged for you. Most decisions arrive within 24–48 hours.",
  },
  {
    title: "Settlement & beyond",
    desc: "Moe sees you through settlement and stays on hand for reviews and your next move.",
  },
];

export function JourneySection() {
  return (
    <section id="process" aria-labelledby="process-title" className="py-16 sm:py-24" style={{ backgroundColor: "#fff" }}>
      <div className="container">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="eyebrow mb-3">How it works</p>
          <h2 id="process-title" className="section-title">Four clear steps. One broker throughout.</h2>
        </div>

        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map(({ title, desc }, i) => (
            <li key={title} className="pt-5" style={{ borderTop: "2px solid var(--navy)" }}>
              <span className="block text-sm font-semibold mb-2" style={{ color: "var(--navy-mid)" }} aria-hidden>
                Step {i + 1}
              </span>
              <h3 className="text-lg font-semibold mb-2">{title}</h3>
              <p className="text-[0.9375rem] leading-relaxed" style={{ color: "var(--text-body)" }}>
                {desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmad K.",
    context: "Business owner",
    quote: "Moe got me approved when three other brokers said no. He structured the deal perfectly and had me driving within 48 hours.",
  },
  {
    name: "Sarah M.",
    context: "First home buyer",
    quote: "As someone new to Australia I was overwhelmed. Moe explained everything clearly, made me feel comfortable and found a great rate.",
  },
  {
    name: "David T.",
    context: "Tradesman",
    quote: "Equipment finance approved the same week. Moe knows exactly what lenders want. I've already referred three mates — all approved.",
  },
  {
    name: "Nadia R.",
    context: "Small business owner",
    quote: "Moe helped me get a business loan when my credit was not perfect. He never gives up on finding a solution.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="py-16 sm:py-24" style={{ backgroundColor: "#fff" }}>
      <div className="container">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="eyebrow mb-3">Client reviews</p>
          <h2 id="reviews-title" className="section-title mb-4">Built on referrals</h2>
          <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-body)" }}>
            Most new clients come from people Moe has already helped.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {testimonials.map(({ name, context, quote }) => (
            <li key={name}>
              <figure className="card flex h-full flex-col p-6 sm:p-7">
                <div className="flex gap-0.5 mb-4" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4" style={{ fill: "var(--gold)", color: "var(--gold)" }} aria-hidden />
                  ))}
                </div>
                <blockquote className="flex-1 mb-5 text-base leading-relaxed" style={{ color: "var(--text)" }}>
                  <p>&ldquo;{quote}&rdquo;</p>
                </blockquote>
                <figcaption className="text-sm">
                  <span className="font-semibold" style={{ color: "var(--text)" }}>{name}</span>
                  <span style={{ color: "var(--text-muted)" }}> · {context}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

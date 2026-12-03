import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { SITE } from "@/lib/site";

/** Single closing call-to-action — replaces the separate booking + contact CTA blocks. */
export function FinalCtaSection() {
  return (
    <section aria-labelledby="cta-title" className="on-dark py-16 sm:py-24" style={{ backgroundColor: "var(--navy)" }}>
      <div className="container max-w-3xl text-center">
        <h2 id="cta-title" className="section-title mb-4" style={{ color: "#fff" }}>
          Let&apos;s find the right loan for you
        </h2>
        <p className="text-base sm:text-lg leading-relaxed mb-8 mx-auto max-w-xl" style={{ color: "rgba(255,255,255,0.78)" }}>
          Book a free, no-obligation call. Moe personally responds to every enquiry, usually within 24 hours.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 mb-6">
          <Link href="/contact/" className="btn btn-gold btn-lg">
            Book a free call
          </Link>
          <a href={SITE.phoneHref} className="btn btn-ghost-light btn-lg">
            <Phone className="w-4 h-4" aria-hidden />
            {SITE.phoneDisplay}
          </a>
        </div>
        <a href={SITE.emailHref} className="link-muted inline-flex items-center gap-2 text-sm">
          <Mail className="w-4 h-4" aria-hidden />
          {SITE.email}
        </a>
      </div>
    </section>
  );
}

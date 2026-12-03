import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { MoeLogo } from "@/components/logo";
import { SITE } from "@/lib/site";

const serviceLinks = [
  { title: "Home Loans", type: "Home Loan" },
  { title: "Refinancing", type: "Refinancing" },
  { title: "First Home Buyers", type: "First Home Buyer" },
  { title: "Vehicle Finance", type: "Vehicle Finance" },
  { title: "Business Finance", type: "Business Finance" },
];

const companyLinks = [
  { title: "How It Works", href: "/#process" },
  { title: "About Moe", href: "/#about" },
  { title: "Reviews", href: "/#reviews" },
  { title: "FAQ", href: "/#faq" },
  { title: "Contact", href: "/contact/" },
];

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const headingClass = "text-xs font-semibold uppercase tracking-[0.14em] mb-4";
const headingStyle = { color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-body)" };

export function FooterSection() {
  return (
    <footer className="on-dark py-12 sm:py-14" style={{ backgroundColor: "var(--navy-dark)" }}>
      <div className="container">
        <div className="grid gap-10 pb-10 mb-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]" style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div className="space-y-4">
            <MoeLogo className="h-9 w-auto" />
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,0.65)" }}>
              Home loans, refinancing, vehicle and business finance for Australians — from a Melbourne broker who stays with you.
            </p>
          </div>

          <nav aria-label="Services">
            <h2 className={headingClass} style={headingStyle}>Services</h2>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s.title}>
                  <Link href={`/contact/?type=${encodeURIComponent(s.type)}`} className="link-muted text-sm">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className={headingClass} style={headingStyle}>Company</h2>
            <ul className="space-y-2.5">
              {companyLinks.map((c) => (
                <li key={c.title}>
                  <a href={c.href} className="link-muted text-sm">
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={headingClass} style={headingStyle}>Contact</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={SITE.phoneHref} className="link-muted inline-flex items-center gap-2">
                  <Phone className="w-4 h-4" aria-hidden /> {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={SITE.emailHref} className="link-muted inline-flex items-center gap-2 break-all">
                  <Mail className="w-4 h-4 flex-shrink-0" aria-hidden /> {SITE.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2" style={{ color: "rgba(255,255,255,0.7)" }}>
                <MapPin className="w-4 h-4" aria-hidden /> {SITE.location} · Australia-wide
              </li>
              <li>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="link-muted inline-flex items-center gap-2">
                  <LinkedinIcon className="w-4 h-4" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-3 text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
          <p>
            Moe Financial provides finance broking services and is not a lender. Information on this website is general in
            nature and does not take into account your objectives, financial situation or needs. Lending criteria, fees and
            charges apply. All applications are subject to lender approval. Read the relevant terms before signing.
          </p>
          <p>© {new Date().getFullYear()} Moe Financial. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

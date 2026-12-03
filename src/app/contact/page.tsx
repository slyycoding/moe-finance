import type { Metadata } from "next";
import { Navbar } from "@/components/sections/navbar";
import { ContactSection } from "@/components/sections/contact-section";
import { FooterSection } from "@/components/sections/footer-section";
import { MobileActionBar } from "@/components/sections/mobile-action-bar";

export const metadata: Metadata = {
  title: "Contact Moe — Book a Free Finance Consultation",
  description:
    "Book a free, no-obligation call with Melbourne finance broker Moe Financial. Home loans, refinancing, vehicle and business finance — Australia-wide. Usually responds within 24 hours.",
  alternates: { canonical: "/contact/" },
  openGraph: { url: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <section
          aria-labelledby="contact-title"
          className="on-dark pt-[calc(var(--header-h)+2.5rem)] pb-10 sm:pt-[calc(var(--header-h)+3.5rem)] sm:pb-14"
          style={{ backgroundColor: "var(--navy)" }}
        >
          <div className="container">
            <p className="eyebrow mb-3">Free consultation</p>
            <h1 id="contact-title" className="text-3xl sm:text-5xl font-bold mb-3" style={{ color: "#fff" }}>
              Let&apos;s talk finance
            </h1>
            <p className="text-base sm:text-lg max-w-xl" style={{ color: "rgba(255,255,255,0.78)" }}>
              No pressure and no jargon — just an honest conversation about your options.
            </p>
          </div>
        </section>
        <ContactSection />
      </main>
      <FooterSection />
      <MobileActionBar />
    </>
  );
}

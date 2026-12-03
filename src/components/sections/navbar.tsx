"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { MoeLogo } from "@/components/logo";
import { SITE } from "@/lib/site";

// Absolute hash links so they also work from /contact/
const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "How It Works", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQ", href: "/#faq" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="on-dark fixed inset-x-0 top-0 z-50" style={{ backgroundColor: "var(--navy)" }}>
      <div className="container flex items-center justify-between" style={{ height: "var(--header-h)" }}>
        <Link href="/" aria-label="Moe Financial — home" className="flex-shrink-0" onClick={close}>
          <MoeLogo className="h-8 sm:h-9 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="link-muted text-sm font-medium">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <a href={SITE.phoneHref} className="link-muted inline-flex items-center gap-2 text-sm font-medium">
            <Phone className="w-4 h-4" aria-hidden />
            {SITE.phoneDisplay}
          </a>
          <Link href="/contact/" className="btn btn-gold" style={{ minHeight: 42, padding: "0.625rem 1.125rem", fontSize: "0.875rem" }}>
            Book a free call
          </Link>
        </div>

        <button
          ref={menuBtnRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="md:hidden flex items-center justify-center w-11 h-11 rounded-lg text-white"
          style={{ border: "1px solid rgba(255,255,255,0.2)" }}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="w-5 h-5" aria-hidden /> : <Menu className="w-5 h-5" aria-hidden />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="md:hidden fixed inset-x-0 bottom-0 flex flex-col overflow-y-auto px-5 pb-8"
          style={{ top: "var(--header-h)", backgroundColor: "var(--navy)" }}
        >
          <nav aria-label="Mobile" className="flex-1">
            <ul>
              {navLinks.map(({ label, href }) => (
                <li key={href} style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                  <a href={href} onClick={close} className="block py-4 text-lg font-medium text-white">
                    {label}
                  </a>
                </li>
              ))}
              <li style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                <Link href="/contact/" onClick={close} className="block py-4 text-lg font-medium text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <div className="flex flex-col gap-3 pt-8">
            <Link href="/contact/" onClick={close} className="btn btn-gold btn-lg w-full">
              Book a free call
            </Link>
            <a href={SITE.phoneHref} className="btn btn-ghost-light btn-lg w-full">
              <Phone className="w-4 h-4" aria-hidden />
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

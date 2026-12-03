import Link from "next/link";
import { Phone, CalendarCheck } from "lucide-react";
import { SITE } from "@/lib/site";

/** Persistent call / book bar on phones — the two highest-intent actions always one tap away. */
export function MobileActionBar() {
  return (
    <div
      className="md:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 px-3 pt-2.5"
      style={{
        backgroundColor: "#fff",
        borderTop: "1px solid var(--border)",
        boxShadow: "0 -4px 16px rgba(20,26,93,0.08)",
        paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom, 0px))",
      }}
    >
      <a href={SITE.phoneHref} className="btn btn-ghost-navy" aria-label={`Call Moe on ${SITE.phoneDisplay}`}>
        <Phone className="w-4 h-4" aria-hidden />
        Call Moe
      </a>
      <Link href="/contact/" className="btn btn-navy">
        <CalendarCheck className="w-4 h-4" aria-hidden />
        Book a call
      </Link>
    </div>
  );
}

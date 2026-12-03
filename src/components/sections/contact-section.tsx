"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Phone, Mail, MapPin, Clock, CheckCircle2, Lock } from "lucide-react";
import { LOAN_TYPES, SITE } from "@/lib/site";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mojbepdp";

const contactDetails = [
  { icon: Phone, label: "Call or text", value: SITE.phoneDisplay, href: SITE.phoneHref },
  { icon: Mail, label: "Email", value: SITE.email, href: SITE.emailHref },
  { icon: MapPin, label: "Location", value: "Melbourne, VIC — servicing Australia-wide", href: null },
  { icon: Clock, label: "Response time", value: "Usually within 24 hours", href: null },
];

type Status = "idle" | "submitting" | "success" | "error";
type Fields = "name" | "phone" | "email" | "message";

function validate(data: Record<string, string>) {
  const errs: Partial<Record<Fields, string>> = {};
  if (!data.name?.trim()) errs.name = "Please enter your name";
  if (!data.phone?.trim()) errs.phone = "Please enter a phone number";
  else if (data.phone.replace(/\D/g, "").length < 8) errs.phone = "Please enter a valid phone number";
  if (!data.email?.trim()) errs.email = "Please enter your email";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = "Please enter a valid email address";
  if (!data.message?.trim()) errs.message = "Please tell Moe a little about what you need";
  return errs;
}

export function ContactSection() {
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const loanTypeRef = useRef<HTMLSelectElement>(null);

  // Pre-select the finance type when arriving from a service link (/contact/?type=…)
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("type");
    if (type && loanTypeRef.current && (LOAN_TYPES as readonly string[]).includes(type)) {
      loanTypeRef.current.value = type;
    }
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const errs = validate(data);
    setErrors(errs);
    const firstInvalid = (Object.keys(errs) as Fields[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  const fieldProps = (name: Fields) => ({
    id: id(name),
    name,
    className: "field",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? id(`${name}-err`) : undefined,
    required: true,
  });

  const errorFor = (name: Fields) =>
    errors[name] ? (
      <p id={id(`${name}-err`)} className="field-error">
        {errors[name]}
      </p>
    ) : null;

  return (
    <div className="py-12 sm:py-20" style={{ backgroundColor: "var(--bg)" }}>
      <div className="container grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-12 items-start">
        {/* Contact details */}
        <div className="order-2 lg:order-1 space-y-3">
          <h2 className="text-xl font-semibold mb-2">Prefer to talk directly?</h2>
          <p className="text-[0.9375rem] leading-relaxed mb-4" style={{ color: "var(--text-body)" }}>
            No call centres or phone trees — Moe responds personally to every enquiry.
          </p>
          <ul className="space-y-3">
            {contactDetails.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="card flex items-center gap-4 p-4">
                <span className="icon-tile" aria-hidden>
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] mb-0.5" style={{ color: "var(--text-muted)" }}>
                    {label}
                  </p>
                  {href ? (
                    <a href={href} className="font-semibold break-all hover:underline underline-offset-2" style={{ color: "var(--text)" }}>
                      {value}
                    </a>
                  ) : (
                    <p className="font-semibold" style={{ color: "var(--text)" }}>{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="text-xs leading-relaxed pt-3" style={{ color: "var(--text-muted)" }}>
            Moe Financial provides finance broking services and is not a lender. All applications are subject to lender approval.
          </p>
        </div>

        {/* Form */}
        <div className="order-1 lg:order-2 card p-6 sm:p-8" style={{ boxShadow: "0 6px 28px rgba(20,26,93,0.07)" }}>
          <div aria-live="polite">
            {status === "success" ? (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <CheckCircle2 className="w-12 h-12" style={{ color: "var(--navy)" }} strokeWidth={1.5} aria-hidden />
                <div>
                  <h2 className="text-xl font-semibold mb-1">Thanks — your enquiry has been sent</h2>
                  <p className="text-[0.9375rem]" style={{ color: "var(--text-body)" }}>
                    Moe will be in touch, usually within 24 hours.
                  </p>
                </div>
                <button type="button" onClick={() => setStatus("idle")} className="link-navy text-sm">
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form ref={formRef} noValidate aria-labelledby={id("form-title")} onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 id={id("form-title")} className="text-xl font-semibold mb-1">Request a free call</h2>
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                    Takes under a minute. <span aria-hidden>*</span> Required fields.
                  </p>
                </div>

                {/* Formspree honeypot */}
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                <input type="hidden" name="_subject" value="New Finance Enquiry — Moe Financial" />

                <div>
                  <label htmlFor={id("name")} className="field-label">Full name <span aria-hidden>*</span></label>
                  <input {...fieldProps("name")} type="text" autoComplete="name" />
                  {errorFor("name")}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor={id("phone")} className="field-label">Phone <span aria-hidden>*</span></label>
                    <input {...fieldProps("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="04XX XXX XXX" />
                    {errorFor("phone")}
                  </div>
                  <div>
                    <label htmlFor={id("email")} className="field-label">Email <span aria-hidden>*</span></label>
                    <input {...fieldProps("email")} type="email" inputMode="email" autoComplete="email" />
                    {errorFor("email")}
                  </div>
                </div>

                <div>
                  <label htmlFor={id("loanType")} className="field-label">What do you need help with?</label>
                  <select id={id("loanType")} name="loanType" className="field" ref={loanTypeRef} defaultValue="">
                    <option value="">Select a finance type</option>
                    {LOAN_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor={id("message")} className="field-label">Message <span aria-hidden>*</span></label>
                  <textarea
                    {...fieldProps("message")}
                    rows={4}
                    placeholder="Your situation, timeframe, approximate loan amount, or any questions"
                    style={{ resize: "vertical" }}
                  />
                  {errorFor("message")}
                </div>

                <button type="submit" disabled={status === "submitting"} className="btn btn-navy btn-lg w-full">
                  {status === "submitting" ? "Sending…" : "Request my free call"}
                </button>

                {status === "error" && (
                  <p role="alert" className="text-sm text-center" style={{ color: "#b91c1c" }}>
                    Something went wrong. Please try again or call Moe on{" "}
                    <a href={SITE.phoneHref} className="underline">{SITE.phoneDisplay}</a>.
                  </p>
                )}

                <p className="flex items-center justify-center gap-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
                  <Lock className="w-3.5 h-3.5" aria-hidden />
                  Your details are only used to respond to your enquiry. No obligation.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

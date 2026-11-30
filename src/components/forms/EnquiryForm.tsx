"use client";
import Turnstile from "react-turnstile";
import { useRef, useState } from "react";
import { budgets, foundVia, site } from "@/content/site";
import { validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";
import { turnstileSiteKey, useEmailSend } from "./useEmailSend";

type Extra = "budget" | "foundVia" | "institution";

type Props = {
  source: Enquiry["source"];
  fields?: Extra[];
  submitLabel?: string;
  tone?: "light" | "dark";
};

const EMPTY = { name: "", email: "", phone: "", budget: "", details: "", foundVia: "", institution: "" };

export function EnquiryForm({ source, fields = ["budget", "foundVia"], submitLabel = "Send enquiry", tone = "light" }: Props) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [captchaMissing, setCaptchaMissing] = useState(false);
  const token = useRef<string>("");
  const { status, send } = useEmailSend();
  const siteKey = turnstileSiteKey();
  const formId = `enquiry-${source}`;

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const enquiry: Enquiry = {
      name: values.name,
      email: values.email,
      phone: values.phone || undefined,
      budget: values.budget || undefined,
      details: values.details,
      foundVia: values.foundVia || undefined,
      institution: values.institution || undefined,
      source,
    };
    const found = validateEnquiry(enquiry);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`${formId}-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    if (siteKey && !token.current) {
      setCaptchaMissing(true);
      return;
    }
    setCaptchaMissing(false);
    await send(enquiry, token.current);
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-[var(--radius-media)] border border-line p-8">
        <p className="text-[clamp(28px,3vw,44px)] font-medium tracking-[-0.03em]">Thanks — message received.</p>
        <p className="mt-3 opacity-70">We reply within 24 hours. Need us sooner? WhatsApp {site.whatsappDisplay}.</p>
      </div>
    );
  }

  const field = `w-full border-b border-line bg-transparent py-3 text-[17px] outline-none transition-colors focus:border-current ${tone === "dark" ? "placeholder:text-white/40" : "placeholder:text-ink/40"}`;

  return (
    <form onSubmit={onSubmit} noValidate className="grid grid-cols-2 gap-x-[var(--gutter)] gap-y-6" aria-describedby={`${formId}-note`}>
      <Field id={`${formId}-name`} label="Name" error={errors.name} className="col-span-2 sm:col-span-1">
        <input id={`${formId}-name`} name="name" autoComplete="name" value={values.name} onChange={set("name")} className={field} {...errProps(`${formId}-name`, errors.name)} />
      </Field>
      <Field id={`${formId}-email`} label="Email" error={errors.email} className="col-span-2 sm:col-span-1">
        <input id={`${formId}-email`} name="email" type="email" autoComplete="email" value={values.email} onChange={set("email")} className={field} {...errProps(`${formId}-email`, errors.email)} />
      </Field>
      <Field id={`${formId}-phone`} label="Phone / WhatsApp (optional)" className="col-span-2 sm:col-span-1">
        <input id={`${formId}-phone`} name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} className={field} />
      </Field>
      {fields.includes("institution") && (
        <Field id={`${formId}-institution`} label="Institution (optional)" className="col-span-2 sm:col-span-1">
          <input id={`${formId}-institution`} name="institution" autoComplete="organization" value={values.institution} onChange={set("institution")} className={field} />
        </Field>
      )}
      {fields.includes("budget") && (
        <Field id={`${formId}-budget`} label="Budget" className="col-span-2 sm:col-span-1">
          <select id={`${formId}-budget`} name="budget" value={values.budget} onChange={set("budget")} className={`${field} [&>option]:text-ink`}>
            <option value="">Select a range</option>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
      )}
      <Field id={`${formId}-details`} label="Project details" error={errors.details} className="col-span-2">
        <textarea id={`${formId}-details`} name="details" rows={4} value={values.details} onChange={set("details")} className={`${field} resize-y`} {...errProps(`${formId}-details`, errors.details)} />
      </Field>
      {fields.includes("foundVia") && (
        <Field id={`${formId}-foundVia`} label="How did you find us?" className="col-span-2 sm:col-span-1">
          <select id={`${formId}-foundVia`} name="foundVia" value={values.foundVia} onChange={set("foundVia")} className={`${field} [&>option]:text-ink`}>
            <option value="">Select one</option>
            {foundVia.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </Field>
      )}

      {siteKey && (
        <div className="col-span-2">
          <Turnstile sitekey={siteKey} theme={tone} onVerify={(t: string) => (token.current = t)} onExpire={() => (token.current = "")} />
        </div>
      )}

      <div className="col-span-2 flex flex-wrap items-center justify-between gap-4">
        <p id={`${formId}-note`} className="label opacity-70">
          We reply within 24 hours.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className={`inline-flex min-h-12 items-center rounded-full px-7 text-[15px] font-medium transition-[color,background-color,scale] duration-200 ease-snappy active:scale-[0.97] disabled:opacity-60 ${tone === "dark" ? "bg-white text-ink hover:bg-accent hover:text-ink" : "bg-ink text-bg hover:bg-accent hover:text-ink"}`}
        >
          {status === "sending" ? "Sending…" : submitLabel}
        </button>
      </div>

      {(status === "unconfigured" || status === "error" || captchaMissing) && (
        <p role="alert" className="col-span-2 rounded-md border border-current/30 p-4 text-sm">
          {captchaMissing
            ? "Please complete the security check above."
            : status === "unconfigured"
              ? `The form isn't configured yet. Email us at ${site.email} instead.`
              : `We couldn't send your message. Please try again or email ${site.email}.`}
        </p>
      )}
    </form>
  );
}

function errProps(id: string, error?: string) {
  return error ? { "aria-invalid": true as const, "aria-describedby": `${id}-error` } : {};
}

function Field({ id, label, error, className = "", children }: { id: string; label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label block opacity-70">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#C62828] [.theme-dark_&]:text-[#FF8A80]">
          {error}
        </p>
      )}
    </div>
  );
}

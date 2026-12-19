"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { primaryPhone } from "@/config/company";
import { validateEnquiry, type EnquiryErrors, type EnquiryField } from "@/lib/enquiry-validation";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const FIELDS: { name: EnquiryField; label: string; type?: string; autoComplete?: string; required?: boolean }[] = [
  { name: "name", label: "Your name", autoComplete: "name", required: true },
  { name: "company", label: "Company", autoComplete: "organization" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", required: true },
  { name: "city", label: "City", autoComplete: "address-level2" },
];

export function EnquiryForm() {
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState("");

  function showErrors(form: HTMLFormElement, errs: EnquiryErrors) {
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const check = validateEnquiry(payload);
    if (!check.ok) return showErrors(form, check.errors);

    setErrors({});
    setFailure("");
    setSending(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => ({}))) as { message?: string; errors?: EnquiryErrors };
      if (res.ok) {
        form.reset();
        setSent(true);
      } else if (body.errors) {
        showErrors(form, body.errors);
      } else {
        setFailure(body.message || "We could not send your enquiry. Please try again.");
      }
    } catch {
      setFailure("We couldn't reach the server. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div role="status" className="rounded-2xl border border-leaf-200 bg-leaf-50 p-8 text-center" data-testid="enquiry-success">
        <CheckCircle2 aria-hidden className="mx-auto size-12 text-leaf-700" />
        <h2 className="mt-4 text-2xl font-semibold">Thank you — your enquiry has been sent</h2>
        <p className="mt-2 text-slate-700">Our team will get back to you soon. For anything urgent, call {primaryPhone.display}.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/products" className={buttonClasses("primary", "md")}>
            Browse products
          </Link>
          <button type="button" onClick={() => setSent(false)} className={buttonClasses("outline", "md")}>
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputClass = (field: EnquiryField) =>
    cn(
      "mt-1.5 block w-full rounded-xl border bg-white px-3.5 text-base text-ink placeholder:text-slate-400 focus:border-brand-500",
      errors[field] ? "border-red-500" : "border-slate-300",
    );
  const errorText = (field: EnquiryField) =>
    errors[field] && (
      <p id={`enquiry-${field}-error`} className="mt-1.5 text-sm text-red-700">
        {errors[field]}
      </p>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.name} className={f.name === "city" ? "sm:col-span-2" : undefined}>
            <label htmlFor={`enquiry-${f.name}`} className="text-sm font-medium text-ink">
              {f.label}
              {f.required && <span className="text-red-600"> *</span>}
            </label>
            <input
              id={`enquiry-${f.name}`}
              name={f.name}
              type={f.type ?? "text"}
              autoComplete={f.autoComplete}
              required={f.required}
              aria-invalid={Boolean(errors[f.name])}
              aria-describedby={errors[f.name] ? `enquiry-${f.name}-error` : undefined}
              className={cn(inputClass(f.name), "h-12")}
            />
            {errorText(f.name)}
          </div>
        ))}
        <div className="sm:col-span-2">
          <label htmlFor="enquiry-message" className="text-sm font-medium text-ink">
            Your requirement <span className="text-red-600"> *</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={5}
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "enquiry-message-error" : undefined}
            placeholder="Tell us the products, sizes and quantities you need."
            className={cn(inputClass("message"), "py-3")}
          />
          {errorText("message")}
        </div>
      </div>

      {/* Honeypot: hidden from people; spam bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {failure && (
        <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          {failure} You can also call us on{" "}
          <a href={`tel:${primaryPhone.tel}`} className="font-semibold underline">
            {primaryPhone.display}
          </a>
          .
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" disabled={sending} className={buttonClasses("primary", "lg")}>
          {sending ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-xs text-slate-500">Fields marked * are required.</p>
      </div>
    </form>
  );
}

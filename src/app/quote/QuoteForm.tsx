"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState, type FocusEvent, type FormEvent, type ReactNode } from "react";
import { ArrowIcon } from "@/components/ButtonLink";
import { formCategories, isCategoryId } from "@/lib/products";

/**
 * Static site: the form posts JSON to an external form backend
 * (e.g. Formspree, Basin, a serverless function) configured at build time.
 * Remember to allow its origin in the CSP `connect-src` (see public/_headers).
 */
const ENDPOINT = process.env.NEXT_PUBLIC_QUOTE_ENDPOINT ?? "";
const endpointOk = /^https:\/\//.test(ENDPOINT);
const TIMEOUT_MS = 15_000;

type FieldName =
  | "fullName"
  | "company"
  | "email"
  | "phone"
  | "category"
  | "destination"
  | "quantity"
  | "timing"
  | "details"
  | "consent";

type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "failed";

const LIMITS: Record<Exclude<FieldName, "consent">, number> = {
  fullName: 120,
  company: 160,
  email: 254,
  phone: 32,
  category: 32,
  destination: 160,
  quantity: 120,
  timing: 120,
  details: 4000,
};

const ORDER: FieldName[] = ["fullName", "company", "email", "phone", "category", "destination", "quantity", "timing", "details", "consent"];

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const PHONE_RE = /^\+?[\d\s().-]{6,32}$/;

function read(form: HTMLFormElement) {
  const fd = new FormData(form);
  const get = (k: string) => String(fd.get(k) ?? "").trim();
  return {
    fullName: get("fullName"),
    company: get("company"),
    email: get("email"),
    phone: get("phone"),
    category: get("category"),
    destination: get("destination"),
    quantity: get("quantity"),
    timing: get("timing"),
    details: get("details"),
    consent: fd.get("consent") === "yes",
    // Honeypot: real users never see or fill this.
    website: get("website"),
  };
}

type Values = ReturnType<typeof read>;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.fullName) e.fullName = "Enter your full name.";
  if (!v.company) e.company = "Enter your company name.";
  if (!v.email) e.email = "Enter your business email address.";
  else if (!EMAIL_RE.test(v.email)) e.email = "Enter an email address in the format name@company.com.";
  if (v.phone && !PHONE_RE.test(v.phone)) e.phone = "Enter a phone number using digits, including the country code.";
  if (!formCategories.some((c) => c.value === v.category)) e.category = "Select a product category.";
  if (!v.destination) e.destination = "Enter the destination country and port.";
  for (const key of Object.keys(LIMITS) as Array<keyof typeof LIMITS>) {
    if (!e[key] && v[key].length > LIMITS[key]) e[key] = `Keep this under ${LIMITS[key]} characters.`;
  }
  if (!v.consent) e.consent = "Confirm we may contact you about this enquiry.";
  return e;
}

const LABELS: Record<FieldName, string> = {
  fullName: "Full name",
  company: "Company",
  email: "Business email",
  phone: "Phone / WhatsApp",
  category: "Product category",
  destination: "Destination country / port",
  quantity: "Estimated quantity",
  timing: "Preferred shipment timing",
  details: "Specifications and packaging",
  consent: "Consent",
};

const inputBase =
  "block w-full rounded-btn border bg-white px-4 text-[0.9375rem] text-forest placeholder:text-muted/80 transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-forest disabled:opacity-60";

function Field({
  name,
  required,
  error,
  hint,
  children,
  className = "",
}: {
  name: FieldName;
  required?: boolean;
  error?: string;
  hint?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; className: string }) => ReactNode;
  className?: string;
}) {
  const id = `q-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[0.8125rem] font-bold">
        {LABELS[name]}
        {required ? (
          <>
            <span aria-hidden="true"> *</span>
            <span className="sr-only"> (required)</span>
          </>
        ) : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[0.8125rem] font-bold text-error">
          <span className="sr-only">Error: </span>
          {error}
        </p>
      ) : null}
      <div className="mt-2">
        {children({
          id,
          "aria-invalid": Boolean(error),
          "aria-describedby": describedBy,
          className: `${inputBase} ${error ? "border-2 border-error bg-error-bg" : "border-line"}`,
        })}
      </div>
    </div>
  );
}

function QuoteFormInner({ initialCategory }: { initialCategory: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState("");
  const [attempted, setAttempted] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const summaryId = useId();
  const submitting = status === "submitting";

  // Bumped on each failed submit / success; focus moves once the DOM has updated.
  const [focusRequest, setFocusRequest] = useState(0);
  const focusSummary = () => setFocusRequest((n) => n + 1);
  useEffect(() => {
    if (focusRequest === 0) return;
    (status === "success" ? successRef : summaryRef).current?.focus();
  }, [focusRequest, status]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return; // prevent duplicate submissions
    const form = event.currentTarget;
    const values = read(form);
    const found = validate(values);
    setAttempted(true);
    setErrors(found);
    setSubmitError("");

    if (Object.keys(found).length > 0) {
      setStatus("failed");
      focusSummary();
      return;
    }

    // Silently "succeed" for bots that fill the honeypot.
    if (values.website) {
      setStatus("success");
      return;
    }

    if (!endpointOk) {
      setStatus("failed");
      setSubmitError("The enquiry form isn’t connected yet, so nothing was sent. Please contact us directly using the details on this page.");
      focusSummary();
      return;
    }

    setStatus("submitting");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars -- strip honeypot
      const { website, ...payload } = values;
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...payload, _subject: `Quote enquiry — ${payload.company}` }),
        credentials: "omit",
        referrerPolicy: "strict-origin-when-cross-origin",
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(String(res.status));
      // Success only after the server confirms acceptance.
      form.reset();
      setStatus("success");
      setFocusRequest((n) => n + 1);
    } catch {
      setStatus("failed");
      setSubmitError("We couldn’t send your enquiry. Your details are still in the form — please try again in a moment.");
      focusSummary();
    } finally {
      clearTimeout(timer);
    }
  };

  // Re-validate a single field on blur once the user has tried to submit.
  const onBlur = (event: FocusEvent<HTMLFormElement>) => {
    if (!attempted) return;
    const name = (event.target as { name?: string }).name as FieldName;
    if (!ORDER.includes(name)) return;
    const found = validate(read(event.currentTarget));
    setErrors((prev) => {
      const next = { ...prev };
      if (found[name]) next[name] = found[name];
      else delete next[name];
      return next;
    });
  };

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="border border-line bg-white p-8 focus:outline-none md:p-10">
        <p className="eyebrow text-muted">Enquiry received</p>
        <p className="mt-4 text-[1.75rem] leading-tight">Your enquiry has been sent.</p>
        <p className="mt-3 text-muted">We’ll contact you using the details provided.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-8 text-sm font-bold underline underline-offset-4">
          Send another enquiry
        </button>
      </div>
    );
  }

  const errorList = ORDER.filter((k) => errors[k]);

  return (
    <form noValidate onSubmit={onSubmit} onBlur={onBlur} aria-describedby={errorList.length || submitError ? summaryId : undefined}>
      {errorList.length > 0 || submitError ? (
        <div
          ref={summaryRef}
          id={summaryId}
          tabIndex={-1}
          role="alert"
          className="mb-8 border-2 border-error bg-error-bg p-5 focus:outline-none focus-visible:outline-2 focus-visible:outline-forest"
        >
          <h2 className="font-bold text-error">
            {errorList.length > 0
              ? `There ${errorList.length === 1 ? "is a problem" : `are ${errorList.length} problems`} with your enquiry`
              : "Your enquiry was not sent"}
          </h2>
          {errorList.length > 0 ? (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              {errorList.map((k) => (
                <li key={k}>
                  <a
                    href={`#q-${k}`}
                    className="underline underline-offset-2"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(`q-${k}`)?.focus();
                    }}
                  >
                    {errors[k]}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm">{submitError}</p>
          )}
        </div>
      ) : null}

      <fieldset disabled={submitting} className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
        <legend className="sr-only">Enquiry details</legend>

        <Field name="fullName" required error={errors.fullName}>
          {(p) => <input {...p} name="fullName" type="text" autoComplete="name" maxLength={LIMITS.fullName} required placeholder="Your name" className={`${p.className} h-14`} />}
        </Field>
        <Field name="company" required error={errors.company}>
          {(p) => <input {...p} name="company" type="text" autoComplete="organization" maxLength={LIMITS.company} required placeholder="Company name" className={`${p.className} h-14`} />}
        </Field>
        <Field name="email" required error={errors.email}>
          {(p) => (
            <input {...p} name="email" type="email" inputMode="email" autoComplete="email" spellCheck={false} maxLength={LIMITS.email} required placeholder="you@company.com" className={`${p.className} h-14`} />
          )}
        </Field>
        <Field name="phone" error={errors.phone}>
          {(p) => <input {...p} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={LIMITS.phone} placeholder="Include country code" className={`${p.className} h-14`} />}
        </Field>
        <Field name="category" required error={errors.category}>
          {(p) => (
            <div className="relative">
              <select
                {...p}
                name="category"
                required
                defaultValue={initialCategory}
                className={`${p.className} h-14 appearance-none pr-10`}
              >
                <option value="" disabled>
                  Select a category
                </option>
                {formCategories.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
              <svg viewBox="0 0 12 12" aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-3 w-3 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="m2 4 4 4 4-4" />
              </svg>
            </div>
          )}
        </Field>
        <Field name="destination" required error={errors.destination}>
          {(p) => <input {...p} name="destination" type="text" autoComplete="country-name" maxLength={LIMITS.destination} required placeholder="Country and port" className={`${p.className} h-14`} />}
        </Field>
        <Field name="quantity" error={errors.quantity}>
          {(p) => <input {...p} name="quantity" type="text" maxLength={LIMITS.quantity} placeholder="Quantity and unit, e.g. tonnes" className={`${p.className} h-14`} />}
        </Field>
        <Field name="timing" error={errors.timing}>
          {(p) => <input {...p} name="timing" type="text" maxLength={LIMITS.timing} placeholder="Month or date range" className={`${p.className} h-14`} />}
        </Field>
        <Field name="details" error={errors.details} className="sm:col-span-2">
          {(p) => <textarea {...p} name="details" rows={4} maxLength={LIMITS.details} placeholder="Variety, grade, origin preference, pack sizes…" className={`${p.className} min-h-32 py-3`} />}
        </Field>

        {/* Honeypot — hidden from people and assistive tech */}
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="q-website">Website</label>
          <input id="q-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          {errors.consent ? (
            <p id="q-consent-error" className="mb-2 text-[0.8125rem] font-bold text-error">
              <span className="sr-only">Error: </span>
              {errors.consent}
            </p>
          ) : null}
          <div className="flex items-start gap-3">
            <input
              id="q-consent"
              name="consent"
              type="checkbox"
              value="yes"
              required
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={["q-consent-note", errors.consent && "q-consent-error"].filter(Boolean).join(" ")}
              className={`mt-0.5 h-5 w-5 shrink-0 accent-forest ${errors.consent ? "outline-2 outline-error" : ""}`}
            />
            <div>
              <label htmlFor="q-consent" className="text-sm text-muted">
                You may contact me about this enquiry. <span aria-hidden="true">*</span>
                <span className="sr-only">(required)</span>
              </label>
              <p id="q-consent-note" className="mt-1 text-xs text-muted">
                We only use these details to respond to your enquiry. See our{" "}
                <Link href="/privacy/" className="underline underline-offset-2">
                  privacy notice
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={submitting}
        aria-disabled={submitting}
        className="group mt-9 inline-flex h-[50px] w-full items-center justify-between gap-8 rounded-btn border border-forest bg-forest px-5 text-[0.9375rem] font-bold text-ivory transition-colors hover:bg-[#0f2c23] disabled:cursor-progress disabled:opacity-70 sm:w-auto sm:min-w-[230px]"
      >
        <span>{submitting ? "Sending…" : "Send enquiry"}</span>
        {submitting ? (
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 animate-spin" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 3a9 9 0 1 0 9 9" />
          </svg>
        ) : (
          <ArrowIcon />
        )}
      </button>
      <p className="mt-6 text-xs text-muted" aria-live="polite">
        {submitting
          ? "Sending your enquiry…"
          : endpointOk
            ? "Fields marked * are required."
            : "Fields marked * are required. Preview build: the form is not connected and no information is submitted."}
      </p>
    </form>
  );
}

export function QuoteForm() {
  const params = useSearchParams();
  const raw = params.get("category");
  const initial = isCategoryId(raw) || raw === "enquiry" ? raw : "";
  // key re-mounts the form if the category in the URL changes.
  return <QuoteFormInner key={initial} initialCategory={initial} />;
}

export function QuoteFormFallback() {
  return <QuoteFormInner initialCategory="" />;
}

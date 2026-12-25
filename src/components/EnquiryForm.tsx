"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState, type FocusEvent, type FormEvent, type ReactNode } from "react";
import { ButtonChip, buttonClass } from "@/components/ButtonLink";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { forms, type FieldDef, type FormDef, type FormId } from "@/lib/forms";
import { site, whatsappLink } from "@/lib/site";

/**
 * Static site, so there are two ways to send a form:
 * 1. WhatsApp (always available): the answers are turned into a message and
 *    opened in WhatsApp, ready to send to the business number.
 * 2. Optional JSON POST to an external form backend (Formspree, Basin, a
 *    serverless function, …) set with NEXT_PUBLIC_QUOTE_ENDPOINT at build time.
 *    Its origin is added to the CSP by scripts/csp.mjs.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_QUOTE_ENDPOINT ?? "";
const endpointOk = /^https:\/\//.test(ENDPOINT);
const TIMEOUT_MS = 15_000;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const PHONE_RE = /^\+?[\d\s().-]{6,32}$/;
const DEFAULT_MAX: Record<FieldDef["kind"], number> = {
  text: 160,
  email: 254,
  tel: 32,
  textarea: 3000,
  select: 120,
  checkboxes: 120,
  radios: 120,
};

type Value = string | string[];
type Values = { fields: Record<string, Value>; consent: boolean; hp: string };
type Errors = Record<string, string>;
type Status = "idle" | "submitting" | "success" | "whatsapp" | "failed";

const fieldId = (form: FormDef, name: string) => `${form.id}-${name}`;
const isGroup = (f: FieldDef) => f.kind === "checkboxes" || f.kind === "radios";
/** Where to send focus for a field: groups focus their first option. */
const focusId = (form: FormDef, f: FieldDef) => (isGroup(f) ? `${fieldId(form, f.name)}-0` : fieldId(form, f.name));

function read(form: FormDef, el: HTMLFormElement): Values {
  const fd = new FormData(el);
  const values: Record<string, Value> = {};
  for (const f of form.fields) {
    values[f.name] =
      f.kind === "checkboxes" ? fd.getAll(f.name).map((v) => String(v)) : String(fd.get(f.name) ?? "").trim();
  }
  return { fields: values, consent: fd.get("consent") === "yes", hp: String(fd.get("hp_url") ?? "") };
}

function validateField(f: FieldDef, value: Value): string | undefined {
  const empty = Array.isArray(value) ? value.length === 0 : value === "";
  if (empty) return f.required ? (f.requiredMessage ?? `Enter ${f.label.toLowerCase()}.`) : undefined;
  if (f.options) {
    const allowed = new Set(f.options.map((o) => o.value));
    const list = Array.isArray(value) ? value : [value];
    if (!list.every((v) => allowed.has(v))) return `Choose from the options for ${f.label.toLowerCase()}.`;
    return undefined;
  }
  const text = value as string;
  if (f.kind === "email" && !EMAIL_RE.test(text)) return "Enter an email address in the format name@company.com.";
  if (f.kind === "tel" && !PHONE_RE.test(text)) return "Enter a phone number using digits only, e.g. +880 1XXX-XXXXXX.";
  const max = f.max ?? DEFAULT_MAX[f.kind];
  if (text.length > max) return `Keep this under ${max} characters.`;
  return undefined;
}

function validate(form: FormDef, v: Values): Errors {
  const e: Errors = {};
  for (const f of form.fields) {
    const msg = validateField(f, v.fields[f.name] ?? "");
    if (msg) e[f.name] = msg;
  }
  if (!v.consent) e.consent = "Confirm we may contact you.";
  return e;
}

function labelFor(f: FieldDef, value: string) {
  return f.options?.find((o) => o.value === value)?.label ?? value;
}

/** Plain-text summary used for the WhatsApp message. */
function toMessage(form: FormDef, v: Values) {
  const lines = [`*${form.title}*`, `(via ${site.shortName} website)`, ""];
  for (const f of form.fields) {
    const value = v.fields[f.name] ?? "";
    const text = Array.isArray(value) ? value.map((x) => labelFor(f, x)).join(", ") : value ? labelFor(f, value) : "";
    if (text) lines.push(`*${f.label.replace(/ \(optional\)$/, "")}:* ${text}`);
  }
  return lines.join("\n");
}

/** Initial selections from the URL, e.g. ?category=rice or ?range=jute. */
function initialFrom(form: FormDef, params: URLSearchParams | null): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  if (!params) return out;
  for (const f of form.fields) {
    if (!f.options) continue;
    const allowed = new Set(f.options.map((o) => o.value));
    const picked = params.getAll(f.name).filter((v) => allowed.has(v));
    if (picked.length) out[f.name] = f.kind === "checkboxes" ? picked : picked.slice(0, 1);
  }
  return out;
}

const inputBase =
  "block w-full rounded-btn border bg-white px-4 text-[0.9375rem] text-forest placeholder:text-muted/80 transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-forest disabled:opacity-60";

function Required() {
  return (
    <>
      <span aria-hidden="true"> *</span>
      <span className="sr-only"> (required)</span>
    </>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-[0.8125rem] font-medium text-error">
      <span className="sr-only">Error: </span>
      {children}
    </p>
  );
}

function FieldControl({ form, f, error, initial }: { form: FormDef; f: FieldDef; error?: string; initial?: string[] }) {
  const id = fieldId(form, f.name);
  const hintId = f.hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const wide = f.wide || f.kind === "textarea" ? "sm:col-span-2" : "";

  if (isGroup(f)) {
    const type = f.kind === "checkboxes" ? "checkbox" : "radio";
    const groups = [...new Set(f.options!.map((o) => o.group ?? ""))];
    let i = 0;
    return (
      <fieldset className={`min-w-0 ${wide}`} aria-describedby={describedBy}>
        <legend className="block text-[0.8125rem] font-medium">
          {f.label}
          {f.required ? <Required /> : null}
        </legend>
        {f.hint ? (
          <p id={hintId} className="mt-1 text-xs text-muted">
            {f.hint}
          </p>
        ) : null}
        {error ? <ErrorText id={errorId!}>{error}</ErrorText> : null}
        <div className={`mt-3 grid gap-x-6 gap-y-5 ${groups.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {groups.map((group) => (
            <div key={group || "all"}>
              {group ? <p className="eyebrow mb-3 text-muted">{group}</p> : null}
              <div className={`grid gap-2 ${!group && f.options!.length > 3 ? "sm:grid-cols-2" : ""}`}>
                {f.options!
                  .filter((o) => (o.group ?? "") === group)
                  .map((o) => {
                    const optId = `${id}-${i++}`;
                    return (
                      <label
                        key={o.value}
                        htmlFor={optId}
                        className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-btn border bg-white px-4 py-2.5 text-[0.9375rem] transition-colors hover:border-forest has-[:checked]:border-forest has-[:checked]:bg-stone ${
                          error ? "border-error" : "border-line"
                        }`}
                      >
                        <input
                          id={optId}
                          type={type}
                          name={f.name}
                          value={o.value}
                          defaultChecked={initial?.includes(o.value)}
                          className="h-[18px] w-[18px] shrink-0 accent-forest"
                        />
                        {o.label}
                      </label>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </fieldset>
    );
  }

  const cls = `${inputBase} ${error ? "border-2 border-error bg-error-bg" : "border-line"}`;
  const common = {
    id,
    name: f.name,
    required: f.required,
    "aria-invalid": Boolean(error),
    "aria-describedby": describedBy,
  };

  let control: ReactNode;
  if (f.kind === "select") {
    control = (
      <div className="relative">
        <select {...common} defaultValue={initial?.[0] ?? ""} className={`${cls} h-14 appearance-none pr-10`}>
          <option value="" disabled={f.required}>
            {f.required ? "Select an option" : "Select (optional)"}
          </option>
          {f.options!.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <svg viewBox="0 0 12 12" aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-3 w-3 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="m2 4 4 4 4-4" />
        </svg>
      </div>
    );
  } else if (f.kind === "textarea") {
    control = <textarea {...common} rows={4} maxLength={f.max ?? DEFAULT_MAX.textarea} placeholder={f.placeholder} className={`${cls} min-h-32 py-3`} />;
  } else {
    control = (
      <input
        {...common}
        type={f.kind}
        inputMode={f.kind === "email" ? "email" : f.kind === "tel" ? "tel" : undefined}
        spellCheck={f.kind === "email" ? false : undefined}
        autoComplete={f.autoComplete}
        maxLength={f.max ?? DEFAULT_MAX[f.kind]}
        placeholder={f.placeholder}
        className={`${cls} h-14`}
      />
    );
  }

  return (
    <div className={wide}>
      {/* The hint shares the label's line, so fields side by side stay level. */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <label htmlFor={id} className="text-[0.8125rem] font-medium">
          {f.label}
          {f.required ? <Required /> : null}
        </label>
        {f.hint ? (
          <p id={hintId} className="text-xs text-muted">
            {f.hint}
          </p>
        ) : null}
      </div>
      {error ? <ErrorText id={errorId!}>{error}</ErrorText> : null}
      <div className="mt-2">{control}</div>
    </div>
  );
}

function EnquiryFormInner({ form, initial }: { form: FormDef; initial: Record<string, string[]> }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState("");
  const [waHref, setWaHref] = useState("");
  const [attempted, setAttempted] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const waRef = useRef<HTMLDivElement>(null);
  const summaryId = useId();
  const submitting = status === "submitting";

  // Bumped on each failed submit / success; focus moves once the DOM has updated.
  const [focusRequest, setFocusRequest] = useState(0);
  const requestFocus = () => setFocusRequest((n) => n + 1);
  useEffect(() => {
    if (focusRequest === 0) return;
    const target = status === "success" ? successRef : status === "whatsapp" ? waRef : summaryRef;
    target.current?.focus();
  }, [focusRequest, status]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return; // prevent duplicate submissions
    const el = event.currentTarget;
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const via = submitter?.value === "endpoint" && endpointOk ? "endpoint" : "whatsapp";
    const values = read(form, el);
    const found = validate(form, values);
    setAttempted(true);
    setErrors(found);
    setSubmitError("");

    if (Object.keys(found).length > 0) {
      setStatus("failed");
      requestFocus();
      return;
    }

    // Silently "succeed" for bots that fill the honeypot.
    if (values.hp) {
      setStatus("success");
      return;
    }

    if (via === "whatsapp") {
      const href = whatsappLink(toMessage(form, values));
      setWaHref(href);
      window.open(href, "_blank", "noopener,noreferrer");
      setStatus("whatsapp");
      requestFocus();
      return;
    }

    setStatus("submitting");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const flat = Object.fromEntries(Object.entries(values.fields).map(([k, v]) => [k, Array.isArray(v) ? v.join(", ") : v]));
      const subjectValue = flat[form.subjectField] ?? "";
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ formType: form.id, ...flat, consent: values.consent, _subject: `${form.title} — ${subjectValue}` }),
        credentials: "omit",
        referrerPolicy: "strict-origin-when-cross-origin",
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(String(res.status));
      // Success only after the server confirms acceptance.
      el.reset();
      setStatus("success");
      requestFocus();
    } catch {
      setStatus("failed");
      setSubmitError("We couldn’t send your request. Your details are still in the form. Please try again, or send it on WhatsApp instead.");
      requestFocus();
    } finally {
      clearTimeout(timer);
    }
  };

  // Re-validate a single field on blur once the user has tried to submit.
  const onBlur = (event: FocusEvent<HTMLFormElement>) => {
    if (!attempted) return;
    const name = (event.target as { name?: string }).name;
    if (!name) return;
    const values = read(form, event.currentTarget);
    const f = form.fields.find((x) => x.name === name);
    const msg = f ? validateField(f, values.fields[name] ?? "") : name === "consent" && !values.consent ? "Confirm we may contact you." : undefined;
    if (!f && name !== "consent") return;
    setErrors((prev) => {
      const next = { ...prev };
      if (msg) next[name] = msg;
      else delete next[name];
      return next;
    });
  };

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="rounded-[6px] border border-line bg-white p-8 focus:outline-none md:p-10">
        <p className="eyebrow text-muted">Request received</p>
        <p className="mt-4 text-[1.75rem] leading-tight">{form.successTitle}</p>
        <p className="mt-3 text-muted">{form.successBody}</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-8 text-sm font-medium underline underline-offset-4">
          Send another request
        </button>
      </div>
    );
  }

  const order = [...form.fields.map((f) => f.name), "consent"];
  const errorList = order.filter((k) => errors[k]);
  const fieldByName = new Map(form.fields.map((f) => [f.name, f]));
  const consentId = fieldId(form, "consent");

  return (
    <form noValidate onSubmit={onSubmit} onBlur={onBlur} aria-describedby={errorList.length || submitError ? summaryId : undefined}>
      {status === "whatsapp" ? (
        <div ref={waRef} tabIndex={-1} role="status" className="mb-8 rounded-[6px] border border-forest bg-stone p-5 focus:outline-none">
          <p className="font-medium">Your message is ready in WhatsApp.</p>
          <p className="mt-2 text-sm">
            Press <strong>send</strong> in WhatsApp to finish. If WhatsApp didn’t open,{" "}
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-2">
              open it here
            </a>
            .
          </p>
        </div>
      ) : null}

      {errorList.length > 0 || submitError ? (
        <div
          ref={summaryRef}
          id={summaryId}
          tabIndex={-1}
          role="alert"
          className="mb-8 rounded-[6px] border-2 border-error bg-error-bg p-5 focus:outline-none focus-visible:outline-2 focus-visible:outline-forest"
        >
          <h2 className="font-medium text-error">
            {errorList.length > 0
              ? `There ${errorList.length === 1 ? "is a problem" : `are ${errorList.length} problems`} with the form`
              : "Your request was not sent"}
          </h2>
          {errorList.length > 0 ? (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              {errorList.map((k) => {
                const f = fieldByName.get(k);
                const target = f ? focusId(form, f) : consentId;
                return (
                  <li key={k}>
                    <a
                      href={`#${target}`}
                      className="underline underline-offset-2"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(target)?.focus();
                      }}
                    >
                      {errors[k]}
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-2 text-sm">{submitError}</p>
          )}
        </div>
      ) : null}

      <fieldset disabled={submitting} className="grid min-w-0 grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2">
        <legend className="sr-only">{form.legend}</legend>

        {form.fields.map((f) => (
          <FieldControl key={f.name} form={form} f={f} error={errors[f.name]} initial={initial[f.name]} />
        ))}

        {/* Honeypot: hidden from people and assistive tech */}
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor={`${form.id}-hp`}>Leave this empty</label>
          <input id={`${form.id}-hp`} name="hp_url" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          {errors.consent ? (
            <p id={`${consentId}-error`} className="mb-2 text-[0.8125rem] font-medium text-error">
              <span className="sr-only">Error: </span>
              {errors.consent}
            </p>
          ) : null}
          <div className="flex items-start gap-3">
            <input
              id={consentId}
              name="consent"
              type="checkbox"
              value="yes"
              required
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={[`${consentId}-note`, errors.consent && `${consentId}-error`].filter(Boolean).join(" ")}
              className={`mt-0.5 h-5 w-5 shrink-0 accent-forest ${errors.consent ? "outline-2 outline-error" : ""}`}
            />
            <div>
              <label htmlFor={consentId} className="text-sm text-muted">
                {form.consentLabel} <Required />
              </label>
              <p id={`${consentId}-note`} className="mt-1 text-xs text-muted">
                We only use these details to respond to you. See our{" "}
                <Link href="/privacy/" className="underline underline-offset-2">
                  privacy notice
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </fieldset>

      <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {endpointOk ? (
          <button
            type="submit"
            name="via"
            value="endpoint"
            disabled={submitting}
            aria-disabled={submitting}
            className={buttonClass("primary", "w-full sm:w-auto")}
          >
            <span>{submitting ? "Sending…" : form.submitLabel}</span>
            {submitting ? (
              <ButtonChip>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 animate-spin" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3a9 9 0 1 0 9 9" />
                </svg>
              </ButtonChip>
            ) : (
              <ButtonChip />
            )}
          </button>
        ) : null}
        <button
          type="submit"
          name="via"
          value="whatsapp"
          disabled={submitting}
          className={buttonClass(endpointOk ? "secondary" : "primary", "w-full sm:w-auto")}
        >
          <span>{endpointOk ? "Send on WhatsApp" : `${form.submitLabel} on WhatsApp`}</span>
          <ButtonChip variant={endpointOk ? "secondary" : "primary"}>
            <WhatsAppIcon className="h-5 w-5" />
          </ButtonChip>
        </button>
      </div>
      <p className="mt-6 text-xs text-muted" aria-live="polite">
        {submitting
          ? "Sending your request…"
          : endpointOk
            ? "Fields marked * are required."
            : `Fields marked * are required. Your answers open as a WhatsApp message to ${site.contact.phone}. Press send in WhatsApp to finish.`}
      </p>
    </form>
  );
}

/** Reads ?field=value selections from the URL (needs a Suspense boundary). */
export function EnquiryForm({ formId }: { formId: FormId }) {
  const params = useSearchParams();
  const form = forms[formId];
  const initial = initialFrom(form, params);
  // key re-mounts the form if the selections in the URL change.
  return <EnquiryFormInner key={JSON.stringify(initial)} form={form} initial={initial} />;
}

/** Form with selections passed in directly (used by the RFQ dialog). */
export function EnquiryFormPrefilled({ formId, initial }: { formId: FormId; initial: Record<string, string[]> }) {
  return <EnquiryFormInner form={forms[formId]} initial={initial} />;
}

/** Prerendered state used as the Suspense fallback. */
export function EnquiryFormFallback({ formId }: { formId: FormId }) {
  return <EnquiryFormInner form={forms[formId]} initial={{}} />;
}

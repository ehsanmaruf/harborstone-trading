import { Suspense } from "react";
import type { FormId } from "@/lib/forms";
import { contactItems, whatsappLink } from "@/lib/site";
import { ButtonChip, buttonClass } from "./ButtonLink";
import { EnquiryForm, EnquiryFormFallback } from "./EnquiryForm";
import { Eyebrow } from "./Sections";
import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * Form page layout: a dark guide panel (what to prepare, how to reach us)
 * beside the form itself.
 */
export function FormSection({
  formId,
  id,
  guideTitle,
  checklist,
  note,
  whatsappText,
}: {
  formId: FormId;
  /** Anchor id for in-page links, e.g. "apply". */
  id?: string;
  guideTitle: string;
  checklist: readonly string[];
  note?: string;
  whatsappText: string;
}) {
  return (
    <section id={id} className="container-page pb-16 md:pb-24">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
        <aside className="on-dark self-start rounded-[6px] bg-forest p-8 text-on-night md:col-span-5 md:p-9 lg:col-span-4" aria-labelledby={`${formId}-guide-title`}>
          <Eyebrow className="text-lime">
            <span id={`${formId}-guide-title`}>{guideTitle}</span>
          </Eyebrow>
          <ol className="mt-7 space-y-5 text-[1.125rem] leading-snug">
            {checklist.map((item, i) => (
              <li key={item} className="flex gap-3">
                <span className="text-on-night-muted" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
          {note ? <p className="mt-10 text-[1.0625rem] leading-relaxed text-on-night-muted">{note}</p> : null}

          <div className="mt-10 border-t border-on-night/15 pt-8">
            <p className="text-[1.0625rem]">Prefer to talk?</p>
            <a
              href={whatsappLink(whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("inverse", "mt-4 w-full")}
            >
              <span>Chat on WhatsApp</span>
              <ButtonChip variant="inverse">
                <WhatsAppIcon />
              </ButtonChip>
            </a>
          </div>

          <ul className="mt-8 space-y-3 text-[0.9375rem]">
            {contactItems().map((c) => (
              <li key={c.label}>
                {c.label === "Phone / WhatsApp" ? "WhatsApp" : c.label}:{" "}
                {c.href ? (
                  <a className="underline-offset-4 hover:underline" href={c.href} {...(c.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {c.value}
                  </a>
                ) : (
                  c.value
                )}
              </li>
            ))}
          </ul>
        </aside>

        <div className="md:col-span-7 lg:col-span-8 lg:pl-[6%]">
          <Suspense fallback={<EnquiryFormFallback formId={formId} />}>
            <EnquiryForm formId={formId} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

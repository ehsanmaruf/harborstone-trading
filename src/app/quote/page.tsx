import type { Metadata } from "next";
import { Suspense } from "react";
import { Eyebrow, PageIntro } from "@/components/Sections";
import { contactItems } from "@/lib/site";
import { QuoteForm, QuoteFormFallback } from "./QuoteForm";

export const metadata: Metadata = {
  title: "Request a quote",
  description:
    "Share the essentials — product, quantity and destination — and we’ll discuss product fit, availability and the next steps.",
  alternates: { canonical: "/quote/" },
  openGraph: { url: "/quote/" },
};

const checklist = ["Product and specification", "Quantity and packaging", "Destination and timing"];

export default function QuotePage() {
  return (
    <>
      <PageIntro
        eyebrow="Start an enquiry"
        title={
          <>
            What are you <br className="hidden sm:block" />
            looking to source?
          </>
        }
      >
        <p className="max-w-md">Share the essentials. We’ll use them to discuss product fit, availability and the next steps.</p>
      </PageIntro>

      <section className="container-page pb-16 md:pb-24">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <aside className="on-dark self-start bg-forest p-8 text-ivory md:col-span-5 md:p-9 lg:col-span-4" aria-labelledby="guide-title">
            <Eyebrow className="text-lime">
              <span id="guide-title">A useful starting point</span>
            </Eyebrow>
            <ol className="mt-7 space-y-6 text-[1.25rem]">
              {checklist.map((item, i) => (
                <li key={item}>
                  0{i + 1} {item}
                </li>
              ))}
            </ol>
            <p className="mt-14 text-[1.0625rem] leading-relaxed text-ivory/80">
              Have a specification sheet?
              <br />
              Mention it in your enquiry.
            </p>
            <ul className="mt-12 space-y-3 text-[0.9375rem]">
              {contactItems().map((c) => (
                <li key={c.label}>
                  {c.label === "Phone / WhatsApp" ? "WhatsApp" : c.label}:{" "}
                  {c.href ? (
                    <a className="underline-offset-4 hover:underline" href={c.href}>
                      {c.value}
                    </a>
                  ) : (
                    c.value
                  )}
                </li>
              ))}
            </ul>
          </aside>

          <div className="md:col-span-7 lg:col-span-8 lg:pl-[8%]">
            <Suspense fallback={<QuoteFormFallback />}>
              <QuoteForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}

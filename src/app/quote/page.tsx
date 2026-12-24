import type { Metadata } from "next";
import { FormSection } from "@/components/FormSection";
import { AudienceCards, Eyebrow, PageIntro } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Request a quote",
  description:
    "Corporate order quotes, retailer applications and export quotations for jute products and food powders. Choose the form that fits, or send a general enquiry.",
  alternates: { canonical: "/quote/" },
  openGraph: { url: "/quote/" },
};

export default function QuotePage() {
  return (
    <>
      <PageIntro
        eyebrow="Start an enquiry"
        image="service-documents"
        alt="A hand signing trade documents with a pen"
        focus="30% 50%"
        title={
          <>
            How can we <br className="hidden sm:block" />
            help you?
          </>
        }
      >
        <p className="max-w-xl">Choose the form that fits your business. Each one asks only for what we need to reply properly.</p>
      </PageIntro>

      <section className="container-page pb-16 pt-14 md:pb-24 md:pt-20" aria-label="Choose an enquiry type">
        <AudienceCards />
      </section>

      <section className="container-page" aria-labelledby="general-title">
        <div className="border-t border-line pb-10 pt-14 md:pt-16">
          <Eyebrow>Something else?</Eyebrow>
          <h2 id="general-title" className="mt-4 text-h2 font-medium tracking-[-0.015em]">
            General enquiry
          </h2>
        </div>
      </section>
      <FormSection
        formId="general"
        guideTitle="A useful starting point"
        checklist={["Product and specification", "Quantity and packaging", "Destination and timing"]}
        note="Have a specification sheet? Mention it in your enquiry and we’ll ask for it."
        whatsappText="Hello Harbourstone, I have a product enquiry."
      />
    </>
  );
}

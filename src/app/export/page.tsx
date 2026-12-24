import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { FormSection } from "@/components/FormSection";
import { Picture } from "@/components/Picture";
import { Eyebrow, NumberedList } from "@/components/Sections";
import { TradeGlobe } from "@/components/TradeGlobe";
import { exportRange } from "@/lib/business";

export const metadata: Metadata = {
  title: "Export: jute products and food powders",
  description:
    "Jute bags, hessian, yarn, rope and décor, plus turmeric, chilli, coriander, cumin and other food powders, exported from Bangladesh. Request a quotation.",
  alternates: { canonical: "/export/" },
  openGraph: { url: "/export/" },
};

const steps = [
  { title: "Send your RFQ", body: "Products, specification, quantity, destination port and shipping terms." },
  { title: "Quotation and samples", body: "We confirm price, packing and lead time, and send samples if needed." },
  { title: "Order and production", body: "Proforma invoice, payment terms and pre-shipment checks are agreed in writing." },
  { title: "Shipment and documents", body: "Shipping, plus the export documents and certificates agreed for your market." },
];

export default function ExportPage() {
  return (
    <>
      <section className="intro-sand" data-hero="sand" data-no-animate>
        <div className="container-page grid items-center gap-6 pb-12 pt-10 md:grid-cols-12 md:pb-16 md:pt-14">
        <div className="md:col-span-6">
          <div className="fade-up">
            <Eyebrow className="text-body">Export / For importers</Eyebrow>
          </div>
          <h1 className="fade-up mt-6 text-h1 font-medium tracking-[-0.02em] md:mt-8" style={{ "--d": "90ms" } as CSSProperties}>
            Jute and food powders, shipped from Bangladesh.
          </h1>
          <div className="fade-up mt-6 max-w-xl text-lead text-body md:mt-10" style={{ "--d": "200ms" } as CSSProperties}>
            <p>We supply importers, distributors and private-label brands. Tell us the product, quantity and destination port, and we’ll send a quotation.</p>
            <ButtonLink href="#rfq" className="mt-8 w-full sm:w-auto">
              Request a quotation
            </ButtonLink>
          </div>
        </div>
        <div className="media-in md:col-span-6" style={{ "--d": "250ms" } as CSSProperties}>
          <TradeGlobe glow={0.5} />
          <p className="mt-3 text-center text-xs text-body">Drag to turn the globe. Routes show major import markets.</p>
        </div>
        </div>
      </section>

      {exportRange.map((r, i) => (
        <section key={r.id} id={r.id} className="container-page pb-16 md:pb-20" aria-labelledby={`${r.id}-title`}>
          <div className={`pt-14 md:pt-16 ${i ? "border-t border-line" : ""}`}>
            <Eyebrow>
              {r.index} / {r.kicker}
            </Eyebrow>
            <div className="mt-8 grid gap-10 md:mt-12 md:grid-cols-12 md:gap-6">
              <div className={`md:col-span-6 ${i % 2 ? "md:order-2" : ""}`}>
                {r.id === "powders" ? (
                  <Picture
                    name="food-powders"
                    alt="Steel spice tin holding turmeric, chilli, coriander and other ground spices"
                    sizes="(min-width: 1440px) 620px, (min-width: 768px) 46vw, 100vw"
                    className="block md:h-full"
                    imgClassName="aspect-[4/3] h-auto w-full rounded-[6px] object-cover md:aspect-auto md:h-full md:min-h-[26rem]"
                  />
                ) : (
                  <Picture
                    name="jute-products"
                    alt="Bundles of jute sticks stacked to dry along a village path in Bangladesh"
                    sizes="(min-width: 1440px) 620px, (min-width: 768px) 46vw, 100vw"
                    className="block md:h-full"
                    imgClassName="aspect-[4/3] h-auto w-full rounded-[6px] object-cover md:aspect-auto md:h-full md:min-h-[26rem]"
                  />
                )}
              </div>
              <div className={`md:col-span-6 ${i % 2 ? "md:pr-[10%]" : "md:pl-[10%]"}`}>
                <h2 id={`${r.id}-title`} className="text-[2.25rem] font-medium leading-tight tracking-[-0.01em] md:text-[2.5rem]">
                  {r.title}
                </h2>
                <p className="mt-5 text-[1.0625rem] leading-relaxed text-muted">{r.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2" data-stagger aria-label={`${r.title} we export`}>
                  {r.items.map((item) => (
                    <li key={item} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
                <dl className="mt-8 border-t border-line">
                  {r.spec.map((row) => (
                    <div key={row.label} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4 text-[0.9375rem]">
                      <dt className="text-sm text-muted">{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
                <ButtonLink href={`/export/?range=${r.id}#rfq`} className="mt-10 w-full sm:w-auto">
                  Quote for {r.title.toLowerCase()}
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="container-page pb-16 md:pb-20" aria-labelledby="export-steps-title">
        <div className="grid gap-10 border-t border-line pt-14 md:grid-cols-12 md:gap-6 md:pt-16">
          <div className="md:col-span-5">
            <Eyebrow>How export orders work</Eyebrow>
            <h2 id="export-steps-title" className="mt-6 text-h2 font-medium tracking-[-0.015em]">
              Clear terms,
              <br />
              in writing.
            </h2>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-muted">
              Specifications, minimum quantities, certificates and lead times are confirmed for each order.
            </p>
          </div>
          <NumberedList items={steps} className="md:col-span-6 md:col-start-7 md:-mt-6" />
        </div>
      </section>

      <section id="rfq" className="container-page" aria-labelledby="rfq-title">
        <div className="border-t border-line pb-10 pt-14 md:pt-16">
          <Eyebrow>Request for quotation</Eyebrow>
          <h2 id="rfq-title" className="mt-4 text-h2 font-medium tracking-[-0.015em]">
            Request an export quote.
          </h2>
        </div>
      </section>
      <FormSection
        formId="export"
        guideTitle="A complete RFQ includes"
        checklist={["Product and specification", "Quantity per shipment", "Destination port and shipping terms", "Packing and labelling", "Certificates your market requires"]}
        note="Have a specification sheet or reference photo? Say so in the form and we’ll ask you to send it on WhatsApp or email."
        whatsappText="Hello Harbourstone, I’m an importer and would like an export quotation."
      />
    </>
  );
}

import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { FormSection } from "@/components/FormSection";
import { Eyebrow, NumberedList, PageIntro } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Corporate orders",
  description:
    "Corporate gift packs, staff and office supply, canteen supply and custom-branded food products. Request a quote for your quantity and delivery date.",
  alternates: { canonical: "/corporate/" },
  openGraph: { url: "/corporate/" },
};

const offers = [
  { title: "Corporate gifts", body: "Eid, Puja, New Year and event gift packs for staff, clients and partners." },
  { title: "Staff and office supply", body: "Regular supply of rice, spices and essentials for offices, factories and staff welfare programmes." },
  { title: "Canteen and food service", body: "Bulk packs for canteens, hotels and restaurants on a schedule that suits you." },
  { title: "Custom branding", body: "Your logo on the pack, or fully custom packaging and jute gift bags." },
];

const steps = [
  { title: "Send your requirements", body: "Products, quantity, delivery location and the date you need them." },
  { title: "Receive a quotation", body: "We confirm pricing, pack options and samples if you need them." },
  { title: "Confirm and deliver", body: "We pack, brand if needed, and deliver on the agreed date with an invoice." },
];

export default function CorporatePage() {
  return (
    <>
      <PageIntro
        eyebrow="Corporate orders"
        image="service-packaging"
        alt="Cardboard cartons packed with fresh produce, ready for dispatch"
        title={
          <>
            Bulk and branded orders <br className="hidden md:block" />
            for your organisation.
          </>
        }
      >
        <p>Gift packs, staff supply and custom-branded products. Tell us the quantity and the date, and we’ll send a quotation.</p>
        <ButtonLink href="#quote" className="mt-8 w-full sm:w-auto">
          Get a corporate quote
        </ButtonLink>
      </PageIntro>

      <section className="container-page pb-16 pt-14 md:pb-20 md:pt-20" aria-labelledby="offers-title">
        <h2 id="offers-title" className="sr-only">
          What we supply to companies
        </h2>
        <ul className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {offers.map((o, i) => (
            <li key={o.title} className="border-b border-line py-8 sm:px-6 sm:max-lg:odd:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:first:pl-0">
              <span className="eyebrow text-muted" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="mt-5 text-[1.5rem] leading-tight">{o.title}</h3>
              <p className="mt-3 text-[0.9375rem] text-muted">{o.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page pb-16 md:pb-20" aria-labelledby="corp-steps-title">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5">
            <Eyebrow>How it works</Eyebrow>
            <h2 id="corp-steps-title" className="mt-6 text-h2 font-medium tracking-[-0.015em]">
              From request
              <br />
              to delivery.
            </h2>
          </div>
          <NumberedList items={steps} className="md:col-span-6 md:col-start-7 md:-mt-6" />
        </div>
      </section>

      <section id="quote" className="container-page" aria-labelledby="quote-title">
        <div className="border-t border-line pb-10 pt-14 md:pt-16">
          <Eyebrow>Corporate quote request</Eyebrow>
          <h2 id="quote-title" className="mt-4 text-h2 font-medium tracking-[-0.015em]">
            Tell us what you need.
          </h2>
        </div>
      </section>
      <FormSection
        formId="corporate"
        guideTitle="Have these ready"
        checklist={["Products and pack size", "Quantity and budget", "Delivery location and date", "Branding, if any"]}
        note="Need a sample pack before you order? Mention it in the form."
        whatsappText="Hello Harbourstone, I’d like a quote for a corporate order."
      />
    </>
  );
}

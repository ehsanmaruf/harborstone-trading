import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { FormSection } from "@/components/FormSection";
import { Eyebrow, NumberedList, PageIntro } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Become a retailer",
  description:
    "Grocery shops, super shops, online sellers and distributors can apply to stock Harbourstone products at trade prices.",
  alternates: { canonical: "/retailers/" },
  openGraph: { url: "/retailers/" },
};

const benefits = [
  { title: "Trade prices", body: "Retailer pricing with a margin that works for your shop." },
  { title: "Ready to sell", body: "Packed, labelled products ready for the shelf." },
  { title: "Reliable restocking", body: "Order again when you need to, by phone or WhatsApp." },
  { title: "Direct contact", body: "One person to talk to about orders, delivery and payments." },
];

const steps = [
  { title: "Apply", body: "Fill in the form with your shop details. It takes about three minutes." },
  { title: "We call you", body: "We confirm your details and share the price list and terms." },
  { title: "First order", body: "Place your first order and we arrange delivery to your shop." },
];

export default function RetailersPage() {
  return (
    <>
      <PageIntro
        eyebrow="For retailers"
        image="service-retail"
        alt="Shop shelves stocked with jars of spices, pulses and dried goods"
        focus="30% 50%"
        title={
          <>
            Stock our products <br className="hidden md:block" />
            in your shop.
          </>
        }
      >
        <p>Grocery shops, super shops, online sellers and distributors can apply to become a Harbourstone retailer.</p>
        <ButtonLink href="#apply" className="mt-8 w-full sm:w-auto">
          Apply now
        </ButtonLink>
      </PageIntro>

      <section className="container-page pb-16 pt-14 md:pb-20 md:pt-20" aria-labelledby="benefits-title">
        <h2 id="benefits-title" className="sr-only">
          Why stock Harbourstone
        </h2>
        <ul className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {benefits.map((b, i) => (
            <li key={b.title} className="border-b border-line py-8 sm:px-6 sm:max-lg:odd:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:first:pl-0">
              <span className="eyebrow text-muted" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="mt-5 text-[1.5rem] leading-tight">{b.title}</h3>
              <p className="mt-3 text-[0.9375rem] text-muted">{b.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page pb-16 md:pb-20" aria-labelledby="retail-steps-title">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5">
            <Eyebrow>How to join</Eyebrow>
            <h2 id="retail-steps-title" className="mt-6 text-h2 font-medium tracking-[-0.015em]">
              Three steps
              <br />
              to your shelf.
            </h2>
          </div>
          <NumberedList items={steps} className="md:col-span-6 md:col-start-7 md:-mt-6" />
        </div>
      </section>

      <section id="apply" className="container-page" aria-labelledby="apply-title">
        <div className="border-t border-line pb-10 pt-14 md:pt-16">
          <Eyebrow>Retailer application</Eyebrow>
          <h2 id="apply-title" className="mt-4 text-h2 font-medium tracking-[-0.015em]">
            Apply to become a retailer.
          </h2>
        </div>
      </section>
      <FormSection
        formId="retailer"
        guideTitle="Have these ready"
        checklist={["Shop name and address", "Owner phone number", "Type of business", "Trade licence number, if you have one"]}
        note="We review every application and call you to discuss prices, delivery and payment terms."
        whatsappText="Hello Harbourstone, I want to become a retailer."
      />
    </>
  );
}

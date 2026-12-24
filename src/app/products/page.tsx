import type { Metadata } from "next";
import { Suspense } from "react";
import { ButtonLink } from "@/components/ButtonLink";
import { Picture } from "@/components/Picture";
import { CtaBand, Eyebrow, PageIntro } from "@/components/Sections";
import { riceSpec } from "@/lib/products";
import { quoteHref } from "@/lib/site";
import { ProductFilter, ProductFilterFallback } from "./ProductFilter";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Rice, pulses, sugar, food powders, grains, edible nuts, fresh vegetables and jute products. Explore the range and request a quote.",
  alternates: { canonical: "/products/" },
  openGraph: { url: "/products/" },
};

export default function ProductsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our products"
        image="food-powders"
        alt="Steel spice tin holding turmeric, chilli, coriander and other ground spices"
        title={
          <>
            From the shelf <br className="hidden sm:block" />
            to the shipload.
          </>
        }
      >
        <p>Food staples for retail and corporate orders, agri-commodities in bulk, and Bangladesh jute and food powders for export.</p>
      </PageIntro>

      {/* The prerendered HTML shows "All products"; the URL's ?category= is applied on the client. */}
      <Suspense fallback={<ProductFilterFallback />}>
        <ProductFilter />
      </Suspense>

      {/* Featured: basmati */}
      <section className="container-page" aria-labelledby="rice-title">
        <div className="border-t border-line pt-14 md:pt-16">
          <Eyebrow>Featured enquiry / Basmati rice</Eyebrow>
          <div className="mt-8 grid gap-10 md:mt-12 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-6">
              <Picture
                name="basmati-rice"
                alt="Close-up of long, slender grains of uncooked basmati rice"
                sizes="(min-width: 1440px) 620px, (min-width: 768px) 46vw, 100vw"
                className="block md:h-full"
                imgClassName="aspect-[4/3] h-auto w-full rounded-[6px] object-cover md:aspect-auto md:h-full md:min-h-[26rem]"
              />
            </div>
            <div className="md:col-span-6 md:pl-[10%]">
              <h2 id="rice-title" className="text-[2.25rem] font-medium leading-tight tracking-[-0.01em] md:text-[2.5rem]">
                A staple worth specifying.
              </h2>
              <p className="mt-6 text-[1.0625rem] leading-relaxed text-muted">
                Tell us your preferred variety and origin. <br className="hidden lg:block" />
                We’ll discuss the right specification for your buyer.
              </p>
              <dl className="mt-8 border-t border-line">
                {riceSpec.map((row) => (
                  <div key={row.label} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4 text-[0.9375rem]">
                    <dt className="text-sm text-muted">{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
              <ButtonLink href={`${quoteHref}?category=rice`} className="mt-10 w-full sm:w-auto">
                Enquire about rice
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page pt-20 md:pt-24">
        <Eyebrow>A more useful quotation starts here</Eyebrow>
        <h2 className="mt-4 text-h2 font-medium tracking-[-0.015em]">Product. Specification. Quantity. Destination.</h2>
        <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-muted">
          Product imagery is illustrative. Varieties, origin, minimum quantities and availability are confirmed when we
          review your enquiry.
        </p>
      </section>

      <CtaBand title="Can’t see your product?" action="Send us your list" href={`${quoteHref}?category=other`} />
    </>
  );
}

import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { ButtonLink, TextLink } from "@/components/ButtonLink";
import { Marquee } from "@/components/Marquee";
import { Picture } from "@/components/Picture";
import { AudienceCards, CtaBand, Eyebrow, NumberedList, ProductCard, ServiceGrid } from "@/components/Sections";
import { TradeGlobe } from "@/components/TradeGlobe";
import { mission } from "@/lib/business";
import { categories } from "@/lib/products";
import { quoteHref } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const workflow = [
  { title: "Share the brief", body: "Product, quantity, destination and timing." },
  { title: "Review the details", body: "Confirm specifications, pricing and samples." },
  { title: "Agree the delivery", body: "Align on packing, documents and delivery terms." },
];

const featuredIds = ["rice", "pulses", "powders", "jute"];
const featured = categories.filter((c) => featuredIds.includes(c.id));

const headline = [
  ["Good", "food."],
  ["Ready", "for", "the", "world."],
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function HomePage() {
  return (
    <>
      {/* Hero: CSS-only entrance, so it plays immediately and without JavaScript */}
      <section className="container-page pt-8 md:pt-10" data-no-animate>
        <div className="fade-up flex items-start justify-between gap-6" style={delay(0)}>
          <Eyebrow>
            <span className="md:hidden">Retail · Supply · Export</span>
            <span className="hidden md:inline">Retail · Market-ready · Supply · Export</span>
          </Eyebrow>
          <Eyebrow className="hidden items-center gap-2 text-muted md:flex">
            <span className="pulse-dot relative inline-block h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />
            From Bangladesh
          </Eyebrow>
        </div>
        <h1 className="relative z-10 mt-6 text-display font-medium tracking-[-0.025em] md:mt-8 md:px-[4%]">
          {headline.map((line, li) => (
            <span key={li} className="hero-line">
              {line.map((word, wi) => (
                <span key={word}>
                  <span className="hero-word" style={delay(120 + (li * 2 + wi) * 85)}>
                    {word}
                  </span>
                  {wi < line.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <div className="-mx-5 mt-4 md:mx-[4%] md:mt-2" data-parallax="0.06">
          <div className="media-in" style={delay(350)}>
            <div className="float">
              <Picture
                name="hero-container"
                alt="A Harbourstone-branded shipping container suspended from cables, its open doors spilling fresh vegetables"
                sizes="(min-width: 1440px) 1200px, (min-width: 768px) 92vw, 130vw"
                priority
                imgClassName="h-auto w-full object-cover max-md:aspect-[4/3] max-md:object-[30%_50%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Intro + actions */}
      <section className="container-page">
        <div className="flex flex-col gap-8 py-8 md:flex-row md:items-center md:justify-between md:py-10">
          <p className="fade-up max-w-xl text-lead text-muted" style={delay(700)}>
            We sell food products in retail, make products market-ready, supply shops and companies, and export jute
            products and food powders to importers.
          </p>
          <div className="fade-up flex flex-col gap-4 sm:flex-row" style={delay(820)}>
            <ButtonLink href="/services/">
              What we do
            </ButtonLink>
            <ButtonLink href={quoteHref} variant="secondary">
              Request a quote
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="container-page pt-8 md:pt-12" aria-labelledby="services-title">
        <h2 id="services-title" className="sr-only">
          What we do
        </h2>
        <ServiceGrid />
      </section>

      <Marquee className="mt-16 md:mt-24" />

      {/* Mission */}
      <section className="container-page pt-16 md:pt-24" aria-labelledby="mission-title">
        <div className="grid gap-8 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-3">
            <Eyebrow>Our mission</Eyebrow>
          </div>
          <div className="md:col-span-9">
            <h2 id="mission-title" className="text-[clamp(1.75rem,1.2rem+2.2vw,3.25rem)] font-medium leading-[1.15] tracking-[-0.015em]">
              {mission}
            </h2>
            <TextLink href="/about/" className="mt-8">
              Our mission, vision and values
            </TextLink>
          </div>
        </div>
      </section>

      {/* Paths */}
      <section className="container-page py-16 md:py-24" aria-labelledby="paths-title">
        <Eyebrow>Work with us</Eyebrow>
        <h2 id="paths-title" className="mt-6 text-h2 font-medium tracking-[-0.015em]">
          Order, stock <br className="md:hidden" />
          or import.
        </h2>
        <div className="mt-10 md:mt-12">
          <AudienceCards />
        </div>
      </section>

      {/* Export globe */}
      <section className="on-dark relative overflow-hidden bg-forest text-ivory" aria-labelledby="globe-title">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-1/4 top-1/2 h-[120%] w-[90%] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(215,234,148,0.10),transparent)]"
        />
        <div className="container-page relative grid items-center gap-6 py-16 md:grid-cols-12 md:gap-6 md:py-24">
          <div className="md:col-span-5">
            <Eyebrow className="text-lime">Export</Eyebrow>
            <h2 id="globe-title" className="mt-6 text-h2 font-medium tracking-[-0.015em]">
              From Bangladesh
              <br />
              to the world.
            </h2>
            <p className="mt-6 max-w-md text-lead text-ivory/75">
              Jute products and food powders, packed to your specification and shipped on agreed terms.
            </p>
            <ul className="mt-8 border-t border-ivory/15" data-stagger>
              {["Jute bags, hessian, yarn, rope and décor", "Turmeric, chilli, coriander, cumin and blends", "Samples, documents and shipping terms"].map((t) => (
                <li key={t} className="flex items-center gap-4 border-b border-ivory/15 py-4 text-[0.9375rem]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <ButtonLink href="/export/" variant="inverse" className="mt-10 w-full sm:w-auto">
              Request an export quote
            </ButtonLink>
          </div>
          <div className="md:col-span-7" data-animate="scale">
            <TradeGlobe className="mx-auto max-w-[680px]" />
            <p className="mt-2 text-center text-xs text-ivory/50">Drag to turn the globe. Routes show major import markets.</p>
          </div>
        </div>
      </section>

      {/* Collection */}
      <section className="container-page py-16 md:py-24" aria-labelledby="collection-title">
        <Eyebrow>The product collection</Eyebrow>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="collection-title" className="mt-6 text-h2 font-medium tracking-[-0.015em]">
            From the kitchen <br className="md:hidden" />
            to the container.
          </h2>
          <ButtonLink href="/products/" variant="secondary" className="w-full shrink-0 sm:w-auto">
            {`View all ${categories.length} categories`}
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-6 lg:grid-cols-4" data-stagger>
          {featured.map((c) => (
            <ProductCard key={c.id} category={c} />
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="container-page" aria-labelledby="process-title">
        <div className="grid gap-10 border-t border-line pt-16 md:grid-cols-12 md:gap-6 md:pt-20">
          <div className="md:col-span-6">
            <Eyebrow>
              <span className="md:hidden">How we work</span>
              <span className="hidden md:inline">A clear path to your next order</span>
            </Eyebrow>
            <h2 id="process-title" className="mt-6 text-h2 font-medium tracking-[-0.015em]">
              Built around
              <br />
              your requirements.
            </h2>
          </div>
          <NumberedList items={workflow} className="md:col-span-5 md:col-start-8 md:-mt-6" />
        </div>
      </section>

      <CtaBand eyebrow="Let’s talk" title="What do you need?" action="Request a quote" href={quoteHref} />
    </>
  );
}

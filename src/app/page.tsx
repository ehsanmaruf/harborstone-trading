import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { HeroCards } from "@/components/HeroCards";
import { HowItWorks } from "@/components/HowItWorks";
import { Marquee } from "@/components/Marquee";
import { AudienceCards, CtaBand, Eyebrow, ProductCard } from "@/components/Sections";
import { TradeGlobe } from "@/components/TradeGlobe";
import { mission, missionPillars, vision } from "@/lib/business";
import { categories } from "@/lib/products";
import { quoteHref } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const featuredIds = ["rice", "pulses", "powders", "sugar", "nuts", "jute"];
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
      <section className="container-page relative pt-8 md:pt-10 lg:pt-14" data-no-animate aria-labelledby="hero-title">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 -z-10 h-[38rem] w-[38rem] max-w-full rounded-full bg-[radial-gradient(circle,rgba(215,234,148,0.55),transparent_62%)] blur-2xl"
        />
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="fade-up" style={delay(0)}>
              <p className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/70 px-3.5 py-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] backdrop-blur">
                <span className="pulse-dot relative inline-block h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />
                Agricultural trading from Bangladesh
              </p>
            </div>
            <h1 id="hero-title" className="relative z-10 mt-6 text-[clamp(2.75rem,1.6rem+4.4vw,5.25rem)] font-medium leading-[1.02] tracking-[-0.03em] md:mt-8">
              {headline.map((line, li) => (
                <span key={li} className="hero-line">
                  {line.map((word, wi) => (
                    <span key={word}>
                      <span className={`hero-word ${li === 1 ? "text-[#3f7a4f]" : ""}`} style={delay(120 + (li * 2 + wi) * 85)}>
                        {word}
                      </span>
                      {wi < line.length - 1 ? " " : null}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <p className="fade-up mt-6 max-w-lg text-lead text-muted md:mt-8" style={delay(520)}>
              Rice, pulses, spices, jute products and more: sold in retail, packed under your brand, supplied in bulk and
              exported with the paperwork handled.
            </p>
            <div className="fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-10" style={delay(640)}>
              <ButtonLink href="/products/" className="whitespace-nowrap">
                Explore products
              </ButtonLink>
              <ButtonLink href={quoteHref} variant="secondary" className="whitespace-nowrap">
                Request a quote
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <HeroCards />
            <p className="fade-up mt-4 text-center text-xs text-muted lg:mt-6" style={delay(1300)}>
              <span className="[@media(hover:hover)]:hidden">Tap a card to turn it over.</span>
              <span className="hidden [@media(hover:hover)]:inline">Hover over a card to see what we do.</span>
            </p>
          </div>
        </div>
      </section>

      <Marquee className="mt-14 md:mt-20" />

      {/* Collection */}
      <section className="container-page pt-16 md:pt-24" aria-labelledby="collection-title">
        <Eyebrow>Our products</Eyebrow>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="collection-title" className="mt-6 text-h2 font-medium tracking-[-0.015em]">
            From the kitchen <br className="md:hidden" />
            to the container.
          </h2>
          <ButtonLink href="/products/" variant="secondary" className="w-full shrink-0 sm:w-auto">
            {`View all ${categories.length} categories`}
          </ButtonLink>
        </div>
        <p className="mt-6 max-w-2xl text-lead text-muted">
          Check the specification, ask for a price, or send a full request for quotation straight to our WhatsApp.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-stagger>
          {featured.map((c) => (
            <ProductCard key={c.id} category={c} />
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="container-page pt-16 md:pt-24" aria-labelledby="mission-title">
        <div
          data-animate="scale"
          className="on-dark relative isolate overflow-hidden rounded-3xl bg-forest px-6 py-12 text-ivory sm:px-10 md:px-14 md:py-16 lg:px-16 lg:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(215,234,148,0.16),transparent_65%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-48 -left-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(215,234,148,0.08),transparent_65%)]"
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-lime/30 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-lime">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-lime" />
                Our mission
              </p>
              <h2 id="mission-title" className="mt-7 text-[clamp(2rem,1.4rem+2.4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
                Quality food,
                <br />
                <span className="text-lime">from source to market.</span>
              </h2>
            </div>
            <p className="text-lead leading-relaxed text-ivory/75 lg:col-span-5 lg:col-start-8 lg:self-end">{mission}</p>
          </div>

          <ol className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-5" data-stagger>
            {missionPillars.map((p, i) => (
              <li
                key={p.title}
                className="group rounded-2xl border border-ivory/10 bg-ivory/[0.04] p-6 transition-[background-color,border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-lime/40 hover:bg-ivory/[0.07] md:p-7"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lime text-sm font-bold text-forest">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-[1.375rem] font-medium leading-tight">{p.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ivory/70">{p.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-col gap-6 border-t border-ivory/15 pt-8 md:mt-16 md:flex-row md:items-center md:justify-between md:gap-10">
            <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-ivory/70">
              <span className="font-bold text-ivory">Our vision: </span>
              {vision}
            </p>
            <ButtonLink href="/about/" variant="inverse" size="sm" className="shrink-0">
              Mission, vision and values
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="container-page pt-16 md:pt-24" aria-labelledby="how-title">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>How it works</Eyebrow>
            <h2 id="how-title" className="mt-6 text-h2 font-medium tracking-[-0.015em]">
              From the field <br className="md:hidden" />
              to your door.
            </h2>
          </div>
          <p className="max-w-md text-[0.9375rem] text-muted md:text-right">
            Pick a journey to see each step, from the first conversation to delivery.
          </p>
        </div>
        <div className="mt-10 md:mt-12">
          <HowItWorks />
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

      <CtaBand eyebrow="Let’s talk" title="What do you need?" action="Request a quote" href={quoteHref} />
    </>
  );
}

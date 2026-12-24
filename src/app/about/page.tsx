import type { Metadata } from "next";
import { Picture } from "@/components/Picture";
import { CtaBand, Eyebrow, PageIntro, ServiceGrid } from "@/components/Sections";
import { mission, values, vision } from "@/lib/business";
import { quoteHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us: mission, vision and values",
  description:
    "Harbourstone Trading sources, processes and supplies agricultural products, from food staples for retail to agri-commodities in bulk and Bangladesh exports. Our mission, vision and values.",
  alternates: { canonical: "/about/" },
  openGraph: { url: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About Harbourstone"
        image="hero-container"
        alt="Harbourstone-branded shipping container filled with fresh vegetables"
        focus="88% 50%"
        title={
          <>
            Good food, sourced <br className="hidden sm:block" />
            responsibly.
          </>
        }
      >
        <p>
          Harbourstone Trading is an agricultural trading and food company from Bangladesh. We sell food staples in
          retail, make products market-ready, supply businesses with food and agri-commodities, and export jute
          products and food powders to importers.
        </p>
      </PageIntro>

      {/* Mission and vision */}
      <section className="container-page pt-14 md:pt-20" aria-label="Mission and vision">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="on-dark flex flex-col justify-between gap-12 rounded-[6px] bg-forest p-8 text-on-night md:p-12" data-animate="up">
            <Eyebrow className="text-lime">Our mission</Eyebrow>
            <h2 className="text-[clamp(1.5rem,1.15rem+1.4vw,2.25rem)] font-medium leading-[1.25] tracking-[-0.01em]">{mission}</h2>
          </article>
          <article className="flex flex-col justify-between gap-12 rounded-[6px] bg-stone p-8 md:p-12" data-animate="up">
            <Eyebrow>Our vision</Eyebrow>
            <h2 className="text-[clamp(1.5rem,1.15rem+1.4vw,2.25rem)] font-medium leading-[1.25] tracking-[-0.01em]">{vision}</h2>
          </article>
        </div>
      </section>

      {/* Values */}
      <section className="container-page pt-20 md:pt-28" aria-labelledby="values-title">
        <Eyebrow>Our values</Eyebrow>
        <h2 id="values-title" className="mt-4 text-h2 font-medium tracking-[-0.015em]">
          What we stand for.
        </h2>
        <ol className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-12 lg:grid-cols-4" data-stagger>
          {values.map((v, i) => (
            <li key={v.title} className="group border-t border-line pt-8">
              <span className="eyebrow text-muted" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="mt-5 text-[1.625rem] leading-tight transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                {v.title}
              </h3>
              <p className="mt-4 max-w-xs text-[0.9375rem] leading-relaxed text-muted">{v.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Approach */}
      <section className="container-page pt-20 md:pt-28" aria-labelledby="approach-title">
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="overflow-hidden rounded-[6px] md:col-span-7">
            <Picture
              name="hero-container"
              alt="Harbourstone-branded shipping container suspended in the air with vegetables spilling from its doors"
              sizes="(min-width: 1440px) 760px, (min-width: 768px) 58vw, 100vw"
              imgClassName="h-full w-full object-cover md:aspect-auto aspect-[4/3]"
            />
          </div>
          <div className="on-dark flex flex-col justify-between gap-12 rounded-[6px] bg-forest p-8 text-on-night md:col-span-5 md:p-10">
            <div>
              <Eyebrow className="text-lime">How we work</Eyebrow>
              <h2 id="approach-title" className="mt-8 text-[1.75rem] leading-[1.6] md:text-[2rem]">
                Clear briefs.
                <br />
                Responsible sourcing.
                <br />
                Reliable delivery.
              </h2>
            </div>
            <p className="max-w-sm text-lead text-on-night-muted">
              We agree the product, grade and terms in writing before an order starts, then keep you informed until it
              arrives.
            </p>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="container-page pt-20 md:pt-28" aria-labelledby="about-services-title">
        <Eyebrow>What we do</Eyebrow>
        <h2 id="about-services-title" className="mt-4 text-h2 font-medium tracking-[-0.015em]">
          Four ways we work.
        </h2>
        <div className="mt-10 md:mt-12">
          <ServiceGrid />
        </div>
      </section>

      <CtaBand eyebrow="Work with us" title="Let’s talk about your next order." action="Request a quote" href={quoteHref} />
    </>
  );
}

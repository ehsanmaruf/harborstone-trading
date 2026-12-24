import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ButtonLink, TextLink } from "@/components/ButtonLink";
import { FillText } from "@/components/FillText";
import { HowItWorks } from "@/components/HowItWorks";
import { NeedList } from "@/components/NeedList";
import { Picture } from "@/components/Picture";
import { CategoryVisual, Eyebrow } from "@/components/Sections";
import { ServiceStage } from "@/components/ServiceStage";
import { TradeGlobe } from "@/components/TradeGlobe";
import { mission, missionPillars, services, vision } from "@/lib/business";
import { categories, categoryIndex } from "@/lib/products";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const featuredIds = ["rice", "powders", "jute", "nuts"];
const featured = featuredIds.map((id) => categories.find((c) => c.id === id)).filter((c) => c != null);
const more = categories.filter((c) => !featuredIds.includes(c.id));

export default function HomePage() {
  return (
    <>
      <ServiceStage />

      {/* Statement */}
      <section className="container-page py-[clamp(4rem,5.5vw,5rem)]" data-no-animate aria-label="About Harbourstone">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <p className="eyebrow col-span-12 text-muted md:col-span-3 md:pt-3">Who we are</p>
          <FillText
            className="col-span-12 text-h1 font-medium tracking-[-0.02em] md:col-span-9"
            parts={[
              "We source, pack, supply and export Bangladesh’s food staples, from a family kitchen to a shipping container. Everything, ",
              { accent: "under one roof." },
            ]}
          />
        </div>
      </section>

      {/* Products: large tiles, then a quiet list */}
      <section className="container-page pb-[clamp(3rem,5.5vw,5rem)] pt-[clamp(3rem,5.5vw,5rem)]" aria-labelledby="products-title">
        <div className="flex items-baseline justify-between gap-6">
          <h2 id="products-title" className="eyebrow text-muted">
            Products
          </h2>
          <TextLink href="/products/">{`All ${categories.length} categories`}</TextLink>
        </div>
        <ul className="mt-6 grid gap-x-6 gap-y-14 md:grid-cols-2" data-stagger>
          {featured.map((c) => (
            <li key={c.id}>
              <Link href={`/products/#${c.id}`} className="group flex flex-col gap-4">
                <span className="block overflow-hidden rounded-[6px] bg-stone">
                  {c.image ? (
                    <Picture
                      name={c.image}
                      alt={c.alt}
                      sizes="(min-width: 768px) 48vw, 100vw"
                      imgClassName="aspect-[16/10.5] h-auto w-full object-cover transition-transform duration-1000 ease-arc group-hover:scale-[1.04]"
                    />
                  ) : (
                    <CategoryVisual tone={c.tone} label={c.title} index={categoryIndex(c.id)} className="aspect-[16/10.5]" />
                  )}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="text-[clamp(1.75rem,2.286vw+1.19rem,3.25rem)] font-medium leading-[1.05] tracking-[-0.02em]">
                      {c.title}
                    </span>
                    <ArrowRight className="h-6 w-6 shrink-0 transition-transform duration-400 ease-arc group-hover:translate-x-1" />
                  </span>
                  <span className="text-[0.9375rem] text-muted">{c.kicker}</span>
                  <span className="mt-1 max-w-[52ch] text-body">{c.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="eyebrow mt-[clamp(4rem,8vw,7rem)] text-muted">More products</h3>
        <ul className="mt-4 border-t border-line" data-stagger>
          {more.map((c) => (
            <li key={c.id} className="border-b border-line">
              <Link
                href={`/products/#${c.id}`}
                className="quiet-row grid grid-cols-12 items-baseline gap-x-6 gap-y-1 py-6"
              >
                <span className="quiet-name col-span-12 font-medium md:col-span-3">
                  {c.title}
                  <small className="mt-1 block text-[0.9375rem] font-normal text-muted">{c.kicker}</small>
                </span>
                <span className="col-span-12 text-body md:col-span-5">{c.summary}</span>
                <span className="col-span-12 md:col-span-2 md:self-center" data-no-animate>
                  {c.image ? (
                    <span className="mt-3 block overflow-hidden rounded-[6px] bg-stone md:mt-0">
                      <Picture name={c.image} alt={c.alt} sizes="(min-width: 768px) 16vw, 100vw" imgClassName="quiet-img aspect-[16/9] h-auto w-full object-cover md:aspect-[3/2]" />
                    </span>
                  ) : null}
                </span>
                <span className="quiet-go col-span-12 inline-flex items-center gap-2 text-[0.9375rem] text-muted md:col-span-2 md:justify-self-end">
                  View specs <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Services: one row each, a hairline drawn across the page */}
      <section className="bg-stone py-[clamp(3rem,5.5vw,5rem)]" aria-labelledby="services-title">
        <div className="container-page">
          <h2 id="services-title" className="eyebrow mb-6 text-muted">
            What we do
          </h2>
          <ol className="border-b border-stone-line" data-stagger>
            {services.map((s) => (
              <li key={s.id}>
                <Link href={s.href} className="rule-row group grid grid-cols-12 gap-x-6 gap-y-4 py-[clamp(2.5rem,4.5vw,4rem)]">
                  <h3 className="rule-title col-span-12 text-[clamp(2.25rem,3.2vw+1.4rem,4.5rem)] leading-[0.95] tracking-[-0.02em] md:col-span-6">
                    {s.title}
                  </h3>
                  <div className="col-span-12 flex flex-col items-start gap-2 md:col-span-6">
                    <span className="text-[0.9375rem] font-medium">{s.short}</span>
                    <p className="max-w-[44ch] text-body">{s.body}</p>
                    <span className="mt-3 inline-flex items-center gap-2 border-b border-current pb-0.5 text-[0.9375rem]">
                      {s.action}
                      <ArrowRight className="h-4 w-4 transition-transform duration-400 ease-arc group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-stone pb-[clamp(5rem,9vw,8rem)] pt-[clamp(3rem,5.5vw,5rem)]" aria-labelledby="how-title">
        <div className="container-page">
          <div className="grid grid-cols-12 gap-x-6 gap-y-6">
            <p className="eyebrow col-span-12 text-muted md:col-span-3 md:pt-3">How it works</p>
            <div className="col-span-12 md:col-span-9">
              <h2 id="how-title" className="text-h2">
                From the field <br />
                to your door.
              </h2>
              <p className="mt-6 max-w-xl text-lead text-body">Pick a journey to see each step, from the first conversation to delivery.</p>
            </div>
          </div>
          <div className="mt-12 md:mt-16">
            <HowItWorks />
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="container-page py-[clamp(5rem,9vw,8rem)]" aria-labelledby="mission-title">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <p className="eyebrow col-span-12 text-muted md:col-span-3 md:pt-3">Our mission</p>
          <div className="col-span-12 md:col-span-9">
            <h2 id="mission-title" className="text-h1">
              Quality food, <span className="accent-line on">from source to market.</span>
            </h2>
            <p className="mt-8 max-w-2xl text-lead text-body">{mission}</p>
          </div>
        </div>
        <ol className="mt-16 grid gap-x-6 gap-y-10 md:mt-20 md:grid-cols-3" data-stagger>
          {missionPillars.map((p, i) => (
            <li key={p.title} className="rule-row pt-6">
              <span className="text-[0.9375rem] tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="rule-title mt-3 text-h3">{p.title}</h3>
              <p className="mt-3 max-w-[40ch] text-body">{p.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-baseline md:justify-between md:gap-10">
          <p className="max-w-2xl text-body">
            <span className="font-medium text-forest">Our vision: </span>
            {vision}
          </p>
          <TextLink href="/about/" className="shrink-0">
            Mission, vision and values
          </TextLink>
        </div>
      </section>

      {/* Export globe */}
      <section className="on-dark grain relative overflow-hidden bg-night text-on-night" aria-labelledby="globe-title">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-1/4 top-1/2 h-[120%] w-[90%] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(215,234,148,0.08),transparent)]"
        />
        <div className="container-page relative grid items-center gap-6 py-[clamp(5rem,9vw,8rem)] md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow className="text-lime">Export</Eyebrow>
            <h2 id="globe-title" className="mt-5 text-h2">
              From Bangladesh
              <br />
              to the world.
            </h2>
            <p className="mt-6 max-w-md text-lead text-on-night-muted">
              Jute products and food powders, packed to your specification and shipped on agreed terms.
            </p>
            <ul className="mt-10 border-t border-on-night/15" data-stagger>
              {["Jute bags, hessian, yarn, rope and décor", "Turmeric, chilli, coriander, cumin and blends", "Samples, documents and shipping terms"].map((t) => (
                <li key={t} className="flex items-center gap-4 border-b border-on-night/15 py-4 text-[0.9375rem]">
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
            <p className="mt-2 text-center text-[0.8125rem] text-on-night-muted">Drag to turn the globe. Routes show major import markets.</p>
          </div>
        </div>
      </section>

      <div className="border-t border-on-night/10 bg-night" aria-hidden="true" />
      <NeedList />
    </>
  );
}

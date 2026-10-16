import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Picture } from "@/components/Picture";
import { CtaBand, Eyebrow, NumberedList, ProductCard } from "@/components/Sections";
import { categories } from "@/lib/products";
import { quoteHref } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const steps = [
  { title: "Specify", body: "Product, grade and volume" },
  { title: "Source", body: "Discuss origin and availability" },
  { title: "Coordinate", body: "Agree packing and delivery" },
];

const workflow = [
  { title: "Share the brief", body: "Product, quantity, destination and timing." },
  { title: "Review the details", body: "Confirm specifications, availability and samples." },
  { title: "Agree the shipment", body: "Align on packing, documents and delivery terms." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="container-page pt-8 md:pt-10">
        <div className="flex items-start justify-between gap-6">
          <Eyebrow>
            <span className="md:hidden">Agricultural trade</span>
            <span className="hidden md:inline">Agricultural trade, thoughtfully connected</span>
          </Eyebrow>
          <Eyebrow className="hidden text-muted md:block">Vegetables / Rice</Eyebrow>
        </div>
        <h1 className="mt-6 text-display font-medium tracking-[-0.025em] md:mt-8 md:px-[4%]">
          Good food.
          <br />
          Ready for the world.
        </h1>
        <div className="-mx-5 mt-4 md:mx-[4%] md:mt-2">
          <Picture
            name="hero-container"
            alt="A Harborstone-branded shipping container suspended from cables, its open doors spilling fresh vegetables"
            sizes="(min-width: 1440px) 1200px, (min-width: 768px) 92vw, 130vw"
            priority
            imgClassName="h-auto w-full object-cover max-md:aspect-[4/3] max-md:object-[30%_50%]"
          />
        </div>
      </section>

      {/* Intro + actions */}
      <section className="container-page">
        <div className="flex flex-col gap-8 py-8 md:flex-row md:items-center md:justify-between md:py-10">
          <p className="max-w-xl text-lead text-muted">
            Fresh produce, basmati rice and agricultural products. <br className="hidden md:block" />
            Tell us what your market needs. We’ll start there.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/products/" className="sm:min-w-[208px]">
              Explore products
            </ButtonLink>
            <ButtonLink href={quoteHref} variant="secondary" className="sm:min-w-[208px]">
              Talk sourcing
            </ButtonLink>
          </div>
        </div>
        <h2 className="sr-only">How sourcing works</h2>
        <ol className="grid border-y border-line md:grid-cols-3 md:gap-6 md:py-8">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-6 border-b border-line py-6 last:border-b-0 md:border-0 md:py-0">
              <span className="eyebrow mt-2 text-muted" aria-hidden="true">
                0{i + 1}
              </span>
              <div>
                <h3 className="text-xl">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Collection */}
      <section className="container-page py-16 md:py-20" aria-labelledby="collection-title">
        <Eyebrow>The product collection</Eyebrow>
        <h2 id="collection-title" className="mt-6 text-h2 font-medium tracking-[-0.015em]">
          From fresh to <br className="md:hidden" />
          pantry essentials.
        </h2>
        <div className="mt-10 grid gap-12 md:grid-cols-3 md:gap-6">
          {categories.map((c) => (
            <ProductCard key={c.id} category={c} summary={c.summary} />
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

      <CtaBand eyebrow="Let’s talk sourcing" title="What does your market need?" action="Start an enquiry" href={quoteHref} />
    </>
  );
}

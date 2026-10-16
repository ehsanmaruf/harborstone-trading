import type { Metadata } from "next";
import { Picture } from "@/components/Picture";
import { CtaBand, Eyebrow, PageIntro } from "@/components/Sections";
import { quoteHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Harborstone Trading brings a focused approach to agricultural sourcing: understand the product and the buyer’s requirements first.",
  alternates: { canonical: "/about/" },
  openGraph: { url: "/about/" },
};

const principles = [
  { title: "Product first", body: "Discuss grade, variety and intended use before comparing quotations." },
  { title: "Details in writing", body: "Align on packing, quantities, documents and agreed commercial terms." },
  { title: "A shared plan", body: "Confirm availability and timing around the needs of each enquiry." },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About Harborstone"
        title={
          <>
            Trade begins with <br className="hidden sm:block" />a good conversation.
          </>
        }
      >
        <p>
          Harborstone Trading brings a focused approach to agricultural sourcing. <br className="hidden lg:block" />
          Our starting point is simple: understand the product and the buyer’s requirements.
        </p>
      </PageIntro>

      <section className="container-page" aria-labelledby="approach-title">
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="-mx-5 md:col-span-7 md:mx-0">
            <Picture
              name="hero-container"
              alt="Harborstone-branded shipping container suspended in the air with vegetables spilling from its doors"
              sizes="(min-width: 1440px) 760px, (min-width: 768px) 58vw, 100vw"
              imgClassName="h-full w-full object-cover md:aspect-auto aspect-[4/3]"
            />
          </div>
          <div className="on-dark flex flex-col justify-between gap-12 bg-forest p-8 text-ivory md:col-span-5 md:p-10">
            <div>
              <Eyebrow className="text-lime">Our approach</Eyebrow>
              <h2 id="approach-title" className="mt-8 text-[1.75rem] leading-[1.6] md:text-[2rem]">
                Clear briefs.
                <br />
                Considered sourcing.
                <br />
                Practical coordination.
              </h2>
            </div>
            <p className="max-w-xs text-lead text-ivory/80">Vegetables, basmati rice and other agricultural enquiries.</p>
          </div>
        </div>
      </section>

      <section className="container-page pt-20 md:pt-24" aria-labelledby="values-title">
        <Eyebrow>What matters to us</Eyebrow>
        <h2 id="values-title" className="mt-4 text-h2 font-medium tracking-[-0.015em]">
          Clarity at every step.
        </h2>
        <ol className="mt-10 grid gap-6 md:mt-12 md:grid-cols-3">
          {principles.map((p, i) => (
            <li key={p.title} className="border-t border-line pt-8">
              <span className="eyebrow text-muted" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="mt-5 text-[1.75rem] leading-tight">{p.title}</h3>
              <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand
        eyebrow="Start with your requirements"
        title="Let’s build your sourcing brief."
        action="Request a quote"
        href={quoteHref}
      />
    </>
  );
}

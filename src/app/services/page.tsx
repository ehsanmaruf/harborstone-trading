import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Picture } from "@/components/Picture";
import { AudienceCards, Eyebrow, PageIntro } from "@/components/Sections";
import { services } from "@/lib/business";

export const metadata: Metadata = {
  title: "What we do",
  description:
    "Retail, market-ready products, supply and export. How Harbourstone Trading works with households, retailers, corporate buyers and importers.",
  alternates: { canonical: "/services/" },
  openGraph: { url: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="What we do"
        image="other-agriculture"
        alt="Open sacks of lentils, pulses and grains at a market stall"
        title={
          <>
            Retail. Market-ready. <br className="hidden md:block" />
            Supply. Export.
          </>
        }
      >
        <p>Four ways we take good products to the people who need them, from a single shelf to a shipping container.</p>
      </PageIntro>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className="container-page" aria-labelledby={`${s.id}-title`}>
          <div className={`grid gap-8 ${i ? "border-t border-line" : ""} py-14 md:grid-cols-12 md:gap-6 md:py-16 ${i === services.length - 1 ? "border-b" : ""}`}>
            <div className="md:col-span-5">
              <Eyebrow>{s.index}</Eyebrow>
              <h2 id={`${s.id}-title`} className="mt-5 text-h2 font-medium tracking-[-0.015em]">
                {s.title}
              </h2>
              <p className="mt-3 text-lead text-muted">{s.short}</p>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <Picture
                name={s.image}
                alt={s.alt}
                sizes="(min-width: 1440px) 700px, (min-width: 768px) 48vw, 100vw"
                className="mb-8 block"
                imgClassName="aspect-[16/10.5] h-auto w-full rounded-[6px] object-cover"
              />
              <p className="text-[1.0625rem] leading-relaxed">{s.body}</p>
              <ul className="mt-6 border-t border-line" data-stagger>
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 border-b border-line py-3.5 text-[0.9375rem]">
                    <span className="text-muted" aria-hidden="true">
                      —
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <ButtonLink href={s.href} variant="secondary" className="mt-8 w-full sm:w-auto">
                {s.action}
              </ButtonLink>
            </div>
          </div>
        </section>
      ))}

      <section className="container-page py-16 md:py-24" aria-labelledby="paths-title">
        <Eyebrow>Work with us</Eyebrow>
        <h2 id="paths-title" className="mt-4 text-h2 font-medium tracking-[-0.015em]">
          Which one are you?
        </h2>
        <div className="mt-10 md:mt-12">
          <AudienceCards />
        </div>
      </section>
    </>
  );
}

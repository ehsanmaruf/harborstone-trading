import type { Metadata } from "next";
import { PageIntro } from "@/components/Sections";
import { credits } from "@/lib/credits";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Image credits",
  description: `Sources and licences for the product photographs used on the ${site.name} website.`,
  alternates: { canonical: "/credits/" },
  robots: { index: false, follow: true },
};

const link = "underline decoration-forest/30 underline-offset-4 hover:decoration-forest";

export default function CreditsPage() {
  return (
    <>
      <PageIntro eyebrow="Credits" title="Image credits">
        <p>
          The product photographs on this site come from Wikimedia Commons and are free to use under the licences below. We
          cropped and resized them to fit the layout.
        </p>
      </PageIntro>
      <section className="container-page pb-24">
        <ul className="max-w-3xl divide-y divide-line border-y border-line">
          {credits.map((c) => (
            <li key={c.image} className="py-5 text-[0.9375rem] leading-relaxed text-muted">
              <a href={c.source} className={`font-semibold text-forest ${link}`} rel="noopener noreferrer">
                {c.subject}
              </a>{" "}
              by {c.author}.{" "}
              {c.licenseUrl ? (
                <a href={c.licenseUrl} className={link} rel="noopener noreferrer">
                  {c.license}
                </a>
              ) : (
                c.license
              )}
              .
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

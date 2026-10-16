import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { PageIntro } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <PageIntro eyebrow="404" title="This page isn’t here.">
        <p>The link may be out of date. Try one of these instead.</p>
      </PageIntro>
      <div className="container-page flex flex-col gap-4 pb-24 sm:flex-row">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/products/" variant="secondary">
          View products
        </ButtonLink>
      </div>
    </>
  );
}

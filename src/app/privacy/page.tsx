import type { Metadata } from "next";
import { PageIntro } from "@/components/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: `How ${site.name} handles the information you share in an enquiry.`,
  alternates: { canonical: "/privacy/" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageIntro eyebrow="Privacy" title="Privacy notice">
        <p>Draft for review — replace with business-specific legal details before launch.</p>
      </PageIntro>
      <section className="container-page pb-24">
        <div className="max-w-2xl space-y-6 text-[1.0625rem] leading-relaxed text-muted">
          <p>
            When you send an enquiry, we receive the details you enter in the form — your name, company, business
            email, optional phone number and the product information you provide.
          </p>
          <p>We use this information only to respond to your enquiry and discuss a possible order.</p>
          <p>
            This website does not use advertising or analytics cookies and does not load third-party tracking scripts.
          </p>
          <p>To ask about, correct or delete the information you shared, contact us using the details in the footer.</p>
        </div>
      </section>
    </>
  );
}

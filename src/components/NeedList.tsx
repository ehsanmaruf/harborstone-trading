import Link from "next/link";
import { ArrowRight } from "@/components/ButtonLink";
import { audiences } from "@/lib/business";
import { quoteHref, whatsappLink } from "@/lib/site";
import { LogoMark } from "./Logo";

const rows = [
  ...audiences.map((a) => ({ title: a.title, note: a.eyebrow, href: a.href })),
  { title: "Something else", note: "Send us your list", href: quoteHref },
];

/** Closing section: one question, and a large row for each answer. */
export function NeedList() {
  return (
    <section className="bg-lime text-forest" aria-labelledby="need-title">
      <div className="container-page py-[clamp(5rem,9vw,8rem)]">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 id="need-title" className="text-h1">
              What do you need?
            </h2>
            <p className="mt-4 text-body">Choose the closest one. Each opens a short form.</p>
          </div>
          <LogoMark className="h-16 w-16 shrink-0 opacity-90 max-sm:hidden md:h-24 md:w-24" />
        </div>
        <ul className="mt-12 border-t border-forest/25" data-stagger>
          {rows.map((r) => (
            <li key={r.title} className="border-b border-forest/25">
              <Link href={r.href} className="need-row flex items-center justify-between gap-6 py-6 md:py-7">
                <span className="text-[clamp(1.75rem,2.286vw+1.19rem,3.25rem)] font-medium leading-[1.05] tracking-[-0.02em]">{r.title}</span>
                <span className="flex shrink-0 items-center gap-4 text-[0.9375rem]">
                  <span className="max-md:hidden">{r.note}</span>
                  <ArrowRight className="h-6 w-6" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[0.9375rem] text-body">
          Or write to us on{" "}
          <a href={whatsappLink("Hello Harbourstone, I have an enquiry.")} target="_blank" rel="noopener noreferrer" className="u-line font-bold">
            WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}

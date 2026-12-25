import Link from "next/link";
import { ArrowIcon } from "./ButtonLink";
import { LogoMark } from "./Logo";
import { contactItems, nav, quoteHref, site } from "@/lib/site";

/** The developer who built this site. */
const portfolioUrl = "https://md-maruf-portfolio.vercel.app/";

const footerLinks = [...nav, { href: quoteHref, label: "Request a quote" }];

export function SiteFooter() {
  return (
    <footer className="on-dark overflow-hidden bg-forest text-ivory">
      <div className="container-page foot-wrap pt-[clamp(3rem,6vw,6rem)]">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <p className="text-[clamp(1.75rem,2.286vw+1.19rem,3.25rem)] font-medium leading-[1.02] tracking-[-0.02em] md:col-span-6">
            {site.tagline}
          </p>
          <dl className="grid gap-6 text-[0.9375rem] sm:grid-cols-3 md:col-span-6 md:gap-6">
            {contactItems().map((item) => (
              <div key={item.label}>
                <dt className="eyebrow text-lime">{item.label}</dt>
                <dd className="mt-2">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="u-line"
                      {...(item.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <nav aria-label="Footer" className="mt-12 md:mt-16">
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[0.9375rem]">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center transition-opacity duration-200 hover:opacity-55">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p aria-hidden="true" className="foot-word mt-8 md:mt-12">
          <LogoMark className="foot-mark" />
          HARBOURSTONE
        </p>
        {/* The right padding keeps the site credit clear of the floating WhatsApp button. */}
        <div className="mt-6 flex flex-col gap-3 border-t border-ivory/15 pb-24 pt-5 text-[0.8125rem] text-ivory/80 md:pb-6 md:pr-14 lg:flex-row lg:items-center lg:justify-between min-[102.5rem]:pr-0">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <p>
              © {new Date().getFullYear()} {site.name}
            </p>
            <Link href="/privacy/" className="hover:text-ivory">
              Privacy
            </Link>
            <Link href="/credits/" className="hover:text-ivory">
              Image credits
            </Link>
            <span>Retail · Market-ready · Supply · Export</span>
          </div>
          <a href={portfolioUrl} target="_blank" rel="noopener" className="group inline-flex flex-wrap items-center gap-x-2">
            <span className="transition-colors duration-200 group-hover:text-ivory">Want to build a cool site like this?</span>
            <span className="inline-flex items-center gap-1 font-bold text-lime">
              See my work
              <ArrowIcon className="h-3 w-3 transition-transform duration-400 ease-arc group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
            <span className="sr-only">(developer’s portfolio, opens in a new tab)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

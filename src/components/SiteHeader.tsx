import Link from "next/link";
import { quoteHref } from "@/lib/site";
import { ArrowIcon } from "./ButtonLink";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header id="site-header" className="sticky top-0 z-40">
      <div className="container-page">
        <div className="flex h-[72px] items-center justify-between gap-2 sm:gap-6 lg:h-[88px]">
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <NavLinks />
          </nav>
          <div className="hidden lg:block">
            <Link
              href={quoteHref}
              className="btn-arc hd-cta inline-flex h-12 items-center gap-4 rounded-full pl-5 pr-1.5 text-sm font-bold whitespace-nowrap"
            >
              Request a quote
              <span className="hd-chip" aria-hidden="true">
                <ArrowIcon />
              </span>
            </Link>
          </div>
          <MobileMenu />
        </div>
      </div>
      <div id="scroll-progress" aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-current opacity-60" />
    </header>
  );
}

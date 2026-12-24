import Link from "next/link";
import { quoteHref } from "@/lib/site";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header id="site-header" className="sticky top-0 z-40">
      <div className="container-page">
        <div className="flex h-[72px] items-center justify-between gap-6 lg:h-[88px]">
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <NavLinks />
          </nav>
          <div className="hidden lg:block">
            <Link
              href={quoteHref}
              className="btn-arc hd-cta inline-flex min-h-11 items-center rounded-full border-current px-6 text-[0.9375rem] whitespace-nowrap"
            >
              Request a quote
            </Link>
          </div>
          <MobileMenu />
        </div>
      </div>
      <div id="scroll-progress" aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-current opacity-60" />
    </header>
  );
}

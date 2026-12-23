import { quoteHref } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header id="site-header" className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md supports-[backdrop-filter]:bg-ivory/80">
      <div className="container-page">
        <div className="flex h-[72px] items-center justify-between border-b border-line lg:h-[88px]">
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <NavLinks />
          </nav>
          <div className="hidden lg:block">
            <ButtonLink href={quoteHref} size="sm">
              Request a quote
            </ButtonLink>
          </div>
          <MobileMenu />
        </div>
      </div>
      <div id="scroll-progress" aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-forest" />
    </header>
  );
}

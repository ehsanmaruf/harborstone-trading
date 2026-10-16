import { quoteHref } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/85">
      <div className="container-page">
        <div className="flex h-[72px] items-center justify-between border-b border-line md:h-[88px]">
          <Logo />
          <nav aria-label="Main" className="hidden md:block">
            <NavLinks />
          </nav>
          <div className="hidden md:block">
            <ButtonLink href={quoteHref}>Request a quote</ButtonLink>
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

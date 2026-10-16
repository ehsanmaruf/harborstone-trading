import Link from "next/link";
import { contactItems, site } from "@/lib/site";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-forest text-ivory">
      <div className="container-page pb-8 pt-12 md:pt-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 text-[1.75rem] leading-tight md:text-[1.6rem]">{site.tagline}</p>
          </div>
          <dl className="grid gap-8 sm:grid-cols-3 md:col-span-7 md:gap-6">
            {contactItems().map((item) => (
              <div key={item.label}>
                <dt className="eyebrow text-lime">{item.label}</dt>
                <dd className="mt-3 text-[0.9375rem]">
                  {item.href ? (
                    <a href={item.href} className="underline-offset-4 hover:underline">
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
        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <div className="flex gap-6">
            <Link href="/privacy/" className="underline-offset-4 hover:underline">
              Privacy
            </Link>
            <span>Food &amp; agricultural trade</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

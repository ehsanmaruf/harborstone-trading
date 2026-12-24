import Link from "next/link";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" className={className} fill="currentColor">
      <path d="M0 100V30L25 0H50V70L25 100Z" />
      <path d="M50 100V70L75 40H100V100Z" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex min-h-11 items-center gap-3 leading-none ${className}`} aria-label="Harbourstone Trading — home">
      <LogoMark className="h-7 w-7 shrink-0" />
      <span className="flex items-end gap-2" aria-hidden="true">
        <span className="text-[1.625rem] font-medium tracking-[-0.045em] [font-stretch:88%]">harbourstone</span>
        <span className="pb-0.5 text-[0.9375rem] opacity-60 max-sm:hidden">Trading</span>
      </span>
    </Link>
  );
}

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
    <Link href="/" className={`inline-flex items-center gap-3 ${className}`} aria-label="Harbourstone Trading — home">
      <LogoMark className="h-9 w-9 shrink-0" />
      <span className="flex flex-col leading-none" aria-hidden="true">
        <span className="text-[1.0625rem] font-bold tracking-[0.06em]">HARBOURSTONE</span>
        <span className="mt-1.5 text-[0.5625rem] tracking-[0.5em]">TRADING</span>
      </span>
    </Link>
  );
}

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" className={className} fill="none" stroke="currentColor" strokeWidth="1.25">
      <path d="M3.5 12.5 12.5 3.5M5.5 3.5h7v7" />
    </svg>
  );
}

const variants = {
  primary: "bg-forest text-ivory border-forest hover:bg-[#0f2c23]",
  secondary: "bg-ivory text-forest border-line hover:border-forest",
  /** Primary button placed on a dark (forest) surface */
  inverse: "bg-lime text-forest border-lime hover:bg-[#cbe07f]",
} as const;

export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant = "primary", extra = "") =>
  `group inline-flex h-[50px] items-center justify-between gap-8 rounded-btn border px-5 text-[0.9375rem] font-bold transition-colors ${variants[variant]} ${extra}`;

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant = "primary", className = "", children, ...rest }: Props) {
  return (
    <Link {...rest} className={buttonClass(variant, className)}>
      <span>{children}</span>
      <ArrowIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function TextLink({ children, className = "", ...rest }: Omit<ComponentProps<typeof Link>, "className"> & { className?: string; children: ReactNode }) {
  return (
    <Link {...rest} className={`group inline-flex items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline ${className}`}>
      {children}
      <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

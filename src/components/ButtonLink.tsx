import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3.5 12.5 12.5 3.5M5.5 3.5h7v7" />
    </svg>
  );
}

/** Straight arrow used inside buttons; it nudges right on hover. */
export function ArrowRight({ className = "h-[1.05em] w-[1.05em]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

/**
 * Pill buttons. An arch of colour rises from below on hover (.btn-arc in
 * globals.css) and the text swaps tone with it.
 * base: the pill · fill: the colour that rises (--arc-fill).
 */
const variants = {
  /** Ink pill on light grounds */
  primary: {
    base: "bg-forest text-paper hover:text-forest hover:border-forest [--arc-fill:var(--color-paper)]",
  },
  /** Outlined pill on light grounds */
  secondary: {
    base: "bg-transparent text-forest border-forest/25 hover:text-paper hover:border-forest [--arc-fill:var(--color-forest)]",
  },
  /** Light pill on dark grounds */
  inverse: {
    base: "bg-on-night text-forest hover:text-on-night hover:border-on-night/45 [--arc-fill:var(--color-forest)]",
  },
  /** Outlined pill on dark grounds */
  ghost: {
    base: "bg-transparent text-on-night border-on-night/35 hover:text-forest hover:border-on-night [--arc-fill:var(--color-on-night)]",
  },
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = "md" | "sm";

const sizes = {
  md: "min-h-14 gap-4 px-8 text-[1.0625rem]",
  sm: "min-h-11 gap-3 px-6 text-[0.9375rem]",
} as const;

export const buttonClass = (variant: ButtonVariant = "primary", extra = "", size: ButtonSize = "md") =>
  `btn-arc group inline-flex items-center justify-center whitespace-nowrap rounded-full font-medium leading-none tracking-[-0.005em] active:scale-[0.98] disabled:cursor-progress disabled:opacity-70 ${sizes[size]} ${variants[variant].base} ${extra}`;

/** The icon at the end of a button: an arrow by default, nudging right on hover. */
export function ButtonChip({ children }: { variant?: ButtonVariant; size?: ButtonSize; children?: ReactNode }) {
  return (
    <span aria-hidden="true" className="arc-icon inline-flex shrink-0 items-center">
      {children ?? <ArrowRight />}
    </span>
  );
}

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant = "primary", size = "md", className = "", children, ...rest }: Props) {
  const inner = (
    <>
      <span>{children}</span>
      <ButtonChip />
    </>
  );
  // In-page anchors stay plain links: the browser (or smooth scroll) handles them, even when only the hash changes.
  if (typeof rest.href === "string" && rest.href.startsWith("#")) {
    return (
      <a href={rest.href} className={buttonClass(variant, className, size)}>
        {inner}
      </a>
    );
  }
  return (
    <Link {...rest} className={buttonClass(variant, className, size)}>
      {inner}
    </Link>
  );
}

export function TextLink({ children, className = "", ...rest }: Omit<ComponentProps<typeof Link>, "className"> & { className?: string; children: ReactNode }) {
  return (
    <Link
      {...rest}
      className={`group u-line inline-flex items-center gap-1.5 text-[0.9375rem] font-medium ${className}`}
    >
      {children}
      <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-400 ease-arc group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

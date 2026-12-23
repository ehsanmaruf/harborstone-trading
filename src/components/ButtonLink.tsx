import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3.5 12.5 12.5 3.5M5.5 3.5h7v7" />
    </svg>
  );
}

/**
 * Pill buttons with a round icon chip on the right.
 * base: the pill · chip: the circle behind the icon.
 */
const variants = {
  primary: {
    base: "bg-forest text-ivory hover:bg-[#0f2c23] shadow-[0_10px_24px_-14px_rgba(23,62,50,0.7)]",
    chip: "bg-lime text-forest",
  },
  secondary: {
    base: "bg-white/60 text-forest ring-1 ring-inset ring-forest/15 hover:bg-white hover:ring-forest/40",
    chip: "bg-forest text-ivory",
  },
  /** Primary button placed on a dark (forest) surface */
  inverse: {
    base: "bg-lime text-forest hover:bg-[#e3f1a9] shadow-[0_10px_24px_-14px_rgba(0,0,0,0.6)]",
    chip: "bg-forest text-lime",
  },
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = "md" | "sm";

const sizes = {
  md: { base: "h-14 gap-5 pl-6 pr-2 text-[0.9375rem]", chip: "h-10 w-10" },
  sm: { base: "h-12 gap-4 pl-5 pr-1.5 text-sm", chip: "h-9 w-9" },
} as const;

export const buttonClass = (variant: ButtonVariant = "primary", extra = "", size: ButtonSize = "md") =>
  `group relative inline-flex items-center justify-between rounded-full font-bold transition-[background-color,box-shadow,transform] duration-300 ease-out active:scale-[0.98] disabled:cursor-progress disabled:opacity-70 ${sizes[size].base} ${variants[variant].base} ${extra}`;

/** Round chip with an icon that slides out and back in on hover. */
export function ButtonChip({ variant = "primary", size = "md", children }: { variant?: ButtonVariant; size?: ButtonSize; children?: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full transition-transform duration-500 ease-out-expo group-hover:scale-105 ${sizes[size].chip} ${variants[variant].chip}`}
    >
      {children ?? (
        <>
          <ArrowIcon className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-6 group-hover:translate-x-6" />
          <ArrowIcon className="absolute h-4 w-4 -translate-x-6 translate-y-6 transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
        </>
      )}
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
      <ButtonChip variant={variant} size={size} />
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
      className={`group inline-flex items-center gap-1.5 bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-0.5 text-sm font-bold transition-[background-size] duration-500 ease-out-expo hover:bg-[length:100%_1px] ${className}`}
    >
      {children}
      <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

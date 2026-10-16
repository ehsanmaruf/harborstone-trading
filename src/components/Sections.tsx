import type { ReactNode } from "react";
import { categories } from "@/lib/products";
import { ButtonLink, TextLink } from "./ButtonLink";
import { Picture } from "./Picture";

export function Eyebrow({ children, className = "text-muted" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="container-page pb-12 pt-10 md:pb-16 md:pt-14">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-6 max-w-5xl text-h1 font-medium tracking-[-0.02em] md:mt-8">{title}</h1>
      {children ? <div className="mt-6 max-w-3xl text-lead text-muted md:mt-10">{children}</div> : null}
    </section>
  );
}

export function CtaBand({
  eyebrow,
  title,
  action,
  href,
}: {
  eyebrow?: string;
  title: string;
  action: string;
  href: string;
}) {
  return (
    <section className="container-page py-12 md:py-20">
      <div className="flex flex-col gap-8 bg-lime px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10 md:py-14">
        <div>
          {eyebrow ? <Eyebrow className="text-muted">{eyebrow}</Eyebrow> : null}
          <h2 className={`${eyebrow ? "mt-4" : ""} text-h2 font-medium tracking-[-0.015em]`}>{title}</h2>
        </div>
        <ButtonLink href={href} className="w-full shrink-0 md:w-auto md:min-w-[200px]">
          {action}
        </ButtonLink>
      </div>
    </section>
  );
}

export function NumberedList({
  items,
  className = "",
}: {
  items: ReadonlyArray<{ title: string; body: string }>;
  className?: string;
}) {
  return (
    <ol className={className}>
      {items.map((item, i) => (
        <li key={item.title} className="flex gap-6 border-b border-line py-6">
          <span className="eyebrow mt-2 text-muted" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-h3">{item.title}</h3>
            <p className="mt-2 text-sm text-muted">{item.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export type Category = (typeof categories)[number];

export function ProductCard({
  category,
  summary,
  headingLevel: H = "h3",
}: {
  category: Category;
  summary: string;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article className="group">
      <div className="overflow-hidden bg-[#efece2]">
        <Picture
          name={category.image}
          alt={category.alt}
          sizes="(min-width: 1440px) 422px, (min-width: 768px) 31vw, 100vw"
          imgClassName="aspect-[3/2] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <p className="eyebrow mt-6 text-muted">
        {category.index} / {category.kicker}
      </p>
      <H className="mt-3 text-[1.625rem] leading-tight">{category.title}</H>
      <p className="mt-2 text-[0.9375rem] text-muted">{summary}</p>
      <TextLink href={`/products/?category=${category.id}`} className="mt-5" aria-label={`Explore category: ${category.title}`}>
        Explore category
      </TextLink>
    </article>
  );
}

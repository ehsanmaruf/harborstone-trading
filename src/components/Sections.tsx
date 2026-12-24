import type { CSSProperties, ReactNode } from "react";
import { audiences, services } from "@/lib/business";
import { categoryIndex, type Category, type Tone } from "@/lib/products";
import { ButtonLink, TextLink } from "./ButtonLink";
import { Picture } from "./Picture";
import { ProductActions } from "./ProductActions";

export function Eyebrow({ children, className = "text-muted" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="container-page pb-12 pt-10 md:pb-16 md:pt-14" data-no-animate>
      <div className="fade-up">
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h1 className="fade-up mt-6 max-w-5xl text-h1 font-medium tracking-[-0.02em] md:mt-8" style={{ "--d": "90ms" } as CSSProperties}>
        {title}
      </h1>
      {children ? (
        <div className="fade-up mt-6 max-w-3xl text-lead text-muted md:mt-10" style={{ "--d": "200ms" } as CSSProperties}>
          {children}
        </div>
      ) : null}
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
      <div data-animate="scale" className="flex flex-col gap-8 rounded-3xl bg-lime px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10 md:py-14">
        <div>
          {eyebrow ? <Eyebrow className="text-muted">{eyebrow}</Eyebrow> : null}
          <h2 className={`${eyebrow ? "mt-4" : ""} text-h2 font-medium tracking-[-0.015em]`}>{title}</h2>
        </div>
        <ButtonLink href={href} className="w-full shrink-0 md:w-auto">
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
    <ol className={className} data-stagger>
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

const tones: Record<Tone, string> = {
  jute: "bg-[#c8a46a] text-forest [background-image:repeating-linear-gradient(0deg,rgba(23,62,50,0.16)_0_2px,transparent_2px_7px),repeating-linear-gradient(90deg,rgba(255,250,235,0.22)_0_3px,transparent_3px_8px)]",
  spice: "bg-[#c8742c] text-ivory [background-image:radial-gradient(rgba(255,226,160,0.35)_1.2px,transparent_1.6px)] [background-size:12px_12px]",
  grain: "bg-[#e4d39f] text-forest [background-image:repeating-linear-gradient(115deg,rgba(23,62,50,0.09)_0_1px,transparent_1px_11px)]",
  seed: "bg-[#3d4a2c] text-ivory [background-image:radial-gradient(rgba(245,243,234,0.28)_1.4px,transparent_1.8px)] [background-size:10px_14px]",
  sand: "bg-[#e7dcc5] text-forest [background-image:radial-gradient(rgba(23,62,50,0.12)_1.5px,transparent_2px)] [background-size:16px_16px]",
  cotton: "bg-white text-forest [background-image:radial-gradient(rgba(23,62,50,0.08)_2px,transparent_2.5px)] [background-size:18px_18px]",
  lime: "bg-lime text-forest [background-image:radial-gradient(rgba(23,62,50,0.10)_1.2px,transparent_1.6px)] [background-size:14px_14px]",
  forest: "on-dark bg-forest text-ivory [background-image:radial-gradient(rgba(215,234,148,0.22)_1.2px,transparent_1.6px)] [background-size:14px_14px]",
};

/**
 * Image stand-in for categories without photography yet: a tinted, patterned
 * panel with the category name. Decorative; the card heading names it.
 */
export function CategoryVisual({ tone, label, index, className = "aspect-[3/2]" }: { tone: Tone; label: string; index?: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`relative flex w-full flex-col justify-between p-6 transition-transform duration-700 ease-out-expo group-hover:scale-[1.03] ${className} ${tones[tone]}`}>
      {index ? <span className="eyebrow opacity-70">{index}</span> : <span />}
      <span className={`self-start text-[clamp(1.5rem,1.2rem+1vw,2.25rem)] leading-none tracking-[-0.015em] ${tone === "jute" ? "bg-ivory px-3 py-2" : ""}`}>{label}</span>
    </div>
  );
}

export function ServiceGrid({ headingLevel: H = "h3" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <ol className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4" data-stagger>
      {services.map((s) => (
        <li key={s.id} className="group relative flex flex-col border-b before:absolute before:inset-x-0 before:-top-px before:h-[2px] before:origin-left before:scale-x-0 before:bg-forest before:transition-transform before:duration-700 before:ease-out-expo hover:before:scale-x-100 border-line py-8 sm:px-6 sm:max-lg:odd:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:first:pl-0">
          <span className="eyebrow text-muted" aria-hidden="true">
            {s.index}
          </span>
          <H className="mt-5 text-[1.75rem] leading-tight transition-transform duration-500 ease-out-expo group-hover:translate-x-1">{s.title}</H>
          <p className="mt-3 text-[0.9375rem] text-muted">{s.short}</p>
          <TextLink href={`/services/#${s.id}`} className="mt-auto pt-6" aria-label={`More about ${s.title}`}>
            Learn more
          </TextLink>
        </li>
      ))}
    </ol>
  );
}

export function AudienceCards({ exclude }: { exclude?: (typeof audiences)[number]["id"] }) {
  const list = audiences.filter((a) => a.id !== exclude);
  return (
    <ul className={`grid gap-6 ${list.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`} data-stagger>
      {list.map((a, i) => (
        <li
          key={a.id}
          className={`flex flex-col rounded-3xl p-8 transition-[transform,box-shadow] duration-700 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-28px_rgba(23,62,50,0.45)] md:p-9 ${i === 0 ? "on-dark bg-forest text-ivory" : "border border-line bg-white"}`}
        >
          <Eyebrow className={i === 0 ? "text-lime" : "text-muted"}>{a.eyebrow}</Eyebrow>
          <h3 className="mt-6 text-[1.875rem] leading-tight">{a.title}</h3>
          <p className={`mt-4 text-[0.9375rem] leading-relaxed ${i === 0 ? "text-ivory/80" : "text-muted"}`}>{a.body}</p>
          <div className="mt-auto pt-10">
            <ButtonLink href={a.href} variant={i === 0 ? "inverse" : "primary"} className="w-full">
              {a.action}
            </ButtonLink>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ProductCard({
  category,
  headingLevel: H = "h3",
  showItems = false,
  specRows = 3,
}: {
  category: Category;
  headingLevel?: "h2" | "h3";
  /** List every product in the category (products page). */
  showItems?: boolean;
  /** How many spec rows to show on the card; the spec sheet has them all. */
  specRows?: number;
}) {
  const index = categoryIndex(category.id);
  return (
    <article
      id={showItems ? category.id : undefined}
      className="product-card group relative flex flex-col rounded-[1.75rem] border border-line bg-white p-2.5 transition-[transform,box-shadow,border-color] duration-500 ease-out-expo hover:-translate-y-1.5 hover:border-forest/25 hover:shadow-[0_32px_60px_-34px_rgba(23,62,50,0.55)]"
    >
      <div className="relative overflow-hidden rounded-[1.25rem] bg-[#efece2] [transform:translateZ(0)]">
        {category.image ? (
          <Picture
            name={category.image}
            alt={category.alt}
            sizes="(min-width: 1440px) 422px, (min-width: 1024px) 31vw, (min-width: 768px) 47vw, 100vw"
            imgClassName="aspect-[3/2] h-auto w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]"
          />
        ) : (
          <CategoryVisual tone={category.tone} label={category.title} index={index} />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.12em] backdrop-blur">
          {category.kicker}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-5 sm:px-4">
        <H className="text-[1.5rem] leading-tight">{category.title}</H>
        <p className="mt-2 text-[0.9375rem] text-muted">{category.summary}</p>
        {showItems ? (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${category.title} products`}>
            {category.items.map((item) => (
              <li key={item} className="rounded-full border border-line bg-ivory/60 px-3 py-1 text-[0.8125rem]">
                {item}
              </li>
            ))}
          </ul>
        ) : null}
        <dl className="mt-5 divide-y divide-line border-y border-line text-[0.8125rem]" data-no-animate>
          {category.spec.slice(0, specRows).map((row) => (
            <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-3 py-2.5">
              <dt className="font-bold uppercase tracking-[0.1em] text-muted text-[0.6875rem] leading-5">{row.label}</dt>
              <dd className="leading-5">{row.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto pt-5">
          <ProductActions id={category.id} />
        </div>
      </div>
    </article>
  );
}

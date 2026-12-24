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
    <section className="container-page pb-14 pt-14 md:pb-20 md:pt-24" data-no-animate>
      <div className="fade-up">
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h1 className="fade-up mt-5 max-w-6xl text-h1 md:mt-6" style={{ "--d": "90ms" } as CSSProperties}>
        {title}
      </h1>
      {children ? (
        <div className="fade-up mt-6 max-w-3xl text-lead text-body md:mt-10" style={{ "--d": "200ms" } as CSSProperties}>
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
    <section className="on-dark grain bg-night text-on-night">
      <div className="container-page flex flex-col gap-10 py-[clamp(5rem,9vw,8rem)] md:flex-row md:items-end md:justify-between">
        <div>
          {eyebrow ? <Eyebrow className="text-on-night-muted">{eyebrow}</Eyebrow> : null}
          <h2 className={`${eyebrow ? "mt-4" : ""} text-display`}>{title}</h2>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <ButtonLink href={href} variant="inverse" className="w-full sm:w-auto">
            {action}
          </ButtonLink>
        </div>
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
        <li key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-7 first:border-t">
          <span className="eyebrow mt-1.5 text-muted tabular-nums" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-h3">{item.title}</h3>
            <p className="mt-2 max-w-[52ch] text-body">{item.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

const tones: Record<Tone, string> = {
  jute: "bg-[radial-gradient(80%_80%_at_50%_30%,#d8d3ca_0%,#c6c0b6_72%)] text-forest",
  spice: "on-dark bg-[radial-gradient(80%_80%_at_50%_30%,#2e2925_0%,#161412_72%)] text-on-night",
  grain: "bg-[radial-gradient(80%_80%_at_50%_30%,#ece8e1_0%,#dcd7ce_72%)] text-forest",
  seed: "on-dark bg-[radial-gradient(80%_80%_at_50%_30%,#24525e_0%,#173c46_72%)] text-on-night",
  sand: "bg-[radial-gradient(80%_80%_at_50%_30%,#f2f1ee_0%,#e3e1dd_72%)] text-forest",
  cotton: "bg-[radial-gradient(80%_80%_at_50%_30%,#ffffff_0%,#efede9_72%)] text-forest",
  lime: "bg-[radial-gradient(80%_80%_at_50%_30%,#ece6db_0%,#d9d2c5_72%)] text-forest",
  forest: "on-dark bg-[radial-gradient(80%_80%_at_50%_30%,#2e2925_0%,#121010_72%)] text-on-night",
};

/**
 * Image stand-in for categories without photography yet: a tinted, patterned
 * panel with the category name. Decorative; the card heading names it.
 */
export function CategoryVisual({ tone, label, index, className = "aspect-[3/2]" }: { tone: Tone; label: string; index?: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`relative flex w-full flex-col justify-between p-6 transition-transform duration-700 ease-out-expo group-hover:scale-[1.03] ${className} ${tones[tone]}`}>
      {index ? <span className="eyebrow opacity-70">{index}</span> : <span />}
      <span className="self-start text-[clamp(1.75rem,1.2rem+1.6vw,3rem)] font-medium leading-none tracking-[-0.045em]">{label}</span>
    </div>
  );
}

export function ServiceGrid({ headingLevel: H = "h3" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <ol className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4" data-stagger>
      {services.map((s) => (
        <li key={s.id} className="group relative flex flex-col border-b before:absolute before:inset-x-0 before:-top-px before:h-px before:origin-left before:scale-x-0 before:bg-forest before:transition-transform before:duration-700 before:ease-arc hover:before:scale-x-100 border-line py-8 sm:px-6 sm:max-lg:odd:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:first:pl-0">
          <span className="eyebrow text-muted" aria-hidden="true">
            {s.index}
          </span>
          <H className="mt-5 text-h3 transition-transform duration-500 ease-arc group-hover:translate-x-1">{s.title}</H>
          <p className="mt-3 text-body">{s.short}</p>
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
    <ul className={`grid gap-x-6 gap-y-12 ${list.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`} data-stagger>
      {list.map((a) => (
        <li key={a.id} className="rule-row flex flex-col pt-6">
          <Eyebrow className="text-muted">{a.eyebrow}</Eyebrow>
          <h3 className="rule-title mt-3 text-h3">{a.title}</h3>
          <p className="mt-4 max-w-[44ch] text-body">{a.body}</p>
          <div className="mt-auto pt-8">
            <ButtonLink href={a.href} variant="secondary" size="sm">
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
      className="product-card group relative flex flex-col"
    >
      <div className="relative overflow-hidden rounded-[6px] bg-stone [transform:translateZ(0)]">
        {category.image ? (
          <Picture
            name={category.image}
            alt={category.alt}
            sizes="(min-width: 1440px) 422px, (min-width: 1024px) 31vw, (min-width: 768px) 47vw, 100vw"
            imgClassName="aspect-[16/10.5] h-auto w-full object-cover transition-transform duration-1000 ease-arc group-hover:scale-[1.04]"
          />
        ) : (
          <CategoryVisual tone={category.tone} label={category.title} index={index} className="aspect-[16/10.5]" />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-[0.8125rem] font-medium backdrop-blur">
          {category.kicker}
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <H className="text-h3">{category.title}</H>
        <p className="mt-2 text-body">{category.summary}</p>
        {showItems ? (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${category.title} products`}>
            {category.items.map((item) => (
              <li key={item} className="rounded-full border border-line px-3 py-1 text-[0.8125rem]">
                {item}
              </li>
            ))}
          </ul>
        ) : null}
        <dl className="mt-5 divide-y divide-line border-y border-line text-[0.875rem]" data-no-animate>
          {category.spec.slice(0, specRows).map((row) => (
            <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-3 py-2.5">
              <dt className="leading-5 text-muted">{row.label}</dt>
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

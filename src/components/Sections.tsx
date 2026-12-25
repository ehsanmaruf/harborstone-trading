import type { CSSProperties, ReactNode } from "react";
import { audiences, services } from "@/lib/business";
import type { Category } from "@/lib/products";
import { ButtonLink, TextLink } from "./ButtonLink";
import { Device, IntroMark } from "./Device";
import { LogoMark } from "./Logo";
import { Picture, type ImageName } from "./Picture";
import { ProductActions } from "./ProductActions";

export function Eyebrow({ children, className = "text-muted" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

type IntroProps = {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  /** With a photo the page opens on the sand ground, like the home page. */
  image?: ImageName;
  alt?: string;
  /** Which part of the photo to keep, as object-position. */
  focus?: string;
};

export function PageIntro({ eyebrow, title, children, image, alt = "", focus }: IntroProps) {
  if (image) {
    return (
      <section className="intro-sand" data-hero="sand" data-no-animate>
        <div className="container-page relative grid items-center gap-x-6 gap-y-14 pb-24 pt-10 lg:min-h-[min(44rem,calc(100svh-88px))] lg:grid-cols-12 lg:pb-16 lg:pt-6">
          <div className="relative z-10 lg:col-span-7">
            <p className="fade-up eyebrow text-body">{eyebrow}</p>
            <h1 className="fade-up mt-5 text-h1" style={{ "--d": "90ms" } as CSSProperties}>
              {title}
            </h1>
            {children ? (
              <div className="fade-up mt-6 max-w-xl text-lead text-body md:mt-8" style={{ "--d": "200ms" } as CSSProperties}>
                {children}
              </div>
            ) : null}
          </div>
          <div className="media-in relative flex justify-center lg:col-span-5" style={{ "--d": "250ms" } as CSSProperties}>
            <IntroMark />
            <Device className="device--intro">
              <div className="shot" data-on="">
                <Picture name={image} alt={alt} priority sizes="(min-width: 768px) 560px, 90vw" imgClassName="h-full w-full object-cover" focus={focus} />
              </div>
            </Device>
          </div>
        </div>
      </section>
    );
  }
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
    <section className="bg-lime text-forest">
      <div className="container-page flex flex-col gap-10 py-[clamp(5rem,9vw,8rem)] md:flex-row md:items-end md:justify-between">
        <div>
          {eyebrow ? <Eyebrow className="text-body">{eyebrow}</Eyebrow> : null}
          <h2 className={`${eyebrow ? "mt-4" : ""} text-display`}>{title}</h2>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <ButtonLink href={href} className="w-full sm:w-auto">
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

export function ServiceGrid({ headingLevel: H = "h3" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <ol className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4" data-stagger>
      {services.map((s) => (
        <li key={s.id} className="group relative flex flex-col border-b before:absolute before:inset-x-0 before:-top-px before:h-px before:origin-left before:scale-x-0 before:bg-forest before:transition-transform before:duration-700 before:ease-arc hover:before:scale-x-100 border-line py-8 sm:px-6 sm:max-lg:odd:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:first:pl-0">
          <span className="mb-6 block overflow-hidden rounded-[6px] bg-stone" data-no-animate>
            <Picture
              name={s.image}
              alt={s.alt}
              sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw"
              imgClassName="h-52 w-full object-cover transition-transform duration-1000 ease-arc group-hover:scale-[1.04]"
            />
          </span>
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
  return (
    <article id={showItems ? category.id : undefined} className="product-card group">
      {/* Photo with the name on it, in the shape of the home page's service cards */}
      <div className="product-photo">
        {category.image ? (
          <Picture
            name={category.image}
            alt={category.alt}
            sizes="(min-width: 1440px) 422px, (min-width: 1024px) 31vw, (min-width: 768px) 47vw, 100vw"
            imgClassName="aspect-[4/3] h-auto w-full object-cover transition-transform duration-1000 ease-arc group-hover:scale-[1.05]"
          />
        ) : (
          <div className="grain relative aspect-[4/3] bg-forest">
            <LogoMark className="absolute right-[12%] top-[14%] h-[52%] w-auto text-lime/90" />
          </div>
        )}
        <div className="product-name">
          <p className="eyebrow text-lime" data-no-animate>
            {category.kicker}
          </p>
          <H className="mt-1.5 text-[clamp(1.625rem,1.3rem+0.8vw,2.125rem)] leading-[1.05]">{category.title}</H>
        </div>
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-4 sm:pb-4">
        <p className="text-body">{category.summary}</p>
        {showItems ? (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${category.title} products`}>
            {category.items.map((item) => (
              <li key={item} className="rounded-full bg-ivory px-3 py-1 text-[0.8125rem]">
                {item}
              </li>
            ))}
          </ul>
        ) : null}
        {/* Pushed to the foot, so rows and buttons line up across a row of cards */}
        <dl className="mt-auto pt-5 text-[0.875rem]" data-no-animate>
          {category.spec.slice(0, specRows).map((row) => (
            <div key={row.label} className="grid grid-cols-[6rem_1fr] gap-3 border-t border-line py-2.5">
              <dt className="leading-5 text-muted">{row.label}</dt>
              <dd className="font-medium leading-5">{row.value}</dd>
            </div>
          ))}
        </dl>
        <div className="pt-3">
          <ProductActions id={category.id} />
        </div>
      </div>
    </article>
  );
}

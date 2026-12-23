"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { ProductCard } from "@/components/Sections";
import { categories, isGroupId, productGroups, type GroupId } from "@/lib/products";

type Filter = "all" | GroupId;

const filters: ReadonlyArray<{ id: Filter; label: string; summary: string }> = [
  { id: "all", label: "All products", summary: `${categories.length} categories across food, commodities and exports.` },
  ...productGroups,
];

function FilterView({ active, onSelect }: { active: Filter; onSelect?: (f: Filter) => void }) {
  const visible = active === "all" ? categories : categories.filter((c) => (c.groups as readonly GroupId[]).includes(active));
  const current = filters.find((f) => f.id === active)!;
  return (
    <section className="container-page pb-16 md:pb-20" aria-labelledby="filter-title">
      <h2 id="filter-title" className="sr-only">
        Product categories
      </h2>
      <div role="group" aria-label="Filter by group" className="flex flex-wrap gap-3">
        {filters.map((f) => {
          const pressed = f.id === active;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={pressed}
              disabled={!onSelect}
              onClick={() => onSelect?.(f.id)}
              className={`inline-flex h-11 items-center gap-3 rounded-full border px-5 text-sm font-bold transition-colors duration-300 ${
                pressed ? "border-forest bg-forest text-ivory" : "border-line bg-ivory text-forest hover:border-forest"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-[0.9375rem] text-muted" aria-live="polite">
        {current.summary} <span className="sr-only">Showing {visible.length} categories.</span>
      </p>

      <div key={active} className="mt-10 grid gap-x-6 gap-y-14 md:mt-12 md:grid-cols-2 lg:grid-cols-3" data-stagger>
        {visible.map((c) => (
          <ProductCard key={c.id} category={c} showItems href={`/quote/?category=${c.id}`} action="Request a quote" />
        ))}
      </div>
    </section>
  );
}

export function ProductFilter() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();

  const raw = params.get("group");
  const active: Filter = isGroupId(raw) ? raw : "all";

  const select = (f: Filter) => {
    const url = f === "all" ? pathname : `${pathname}?group=${f}`;
    // Update the URL without scrolling; focus stays on the pressed button.
    startTransition(() => router.replace(url, { scroll: false }));
  };

  return <FilterView active={active} onSelect={select} />;
}

/** Prerendered "All products" state used as the Suspense fallback. */
export function ProductFilterFallback() {
  return <FilterView active="all" />;
}

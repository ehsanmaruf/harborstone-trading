"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { ArrowIcon } from "@/components/ButtonLink";
import { ProductCard } from "@/components/Sections";
import { categories, isCategoryId, type CategoryId } from "@/lib/products";

type Filter = "all" | CategoryId;

const filters: ReadonlyArray<{ id: Filter; label: string }> = [
  { id: "all", label: "All products" },
  ...categories.map((c) => ({ id: c.id, label: c.filterLabel })),
];

function FilterView({ active, onSelect }: { active: Filter; onSelect?: (f: Filter) => void }) {
  const visible = active === "all" ? categories : categories.filter((c) => c.id === active);
  return (
    <section className="container-page pb-16 md:pb-20" aria-labelledby="filter-title">
      <h2 id="filter-title" className="sr-only">
        Product categories
      </h2>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-3">
        {filters.map((f) => {
          const pressed = f.id === active;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={pressed}
              disabled={!onSelect}
              onClick={() => onSelect?.(f.id)}
              className={`inline-flex h-[50px] items-center gap-5 rounded-btn border px-4 text-sm font-bold transition-colors ${
                pressed ? "border-forest bg-forest text-ivory" : "border-line bg-ivory text-forest hover:border-forest"
              }`}
            >
              {f.label}
              <ArrowIcon className="h-4 w-4" />
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {active === "all" ? "Showing all product categories" : `Showing ${visible.length} category`}
      </p>

      <div className="mt-10 grid gap-12 md:mt-12 md:grid-cols-3 md:gap-6">
        {visible.map((c) => (
          <ProductCard key={c.id} category={c} summary={c.productsSummary} />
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

  const raw = params.get("category");
  const active: Filter = isCategoryId(raw) ? raw : "all";

  const select = (f: Filter) => {
    const url = f === "all" ? pathname : `${pathname}?category=${f}`;
    // Update the URL without scrolling; focus stays on the pressed button.
    startTransition(() => router.replace(url, { scroll: false }));
  };

  return <FilterView active={active} onSelect={select} />;
}

/** Prerendered "All products" state used as the Suspense fallback. */
export function ProductFilterFallback() {
  return <FilterView active="all" />;
}

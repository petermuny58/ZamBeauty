"use client";

import { StoreCard } from "@/components/stores/StoreCard";
import { StoreSearch } from "@/components/stores/StoreSearch";
import { EmptyState } from "@/components/ui/EmptyState";
import { getOpenStatus } from "@/lib/hours";
import { createStoreIndex, type StoreSearchItem } from "@/lib/search";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";

type SortMode = "az" | "featured" | "unit";

export function StoreDirectory({
  items,
  categories,
  categoryCounts,
  mallName,
  hoursFallback,
}: {
  items: StoreSearchItem[];
  categories: Category[];
  categoryCounts: Record<string, number>;
  mallName: string;
  hoursFallback: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const category = searchParams.get("category") ?? "";
  const q = searchParams.get("q") ?? "";
  const openOnly = searchParams.get("open") === "1";
  const floor = searchParams.get("floor") ?? "";
  const offerOnly = searchParams.get("offer") === "1";
  const newOnly = searchParams.get("new") === "1";
  const sort = (searchParams.get("sort") as SortMode | null) ?? "az";

  const floors = useMemo(() => [...new Set(items.map((item) => item.floor))], [items]);
  const index = useMemo(() => createStoreIndex(items), [items]);

  function updateParams(patch: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(patch)) {
      if (!value) next.delete(key);
      else next.set(key, value);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function clearAll() {
    router.replace(pathname, { scroll: false });
  }

  const hasFilters = Boolean(category || q || openOnly || floor || offerOnly || newOnly || sort !== "az");

  const filtered = useMemo(() => {
    const now = new Date();
    const trimmed = q.trim();
    const searched = trimmed ? index.search(trimmed).map((hit) => hit.item) : items;

    const list = searched.filter((item) => {
      if (category && item.category !== category) return false;
      if (floor && item.floor !== floor) return false;
      if (offerOnly && !item.hasOffer) return false;
      if (newOnly && !item.isNew) return false;
      if (openOnly) {
        if (item.status !== "open") return false;
        if (!getOpenStatus(item.hours, now).isOpen) return false;
      }
      return true;
    });

    if (trimmed && sort === "az") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sort === "featured") {
      return [...list].sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        if (a.featured && b.featured) return (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99);
        return a.name.localeCompare(b.name);
      });
    }
    if (sort === "unit") {
      return [...list].sort((a, b) => a.unit.localeCompare(b.unit, undefined, { numeric: true }));
    }
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
  }, [items, index, q, category, floor, offerOnly, newOnly, openOnly, sort]);

  const chipClass = (active: boolean) =>
    cn(
      "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors",
      active
        ? "border-primary bg-primary text-white"
        : "border-line bg-white text-ink hover:bg-primary/5",
    );

  return (
    <div className="space-y-6">
      <div className="max-w-2xl">
        <StoreSearch
          items={items}
          initialQuery={q}
          onQueryChange={(nextQ) => updateParams({ q: nextQ.trim() || null })}
        />
      </div>

      <div
        role="region"
        aria-label="Filter by category"
        className="flex gap-2 overflow-x-auto pb-2"
      >
        <button
          type="button"
          onClick={() => updateParams({ category: null })}
          className={chipClass(!category)}
          aria-pressed={!category}
        >
          All ({items.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => updateParams({ category: category === cat.slug ? null : cat.slug })}
            className={chipClass(category === cat.slug)}
            aria-pressed={category === cat.slug}
          >
            {cat.name} ({categoryCounts[cat.slug] ?? 0})
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white p-4">
        <button
          type="button"
          onClick={() => updateParams({ open: openOnly ? null : "1" })}
          aria-pressed={openOnly}
          className={chipClass(openOnly)}
        >
          Open now
        </button>
        <button
          type="button"
          onClick={() => updateParams({ offer: offerOnly ? null : "1" })}
          aria-pressed={offerOnly}
          className={chipClass(offerOnly)}
        >
          Has current offer
        </button>
        <button
          type="button"
          onClick={() => updateParams({ new: newOnly ? null : "1" })}
          aria-pressed={newOnly}
          className={chipClass(newOnly)}
        >
          New stores
        </button>

        <div className="flex items-center gap-2">
          <label htmlFor="floor-select" className="text-sm font-semibold text-ink">
            Floor
          </label>
          <select
            id="floor-select"
            value={floor}
            onChange={(event) => updateParams({ floor: event.target.value || null })}
            className="min-h-11 rounded-full border border-line bg-white px-3 text-sm font-semibold text-ink"
          >
            <option value="">All floors</option>
            {floors.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="text-sm font-semibold text-ink">
            Sort
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(event) => {
              const next = event.target.value as SortMode;
              updateParams({ sort: next === "az" ? null : next });
            }}
            className="min-h-11 rounded-full border border-line bg-white px-3 text-sm font-semibold text-ink"
          >
            <option value="az">A–Z</option>
            <option value="featured">Featured first</option>
            <option value="unit">Unit number</option>
          </select>
        </div>

        {hasFilters ? (
          <button
            type="button"
            onClick={clearAll}
            className="ml-auto inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-primary hover:bg-primary/5"
          >
            Clear all filters
          </button>
        ) : null}
      </div>

      <p className="text-sm font-semibold text-muted" aria-live="polite">
        {filtered.length} store{filtered.length === 1 ? "" : "s"} found
      </p>

      {filtered.length === 0 ? (
        <EmptyState title="No stores match your filters">
          <p>Try clearing one or more filters, or browse a popular category below.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-4 text-sm font-bold text-ink"
            >
              Clear filters
            </button>
            {categories.slice(0, 4).map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => updateParams({ category: cat.slug, q: null, open: null, floor: null, offer: null, new: null })}
                className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </EmptyState>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => (
            <li key={item.id}>
              <StoreCard store={item} mallName={mallName} hoursFallback={hoursFallback} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

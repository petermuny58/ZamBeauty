"use client";

import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Category, Product } from "@/types";
import Fuse from "fuse.js";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";

type SearchHit = {
  id: string;
  name: string;
  departmentName: string;
  departmentSlug: string;
  price: number;
  slug: string;
};

export function GlobalSearch({
  products,
  categories,
  placeholder = "Search products, departments, or deals...",
  className,
}: {
  products: Product[];
  categories: Category[];
  placeholder?: string;
  className?: string;
}) {
  const router = useRouter();
  const inputId = useId();
  const listboxId = useId();
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(query), 120);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const items: SearchHit[] = useMemo(() => {
    const map = new Map(categories.map((cat) => [cat.slug, cat.name]));
    return products.map((product) => ({
      id: product.id,
      name: product.name,
      departmentName: map.get(product.department) ?? product.department,
      departmentSlug: product.department,
      price: product.price,
      slug: product.slug,
    }));
  }, [products, categories]);

  const index = useMemo(
    () =>
      new Fuse(items, {
        threshold: 0.35,
        ignoreLocation: true,
        minMatchCharLength: 2,
        keys: [
          { name: "name", weight: 0.65 },
          { name: "departmentName", weight: 0.35 },
        ],
      }),
    [items],
  );

  const suggestions = useMemo(() => {
    const trimmed = debounced.trim();
    if (trimmed.length < 2) return [];
    return index.search(trimmed, { limit: 5 }).map((hit) => hit.item);
  }, [debounced, index]);

  const showList = open && debounced.trim().length >= 2;
  const activeOptionId = activeIndex >= 0 && suggestions[activeIndex] ? `${listboxId}-${activeIndex}` : undefined;

  function goToProduct(slug: string) {
    setOpen(false);
    setActiveIndex(-1);
    router.push(`/promotions#product-${slug}`);
  }

  function submitSearch() {
    setOpen(false);
    setActiveIndex(-1);
    const trimmed = query.trim();
    router.push(trimmed ? `/promotions?q=${encodeURIComponent(trimmed)}` : "/promotions");
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((prev) => (suggestions.length === 0 ? -1 : (prev + 1) % suggestions.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((prev) =>
        suggestions.length === 0 ? -1 : prev <= 0 ? suggestions.length - 1 : prev - 1,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (showList && activeIndex >= 0 && suggestions[activeIndex]) {
        goToProduct(suggestions[activeIndex].slug);
      } else {
        submitSearch();
      }
    } else if (event.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    }
  }

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          submitSearch();
        }}
        className="relative flex items-center"
      >
        <label htmlFor={inputId} className="sr-only">
          Search products and departments
        </label>
        <Search className="pointer-events-none absolute left-3.5 size-4 text-muted" aria-hidden="true" />
        <input
          id={inputId}
          type="search"
          role="combobox"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(-1);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={showList}
          aria-controls={listboxId}
          aria-activedescendant={activeOptionId}
          className="min-h-11 w-full rounded-full border border-line bg-paper pr-24 pl-10 text-sm text-ink placeholder:text-muted focus:bg-white"
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setDebounced("");
              setActiveIndex(-1);
            }}
            className="absolute right-16 inline-flex size-8 items-center justify-center rounded-full text-muted hover:text-ink"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : null}
        <button
          type="submit"
          className="absolute right-1.5 inline-flex min-h-8 items-center rounded-full bg-primary px-3.5 text-xs font-bold text-white hover:bg-primary-dark"
        >
          Search
        </button>
      </form>

      <div className="sr-only" aria-live="polite">
        {showList
          ? suggestions.length === 0
            ? "No matching items found."
            : `${suggestions.length} suggestion${suggestions.length === 1 ? "" : "s"} available.`
          : ""}
      </div>

      {showList ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-label="Product suggestions"
          className="absolute right-0 left-0 z-50 mt-2 overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]"
        >
          {suggestions.length === 0 ? (
            <li className="px-4 py-3 text-sm text-muted">
              No quick matches. Press Enter to view all items for &ldquo;{debounced.trim()}&rdquo;.
            </li>
          ) : (
            suggestions.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <li
                  key={item.id}
                  id={`${listboxId}-${idx}`}
                  role="option"
                  aria-selected={selected}
                  onMouseDown={(event) => {
                    event.preventDefault();
                    goToProduct(item.slug);
                  }}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-3 border-b border-line px-4 py-3 text-sm last:border-b-0",
                    selected ? "bg-paper text-ink" : "hover:bg-paper",
                  )}
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink">{item.name}</p>
                    <p className="truncate text-xs text-muted">{item.departmentName}</p>
                  </div>
                  <span className="shrink-0 rounded bg-accent px-2 py-0.5 text-xs font-extrabold text-ink">
                    {formatPrice(item.price)}
                  </span>
                </li>
              );
            })
          )}
        </ul>
      ) : null}
    </div>
  );
}

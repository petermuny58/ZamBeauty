"use client";

import { createStoreIndex, type StoreSearchItem } from "@/lib/search";
import { cn } from "@/lib/utils";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";

export function StoreSearch({
  items,
  placeholder = "Search stores, products, or unit (e.g. A01)...",
  initialQuery = "",
  variant = "header",
  onQueryChange,
  className,
}: {
  items: StoreSearchItem[];
  placeholder?: string;
  initialQuery?: string;
  variant?: "header" | "hero";
  onQueryChange?: (value: string) => void;
  className?: string;
}) {
  const router = useRouter();
  const inputId = useId();
  const listboxId = useId();
  const [query, setQuery] = useState(initialQuery);
  const [debounced, setDebounced] = useState(initialQuery);
  const [prevInitial, setPrevInitial] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  if (initialQuery !== prevInitial) {
    setPrevInitial(initialQuery);
    setQuery(initialQuery);
    setDebounced(initialQuery);
  }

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

  const index = useMemo(() => createStoreIndex(items), [items]);

  const suggestions = useMemo(() => {
    const trimmed = debounced.trim();
    if (trimmed.length < 2) return [];
    return index.search(trimmed, { limit: 5 }).map((result) => result.item);
  }, [debounced, index]);

  const showList = open && debounced.trim().length >= 2;
  const activeOptionId = activeIndex >= 0 && suggestions[activeIndex] ? `${listboxId}-${activeIndex}` : undefined;

  function goToStore(slug: string) {
    setOpen(false);
    setActiveIndex(-1);
    router.push(`/stores/${slug}`);
  }

  function submitSearch() {
    setOpen(false);
    setActiveIndex(-1);
    const trimmed = query.trim();
    if (onQueryChange) {
      onQueryChange(trimmed);
      return;
    }
    router.push(trimmed ? `/stores?q=${encodeURIComponent(trimmed)}` : "/stores");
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
        goToStore(suggestions[activeIndex].slug);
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
          Search stores
        </label>
        <Search
          className={cn(
            "pointer-events-none absolute left-3.5 size-4",
            variant === "hero" ? "text-muted" : "text-muted",
          )}
          aria-hidden="true"
        />
        <input
          id={inputId}
          type="search"
          role="combobox"
          value={query}
          onChange={(event) => {
            const next = event.target.value;
            setQuery(next);
            setActiveIndex(-1);
            setOpen(true);
            if (onQueryChange) onQueryChange(next);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={showList}
          aria-controls={listboxId}
          aria-activedescendant={activeOptionId}
          className={cn(
            "w-full rounded-full border border-line bg-white pr-20 pl-10 text-sm text-ink placeholder:text-muted",
            variant === "hero" ? "min-h-12 shadow-md" : "min-h-11",
          )}
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setDebounced("");
              setActiveIndex(-1);
              if (onQueryChange) onQueryChange("");
            }}
            className="absolute right-12 inline-flex size-8 items-center justify-center rounded-full text-muted hover:text-ink"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : null}
        <button
          type="submit"
          className="absolute right-1.5 inline-flex min-h-9 items-center rounded-full bg-primary px-3.5 text-xs font-bold text-white hover:bg-primary-dark"
        >
          Search
        </button>
      </form>

      <div className="sr-only" aria-live="polite">
        {showList
          ? suggestions.length === 0
            ? "No matching stores found."
            : `${suggestions.length} store suggestion${suggestions.length === 1 ? "" : "s"} available.`
          : ""}
      </div>

      {showList ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-label="Store suggestions"
          className="absolute right-0 left-0 z-50 mt-2 overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]"
        >
          {suggestions.length === 0 ? (
            <li className="px-4 py-3 text-sm text-muted">
              No quick matches. Press Enter to search all stores for &ldquo;{debounced.trim()}&rdquo;.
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
                    goToStore(item.slug);
                  }}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-3 border-b border-line px-4 py-3 text-sm last:border-b-0",
                    selected ? "bg-primary/10 text-ink" : "hover:bg-primary/5",
                  )}
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink">{item.name}</p>
                    <p className="truncate text-xs text-muted">{item.categoryName}</p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-primary">
                    Unit {item.unit} · {item.floor}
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

"use client";

import { ProductCard } from "@/components/products/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/utils";
import type { Category, Product } from "@/types";
import Fuse from "fuse.js";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";

export function ProductCatalog({
  products,
  categories,
  mallName,
  whatsapp,
}: {
  products: Product[];
  categories: Category[];
  mallName: string;
  whatsapp: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const department = searchParams.get("department") ?? "";
  const q = searchParams.get("q") ?? "";

  const index = useMemo(
    () =>
      new Fuse(products, {
        threshold: 0.35,
        ignoreLocation: true,
        minMatchCharLength: 2,
        keys: ["name", "department"],
      }),
    [products],
  );

  function setDepartment(slug: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (!slug) next.delete("department");
    else next.set("department", slug);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function clearFilters() {
    router.replace(pathname, { scroll: false });
  }

  const filtered = useMemo(() => {
    const trimmed = q.trim();
    const base = trimmed ? index.search(trimmed).map((hit) => hit.item) : products;
    return department ? base.filter((item) => item.department === department) : base;
  }, [products, index, q, department]);

  const chipClass = (active: boolean) =>
    cn(
      "inline-flex min-h-10 shrink-0 items-center rounded-full border px-3.5 text-xs font-semibold transition-colors sm:text-sm",
      active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:bg-paper",
    );

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2" role="region" aria-label="Filter by department">
        <button type="button" onClick={() => setDepartment("")} className={chipClass(!department)}>
          All departments ({products.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => setDepartment(department === cat.slug ? "" : cat.slug)}
            className={chipClass(department === cat.slug)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {q.trim() ? (
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
          <span>
            Showing results for <strong className="text-ink">&ldquo;{q.trim()}&rdquo;</strong> ({filtered.length})
          </span>
          <button
            type="button"
            onClick={clearFilters}
            className="font-semibold text-ink underline underline-offset-4"
          >
            Clear filter
          </button>
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <EmptyState title="No matching products">
          <p>Try another search term or view all departments.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 inline-flex min-h-11 items-center rounded-full bg-primary px-4 text-sm font-semibold text-white"
          >
            Show all products
          </button>
        </EmptyState>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} mallName={mallName} whatsapp={whatsapp} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

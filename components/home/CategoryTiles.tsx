import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { Section } from "@/components/ui/Section";
import type { Category } from "@/types";
import Link from "next/link";

export function CategoryTiles({
  categories,
  counts,
}: {
  categories: Category[];
  counts?: Record<string, number>;
}) {
  return (
    <Section title="Shop by category" subtitle="Eight kinds of shop, from groceries to services.">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {categories.map((category) => {
          const count = counts?.[category.slug];
          return (
            <li key={category.slug}>
              <Link
                href={`/stores?category=${category.slug}`}
                className="flex min-h-28 flex-col justify-between rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-card)] hover:border-primary/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <CategoryIcon name={category.icon} className="size-6 text-primary" />
                  {typeof count === "number" ? (
                    <span className="rounded-full bg-paper px-2.5 py-0.5 text-xs font-semibold text-muted">
                      {count}
                    </span>
                  ) : null}
                </div>
                <span className="font-display text-base font-bold">{category.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

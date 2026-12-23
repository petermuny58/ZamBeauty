import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Section } from "@/components/ui/Section";
import type { Category } from "@/types";
import Link from "next/link";

export function CategoryTiles({ categories }: { categories: Category[] }) {
  return (
    <Section id="departments" title="Shop by department" subtitle="Browse real in-store stock across eight departments.">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/promotions?department=${category.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-[var(--shadow-card)] hover:border-ink/30"
            >
              <div className="aspect-square w-full overflow-hidden bg-paper">
                <ImageWithFallback
                  src={category.image ?? "/placeholders/store.svg"}
                  fallback="/placeholders/store.svg"
                  alt={category.name}
                  width={400}
                  height={400}
                  sizes="(min-width: 1024px) 12vw, (min-width: 640px) 24vw, 48vw"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <span className="p-2.5 text-center font-display text-xs font-bold text-ink sm:text-sm">
                {category.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

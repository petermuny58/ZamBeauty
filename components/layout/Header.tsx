import { GlobalSearch } from "@/components/layout/GlobalSearch";
import { MobileNav } from "@/components/layout/MobileNav";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { getLogoPhoto } from "@/lib/data";
import { NAV_LINKS } from "@/lib/labels";
import type { Category, MallInfo, Product } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

export function Header({
  mall,
  hoursFallback,
  products,
  categories,
}: {
  mall: MallInfo;
  hoursFallback: string;
  products: Product[];
  categories: Category[];
}) {
  const logo = getLogoPhoto();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:flex-nowrap lg:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" className="inline-flex min-h-11 shrink-0 items-center">
            <Image src={logo.src} alt={logo.alt} width={150} height={84} priority className="h-12 w-auto sm:h-14" />
          </Link>
          <div className="hidden sm:block">
            <OpenStatus hours={mall.hours} fallback={hoursFallback} />
          </div>
        </div>

        <div className="order-3 w-full lg:order-none lg:max-w-xl lg:flex-1">
          <GlobalSearch products={products} categories={categories} />
        </div>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden shrink-0 items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-ink hover:bg-paper"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Suspense fallback={null}>
            <MobileNav />
          </Suspense>
        </div>
      </div>

      <nav
        aria-label="Departments"
        className="border-t border-line bg-paper"
      >
        <div className="mx-auto flex max-w-[1280px] items-center gap-4 overflow-x-auto px-4 py-2 text-xs font-semibold text-ink sm:px-6 lg:px-8">
          <Link href="/#deals" className="shrink-0 whitespace-nowrap hover:underline">
            Deals
          </Link>
          <Link href="/#new-in" className="shrink-0 whitespace-nowrap hover:underline">
            New in
          </Link>
          <Link href="/#rent" className="shrink-0 whitespace-nowrap hover:underline">
            Shops to rent
          </Link>
          <span className="text-line" aria-hidden="true">|</span>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/promotions?department=${cat.slug}`}
              className="shrink-0 whitespace-nowrap text-muted hover:text-ink hover:underline"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

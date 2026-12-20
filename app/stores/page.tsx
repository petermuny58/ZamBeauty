import { StoreDirectory } from "@/components/stores/StoreDirectory";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { SampleNote } from "@/components/ui/SampleNote";
import {
  getActiveOfferStoreSlugs,
  getCategories,
  getCategoryCounts,
  getMall,
  getStores,
} from "@/lib/data";
import { todayScheduleLabel } from "@/lib/hours";
import { getSiteNow } from "@/lib/now";
import { buildStoreSearchItems } from "@/lib/search";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";

export const metadata = pageMetadata(
  "Stores",
  "Browse every shop, restaurant, bank, salon, and service in the directory.",
  "/stores",
);

export default async function StoresPage() {
  const now = await getSiteNow();
  const mall = getMall();
  const categories = getCategories();
  const stores = getStores();
  const activeOfferSlugs = new Set(getActiveOfferStoreSlugs(now));
  const items = buildStoreSearchItems(stores, categories, mall.hours, activeOfferSlugs);
  const categoryCounts = getCategoryCounts();
  const hoursFallback = todayScheduleLabel(mall.hours, now);

  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Stores" }]} />
      <Container className="pb-16">
        <h1 className="font-display text-4xl font-bold">Store directory</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Find shops, food, banking, and services by name, category, floor, or unit number.
        </p>
        <div className="mt-4">
          <SampleNote />
        </div>
        <div className="mt-8">
          <Suspense fallback={<p className="text-sm text-muted">Loading directory…</p>}>
            <StoreDirectory
              items={items}
              categories={categories}
              categoryCounts={categoryCounts}
              mallName={mall.name}
              hoursFallback={hoursFallback}
            />
          </Suspense>
        </div>
      </Container>
    </>
  );
}

import { CategoryTiles } from "@/components/home/CategoryTiles";
import { StoreDirectory } from "@/components/stores/StoreDirectory";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  getActiveOfferStoreSlugs,
  getCategories,
  getCategoryCounts,
  getMall,
  getPublicStores,
} from "@/lib/data";
import { todayScheduleLabel } from "@/lib/hours";
import { getSiteNow } from "@/lib/now";
import { buildStoreSearchItems } from "@/lib/search";
import { pageMetadata } from "@/lib/seo";
import { SHOW_SAMPLE_DATA } from "@/lib/site";
import { Suspense } from "react";

export const metadata = pageMetadata(
  "Stores",
  "Browse departments and confirmed store listings at ZamBeauty One Stop Shop.",
  "/stores",
);

export default async function StoresPage() {
  const now = await getSiteNow();
  const mall = getMall();
  const categories = await getCategories();
  const stores = getPublicStores();

  if (!SHOW_SAMPLE_DATA || stores.length === 0) {
    return (
      <>
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Stores" }]} />
        <Container className="pb-6">
          <h1 className="font-display text-4xl font-bold">Store directory</h1>
          <div className="mt-6">
            <EmptyState title="Tenant directory coming soon">
              <p>
                Confirmed tenant listings will appear here once finalised. In the meantime, browse in-store stock by
                department or enquire about renting a unit.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button href="/promotions">Browse deals &amp; stock</Button>
                <Button href="/#rent" variant="ghost">
                  Shops for rent
                </Button>
              </div>
            </EmptyState>
          </div>
        </Container>
        <CategoryTiles categories={categories} />
      </>
    );
  }

  const activeOfferSlugs = new Set(getActiveOfferStoreSlugs(now));
  const items = buildStoreSearchItems(stores, categories, mall.hours, activeOfferSlugs);
  const categoryCounts = await getCategoryCounts();
  const hoursFallback = todayScheduleLabel(mall.hours, now);

  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Stores" }]} />
      <Container className="pb-16">
        <h1 className="font-display text-4xl font-bold">Store directory</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Find shops, food, banking, and services by name, category, floor, or unit number.
        </p>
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

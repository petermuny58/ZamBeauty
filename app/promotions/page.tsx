import { ProductCatalog } from "@/components/products/ProductCatalog";
import { PromotionCard } from "@/components/promotions/PromotionCard";
import { ShelfPhotos } from "@/components/promotions/ShelfPhotos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { HideWhenExpired } from "@/components/ui/HideWhenExpired";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  getCategories,
  getCuratedGalleryPhotos,
  getMall,
  getProducts,
  getPublicPromotions,
} from "@/lib/data";
import { getSiteNow } from "@/lib/now";
import { pageMetadata } from "@/lib/seo";
import { SHOW_SAMPLE_DATA, SITE_URL } from "@/lib/site";
import { Suspense } from "react";


export const metadata = pageMetadata(
  "Deals & Stock",
  "Browse products, prices in kwacha, and curated shelf photos from ZamBeauty One Stop Shop.",
  "/promotions",
);

export default async function PromotionsPage() {
  const now = await getSiteNow();
  const mall = getMall();
  const categories = await getCategories();
  const products = await getProducts();
  const promotions = getPublicPromotions(now);
  const photos = getCuratedGalleryPhotos(16);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: products.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Offer",
              name: product.name,
              price: product.price,
              priceCurrency: "ZMW",
              seller: { "@type": "Organization", name: mall.name },
              url: `${SITE_URL}/promotions#product-${product.slug}`,
            },
          })),
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Deals & Stock" }]} />
      <Container className="pb-16">
        <h1 className="font-display text-4xl font-bold">Deals &amp; in-store stock</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Filter by department or ask about availability on WhatsApp before you visit.
        </p>

        <div className="mt-8">
          <Suspense fallback={<p className="text-sm text-muted">Loading products…</p>}>
            <ProductCatalog
              products={products}
              categories={categories}
              mallName={mall.name}
              whatsapp={mall.whatsapp}
            />
          </Suspense>
        </div>

        {SHOW_SAMPLE_DATA && promotions.length > 0 ? (
          <section className="mt-14">
            <h2 className="font-display text-3xl font-bold">Featured promotions</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {promotions.map((promotion) => (
                <HideWhenExpired key={promotion.id} startsAt={promotion.validFrom} expiresAt={promotion.validTo}>
                  <li>
                    <PromotionCard promotion={promotion} now={now} />
                  </li>
                </HideWhenExpired>
              ))}
            </ul>
          </section>
        ) : null}

        <section id="shelves" className="mt-14 scroll-mt-24">
          <h2 className="font-display text-3xl font-bold">On the shelves</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Curated shelf photos from the shop. Prices are printed on the tags in store.
          </p>
          <div className="mt-6">
            <ShelfPhotos photos={photos} />
          </div>
        </section>
      </Container>
    </>
  );
}

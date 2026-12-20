import { PromotionCard } from "@/components/promotions/PromotionCard";
import { ShelfPhotos } from "@/components/promotions/ShelfPhotos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { JsonLd } from "@/components/ui/JsonLd";
import { SampleNote } from "@/components/ui/SampleNote";
import { getActivePromotions, getMall, getShelfPhotos, getStoreName } from "@/lib/data";
import { getSiteNow } from "@/lib/now";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata = pageMetadata(
  "Promotions",
  "Active sample promotions and real shelf price-tag photos from ZamBeauty One Stop Shop.",
  "/promotions",
);

export default async function PromotionsPage() {
  const now = await getSiteNow();
  const promotions = getActivePromotions(now);
  const photos = getShelfPhotos();
  const mall = getMall();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: promotions.map((promotion, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Offer",
              name: promotion.title,
              description: promotion.summary,
              price: promotion.price?.now,
              priceCurrency: promotion.price ? "ZMW" : undefined,
              validFrom: promotion.validFrom,
              validThrough: promotion.validTo,
              seller: {
                "@type": "Organization",
                name: promotion.storeSlug ? getStoreName(promotion.storeSlug) : mall.name,
              },
              url: `${SITE_URL}/promotions`,
            },
          })),
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Promotions" }]} />
      <Container className="pb-16">
        <h1 className="font-display text-4xl font-bold">Promotions</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Active sample deals first, followed by real photos from the shop shelves where the price is printed on the tag.
        </p>
        <div className="mt-4">
          <SampleNote />
        </div>
        {promotions.length === 0 ? (
          <div className="mt-8">
            <EmptyState title="No active promotions">
              When a shop runs a deal or seasonal special, it will appear here while it is active.
            </EmptyState>
          </div>
        ) : (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {promotions.map((promotion) => (
              <li key={promotion.id}>
                <PromotionCard promotion={promotion} now={now} />
              </li>
            ))}
          </ul>
        )}
        <section id="shelves" className="mt-14 scroll-mt-24">
          <h2 className="font-display text-3xl font-bold">On the shelves</h2>
          <p className="mt-2 max-w-2xl text-muted">
            These are photos from the shop. Each price is printed on the tag in the picture, so the amount you see there is the one to use.
          </p>
          <div className="mt-6">
            <ShelfPhotos photos={photos} priorityCount={4} />
          </div>
        </section>
      </Container>
    </>
  );
}

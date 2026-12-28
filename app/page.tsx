import { AboutTeaser } from "@/components/home/AboutTeaser";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { EventsRow } from "@/components/home/EventsRow";
import { FeaturedStores } from "@/components/home/FeaturedStores";
import { FollowUs } from "@/components/home/FollowUs";
import { GallerySection } from "@/components/home/GallerySection";
import { Hero } from "@/components/home/Hero";
import { InfoStrip } from "@/components/home/InfoStrip";
import { NewsRow } from "@/components/home/NewsRow";
import { ProductRow } from "@/components/home/ProductRow";
import { PromotionsRow } from "@/components/home/PromotionsRow";
import { ShopsForRent } from "@/components/home/ShopsForRent";
import { VisitUs } from "@/components/home/VisitUs";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  getActiveOfferStoreSlugs,
  getCategories,
  getCuratedGalleryPhotos,
  getFeaturedProducts,
  getFeaturedStores,
  getMall,
  getProducts,
  getPublicEvents,
  getPublicPromotions,
  getRecentNews,
  getShopPhoto,
} from "@/lib/data";
import { DAY_KEYS, DAY_LABELS, resolveHours, todayScheduleLabel } from "@/lib/hours";
import { getSiteNow } from "@/lib/now";
import { SHOW_SAMPLE_DATA, SITE_URL } from "@/lib/site";

export default async function HomePage() {
  const now = await getSiteNow();
  const mall = getMall();
  const categories = await getCategories();
  const hoursFallback = todayScheduleLabel(mall.hours, now);
  const shopPhoto = getShopPhoto();
  const featuredProducts = await getFeaturedProducts();
  const allProducts = await getProducts();
  const newInProducts = allProducts.filter((item) => !item.featured);
  const galleryPhotos = getCuratedGalleryPhotos(16);
  const recentNews = getRecentNews(3);
  const events = getPublicEvents(now).slice(0, 3);
  const promotions = getPublicPromotions(now).slice(0, 6);

  const activeOfferSlugs = new Set(getActiveOfferStoreSlugs(now));
  const categoryMap = new Map(categories.map((cat) => [cat.slug, cat.name]));
  const featuredCards = SHOW_SAMPLE_DATA
    ? getFeaturedStores().map((store) => ({
        id: store.id,
        slug: store.slug,
        name: store.name,
        categoryName: categoryMap.get(store.category) ?? store.category,
        shortDescription: store.shortDescription,
        unit: store.unit,
        floor: store.floor,
        coverImage: store.coverImage,
        phone: store.phone,
        whatsapp: store.whatsapp,
        hours: resolveHours(store.hours, mall.hours),
        isNew: store.isNew,
        status: store.status,
        hasOffer: activeOfferSlugs.has(store.slug),
      }))
    : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ShoppingCenter",
    name: mall.name,
    description: mall.shortAbout,
    url: SITE_URL,
    telephone: mall.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: mall.address.line1,
      addressLocality: mall.address.city,
      addressCountry: "ZM",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: mall.geo.lat,
      longitude: mall.geo.lng,
    },
    openingHoursSpecification: DAY_KEYS.flatMap((day) => {
      const slot = mall.hours.weekly[day];
      if (!slot) return [];
      return [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: DAY_LABELS[day],
          opens: slot.open,
          closes: slot.close,
        },
      ];
    }),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero mall={mall} shopPhoto={shopPhoto} />
      <InfoStrip mall={mall} />
      <CategoryTiles categories={categories} />
      <ProductRow
        id="deals"
        title="Featured deals"
        subtitle="In-store value picks. Ask on WhatsApp to confirm stock before you travel."
        products={featuredProducts}
        mallName={mall.name}
        whatsapp={mall.whatsapp}
        href="/promotions"
        actionLabel="Shop all deals"
      />
      <ProductRow
        id="new-in"
        title="Everyday stock"
        subtitle="More items across the shop floors."
        products={newInProducts}
        mallName={mall.name}
        whatsapp={mall.whatsapp}
        href="/promotions"
        actionLabel="See all items"
      />
      {SHOW_SAMPLE_DATA && featuredCards.length > 0 ? (
        <FeaturedStores stores={featuredCards} mallName={mall.name} hoursFallback={hoursFallback} />
      ) : null}
      {SHOW_SAMPLE_DATA && promotions.length > 0 ? (
        <PromotionsRow promotions={promotions} now={now} />
      ) : null}
      <ShopsForRent mall={mall} />
      <GallerySection photos={galleryPhotos} />
      {SHOW_SAMPLE_DATA && events.length > 0 ? <EventsRow events={events} /> : null}
      <AboutTeaser mall={mall} shopPhoto={shopPhoto} />
      {recentNews.length > 0 ? <NewsRow posts={recentNews} /> : null}
      <FollowUs social={mall.social} />
      <VisitUs mall={mall} now={now} />
    </>
  );
}

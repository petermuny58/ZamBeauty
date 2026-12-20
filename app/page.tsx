import { AboutTeaser } from "@/components/home/AboutTeaser";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { EventsRow } from "@/components/home/EventsRow";
import { FeaturedStores } from "@/components/home/FeaturedStores";
import { FollowUs } from "@/components/home/FollowUs";
import { Hero } from "@/components/home/Hero";
import { InfoStrip } from "@/components/home/InfoStrip";
import { NewsRow } from "@/components/home/NewsRow";
import { PromotionsRow } from "@/components/home/PromotionsRow";
import { ShelfPhotosRow } from "@/components/home/ShelfPhotosRow";
import { VisitUs } from "@/components/home/VisitUs";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  countOpenStores,
  getActiveOfferStoreSlugs,
  getActivePromotions,
  getCategories,
  getCategoryCounts,
  getFeaturedStores,
  getMall,
  getPublicEvents,
  getRecentNews,
  getShelfPhotos,
  getShopPhoto,
  getStores,
} from "@/lib/data";
import { DAY_KEYS, DAY_LABELS, resolveHours, todayScheduleLabel } from "@/lib/hours";
import { getSiteNow } from "@/lib/now";
import { buildStoreSearchItems } from "@/lib/search";
import { SITE_URL } from "@/lib/site";

export default async function HomePage() {
  const now = await getSiteNow();
  const mall = getMall();
  const categories = getCategories();
  const hoursFallback = todayScheduleLabel(mall.hours, now);
  const shopPhoto = getShopPhoto();
  const activeOfferSlugs = new Set(getActiveOfferStoreSlugs(now));
  const searchItems = buildStoreSearchItems(getStores(), categories, mall.hours, activeOfferSlugs);
  const categoryMap = new Map(categories.map((cat) => [cat.slug, cat.name]));
  const featuredCards = getFeaturedStores().map((store) => ({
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
  }));
  const promotions = getActivePromotions(now).slice(0, 6);
  const shelfPhotos = getShelfPhotos();
  const events = getPublicEvents(now).slice(0, 3);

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
      <Hero mall={mall} hoursFallback={hoursFallback} shopPhoto={shopPhoto} searchItems={searchItems} />
      <InfoStrip mall={mall} hoursFallback={hoursFallback} />
      <CategoryTiles categories={categories} counts={getCategoryCounts()} />
      <FeaturedStores stores={featuredCards} mallName={mall.name} hoursFallback={hoursFallback} />
      <PromotionsRow promotions={promotions} now={now} />
      <ShelfPhotosRow photos={shelfPhotos.slice(0, 12)} totalCount={shelfPhotos.length} />
      <EventsRow events={events} />
      <AboutTeaser mall={mall} storeCount={countOpenStores()} shopPhoto={shopPhoto} />
      <NewsRow posts={getRecentNews(3)} />
      <FollowUs social={mall.social} />
      <VisitUs mall={mall} now={now} />
    </>
  );
}

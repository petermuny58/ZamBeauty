import { z } from "zod";
import advertsJson from "@/data/adverts.json";
import catalogueJson from "@/data/catalogue.json";
import campaignsJson from "@/data/campaigns.json";
import categoriesJson from "@/data/categories.json";
import eventsJson from "@/data/events.json";
import mallJson from "@/data/mall.json";
import newsJson from "@/data/news.json";
import packagesJson from "@/data/advertising-packages.json";
import productsJson from "@/data/products.json";
import promotionsJson from "@/data/promotions.json";
import storesJson from "@/data/stores.json";
import { isIconName } from "@/lib/icon-names";
import { getActiveAdverts } from "@/lib/adverts";
import { getUpcomingEvents } from "@/lib/events";
import { parseRecord, parseRecords } from "@/lib/parse";
import { isPromotionActive, sortPromotions } from "@/lib/promotions";
import {
  advertSchema,
  cataloguePhotoSchema,
  campaignSchema,
  categorySchema,
  eventSchema,
  mallSchema,
  newsSchema,
  packageSchema,
  productSchema,
  promotionSchema,
  storeSchema,
} from "@/lib/schemas";
import { SHOW_SAMPLE_DATA } from "@/lib/site";
import { uniqueOrThrow } from "@/lib/utils";
import { isSanityConfigured } from "@/sanity/env";
import { sanityClient } from "@/sanity/lib/client";
import { sanityImageUrl } from "@/sanity/lib/image";
import { CATEGORIES_QUERY, PRODUCTS_QUERY } from "@/sanity/lib/queries";
import type {
  AdPlacement,
  Advert,
  AdvertisingPackage,
  CataloguePhoto,
  Campaign,
  Category,
  MallEvent,
  MallInfo,
  NewsPost,
  Product,
  Promotion,
  Store,
} from "@/types";

function requireRef(
  file: string,
  id: string,
  field: string,
  value: string,
  allowed: Set<string>,
): void {
  if (!allowed.has(value)) {
    throw new Error(`${file} record "${id}" field "${field}": unknown reference "${value}"`);
  }
}

const mall = parseRecord("data/mall.json", mallSchema, mallJson);

const categories = parseRecords("data/categories.json", categorySchema, categoriesJson).sort(
  (a, b) => a.order - b.order,
);
uniqueOrThrow(
  "data/categories.json",
  "slug",
  categories.map((category) => category.slug),
);

const categorySlugs = new Set(categories.map((category) => category.slug));

const stores = parseRecords("data/stores.json", storeSchema, storesJson);
uniqueOrThrow(
  "data/stores.json",
  "id",
  stores.map((store) => store.id),
);
uniqueOrThrow(
  "data/stores.json",
  "slug",
  stores.map((store) => store.slug),
);
for (const store of stores) {
  requireRef("data/stores.json", store.id, "category", store.category, categorySlugs);
  if (store.featured && store.featuredOrder === undefined) {
    throw new Error(`data/stores.json record "${store.id}" field "featuredOrder": required when featured is true`);
  }
}

const storeSlugs = new Set(stores.map((store) => store.slug));

const campaigns = parseRecords("data/campaigns.json", campaignSchema, campaignsJson);
uniqueOrThrow(
  "data/campaigns.json",
  "slug",
  campaigns.map((campaign) => campaign.slug),
);
const campaignSlugs = new Set(campaigns.map((campaign) => campaign.slug));

const promotions = parseRecords("data/promotions.json", promotionSchema, promotionsJson);
uniqueOrThrow(
  "data/promotions.json",
  "id",
  promotions.map((promotion) => promotion.id),
);
uniqueOrThrow(
  "data/promotions.json",
  "slug",
  promotions.map((promotion) => promotion.slug),
);
for (const promotion of promotions) {
  if (promotion.storeSlug) {
    requireRef("data/promotions.json", promotion.id, "storeSlug", promotion.storeSlug, storeSlugs);
  }
  if (promotion.campaignSlug) {
    requireRef(
      "data/promotions.json",
      promotion.id,
      "campaignSlug",
      promotion.campaignSlug,
      campaignSlugs,
    );
  }
  if (promotion.type === "competition" && !promotion.competition) {
    throw new Error(
      `data/promotions.json record "${promotion.id}" field "competition": required when type is competition`,
    );
  }
}

const promotionSlugs = new Set(promotions.map((promotion) => promotion.slug));

const events = parseRecords("data/events.json", eventSchema, eventsJson);
uniqueOrThrow(
  "data/events.json",
  "id",
  events.map((event) => event.id),
);
uniqueOrThrow(
  "data/events.json",
  "slug",
  events.map((event) => event.slug),
);
for (const event of events) {
  if (event.storeSlug) {
    requireRef("data/events.json", event.id, "storeSlug", event.storeSlug, storeSlugs);
  }
  if (!event.free && event.price === undefined) {
    throw new Error(`data/events.json record "${event.id}" field "price": required when the event is paid`);
  }
}

const news = parseRecords("data/news.json", newsSchema, newsJson);
uniqueOrThrow(
  "data/news.json",
  "id",
  news.map((post) => post.id),
);
uniqueOrThrow(
  "data/news.json",
  "slug",
  news.map((post) => post.slug),
);

const adverts = parseRecords("data/adverts.json", advertSchema, advertsJson);
uniqueOrThrow(
  "data/adverts.json",
  "id",
  adverts.map((advert) => advert.id),
);
for (const advert of adverts) {
  if (advert.storeSlug) {
    requireRef("data/adverts.json", advert.id, "storeSlug", advert.storeSlug, storeSlugs);
  }
  if (advert.promotionSlug) {
    requireRef("data/adverts.json", advert.id, "promotionSlug", advert.promotionSlug, promotionSlugs);
  }
}

const catalogue = parseRecords("data/catalogue.json", cataloguePhotoSchema, catalogueJson);
uniqueOrThrow(
  "data/catalogue.json",
  "id",
  catalogue.map((photo) => photo.id),
);

const packages = parseRecords("data/advertising-packages.json", packageSchema, packagesJson);
uniqueOrThrow(
  "data/advertising-packages.json",
  "id",
  packages.map((item) => item.id),
);

const products = parseRecords("data/products.json", productSchema, productsJson);
uniqueOrThrow(
  "data/products.json",
  "id",
  products.map((item) => item.id),
);
uniqueOrThrow(
  "data/products.json",
  "slug",
  products.map((item) => item.slug),
);
for (const product of products) {
  requireRef("data/products.json", product.id, "department", product.department, categorySlugs);
}

const sanityImageObjectSchema = z.object({
  asset: z.object({
    _ref: z.string().min(1),
  }),
  alt: z.string().optional(),
  hotspot: z.unknown().optional(),
  crop: z.unknown().optional(),
});

const sanityCategoryRowSchema = z.object({
  _id: z.string().min(1),
  name: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().nullable().optional(),
  order: z.number().int(),
  image: sanityImageObjectSchema.nullable().optional(),
});

const sanityProductRowSchema = z.object({
  _id: z.string().min(1),
  name: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().nullable().optional(),
  price: z.number().nonnegative(),
  wasPrice: z.number().nonnegative().nullable().optional(),
  inStock: z.boolean().nullable().optional(),
  featured: z.boolean().nullable().optional(),
  badge: z.string().min(1).nullable().optional(),
  department: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  image: sanityImageObjectSchema,
  images: z.array(sanityImageObjectSchema).nullable().optional(),
});

export function getMall(): MallInfo {
  return mall;
}

async function fetchSanityCategories(): Promise<Category[]> {
  if (!sanityClient) {
    throw new Error("Sanity client is not initialised.");
  }

  const raw = await sanityClient.fetch<unknown>(CATEGORIES_QUERY);
  const rows = parseRecords("sanity:category", sanityCategoryRowSchema, raw);
  uniqueOrThrow(
    "sanity:category",
    "slug",
    rows.map((row) => row.slug),
  );

  const fallbackIconBySlug = new Map(categories.map((cat) => [cat.slug, cat.icon]));

  return rows.map((row) => {
    const mappedIcon = fallbackIconBySlug.get(row.slug);
    const icon = mappedIcon && isIconName(mappedIcon) ? mappedIcon : "ShoppingBasket";
    const imageUrl = row.image ? sanityImageUrl(row.image, { width: 480, quality: 78 }) : undefined;
    return parseRecord("sanity:category:mapped", categorySchema, {
      slug: row.slug,
      name: row.name,
      icon,
      ...(imageUrl ? { image: imageUrl } : {}),
      description: row.description?.trim() || `${row.name} products at ZamBeauty One Stop Shop.`,
      order: row.order,
    });
  });
}

export async function getCategories(): Promise<Category[]> {
  if (!isSanityConfigured || !sanityClient) {
    return categories;
  }
  return fetchSanityCategories();
}

export async function getCategory(slug: string): Promise<Category | undefined> {
  const list = await getCategories();
  return list.find((category) => category.slug === slug);
}

export function getStores(): Store[] {
  return stores;
}

export function getStore(slug: string): Store | undefined {
  return stores.find((store) => store.slug === slug);
}

export function getStoreName(slug: string | null): string {
  if (!slug) return "ZamBeauty";
  return getStore(slug)?.name ?? "ZamBeauty";
}

export function getFeaturedStores(): Store[] {
  return stores
    .filter((store) => store.featured)
    .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0))
    .slice(0, 8);
}

export function countOpenStores(): number {
  return stores.filter((store) => store.status !== "coming-soon").length;
}

export async function getCategoryCounts(): Promise<Record<string, number>> {
  const list = await getCategories();
  const counts: Record<string, number> = {};
  for (const category of list) counts[category.slug] = 0;
  for (const store of stores) {
    counts[store.category] = (counts[store.category] ?? 0) + 1;
  }
  return counts;
}

export function getRelatedStores(store: Store, limit = 4): Store[] {
  return stores
    .filter((item) => item.category === store.category && item.slug !== store.slug)
    .slice(0, limit);
}

export function getStorePromotions(storeSlug: string, now: Date): Promotion[] {
  return getActivePromotions(now).filter((promotion) => promotion.storeSlug === storeSlug);
}

export function getActiveOfferStoreSlugs(now: Date): string[] {
  const slugs = new Set<string>();
  for (const promotion of getActivePromotions(now)) {
    if (promotion.storeSlug) slugs.add(promotion.storeSlug);
  }
  return [...slugs];
}

export function getCampaigns(): Campaign[] {
  return campaigns;
}

export function getCampaign(slug: string): Campaign | undefined {
  return campaigns.find((campaign) => campaign.slug === slug);
}

export function getPromotions(): Promotion[] {
  return promotions;
}

export function getActivePromotions(now: Date): Promotion[] {
  return sortPromotions(promotions.filter((promotion) => isPromotionActive(promotion, now)));
}

export function getEvents(): MallEvent[] {
  return events;
}

export function getPublicEvents(now: Date): MallEvent[] {
  if (!SHOW_SAMPLE_DATA) return [];
  return getUpcomingEvents(events, now);
}

export function getPublicStores(): Store[] {
  return SHOW_SAMPLE_DATA ? stores : [];
}

export function getPublicPromotions(now: Date): Promotion[] {
  return SHOW_SAMPLE_DATA ? getActivePromotions(now) : [];
}

export function getRecentNews(limit: number): NewsPost[] {
  const pool = SHOW_SAMPLE_DATA ? news : news.filter((post) => post.id === "news-since-2000");
  return [...pool]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
}

export function getNewsPosts(): NewsPost[] {
  const pool = SHOW_SAMPLE_DATA ? news : news.filter((post) => post.id === "news-since-2000");
  return [...pool].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });
}

export function getNewsPost(slug: string): NewsPost | undefined {
  return news.find((post) => post.slug === slug);
}

export function getAdverts(): Advert[] {
  return adverts;
}

export function getPlacedAdverts(placement: AdPlacement, now: Date): Advert[] {
  return getActiveAdverts(adverts, placement, now);
}

export function getAdvertisingPackages(): AdvertisingPackage[] {
  return packages;
}

export function getCatalogue(): CataloguePhoto[] {
  return catalogue;
}

export function getLogoPhoto(): CataloguePhoto {
  const logo = catalogue.find((photo) => photo.role === "logo");
  if (!logo) throw new Error('data/catalogue.json: missing a record with role "logo"');
  return logo;
}

export function getShopPhoto(): CataloguePhoto {
  const shop = catalogue.find((photo) => photo.role === "shop");
  if (!shop) throw new Error('data/catalogue.json: missing a record with role "shop"');
  return shop;
}

/** Every downloaded photo except the logo, so the price-tag pictures all appear. */
export function getShelfPhotos(): CataloguePhoto[] {
  return catalogue.filter((photo) => photo.role !== "logo");
}

/** Curated set of max 16 stock photos with descriptive alt text for the public gallery. */
export function getCuratedGalleryPhotos(limit = 16): CataloguePhoto[] {
  return catalogue.filter((photo) => photo.role === "product").slice(0, limit);
}

async function fetchSanityProducts(): Promise<Product[]> {
  if (!sanityClient) {
    throw new Error("Sanity client is not initialised.");
  }

  const raw = await sanityClient.fetch<unknown>(PRODUCTS_QUERY);
  const rows = parseRecords("sanity:product", sanityProductRowSchema, raw);
  uniqueOrThrow(
    "sanity:product",
    "slug",
    rows.map((row) => row.slug),
  );

  return rows.map((row) => {
    const imageUrl = sanityImageUrl(row.image, { width: 640, quality: 78 });
    return parseRecord("sanity:product:mapped", productSchema, {
      id: row._id,
      name: row.name,
      slug: row.slug,
      price: row.price,
      ...(typeof row.wasPrice === "number" ? { wasPrice: row.wasPrice } : {}),
      department: row.department,
      image: imageUrl,
      inStock: row.inStock ?? true,
      ...(row.badge ? { badge: row.badge } : {}),
      featured: row.featured ?? false,
    });
  });
}

export async function getProducts(): Promise<Product[]> {
  if (!isSanityConfigured || !sanityClient) {
    return products;
  }
  return fetchSanityProducts();
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const list = await getProducts();
  return list.filter((item) => item.featured);
}

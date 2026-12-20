import Fuse, { type IFuseOptions } from "fuse.js";
import type { Category, OpeningHours, Store } from "@/types";

export type StoreSearchItem = {
  id: string;
  slug: string;
  name: string;
  category: string;
  categoryName: string;
  tags: string[];
  services: string[];
  shortDescription: string;
  unit: string;
  floor: string;
  logo: string;
  coverImage: string;
  phone?: string;
  whatsapp?: string;
  hours: OpeningHours;
  featured: boolean;
  featuredOrder?: number;
  isNew?: boolean;
  status: Store["status"];
  hasOffer: boolean;
};

export const STORE_FUSE_OPTIONS: IFuseOptions<StoreSearchItem> = {
  includeScore: true,
  threshold: 0.35,
  ignoreLocation: true,
  minMatchCharLength: 2,
  keys: [
    { name: "name", weight: 0.45 },
    { name: "unit", weight: 0.2 },
    { name: "tags", weight: 0.15 },
    { name: "categoryName", weight: 0.1 },
    { name: "services", weight: 0.05 },
    { name: "shortDescription", weight: 0.05 },
  ],
};

export function createStoreIndex(items: StoreSearchItem[]): Fuse<StoreSearchItem> {
  return new Fuse(items, STORE_FUSE_OPTIONS);
}

export function buildStoreSearchItems(
  stores: Store[],
  categories: Category[],
  mallHours: OpeningHours,
  activeOfferStoreSlugs: Set<string>,
): StoreSearchItem[] {
  const categoryMap = new Map(categories.map((category) => [category.slug, category.name]));
  return stores.map((store) => ({
    id: store.id,
    slug: store.slug,
    name: store.name,
    category: store.category,
    categoryName: categoryMap.get(store.category) ?? store.category,
    tags: store.tags,
    services: store.services ?? [],
    shortDescription: store.shortDescription,
    unit: store.unit,
    floor: store.floor,
    logo: store.logo,
    coverImage: store.coverImage,
    phone: store.phone,
    whatsapp: store.whatsapp,
    hours: store.hours === "mall" ? mallHours : store.hours,
    featured: store.featured,
    featuredOrder: store.featuredOrder,
    isNew: store.isNew,
    status: store.status,
    hasOffer: activeOfferStoreSlugs.has(store.slug),
  }));
}

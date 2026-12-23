export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export type DayHours = { open: string; close: string };

export type OpeningHours = {
  weekly: Record<DayKey, DayHours | null>;
  exceptions?: { date: string; label?: string; hours: DayHours | null }[];
};

export type SocialLinks = {
  facebook?: string;
  instagram?: string;
  tiktok?: string;
  x?: string;
  youtube?: string;
};

export type MallInfo = {
  name: string;
  tagline: string;
  shortAbout: string;
  about: string[];
  vision: string;
  mission?: string;
  values?: string[];
  address: { line1: string; area: string; city: string; country: "Zambia" };
  geo: { lat: number; lng: number };
  mapsUrl: string;
  hours: OpeningHours;
  phone: string;
  whatsapp: string;
  email: string;
  social: SocialLinks;
  facilities: { label: string; icon: string; description?: string }[];
  highlights?: { label: string; value: string }[];
  advertisingContact: { whatsapp: string; email: string };
};

export type Category = {
  slug: string;
  name: string;
  icon: string;
  image?: string;
  description: string;
  order: number;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  wasPrice?: number;
  department: string;
  image: string;
  inStock: boolean;
  badge?: string;
  featured?: boolean;
};

export type Store = {
  id: string;
  slug: string;
  name: string;
  category: string;
  tags: string[];
  services?: string[];
  shortDescription: string;
  description: string;
  unit: string;
  floor: string;
  zone?: string;
  locationNote?: string;
  mapPosition?: { floor: string; x: number; y: number };
  hours: OpeningHours | "mall";
  phone?: string;
  whatsapp?: string;
  email?: string;
  website?: string;
  social: SocialLinks;
  logo: string;
  coverImage: string;
  gallery: string[];
  featured: boolean;
  featuredOrder?: number;
  isNew?: boolean;
  status: "open" | "coming-soon" | "temporarily-closed";
  updatedAt: string;
};

export type PromotionType =
  | "deal"
  | "weekend-special"
  | "product-launch"
  | "seasonal"
  | "competition";

export type Promotion = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  type: PromotionType;
  storeSlug: string | null;
  campaignSlug?: string;
  image: string;
  badge?: string;
  price?: { was?: number; now: number; unit?: string };
  validFrom: string;
  validTo: string;
  recurring?: { days: DayKey[] };
  launchDate?: string;
  terms: string[];
  cta?: { label: string; type: "whatsapp" | "call" | "link"; value: string };
  featured: boolean;
  competition?: {
    prize: string;
    howToEnter: string[];
    closesAt: string;
    drawDate?: string;
    winnersAnnounced: boolean;
    winners?: { name: string; prize: string }[];
  };
};

export type Campaign = {
  slug: string;
  name: string;
  description: string;
  banner: string;
  startsAt: string;
  endsAt: string;
  accent?: string;
};

export type MallEvent = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string[];
  type: "family" | "entertainment" | "community" | "launch" | "seasonal" | "workshop";
  startsAt: string;
  endsAt: string;
  location: string;
  storeSlug?: string;
  image: string;
  free: boolean;
  price?: number;
  featured: boolean;
};

export type NewsPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  publishedAt: string;
  featured: boolean;
  category: "announcement" | "new-store" | "community" | "promotion" | "press";
};

export type AdPlacement =
  | "home-hero"
  | "home-featured-strip"
  | "directory-top"
  | "directory-pinned"
  | "promotions-top";

export type Advert = {
  id: string;
  advertiser: string;
  storeSlug?: string;
  promotionSlug?: string;
  placement: AdPlacement;
  tier: "platinum" | "gold" | "silver";
  headline: string;
  text: string;
  image: string;
  href: string;
  ctaLabel: string;
  startsAt: string;
  endsAt: string;
  priority: number;
  active: boolean;
};

export type CataloguePhoto = {
  id: string;
  src: string;
  alt: string;
  role: "logo" | "shop" | "product";
};

export type AdvertisingPackage = {
  id: string;
  name: string;
  priceZMW: number;
  durationDays: number;
  placements: AdPlacement[];
  features: string[];
  highlighted?: boolean;
};

import { z } from "zod";
import { isIconName } from "@/lib/icon-names";

const hhmm = z.string().regex(/^\d{2}:\d{2}$/);
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const isoDateTime = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+02:00$/);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const phone = z.string().regex(/^\+260\d{9}$/);
const whatsapp = z.string().regex(/^260\d{9}$/);
const icon = z.string().refine(isIconName, "Unknown icon name");

const dayHoursSchema = z.object({ open: hhmm, close: hhmm });

export const openingHoursSchema = z.object({
  weekly: z.object({
    mon: dayHoursSchema.nullable(),
    tue: dayHoursSchema.nullable(),
    wed: dayHoursSchema.nullable(),
    thu: dayHoursSchema.nullable(),
    fri: dayHoursSchema.nullable(),
    sat: dayHoursSchema.nullable(),
    sun: dayHoursSchema.nullable(),
  }),
  exceptions: z
    .array(
      z.object({
        date: isoDate,
        label: z.string().min(1).optional(),
        hours: dayHoursSchema.nullable(),
      }),
    )
    .optional(),
});

const socialSchema = z.object({
  facebook: z.url().optional(),
  instagram: z.url().optional(),
  tiktok: z.url().optional(),
  x: z.url().optional(),
  youtube: z.url().optional(),
});

export const mallSchema = z.object({
  name: z.string().min(1),
  tagline: z.string().min(1),
  shortAbout: z.string().min(1),
  about: z.array(z.string().min(1)).min(1),
  vision: z.string().min(1),
  mission: z.string().min(1).optional(),
  values: z.array(z.string().min(1)).optional(),
  address: z.object({
    line1: z.string().min(1),
    area: z.string().min(1),
    city: z.string().min(1),
    country: z.literal("Zambia"),
  }),
  geo: z.object({ lat: z.number(), lng: z.number() }),
  mapsUrl: z.url(),
  hours: openingHoursSchema,
  phone: phone,
  whatsapp: whatsapp,
  email: z.string().min(1),
  social: socialSchema,
  facilities: z
    .array(
      z.object({
        label: z.string().min(1),
        icon: icon,
        description: z.string().min(1).optional(),
      }),
    )
    .min(1),
  highlights: z.array(z.object({ label: z.string().min(1), value: z.string().min(1) })).optional(),
  advertisingContact: z.object({
    whatsapp: whatsapp,
    email: z.string().min(1),
  }),
});

export const categorySchema = z.object({
  slug: slug,
  name: z.string().min(1),
  icon: icon,
  image: z.string().min(1).optional(),
  description: z.string().min(1),
  order: z.number().int(),
});

export const productSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  slug: slug,
  price: z.number().nonnegative(),
  wasPrice: z.number().nonnegative().optional(),
  department: slug,
  image: z.string().min(1),
  inStock: z.boolean(),
  badge: z.string().min(1).optional(),
  featured: z.boolean().optional(),
});

export const storeSchema = z.object({
  id: z.string().min(1),
  slug: slug,
  name: z.string().min(1),
  category: slug,
  tags: z.array(z.string().min(1)),
  services: z.array(z.string().min(1)).optional(),
  shortDescription: z.string().min(1),
  description: z.string().min(1),
  unit: z.string().min(1),
  floor: z.string().min(1),
  zone: z.string().min(1).optional(),
  locationNote: z.string().min(1).optional(),
  mapPosition: z
    .object({ floor: z.string().min(1), x: z.number(), y: z.number() })
    .optional(),
  hours: z.union([z.literal("mall"), openingHoursSchema]),
  phone: phone.optional(),
  whatsapp: whatsapp.optional(),
  email: z.string().min(1).optional(),
  website: z.url().optional(),
  social: socialSchema,
  logo: z.string().min(1),
  coverImage: z.string().min(1),
  gallery: z.array(z.string().min(1)),
  featured: z.boolean(),
  featuredOrder: z.number().int().optional(),
  isNew: z.boolean().optional(),
  status: z.enum(["open", "coming-soon", "temporarily-closed"]),
  updatedAt: isoDateTime,
});

const promotionType = z.enum([
  "deal",
  "weekend-special",
  "product-launch",
  "seasonal",
  "competition",
]);

export const promotionSchema = z.object({
  id: z.string().min(1),
  slug: slug,
  title: z.string().min(1),
  summary: z.string().min(1),
  description: z.string().min(1),
  type: promotionType,
  storeSlug: slug.nullable(),
  campaignSlug: slug.optional(),
  image: z.string().min(1),
  badge: z.string().min(1).optional(),
  price: z
    .object({
      was: z.number().nonnegative().optional(),
      now: z.number().nonnegative(),
      unit: z.string().min(1).optional(),
    })
    .optional(),
  validFrom: isoDateTime,
  validTo: isoDateTime,
  recurring: z.object({ days: z.array(z.enum(["mon", "tue", "wed", "thu", "fri", "sat", "sun"])) }).optional(),
  launchDate: isoDateTime.optional(),
  terms: z.array(z.string().min(1)),
  cta: z
    .object({
      label: z.string().min(1),
      type: z.enum(["whatsapp", "call", "link"]),
      value: z.string().min(1),
    })
    .optional(),
  featured: z.boolean(),
  competition: z
    .object({
      prize: z.string().min(1),
      howToEnter: z.array(z.string().min(1)).min(1),
      closesAt: isoDateTime,
      drawDate: isoDateTime.optional(),
      winnersAnnounced: z.boolean(),
      winners: z.array(z.object({ name: z.string().min(1), prize: z.string().min(1) })).optional(),
    })
    .optional(),
});

export const campaignSchema = z.object({
  slug: slug,
  name: z.string().min(1),
  description: z.string().min(1),
  banner: z.string().min(1),
  startsAt: isoDateTime,
  endsAt: isoDateTime,
  accent: z.string().min(1).optional(),
});

export const eventSchema = z.object({
  id: z.string().min(1),
  slug: slug,
  title: z.string().min(1),
  summary: z.string().min(1),
  description: z.array(z.string().min(1)).min(1),
  type: z.enum(["family", "entertainment", "community", "launch", "seasonal", "workshop"]),
  startsAt: isoDateTime,
  endsAt: isoDateTime,
  location: z.string().min(1),
  storeSlug: slug.optional(),
  image: z.string().min(1),
  free: z.boolean(),
  price: z.number().nonnegative().optional(),
  featured: z.boolean(),
});

export const newsSchema = z.object({
  id: z.string().min(1),
  slug: slug,
  title: z.string().min(1),
  excerpt: z.string().min(1),
  body: z.array(z.string().min(1)).min(1),
  image: z.string().min(1),
  publishedAt: isoDateTime,
  featured: z.boolean(),
  category: z.enum(["announcement", "new-store", "community", "promotion", "press"]),
});

const placement = z.enum([
  "home-hero",
  "home-featured-strip",
  "directory-top",
  "directory-pinned",
  "promotions-top",
]);

export const advertSchema = z.object({
  id: z.string().min(1),
  advertiser: z.string().min(1),
  storeSlug: slug.optional(),
  promotionSlug: slug.optional(),
  placement,
  tier: z.enum(["platinum", "gold", "silver"]),
  headline: z.string().min(1),
  text: z.string().min(1),
  image: z.string().min(1),
  href: z.string().min(1),
  ctaLabel: z.string().min(1),
  startsAt: isoDateTime,
  endsAt: isoDateTime,
  priority: z.number().int(),
  active: z.boolean(),
});

export const cataloguePhotoSchema = z.object({
  id: z.string().min(1),
  src: z.string().min(1),
  alt: z.string().min(1),
  role: z.enum(["logo", "shop", "product"]),
});

export const packageSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  priceZMW: z.number().nonnegative(),
  durationDays: z.number().int().positive(),
  placements: z.array(placement).min(1),
  features: z.array(z.string().min(1)).min(1),
  highlighted: z.boolean().optional(),
});

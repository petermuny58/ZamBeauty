import { HoursTable } from "@/components/hours/HoursTable";
import { PromotionCard } from "@/components/promotions/PromotionCard";
import { GalleryLightbox } from "@/components/stores/GalleryLightbox";
import { StoreCard, type StoreCardData } from "@/components/stores/StoreCard";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { JsonLd } from "@/components/ui/JsonLd";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { SampleNote } from "@/components/ui/SampleNote";
import { ShareButton } from "@/components/ui/ShareButton";
import {
  getActiveOfferStoreSlugs,
  getCategory,
  getMall,
  getRelatedStores,
  getStore,
  getStorePromotions,
  getStores,
} from "@/lib/data";
import { formatZambianPhone, whatsappLink } from "@/lib/format";
import { DAY_KEYS, DAY_LABELS, resolveHours, todayScheduleLabel } from "@/lib/hours";
import { storeUpdateWhatsappMessage, storeWhatsappMessage } from "@/lib/messages";
import { getSiteNow } from "@/lib/now";
import { SITE_URL } from "@/lib/site";
import { Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getStores().map((store) => ({ slug: store.slug }));
}

type StoreRouteProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: StoreRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const store = getStore(slug);
  if (!store) return { title: "Store" };
  const category = getCategory(store.category);
  const mall = getMall();
  const title = category ? `${store.name} – ${category.name}` : store.name;
  return {
    title,
    description: store.shortDescription,
    alternates: { canonical: `/stores/${store.slug}` },
    openGraph: {
      title: `${title} | ${mall.name}`,
      description: store.shortDescription,
      url: `/stores/${store.slug}`,
      type: "website",
      images: [{ url: store.coverImage }],
    },
  };
}

export default async function StoreProfilePage({ params }: StoreRouteProps) {
  const { slug } = await params;
  const store = getStore(slug);
  if (!store) notFound();

  const now = await getSiteNow();
  const mall = getMall();
  const category = getCategory(store.category);
  const resolvedHours = resolveHours(store.hours, mall.hours);
  const hoursFallback = todayScheduleLabel(resolvedHours, now);
  const offers = getStorePromotions(store.slug, now);
  const activeOfferSlugs = new Set(getActiveOfferStoreSlugs(now));
  const related = getRelatedStores(store, 4);
  const socials = Object.entries(store.social).filter((entry): entry is [string, string] => Boolean(entry[1]));
  const hasContactDetails = Boolean(store.phone || store.whatsapp || store.email || store.website || socials.length > 0);
  const floorPlanPath = `/floorplans/${store.floor.toLowerCase()}.svg`;

  const relatedCards: StoreCardData[] = related.map((item) => ({
    id: item.id,
    slug: item.slug,
    name: item.name,
    categoryName: category?.name ?? item.category,
    shortDescription: item.shortDescription,
    unit: item.unit,
    floor: item.floor,
    coverImage: item.coverImage,
    phone: item.phone,
    whatsapp: item.whatsapp,
    hours: resolveHours(item.hours, mall.hours),
    isNew: item.isNew,
    status: item.status,
    hasOffer: activeOfferSlugs.has(item.slug),
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: store.name,
    description: store.description,
    url: `${SITE_URL}/stores/${store.slug}`,
    image: `${SITE_URL}${store.coverImage}`,
    telephone: store.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${mall.address.line1}, Unit ${store.unit}`,
      addressLocality: mall.address.city,
      addressCountry: "ZM",
    },
    openingHoursSpecification: DAY_KEYS.flatMap((day) => {
      const slot = resolvedHours.weekly[day];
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
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/stores", label: "Stores" },
          ...(category ? [{ href: `/stores?category=${category.slug}`, label: category.name }] : []),
          { label: store.name },
        ]}
      />

      <Container className="space-y-12 pb-16">
        <SampleNote />

        {/* 2. Header */}
        <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
          <div className="relative h-56 w-full sm:h-72">
            <ImageWithFallback
              src={store.coverImage}
              fallback="/placeholders/store.svg"
              alt={`${store.name} cover image`}
              fill
              priority
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <ImageWithFallback
                src={store.logo}
                fallback="/placeholders/logo.svg"
                alt={`${store.name} logo`}
                width={80}
                height={80}
                className="size-16 shrink-0 rounded-2xl border border-line object-cover sm:size-20"
              />
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  {category ? <span className="text-xs font-bold tracking-wide text-primary uppercase">{category.name}</span> : null}
                  <span className="rounded-full border border-line bg-paper px-3 py-0.5 text-xs font-semibold text-ink">
                    Unit {store.unit} · {store.floor} floor
                  </span>
                  {store.isNew ? <Badge className="bg-accent text-ink">New</Badge> : null}
                </div>
                <h1 className="font-display text-3xl font-bold sm:text-4xl">{store.name}</h1>
                {store.status === "open" ? (
                  <OpenStatus hours={resolvedHours} fallback={hoursFallback} />
                ) : (
                  <Badge className="bg-ink">
                    {store.status === "coming-soon" ? "Coming soon" : "Temporarily closed"}
                  </Badge>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {store.phone ? (
                <Button href={`tel:${store.phone}`} variant="secondary">
                  <Phone className="size-4" aria-hidden="true" />
                  Call
                </Button>
              ) : null}
              {store.whatsapp ? (
                <Button href={whatsappLink(store.whatsapp, storeWhatsappMessage(mall.name, store.name))}>
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp
                </Button>
              ) : null}
              {store.website ? (
                <Button href={store.website} variant="ghost">
                  <Globe className="size-4" aria-hidden="true" />
                  Website
                </Button>
              ) : null}
              <ShareButton title={store.name} text={store.shortDescription} />
            </div>
          </div>
        </section>

        {/* 3. About */}
        <section className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <h2 className="font-display text-2xl font-bold">About {store.name}</h2>
            {store.description.split(/\n\n+/).map((paragraph) => (
              <p key={paragraph} className="text-base leading-7 text-ink">
                {paragraph}
              </p>
            ))}
            {store.tags.length > 0 ? (
              <div className="pt-2">
                <h3 className="text-sm font-bold text-muted uppercase">What you will find</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {store.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-line bg-white px-3 py-1 text-sm text-ink">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {store.services && store.services.length > 0 ? (
              <div className="pt-2">
                <h3 className="text-sm font-bold text-muted uppercase">Services</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {store.services.map((service) => (
                    <li
                      key={service}
                      className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {/* 5. Opening hours */}
          <div className="rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)]">
            <h2 className="font-display text-xl font-bold">Opening hours</h2>
            <div className="mt-3">
              <HoursTable hours={resolvedHours} now={now} showExceptions />
            </div>
          </div>
        </section>

        {/* 4. Photo gallery */}
        {store.gallery.length > 0 ? (
          <section>
            <h2 className="font-display text-2xl font-bold">Photos</h2>
            <div className="mt-4">
              <GalleryLightbox images={store.gallery} storeName={store.name} />
            </div>
          </section>
        ) : null}

        {/* 6. Contact and social */}
        {hasContactDetails ? (
          <section className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
            <h2 className="font-display text-2xl font-bold">Contact &amp; social</h2>
            <div className="mt-4 flex flex-wrap gap-4">
              {store.phone ? (
                <a
                  href={`tel:${store.phone}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-ink"
                >
                  <Phone className="size-4 text-primary" aria-hidden="true" />
                  {formatZambianPhone(store.phone)}
                </a>
              ) : null}
              {store.whatsapp ? (
                <a
                  href={whatsappLink(store.whatsapp, storeWhatsappMessage(mall.name, store.name))}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-ink"
                >
                  <MessageCircle className="size-4 text-primary" aria-hidden="true" />
                  WhatsApp
                </a>
              ) : null}
              {store.email ? (
                <a
                  href={`mailto:${store.email}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-ink"
                >
                  <Mail className="size-4 text-primary" aria-hidden="true" />
                  {store.email}
                </a>
              ) : null}
              {store.website ? (
                <a
                  href={store.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-ink"
                >
                  <Globe className="size-4 text-primary" aria-hidden="true" />
                  Visit website
                </a>
              ) : null}
              {socials.map(([name, href]) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-semibold capitalize text-ink"
                >
                  {name}
                </a>
              ))}
            </div>
          </section>
        ) : null}

        {/* 7. Offers from this store */}
        <section>
          <h2 className="font-display text-2xl font-bold">Offers from {store.name}</h2>
          {offers.length === 0 ? (
            <p className="mt-3 text-muted">No current offers. Check back soon.</p>
          ) : (
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {offers.map((promotion) => (
                <li key={promotion.id}>
                  <PromotionCard promotion={promotion} now={now} />
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* 8. Location in the mall */}
        <section className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
          <h2 className="font-display text-2xl font-bold">Location in {mall.name}</h2>
          <div className="mt-4 grid gap-6 lg:grid-cols-2 lg:items-center">
            <div className="space-y-2 text-sm leading-6">
              <p className="flex items-center gap-2 text-base font-semibold text-ink">
                <MapPin className="size-5 text-primary" aria-hidden="true" />
                Unit {store.unit} · {store.floor} floor{store.zone ? ` · ${store.zone}` : ""}
              </p>
              {store.locationNote ? <p className="text-muted">{store.locationNote}</p> : null}
              <div className="pt-2">
                <a
                  href={mall.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center font-semibold text-primary"
                >
                  Get directions to the mall
                </a>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-line bg-white">
              <ImageWithFallback
                src={floorPlanPath}
                fallback="/floorplans/ground.svg"
                alt={`${store.floor} floor plan showing ${store.name}`}
                width={800}
                height={480}
                className="h-auto w-full"
              />
              {store.mapPosition ? (
                <span
                  style={{ left: `${store.mapPosition.x}%`, top: `${store.mapPosition.y}%` }}
                  aria-label={`${store.name} marker at Unit ${store.unit}`}
                  title={`Unit ${store.unit}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-primary px-2.5 py-1 text-xs font-bold text-white shadow-md"
                >
                  {store.unit}
                </span>
              ) : null}
            </div>
          </div>
        </section>

        {/* 9. Related stores */}
        {relatedCards.length > 0 ? (
          <section>
            <h2 className="font-display text-2xl font-bold">More in {category?.name ?? "this category"}</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedCards.map((item) => (
                <li key={item.id}>
                  <StoreCard store={item} mallName={mall.name} hoursFallback={hoursFallback} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* 10. Tenant link */}
        <p className="border-t border-line pt-6 text-sm text-muted">
          Own this store?{" "}
          <a
            href={whatsappLink(mall.whatsapp, storeUpdateWhatsappMessage(mall.name, store.name))}
            className="font-semibold text-primary underline underline-offset-4"
          >
            Request an update to your listing
          </a>
        </p>
      </Container>
    </>
  );
}

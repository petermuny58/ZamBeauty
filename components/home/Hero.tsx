import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import type { CataloguePhoto, MallInfo } from "@/types";
import Link from "next/link";

const promoTiles = [
  {
    title: "Deals",
    subtitle: "In-store value packs",
    href: "/#deals",
    image: "/catalogue/351c4a_ab3da874379e44269d99cf94939ec513~mv2.jpg",
  },
  {
    title: "New in",
    subtitle: "Fresh stock on shelves",
    href: "/#new-in",
    image: "/catalogue/351c4a_a7a47b7e528f427ca3de2fcbcb490131~mv2.jpg",
  },
  {
    title: "Shops to rent",
    subtitle: "Retail space available",
    href: "/#rent",
    image: "/catalogue/351c4a_339932f6733f4389b179cde9fd6f3678~mv2.jpg",
  },
  {
    title: "Visit us",
    subtitle: "Great North Rd, Chibombo",
    href: "/contact",
    image: "/catalogue/351c4a_4cb276302a484eb3b9c1d464dfd4a455~mv2.jpg",
  },
] as const;

export function Hero({
  mall,
  shopPhoto,
}: {
  mall: MallInfo;
  shopPhoto: CataloguePhoto;
}) {
  return (
    <section className="py-4 sm:py-6" aria-label="Featured promotions">
      <Container>
        <div className="grid gap-3 lg:grid-cols-4 lg:grid-rows-2">
          <div className="relative min-h-[21rem] overflow-hidden rounded-2xl border border-line bg-white lg:col-span-2 lg:row-span-2 lg:min-h-[26rem]">
            <ImageWithFallback
              src={shopPhoto.src}
              fallback="/placeholders/hero.svg"
              alt={shopPhoto.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent p-6 pt-16 text-white">
              <h1 className="max-w-lg font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {mall.tagline}
              </h1>
              <p className="mt-2 max-w-md text-sm leading-6 text-white/90 sm:text-base">
                {mall.shortAbout}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button href="/#deals">Shop deals</Button>
                <Button href="/contact" variant="ghost">
                  Plan your visit
                </Button>
              </div>
            </div>
          </div>

          {promoTiles.map((tile) => (
            <Link
              key={tile.title}
              href={tile.href}
              className="group relative min-h-[11rem] overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]"
            >
              <ImageWithFallback
                src={tile.image}
                fallback="/placeholders/promo.svg"
                alt={tile.title}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-4 pt-10 text-white">
                <p className="font-display text-lg font-bold leading-tight">{tile.title}</p>
                <p className="mt-0.5 text-xs text-white/85">{tile.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

import { StoreSearch } from "@/components/stores/StoreSearch";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { OpenStatus } from "@/components/ui/OpenStatus";
import type { StoreSearchItem } from "@/lib/search";
import type { CataloguePhoto, MallInfo } from "@/types";

export function Hero({
  mall,
  hoursFallback,
  shopPhoto,
  searchItems,
}: {
  mall: MallInfo;
  hoursFallback: string;
  shopPhoto: CataloguePhoto;
  searchItems: StoreSearchItem[];
}) {
  return (
    <section className="relative isolate min-h-[32rem] overflow-hidden bg-primary text-white">
      <ImageWithFallback
        src={shopPhoto.src}
        fallback="/placeholders/hero.svg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/75 via-primary/45 to-primary/10" />
      <Container className="relative flex min-h-[32rem] flex-col justify-end py-12 sm:py-16">
        <OpenStatus hours={mall.hours} fallback={hoursFallback} light />
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl">{mall.tagline}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-white/90">{mall.shortAbout}</p>
        <div className="mt-6 max-w-xl">
          <StoreSearch
            items={searchItems}
            variant="hero"
            placeholder="Find a shop, restaurant, service, or unit (e.g. A01)..."
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/contact">Plan your visit</Button>
          <Button href="/promotions" variant="ghost" className="border-white/40 bg-white/10 text-white hover:bg-white/20">
            See promotions
          </Button>
        </div>
      </Container>
    </section>
  );
}

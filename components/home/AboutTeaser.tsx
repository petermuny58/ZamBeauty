import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import type { CataloguePhoto, MallInfo } from "@/types";

export function AboutTeaser({
  mall,
  storeCount,
  shopPhoto,
}: {
  mall: MallInfo;
  storeCount: number;
  shopPhoto: CataloguePhoto;
}) {
  return (
    <section className="py-12 sm:py-16">
      <Container className="grid items-center gap-8 lg:grid-cols-2">
        <ImageWithFallback
          src={shopPhoto.src}
          fallback="/placeholders/store.svg"
          alt={shopPhoto.alt}
          width={800}
          height={600}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
        <div>
          <h2 className="font-display text-3xl font-bold">About us</h2>
          <p className="mt-4 text-base leading-7">{mall.shortAbout}</p>
          <ul className="mt-6 grid grid-cols-2 gap-3">
            <li className="rounded-2xl bg-white p-4">
              <p className="font-display text-2xl font-bold text-primary">{storeCount}</p>
              <p className="text-sm text-muted">Sample shop listings</p>
            </li>
            {mall.highlights?.map((item) => (
              <li key={item.label} className="rounded-2xl bg-white p-4">
                <p className="font-display text-2xl font-bold text-primary">{item.value}</p>
                <p className="text-sm text-muted">{item.label}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Button href="/about" variant="secondary">
              Learn more
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

import { ShelfPhotos } from "@/components/promotions/ShelfPhotos";
import { Section } from "@/components/ui/Section";
import type { CataloguePhoto } from "@/types";

export function GallerySection({ photos }: { photos: CataloguePhoto[] }) {
  return (
    <Section
      id="gallery"
      title="Inside the shop"
      subtitle="Curated shelf photos from ZamBeauty. Prices are printed on the tags in store."
      href="/promotions#shelves"
      actionLabel="View gallery"
    >
      <ShelfPhotos photos={photos} />
    </Section>
  );
}

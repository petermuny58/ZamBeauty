import { Section } from "@/components/ui/Section";
import type { CataloguePhoto } from "@/types";
import Image from "next/image";

export function ShelfPhotosRow({
  photos,
  totalCount,
}: {
  photos: CataloguePhoto[];
  totalCount: number;
}) {
  return (
    <Section
      title="On the shelves"
      subtitle="Photos from the shop. The price is printed on the tag in each picture."
      href="/promotions#shelves"
      actionLabel={`View all ${totalCount} photos`}
    >
      <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
        {photos.map((photo) => (
          <li
            key={photo.id}
            className="w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-card)] sm:w-[42%] lg:w-[24%]"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={900}
              height={1200}
              sizes="(min-width: 1024px) 24vw, 80vw"
              className="h-auto w-full"
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}

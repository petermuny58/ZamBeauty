import type { CataloguePhoto } from "@/types";
import Image from "next/image";

export function ShelfPhotos({ photos }: { photos: CataloguePhoto[] }) {
  const curated = photos.slice(0, 16);

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {curated.map((photo) => (
        <li
          key={photo.id}
          className="overflow-hidden rounded-xl border border-line bg-white shadow-[var(--shadow-card)]"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={800}
            height={600}
            loading="lazy"
            sizes="(min-width: 1024px) 24vw, (min-width: 640px) 24vw, 48vw"
            className="aspect-[4/3] w-full object-cover"
          />
        </li>
      ))}
    </ul>
  );
}

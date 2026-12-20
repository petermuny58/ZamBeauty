import type { CataloguePhoto } from "@/types";
import Image from "next/image";

export function ShelfPhotos({
  photos,
  priorityCount = 0,
}: {
  photos: CataloguePhoto[];
  priorityCount?: number;
}) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {photos.map((photo, index) => (
        <li key={photo.id} className="overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-card)]">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={900}
            height={1200}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="h-auto w-full"
            priority={index < priorityCount}
          />
        </li>
      ))}
    </ul>
  );
}

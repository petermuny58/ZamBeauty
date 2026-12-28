import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { dataset, isSanityConfigured, projectId } from "../env";

const builder = isSanityConfigured ? createImageUrlBuilder({ projectId, dataset }) : null;

export function sanityImageUrl(
  source: SanityImageSource,
  options: { width: number; quality?: number } = { width: 640, quality: 78 },
): string {
  if (!builder) return "";
  return builder
    .image(source)
    .width(options.width)
    .format("webp")
    .quality(options.quality ?? 78)
    .url();
}

import { getNewsPosts, getPublicStores } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/contact", "/stores", "/promotions", "/events", "/news"];
  const posts = getNewsPosts().map((post) => ({
    url: `${SITE_URL}/news/${post.slug}`,
    lastModified: post.publishedAt,
  }));
  const stores = getPublicStores().map((store) => ({
    url: `${SITE_URL}/stores/${store.slug}`,
    lastModified: store.updatedAt,
  }));

  return [
    ...paths.map((path) => ({
      url: `${SITE_URL}${path || "/"}`.replace(/\/$/, "") || SITE_URL,
      lastModified: "2026-12-10",
    })),
    ...stores,
    ...posts,
  ];
}

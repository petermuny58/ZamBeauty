import { cacheLife } from "next/cache";

/** Lusaka "now" for date-filtered pages. Refreshes about once an hour. */
export async function getSiteNow(): Promise<Date> {
  "use cache";
  cacheLife({ stale: 3600, revalidate: 3600, expire: 86400 });
  return new Date();
}

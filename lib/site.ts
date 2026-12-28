/** Build-time site URL (set SITE_URL in Cloudflare; defaults to placeholder). */
export const SITE_URL = (process.env.SITE_URL || "https://www.zambeauty.co.zm").replace(/\/+$/, "");

export const TIME_ZONE = "Africa/Lusaka";

export const SITE_NAME = "ZamBeauty One Stop Shop";

/** Hide fictional sample tenants, events, promotions, and sample news on public pages. */
export const SHOW_SAMPLE_DATA = false;

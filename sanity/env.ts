export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-01";
export const readToken = process.env.SANITY_API_READ_TOKEN || undefined;

/** True only when a Sanity project ID is configured in the environment. */
export const isSanityConfigured = projectId.trim().length > 0;

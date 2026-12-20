import type { MallEvent, NewsPost, PromotionType } from "@/types";

export const PROMOTION_TYPE_LABELS: Record<PromotionType, string> = {
  deal: "Deal",
  "weekend-special": "Weekend special",
  "product-launch": "Product launch",
  seasonal: "Seasonal",
  competition: "Competition",
};

export const EVENT_TYPE_LABELS: Record<MallEvent["type"], string> = {
  family: "Family",
  entertainment: "Entertainment",
  community: "Community",
  launch: "Launch",
  seasonal: "Seasonal",
  workshop: "Workshop",
};

export const NEWS_CATEGORY_LABELS: Record<NewsPost["category"], string> = {
  announcement: "Announcement",
  "new-store": "New store",
  community: "Community",
  promotion: "Promotion",
  press: "Press",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/stores", label: "Stores" },
  { href: "/promotions", label: "Promotions" },
  { href: "/events", label: "Events" },
  { href: "/news", label: "News" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

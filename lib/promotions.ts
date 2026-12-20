import { getZonedParts } from "@/lib/hours";
import type { Promotion } from "@/types";

export function isPromotionActive(promotion: Promotion, now: Date): boolean {
  const time = now.getTime();
  const starts = new Date(promotion.validFrom).getTime();
  const ends = new Date(promotion.validTo).getTime();
  if (time < starts || time > ends) return false;
  if (promotion.recurring && promotion.recurring.days.length > 0) {
    return promotion.recurring.days.includes(getZonedParts(now).day);
  }
  return true;
}

export function isPromotionUpcoming(promotion: Promotion, now: Date): boolean {
  return now.getTime() < new Date(promotion.validFrom).getTime();
}

/** Calendar days from today in Lusaka until `iso`. Negative when the date has passed. */
export function daysLeft(iso: string, now: Date): number {
  const today = getZonedParts(now).date;
  const end = getZonedParts(new Date(iso)).date;
  const ms = Date.parse(`${end}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`);
  return Math.round(ms / 86_400_000);
}

export function sortPromotions(promotions: Promotion[]): Promotion[] {
  return [...promotions].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return new Date(a.validTo).getTime() - new Date(b.validTo).getTime();
  });
}

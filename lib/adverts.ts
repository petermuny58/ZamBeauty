import { dayOfYear } from "@/lib/hours";
import type { AdPlacement, Advert } from "@/types";

const TIER_RANK: Record<Advert["tier"], number> = {
  platinum: 0,
  gold: 1,
  silver: 2,
};

function rotationKey(id: string, day: number): number {
  let hash = day;
  for (let index = 0; index < id.length; index += 1) {
    hash = (hash * 31 + id.charCodeAt(index)) % 10007;
  }
  return hash;
}

/** Active adverts for a placement, ordered by tier, priority, then a stable daily rotation. */
export function getActiveAdverts(
  adverts: Advert[],
  placement: AdPlacement,
  now: Date,
): Advert[] {
  const day = dayOfYear(now);
  return adverts
    .filter((advert) => {
      if (!advert.active || advert.placement !== placement) return false;
      const starts = new Date(advert.startsAt).getTime();
      const ends = new Date(advert.endsAt).getTime();
      const time = now.getTime();
      return time >= starts && time <= ends;
    })
    .sort((a, b) => {
      const tier = TIER_RANK[a.tier] - TIER_RANK[b.tier];
      if (tier !== 0) return tier;
      if (a.priority !== b.priority) return b.priority - a.priority;
      return rotationKey(a.id, day) - rotationKey(b.id, day);
    });
}

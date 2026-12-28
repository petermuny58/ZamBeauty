"use client";

import { useSyncExternalStore, type ReactNode } from "react";

function subscribe(onStoreChange: () => void) {
  const id = window.setInterval(onStoreChange, 60_000);
  return () => window.clearInterval(id);
}

/**
 * Hides time-limited items (promotions, events, adverts) on the client once expired,
 * keeping static builds accurate between rebuilds without hydration mismatches.
 */
export function HideWhenExpired({
  startsAt,
  expiresAt,
  children,
}: {
  startsAt?: string;
  expiresAt: string;
  children: ReactNode;
}) {
  const hidden = useSyncExternalStore(
    subscribe,
    () => {
      const now = Date.now();
      if (startsAt && now < new Date(startsAt).getTime()) return true;
      return now > new Date(expiresAt).getTime();
    },
    () => false,
  );

  if (hidden) return null;
  return <>{children}</>;
}

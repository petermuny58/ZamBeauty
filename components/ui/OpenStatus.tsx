"use client";

import { getOpenStatus } from "@/lib/hours";
import { cn } from "@/lib/utils";
import type { OpeningHours } from "@/types";
import { Clock } from "lucide-react";
import { useSyncExternalStore } from "react";

function subscribe(onStoreChange: () => void) {
  const id = window.setInterval(onStoreChange, 60_000);
  return () => window.clearInterval(id);
}

export function OpenStatus({
  hours,
  fallback,
  light = false,
}: {
  hours: OpeningHours;
  fallback: string;
  light?: boolean;
}) {
  const label = useSyncExternalStore(
    subscribe,
    () => getOpenStatus(hours, new Date()).label,
    () => fallback,
  );
  const isOpen = label.startsWith("Open");

  return (
    <span
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold",
        light ? "bg-white/15 text-white" : "bg-white text-ink",
      )}
    >
      <Clock className="size-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
      <span className="sr-only">{isOpen ? "The shop is open." : "The shop is closed."}</span>
    </span>
  );
}

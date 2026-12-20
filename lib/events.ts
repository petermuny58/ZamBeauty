import type { MallEvent } from "@/types";

export function isEventCurrentOrUpcoming(event: MallEvent, now: Date): boolean {
  return new Date(event.endsAt).getTime() >= now.getTime();
}

export function getUpcomingEvents(events: MallEvent[], now: Date): MallEvent[] {
  return events
    .filter((event) => isEventCurrentOrUpcoming(event, now))
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
}

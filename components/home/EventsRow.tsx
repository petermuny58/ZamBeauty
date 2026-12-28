import { EventCard } from "@/components/events/EventCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { HideWhenExpired } from "@/components/ui/HideWhenExpired";
import { Section } from "@/components/ui/Section";
import type { MallEvent } from "@/types";

export function EventsRow({ events }: { events: MallEvent[] }) {
  return (
    <Section title="Upcoming events" subtitle="Sample dates so you can see how programmes will be listed." href="/events">
      {events.length === 0 ? (
        <EmptyState title="No upcoming events">When something is planned, it will show here.</EmptyState>
      ) : (
        <ul className="grid gap-4 lg:grid-cols-3">
          {events.slice(0, 3).map((event) => (
            <HideWhenExpired key={event.id} expiresAt={event.endsAt}>
              <li>
                <EventCard event={event} />
              </li>
            </HideWhenExpired>
          ))}
        </ul>
      )}
    </Section>
  );
}

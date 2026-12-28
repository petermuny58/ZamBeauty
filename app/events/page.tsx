import { EventCard } from "@/components/events/EventCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { HideWhenExpired } from "@/components/ui/HideWhenExpired";
import { JsonLd } from "@/components/ui/JsonLd";
import { getMall, getPublicEvents } from "@/lib/data";
import { formatMonth } from "@/lib/format";
import { getSiteNow } from "@/lib/now";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata = pageMetadata(
  "Events",
  "Upcoming sample events at ZamBeauty One Stop Shop, grouped by month.",
  "/events",
);

export default async function EventsPage() {
  const now = await getSiteNow();
  const events = getPublicEvents(now);
  const mall = getMall();
  const groups: { month: string; events: typeof events }[] = [];

  for (const event of events) {
    const month = formatMonth(event.startsAt);
    const group = groups.find((item) => item.month === month);
    if (group) group.events.push(event);
    else groups.push({ month, events: [event] });
  }

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: events.map((event, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Event",
              name: event.title,
              description: event.summary,
              startDate: event.startsAt,
              endDate: event.endsAt,
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              eventStatus: "https://schema.org/EventScheduled",
              location: {
                "@type": "Place",
                name: event.location,
                address: mall.address.line1,
              },
              offers: {
                "@type": "Offer",
                price: event.free ? 0 : event.price,
                priceCurrency: "ZMW",
                url: `${SITE_URL}/events`,
              },
            },
          })),
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Events" }]} />
      <Container className="pb-16">
        <h1 className="font-display text-4xl font-bold">Events</h1>
        <p className="mt-3 max-w-2xl text-muted">Upcoming programmes at {mall.name}.</p>
        {groups.length === 0 ? (
          <div className="mt-8">
            <EmptyState title="No upcoming events">When a programme is planned, it will be listed here by month.</EmptyState>
          </div>
        ) : (
          groups.map((group) => (
            <section key={group.month} className="mt-10">
              <h2 className="font-display text-2xl font-bold">{group.month}</h2>
              <ul className="mt-4 grid gap-4">
                {group.events.map((event) => (
                  <HideWhenExpired key={event.id} expiresAt={event.endsAt}>
                    <li>
                      <EventCard event={event} />
                    </li>
                  </HideWhenExpired>
                ))}
              </ul>
            </section>
          ))
        )}
      </Container>
    </>
  );
}

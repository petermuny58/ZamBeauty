import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatDate, formatEventWhen, formatPrice } from "@/lib/format";
import { EVENT_TYPE_LABELS } from "@/lib/labels";
import { TIME_ZONE } from "@/lib/site";
import type { MallEvent } from "@/types";

export function EventCard({ event }: { event: MallEvent }) {
  const day = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, day: "numeric" }).format(new Date(event.startsAt));
  const month = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, month: "short" }).format(new Date(event.startsAt));

  return (
    <Card className="flex h-full gap-4 p-4">
      <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-ink text-white">
        <span className="text-xs font-semibold uppercase">{month}</span>
        <span className="font-display text-2xl font-bold leading-none">{day}</span>
      </div>
      <div className="min-w-0">
        <p className="text-xs font-bold tracking-wide text-muted uppercase">{EVENT_TYPE_LABELS[event.type]}</p>
        <h3 className="font-display text-lg font-bold">{event.title}</h3>
        <p className="text-sm text-muted">{formatEventWhen(event.startsAt, event.endsAt)}</p>
        <p className="text-sm">{event.location}</p>
        <p className="mt-2 text-sm leading-6">{event.summary}</p>
        <div className="mt-3">
          <Badge className={event.free ? "border border-line bg-paper text-ink" : "bg-accent text-ink"}>
            {event.free ? "Free" : formatPrice(event.price ?? 0)}
          </Badge>
        </div>
        <p className="sr-only">Starts {formatDate(event.startsAt)}</p>
      </div>
    </Card>
  );
}

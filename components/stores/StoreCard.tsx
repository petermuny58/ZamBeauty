import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { whatsappLink } from "@/lib/format";
import { storeWhatsappMessage } from "@/lib/messages";
import type { OpeningHours, Store } from "@/types";
import { MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

export type StoreCardData = {
  id: string;
  slug: string;
  name: string;
  categoryName: string;
  shortDescription: string;
  unit: string;
  floor: string;
  coverImage: string;
  phone?: string;
  whatsapp?: string;
  hours: OpeningHours;
  isNew?: boolean;
  status: Store["status"];
  hasOffer?: boolean;
};

const statusLabel = {
  open: null,
  "coming-soon": "Coming soon",
  "temporarily-closed": "Temporarily closed",
} as const;

export function StoreCard({
  store,
  mallName,
  hoursFallback,
}: {
  store: StoreCardData;
  mallName: string;
  hoursFallback: string;
}) {
  const status = statusLabel[store.status];

  return (
    <Card className="flex h-full flex-col">
      <Link href={`/stores/${store.slug}`} className="flex flex-1 flex-col">
        <ImageWithFallback
          src={store.coverImage}
          fallback="/placeholders/store.svg"
          alt={`${store.name} shop front`}
          width={800}
          height={600}
          sizes="(min-width: 1024px) 25vw, 80vw"
          className="aspect-[4/3] w-full object-cover"
        />
        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex flex-wrap items-center gap-2">
            {store.isNew ? <Badge className="bg-accent text-ink">New</Badge> : null}
            {store.hasOffer ? <Badge>Offer</Badge> : null}
            {status ? <Badge className="bg-ink">{status}</Badge> : null}
          </div>
          <h3 className="font-display text-lg font-bold text-ink">{store.name}</h3>
          <p className="text-sm text-muted">{store.categoryName}</p>
          <p className="text-sm leading-6 text-ink">{store.shortDescription}</p>
          <p className="mt-auto pt-2 text-sm font-semibold text-primary">
            Unit {store.unit} · {store.floor} floor
          </p>
          {store.status === "open" ? (
            <div className="pt-1">
              <OpenStatus hours={store.hours} fallback={hoursFallback} />
            </div>
          ) : null}
        </div>
      </Link>
      {store.phone || store.whatsapp ? (
        <div className="flex flex-wrap gap-2 border-t border-line px-4 py-2">
          {store.phone ? (
            <a
              href={`tel:${store.phone}`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-xs font-semibold text-primary hover:bg-primary/5"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              Call
            </a>
          ) : null}
          {store.whatsapp ? (
            <a
              href={whatsappLink(store.whatsapp, storeWhatsappMessage(mallName, store.name))}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-xs font-semibold text-primary hover:bg-primary/5"
            >
              <MessageCircle className="size-3.5" aria-hidden="true" />
              WhatsApp
            </a>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}

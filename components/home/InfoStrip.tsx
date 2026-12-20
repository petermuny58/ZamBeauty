import { Container } from "@/components/ui/Container";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { formatAddress, formatZambianPhone, whatsappLink } from "@/lib/format";
import { visitWhatsappMessage } from "@/lib/messages";
import type { MallInfo } from "@/types";
import { MapPin, MessageCircle, Phone } from "lucide-react";

export function InfoStrip({ mall, hoursFallback }: { mall: MallInfo; hoursFallback: string }) {
  return (
    <section className="border-b border-line bg-white" aria-label="Visit details">
      <Container className="grid gap-4 py-6 md:grid-cols-3">
        <div className="rounded-2xl border border-line bg-paper p-4">
          <h2 className="font-display text-lg font-bold">Today&apos;s hours</h2>
          <div className="mt-3">
            <OpenStatus hours={mall.hours} fallback={hoursFallback} />
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-paper p-4">
          <h2 className="font-display text-lg font-bold">Find us</h2>
          <p className="mt-2 flex gap-2 text-sm leading-6">
            <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
            {formatAddress(mall.address)}
          </p>
          <a href={mall.mapsUrl} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-secondary">
            Get directions
          </a>
        </div>
        <div className="rounded-2xl border border-line bg-paper p-4">
          <h2 className="font-display text-lg font-bold">Contact</h2>
          <div className="mt-2 flex flex-col">
            <a href={`tel:${mall.phone}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
              <Phone className="size-4" aria-hidden="true" />
              {formatZambianPhone(mall.phone)}
            </a>
            <a
              href={whatsappLink(mall.whatsapp, visitWhatsappMessage(mall.name))}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

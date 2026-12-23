import { Container } from "@/components/ui/Container";
import { formatAddress, formatZambianPhone, whatsappLink } from "@/lib/format";
import { visitWhatsappMessage } from "@/lib/messages";
import type { MallInfo } from "@/types";
import { MapPin, MessageCircle, Phone } from "lucide-react";

export function InfoStrip({ mall }: { mall: MallInfo }) {
  return (
    <section className="border-y border-line bg-white" aria-label="Visit details">
      <Container className="grid gap-4 py-5 md:grid-cols-3">
        <div className="rounded-xl border border-line bg-paper p-4">
          <h2 className="font-display text-base font-bold">Find us</h2>
          <p className="mt-1.5 flex gap-2 text-sm leading-6 text-muted">
            <MapPin className="mt-1 size-4 shrink-0 text-ink" aria-hidden="true" />
            {formatAddress(mall.address)}
          </p>
          <a href={mall.mapsUrl} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-ink underline underline-offset-4">
            Get directions
          </a>
        </div>
        <div className="rounded-xl border border-line bg-paper p-4">
          <h2 className="font-display text-base font-bold">Call the shop</h2>
          <a href={`tel:${mall.phone}`} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink">
            <Phone className="size-4" aria-hidden="true" />
            {formatZambianPhone(mall.phone)}
          </a>
          <p className="text-xs text-muted">Ask about stock, prices, or directions.</p>
        </div>
        <div className="rounded-xl border border-line bg-paper p-4">
          <h2 className="font-display text-base font-bold">Chat on WhatsApp</h2>
          <a
            href={whatsappLink(mall.whatsapp, visitWhatsappMessage(mall.name))}
            className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink underline underline-offset-4"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Message ZamBeauty
          </a>
          <p className="text-xs text-muted">Quick replies during opening hours.</p>
        </div>
      </Container>
    </section>
  );
}

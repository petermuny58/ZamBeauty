import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { whatsappLink } from "@/lib/format";
import { rentWhatsappMessage } from "@/lib/messages";
import type { MallInfo } from "@/types";
import { MessageCircle } from "lucide-react";

export function ShopsForRent({ mall }: { mall: MallInfo }) {
  return (
    <section id="rent" className="scroll-mt-24 py-10 sm:py-12">
      <Container>
        <div className="grid gap-6 overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] lg:grid-cols-2 lg:items-center">
          <div className="grid grid-cols-2 gap-3">
            <ImageWithFallback
              src="/catalogue/351c4a_339932f6733f4389b179cde9fd6f3678~mv2.jpg"
              fallback="/placeholders/store.svg"
              alt="Shop space inside ZamBeauty One Stop Shop on Great North Road"
              width={600}
              height={450}
              sizes="(min-width: 1024px) 24vw, 48vw"
              className="aspect-[4/3] w-full rounded-xl border border-line object-cover"
            />
            <ImageWithFallback
              src="/placeholders/store.svg"
              fallback="/placeholders/store.svg"
              alt="Empty retail unit placeholder for shops to rent at ZamBeauty"
              width={600}
              height={450}
              sizes="(min-width: 1024px) 24vw, 48vw"
              className="aspect-[4/3] w-full rounded-xl border border-line object-cover"
            />
          </div>
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Shops for rent</h2>
            <p className="text-sm leading-6 text-muted">
              Space is available for retail shops and local services along Great North Road in Chibombo.
            </p>
            <ul className="space-y-1.5 text-sm text-ink">
              <li>
                <span className="font-semibold">Unit sizes:</span> TODO: confirm available square metres
              </li>
              <li>
                <span className="font-semibold">Monthly rent:</span> TODO: confirm rates in ZMW
              </li>
              <li>
                <span className="font-semibold">Introductory terms:</span> TODO: confirm any free-rent period
              </li>
            </ul>
            <div className="pt-1">
              <Button href={whatsappLink(mall.whatsapp, rentWhatsappMessage(mall.name))}>
                <MessageCircle className="size-4" aria-hidden="true" />
                Enquire on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { formatPrice, whatsappLink } from "@/lib/format";
import { productWhatsappMessage } from "@/lib/messages";
import type { Product } from "@/types";
import { MessageCircle } from "lucide-react";

export function ProductCard({
  product,
  mallName,
  whatsapp,
}: {
  product: Product;
  mallName: string;
  whatsapp: string;
}) {
  const priceLabel = formatPrice(product.price);
  const href = whatsappLink(whatsapp, productWhatsappMessage(mallName, product.name, priceLabel));

  return (
    <Card id={`product-${product.slug}`} className="flex h-full flex-col">
      <div className="relative bg-white">
        <ImageWithFallback
          src={product.image}
          fallback="/placeholders/promo.svg"
          alt={product.name}
          width={600}
          height={600}
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 36vw, 66vw"
          className="aspect-square w-full object-cover"
        />
        {product.badge ? (
          <div className="absolute top-2.5 left-2.5">
            <Badge>{product.badge}</Badge>
          </div>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3.5">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="inline-block rounded bg-accent px-2 py-0.5 font-display text-lg font-extrabold text-ink">
            {priceLabel}
          </span>
          {product.wasPrice ? (
            <span className="text-xs font-medium text-muted line-through">
              {formatPrice(product.wasPrice)}
            </span>
          ) : null}
        </div>
        <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-ink">{product.name}</h3>
        <p className="text-xs text-muted">{product.inStock ? "In stock in store" : "Ask for availability"}</p>
        <div className="mt-auto pt-2">
          <Button href={href} className="w-full px-3 text-xs">
            <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
            Ask on WhatsApp
          </Button>
        </div>
      </div>
    </Card>
  );
}

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { getCampaign, getMall, getStoreName } from "@/lib/data";
import { formatDate, formatPrice, whatsappLink } from "@/lib/format";
import { PROMOTION_TYPE_LABELS } from "@/lib/labels";
import { promotionWhatsappMessage } from "@/lib/messages";
import { daysLeft } from "@/lib/promotions";
import type { Promotion } from "@/types";

export function PromotionCard({ promotion, now }: { promotion: Promotion; now: Date }) {
  const storeName = getStoreName(promotion.storeSlug);
  const campaign = promotion.campaignSlug ? getCampaign(promotion.campaignSlug) : undefined;
  const left = daysLeft(promotion.validTo, now);
  const cta = promotion.cta;
  const href = !cta
    ? undefined
    : cta.type === "whatsapp"
      ? whatsappLink(cta.value, promotionWhatsappMessage(getMall().name, promotion.title))
      : cta.type === "call"
        ? `tel:${cta.value}`
        : cta.value;

  return (
    <Card className="flex h-full flex-col">
      <div className="relative">
        <ImageWithFallback
          src={promotion.image}
          fallback="/placeholders/promo.svg"
          alt=""
          width={800}
          height={800}
          sizes="(min-width: 1024px) 33vw, 80vw"
          className="aspect-square w-full object-cover"
        />
        {promotion.badge ? (
          <div className="absolute top-3 left-3">
            <Badge className="bg-accent px-4 py-2 text-base text-ink">{promotion.badge}</Badge>
          </div>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-bold tracking-wide text-secondary uppercase">
          {PROMOTION_TYPE_LABELS[promotion.type]}
        </p>
        <h3 className="font-display text-xl font-bold">{promotion.title}</h3>
        <p className="text-sm font-semibold text-primary">{storeName}</p>
        <p className="text-sm leading-6">{promotion.summary}</p>
        {promotion.price ? (
          <p className="text-lg font-bold">
            {promotion.price.was ? (
              <span className="mr-2 text-sm font-medium text-muted line-through">
                {formatPrice(promotion.price.was)}
              </span>
            ) : null}
            {formatPrice(promotion.price.now)}
            {promotion.price.unit ? <span className="text-sm font-medium text-muted"> / {promotion.price.unit}</span> : null}
          </p>
        ) : null}
        <p className="text-sm">Valid until {formatDate(promotion.validTo)}</p>
        {left >= 0 && left <= 3 ? (
          <p className="text-sm font-semibold text-secondary">
            {left === 0 ? "Ends today" : `${left} day${left === 1 ? "" : "s"} left`}
          </p>
        ) : null}
        {campaign ? <p className="text-sm text-muted">Part of {campaign.name}</p> : null}
        {promotion.terms.length > 0 ? (
          <ul className="list-disc pl-5 text-sm text-muted">
            {promotion.terms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        ) : null}
        {promotion.competition ? (
          <div className="text-sm">
            <p className="font-semibold">Prize: {promotion.competition.prize}</p>
            <p>Closes {formatDate(promotion.competition.closesAt)}</p>
          </div>
        ) : null}
        {href && cta ? (
          <a href={href} className="mt-auto inline-flex min-h-11 items-center text-sm font-semibold text-secondary">
            {cta.label}
          </a>
        ) : null}
      </div>
    </Card>
  );
}

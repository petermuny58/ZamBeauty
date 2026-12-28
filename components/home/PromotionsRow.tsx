import { PromotionCard } from "@/components/promotions/PromotionCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { HideWhenExpired } from "@/components/ui/HideWhenExpired";
import { SampleNote } from "@/components/ui/SampleNote";
import { Section } from "@/components/ui/Section";
import type { Promotion } from "@/types";

export function PromotionsRow({
  promotions,
  now,
}: {
  promotions: Promotion[];
  now: Date;
}) {
  return (
    <Section
      title="Current promotions"
      subtitle="Sample deals and specials from across the shops."
      href="/promotions"
      actionLabel="View all promotions"
    >
      <div className="mb-4">
        <SampleNote />
      </div>
      {promotions.length === 0 ? (
        <EmptyState title="No active promotions">
          Check back soon for new deals and seasonal specials.
        </EmptyState>
      ) : (
        <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible">
          {promotions.slice(0, 6).map((promotion) => (
            <HideWhenExpired key={promotion.id} startsAt={promotion.validFrom} expiresAt={promotion.validTo}>
              <li className="w-[82%] shrink-0 snap-start sm:w-[48%] lg:w-auto">
                <PromotionCard promotion={promotion} now={now} />
              </li>
            </HideWhenExpired>
          ))}
        </ul>
      )}
    </Section>
  );
}

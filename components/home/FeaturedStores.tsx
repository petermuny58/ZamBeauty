import { StoreCard, type StoreCardData } from "@/components/stores/StoreCard";
import { SampleNote } from "@/components/ui/SampleNote";
import { Section } from "@/components/ui/Section";

export function FeaturedStores({
  stores,
  mallName,
  hoursFallback,
}: {
  stores: StoreCardData[];
  mallName: string;
  hoursFallback: string;
}) {
  return (
    <Section
      title="Featured shops"
      subtitle="A sample of how shops appear in the directory."
      href="/stores"
      actionLabel="View all stores"
    >
      <div className="mb-4">
        <SampleNote />
      </div>
      <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {stores.map((store) => (
          <li key={store.id} className="w-[80%] shrink-0 snap-start sm:w-[46%] lg:w-auto">
            <StoreCard store={store} mallName={mallName} hoursFallback={hoursFallback} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

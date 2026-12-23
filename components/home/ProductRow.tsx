import { ProductCard } from "@/components/products/ProductCard";
import { Section } from "@/components/ui/Section";
import type { Product } from "@/types";

export function ProductRow({
  id,
  title,
  subtitle,
  products,
  mallName,
  whatsapp,
  href = "/promotions",
  actionLabel = "View all",
}: {
  id?: string;
  title: string;
  subtitle?: string;
  products: Product[];
  mallName: string;
  whatsapp: string;
  href?: string;
  actionLabel?: string;
}) {
  if (products.length === 0) return null;

  return (
    <Section id={id} title={title} subtitle={subtitle} href={href} actionLabel={actionLabel}>
      <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
        {products.map((product) => (
          <li
            key={product.id}
            className="w-[66%] shrink-0 snap-start sm:w-[36%] md:w-[28%] lg:w-[21%]"
          >
            <ProductCard product={product} mallName={mallName} whatsapp={whatsapp} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

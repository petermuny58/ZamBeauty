import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { Container } from "@/components/ui/Container";
import { getMall, getStores } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

const mall = getMall();

export const metadata = pageMetadata(
  "About",
  mall.about[0],
  "/about",
);

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "About" }]} />
      <Container className="pb-16">
        <h1 className="font-display text-4xl font-bold">About {mall.name}</h1>
        <div className="mt-6 max-w-3xl space-y-4 text-base leading-7">
          {mall.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <h2 className="mt-10 font-display text-2xl font-bold">Vision</h2>
        <p className="mt-3 max-w-3xl leading-7">{mall.vision}</p>
        <h2 className="mt-10 font-display text-2xl font-bold">At a glance</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          <li className="rounded-2xl bg-white p-4">
            <p className="font-display text-3xl font-bold text-primary">{getStores().length}</p>
            <p className="text-sm text-muted">Sample shop listings</p>
          </li>
          {mall.highlights?.map((item) => (
            <li key={item.label} className="rounded-2xl bg-white p-4">
              <p className="font-display text-3xl font-bold text-primary">{item.value}</p>
              <p className="text-sm text-muted">{item.label}</p>
            </li>
          ))}
        </ul>
        <h2 className="mt-10 font-display text-2xl font-bold">What you will find</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {mall.facilities.map((facility) => (
            <li key={facility.label} className="rounded-2xl bg-white p-4">
              <CategoryIcon name={facility.icon} className="size-6 text-primary" />
              <h3 className="mt-3 font-display font-bold">{facility.label}</h3>
              {facility.description ? <p className="mt-1 text-sm text-muted">{facility.description}</p> : null}
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}

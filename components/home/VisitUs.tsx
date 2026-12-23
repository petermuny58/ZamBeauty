import { HoursTable } from "@/components/hours/HoursTable";
import { ClickToLoadMap } from "@/components/map/ClickToLoadMap";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { Container } from "@/components/ui/Container";
import { formatAddress } from "@/lib/format";
import type { MallInfo } from "@/types";

export function VisitUs({ mall, now }: { mall: MallInfo; now: Date }) {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <h2 className="font-display text-3xl font-bold">Visit us</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-card)]">
            <HoursTable hours={mall.hours} now={now} showExceptions />
            <p className="mt-4 text-sm leading-6">{formatAddress(mall.address)}</p>
            <a href={mall.mapsUrl} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-ink underline underline-offset-4">
              Get directions
            </a>
          </div>
          <div>
            <ul className="mb-4 grid grid-cols-2 gap-3">
              {mall.facilities.map((facility) => (
                <li key={facility.label} className="rounded-2xl border border-line bg-white p-3 text-sm">
                  <CategoryIcon name={facility.icon} className="size-5 text-ink" />
                  <p className="mt-2 font-semibold">{facility.label}</p>
                </li>
              ))}
            </ul>
            <ClickToLoadMap lat={mall.geo.lat} lng={mall.geo.lng} title={`Map of ${mall.name}`} />
          </div>
        </div>
      </Container>
    </section>
  );
}

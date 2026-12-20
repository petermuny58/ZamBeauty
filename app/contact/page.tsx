import { ContactForm } from "@/components/contact/ContactForm";
import { HoursTable } from "@/components/hours/HoursTable";
import { ClickToLoadMap } from "@/components/map/ClickToLoadMap";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { getMall } from "@/lib/data";
import { formatAddress, formatZambianPhone, whatsappLink } from "@/lib/format";
import { visitWhatsappMessage } from "@/lib/messages";
import { getSiteNow } from "@/lib/now";
import { pageMetadata } from "@/lib/seo";

const mall = getMall();

export const metadata = pageMetadata(
  "Contact",
  `Visit ${mall.name} on ${formatAddress(mall.address)}, or call ${formatZambianPhone(mall.phone)}.`,
  "/contact",
);

export default async function ContactPage() {
  const now = await getSiteNow();
  const emailReady = !mall.email.startsWith("TODO:");

  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Contact" }]} />
      <Container className="pb-16">
        <h1 className="font-display text-4xl font-bold">Plan your visit</h1>
        <p className="mt-3 max-w-2xl text-muted">Come and check us out in person. We are here for you.</p>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-4 shadow-[var(--shadow-card)]">
              <h2 className="font-display text-xl font-bold">Address</h2>
              <p className="mt-2">{formatAddress(mall.address)}</p>
              <a href={mall.mapsUrl} className="mt-2 inline-flex min-h-11 items-center font-semibold text-secondary">
                Get directions
              </a>
              <div className="mt-4">
                <ClickToLoadMap lat={mall.geo.lat} lng={mall.geo.lng} title={`Map of ${mall.name}`} />
              </div>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-[var(--shadow-card)]">
              <h2 className="font-display text-xl font-bold">Hours</h2>
              <div className="mt-3">
                <HoursTable hours={mall.hours} now={now} showExceptions />
              </div>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-[var(--shadow-card)]">
              <h2 className="font-display text-xl font-bold">Talk to us</h2>
              <a href={`tel:${mall.phone}`} className="mt-2 inline-flex min-h-11 items-center font-semibold">
                {formatZambianPhone(mall.phone)}
              </a>
              <a
                href={whatsappLink(mall.whatsapp, visitWhatsappMessage(mall.name))}
                className="inline-flex min-h-11 items-center font-semibold text-secondary"
              >
                WhatsApp
              </a>
              {emailReady ? (
                <a href={`mailto:${mall.email}`} className="inline-flex min-h-11 items-center">
                  {mall.email}
                </a>
              ) : (
                <p className="text-sm text-muted">{mall.email}. An email link will be added when the address is confirmed.</p>
              )}
            </div>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold">Send a message</h2>
            <div className="mt-4">
              <ContactForm mallName={mall.name} whatsapp={mall.whatsapp} />
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}

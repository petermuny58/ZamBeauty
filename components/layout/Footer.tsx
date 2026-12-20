import { HoursTable } from "@/components/hours/HoursTable";
import { formatAddress, formatZambianPhone, whatsappLink } from "@/lib/format";
import { NAV_LINKS } from "@/lib/labels";
import { visitWhatsappMessage } from "@/lib/messages";
import type { MallInfo } from "@/types";
import { MessageCircle } from "lucide-react";
import Link from "next/link";

export function Footer({ mall, now }: { mall: MallInfo; now: Date }) {
  const year = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lusaka", year: "numeric" }).format(now);
  const socials = Object.entries(mall.social).filter((entry): entry is [string, string] => Boolean(entry[1]));

  return (
    <footer className="mt-auto border-t border-line bg-primary text-white">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-display text-xl font-bold">{mall.name}</p>
          <p className="mt-3 text-sm leading-6 text-white/85">{mall.shortAbout}</p>
        </div>
        <div>
          <p className="font-semibold">Quick links</p>
          <ul className="mt-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center text-sm text-white/90">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold">Contact</p>
          <p className="mt-3 text-sm leading-6 text-white/90">{formatAddress(mall.address)}</p>
          <a href={`tel:${mall.phone}`} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold">
            {formatZambianPhone(mall.phone)}
          </a>
          <a
            href={whatsappLink(mall.whatsapp, visitWhatsappMessage(mall.name))}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp
          </a>
          {mall.email.startsWith("TODO:") ? (
            <p className="text-sm text-white/80">{mall.email}</p>
          ) : (
            <a href={`mailto:${mall.email}`} className="inline-flex min-h-11 items-center text-sm">
              {mall.email}
            </a>
          )}
        </div>
        <div>
          <p className="font-semibold">Hours</p>
          <div className="mt-3 text-white [&_tr]:border-white/15">
            <HoursTable hours={mall.hours} now={now} inverted />
          </div>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm sm:px-6 lg:px-8">
          <p>
            © {year} {mall.name}
          </p>
          <div className="flex flex-wrap gap-3">
            {socials.length === 0 ? <p className="text-white/80">Social pages: TODO: not published</p> : null}
            {socials.map(([name, href]) => (
              <a key={name} href={href} className="inline-flex min-h-11 items-center capitalize">
                {name}
              </a>
            ))}
            <a href="#top" className="inline-flex min-h-11 items-center font-semibold">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

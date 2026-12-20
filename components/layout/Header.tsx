import { MobileNav } from "@/components/layout/MobileNav";
import { StoreSearch } from "@/components/stores/StoreSearch";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { getLogoPhoto } from "@/lib/data";
import { formatZambianPhone, whatsappLink } from "@/lib/format";
import { NAV_LINKS } from "@/lib/labels";
import { visitWhatsappMessage } from "@/lib/messages";
import type { StoreSearchItem } from "@/lib/search";
import type { MallInfo } from "@/types";
import { MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Header({
  mall,
  hoursFallback,
  searchItems,
}: {
  mall: MallInfo;
  hoursFallback: string;
  searchItems: StoreSearchItem[];
}) {
  const logo = getLogoPhoto();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="hidden bg-primary text-white lg:block">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-6 py-2 text-sm lg:px-8">
          <OpenStatus hours={mall.hours} fallback={hoursFallback} light />
          <div className="flex items-center gap-4">
            <a href={`tel:${mall.phone}`} className="inline-flex min-h-11 items-center gap-2 font-semibold">
              <Phone className="size-4" aria-hidden="true" />
              {formatZambianPhone(mall.phone)}
            </a>
            <a
              href={whatsappLink(mall.whatsapp, visitWhatsappMessage(mall.name))}
              className="inline-flex min-h-11 items-center gap-2 font-semibold"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-8">
        <Link href="/" className="inline-flex min-h-11 shrink-0 items-center">
          <Image src={logo.src} alt={logo.alt} width={168} height={96} priority className="h-14 w-auto sm:h-16" />
        </Link>
        <div className="order-3 w-full lg:order-none lg:max-w-xs xl:max-w-sm">
          <StoreSearch items={searchItems} placeholder="Search stores or unit…" />
        </div>
        <nav aria-label="Main" className="hidden shrink-0 items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-ink hover:bg-primary/5"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}

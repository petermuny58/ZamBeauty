import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { getActiveOfferStoreSlugs, getCategories, getMall, getStores } from "@/lib/data";
import { todayScheduleLabel } from "@/lib/hours";
import { visitWhatsappMessage } from "@/lib/messages";
import { getSiteNow } from "@/lib/now";
import { buildStoreSearchItems } from "@/lib/search";
import { SITE_URL } from "@/lib/site";
import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mall = getMall();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: mall.name,
    template: `%s · ${mall.name}`,
  },
  description: mall.shortAbout,
  openGraph: {
    type: "website",
    siteName: mall.name,
    title: mall.name,
    description: mall.shortAbout,
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const now = await getSiteNow();
  const hoursFallback = todayScheduleLabel(mall.hours, now);
  const searchItems = buildStoreSearchItems(
    getStores(),
    getCategories(),
    mall.hours,
    new Set(getActiveOfferStoreSlugs(now)),
  );

  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} h-full antialiased`}>
      <body id="top" className="flex min-h-full flex-col bg-paper text-ink">
        <SkipLink />
        <Header mall={mall} hoursFallback={hoursFallback} searchItems={searchItems} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer mall={mall} now={now} />
        <WhatsAppButton number={mall.whatsapp} message={visitWhatsappMessage(mall.name)} />
      </body>
    </html>
  );
}

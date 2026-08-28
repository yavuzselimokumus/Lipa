import type { Metadata } from "next";
import { Fraunces, Archivo } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { MobileCTA } from "@/components/sections/MobileCTA";
import { StructuredData } from "@/components/StructuredData";
import { restaurant } from "@/lib/restaurant";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(restaurant.siteUrl),
  title: {
    default: `${restaurant.city}'da Otantik Boşnak Ćevapi | ${restaurant.legalName}`,
    template: `%s | ${restaurant.name}`,
  },
  description: `Otantik Boşnak ćevapi, ${restaurant.legalName}'de taze ızgara edilir; sıcak somun, soğan ve geleneksel Balkan lezzetleriyle ${restaurant.city}, ${restaurant.region}'da servis edilir.`,
  keywords: restaurant.seoKeywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: restaurant.siteUrl,
    siteName: restaurant.legalName,
    title: `${restaurant.city}'da Otantik Boşnak Ćevapi | ${restaurant.legalName}`,
    description: `${restaurant.legalName}'de elde şekillendirilmiş, ateşte ızgara Boşnak ćevapi; sıcak somun ve kaymakla servis edilir.`,
    images: [{ url: "/images/hero-cevapi.jpg", width: 1200, height: 630, alt: restaurant.legalName }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${restaurant.city}'da Otantik Boşnak Ćevapi | ${restaurant.legalName}`,
    description: `Elde şekillendirilmiş, ateşte ızgara Boşnak ćevapi; sıcak somun ve kaymakla servis edilir.`,
    images: ["/images/hero-cevapi.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${fraunces.variable} ${archivo.variable}`}>
      <body className="flex min-h-screen flex-col bg-cream text-ink antialiased">
        <StructuredData />
        <Header />
        <main className="flex-1 pb-16 lg:pb-0">{children}</main>
        <Footer />
        <MobileCTA />
      </body>
    </html>
  );
}

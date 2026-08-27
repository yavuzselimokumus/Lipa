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
    default: `Authentic Bosnian Ćevapi in ${restaurant.city} | ${restaurant.legalName}`,
    template: `%s | ${restaurant.name}`,
  },
  description: `Authentic Bosnian ćevapi, grilled fresh and served with warm somun, onions and traditional Balkan flavors at ${restaurant.legalName} in ${restaurant.city}, ${restaurant.region}.`,
  keywords: restaurant.seoKeywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: restaurant.siteUrl,
    siteName: restaurant.legalName,
    title: `Authentic Bosnian Ćevapi in ${restaurant.city} | ${restaurant.legalName}`,
    description: `Hand-formed, fire-grilled Bosnian ćevapi served with warm somun and kajmak at ${restaurant.legalName}.`,
    images: [{ url: "/images/hero-cevapi.jpg", width: 1200, height: 630, alt: restaurant.legalName }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Authentic Bosnian Ćevapi in ${restaurant.city} | ${restaurant.legalName}`,
    description: `Hand-formed, fire-grilled Bosnian ćevapi served with warm somun and kajmak.`,
    images: ["/images/hero-cevapi.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${archivo.variable}`}>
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

import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MenuBrowser } from "@/app/menu/MenuBrowser";
import { restaurant } from "@/lib/restaurant";

export const metadata: Metadata = {
  title: "Menü",
  description: `Ćevapi, karışık ızgara, somun, kaymak ve geleneksel Balkan içecekleri — ${restaurant.legalName}'nin ${restaurant.city}'daki tam menüsü.`,
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <div className="pt-28 sm:pt-32">
      <Container>
        <nav aria-label="İçerik yolu" className="flex items-center gap-1.5 text-sm text-ink/45">
          <Link href="/" className="hover:text-ink">
            Anasayfa
          </Link>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
          <span className="text-ink/70">Menü</span>
        </nav>

        <h1 className="font-display mt-4 text-4xl text-ink sm:text-5xl">Menü</h1>
        <p className="mt-3 max-w-lg text-base leading-relaxed text-ink/65 sm:text-lg">
          Otantik Boşnak mangalı, taze hazırlanır, sıcak servis edilir.
        </p>

        <div className="mt-12 pb-8">
          <MenuBrowser />
        </div>
      </Container>

      <section className="border-t border-line bg-paper py-16 sm:py-20">
        <Container className="max-w-xl text-center">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">Yemeye Hazır mısınız?</h2>
          <p className="mt-3 text-base text-ink/65">
            Tazesini tatmaya gelin, ya da paket için önceden arayın.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={restaurant.mapsUrl} event="directions_click" external size="lg">
              Yol Tarifi Al
            </Button>
            <Button href={`tel:${restaurant.phone}`} event="call_click" variant="secondary" size="lg">
              Bizi Arayın
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}

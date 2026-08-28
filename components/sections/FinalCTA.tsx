import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { restaurant } from "@/lib/restaurant";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="/images/final-cta-cevapi.jpg"
          alt="Melted cheese pulling over a skillet of sautéed mushrooms at Lipa"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/80" />
      </div>

      <Container className="relative max-w-2xl text-center">
        <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl">
          Masanız Sizi Bekliyor.
        </h2>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-cream/80 sm:text-lg">
          Otantik Boşnak mangalının tadına bakın — sıcak servis edilir,
          paylaşmak için hazırlanır.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/menu" event="menu_click" size="lg">
            Menüyü Gör
          </Button>
          <Button href={restaurant.mapsUrl} event="directions_click" variant="ghost" size="lg" external>
            Yol Tarifi Al
          </Button>
          <Button
            href={`tel:${restaurant.phone}`}
            event="call_click"
            variant="ghost"
            size="lg"
          >
            Hemen Ara
          </Button>
        </div>
      </Container>
    </section>
  );
}

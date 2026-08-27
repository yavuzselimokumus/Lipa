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
          alt="Close-up of freshly grilled ćevapi with char marks and steam rising"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/80" />
      </div>

      <Container className="relative max-w-2xl text-center">
        <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl">
          Your Table Is Waiting.
        </h2>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-cream/80 sm:text-lg">
          Come taste authentic Bosnian grill, served hot and made for sharing.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/menu" event="menu_click" size="lg">
            View Menu
          </Button>
          <Button href={restaurant.mapsUrl} event="directions_click" variant="ghost" size="lg" external>
            Get Directions
          </Button>
          <Button
            href={`tel:${restaurant.phone}`}
            event="call_click"
            variant="ghost"
            size="lg"
          >
            Call Now
          </Button>
        </div>
      </Container>
    </section>
  );
}

import { ChevronDown, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { restaurant } from "@/lib/restaurant";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="/images/hero-cevapi.jpg"
          alt="Freshly grilled Bosnian ćevapi on a sizzling plate with warm somun, chopped onions and kajmak"
          fill
          priority
          sizes="100vw"
          wrapperClassName="h-full w-full"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-ink/30" />
      </div>

      <Container className="relative z-10 w-full pb-16 pt-40 sm:pb-20 md:pb-24">
        <div className="max-w-3xl">
          <p className="animate-fade-up mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-gold-soft opacity-0">
            <span className="h-px w-8 bg-gold-soft/70" aria-hidden />
            {restaurant.tagline}
          </p>

          <h1 className="animate-fade-up font-display text-[2.75rem] font-medium leading-[1.02] tracking-tight text-cream opacity-0 [animation-delay:120ms] sm:text-6xl md:text-7xl">
            The Taste of Bosnia,
            <br />
            Served Hot.
          </h1>

          <p className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-cream/85 opacity-0 [animation-delay:240ms] sm:text-lg">
            Hand-formed ćevapi, warm somun, fresh onions, and the unmistakable
            taste of the Balkan grill.
          </p>

          <div className="animate-fade-up mt-9 flex flex-col gap-3 opacity-0 [animation-delay:360ms] sm:flex-row">
            <Button href="/menu" event="menu_click" size="lg">
              View Menu
            </Button>
            <Button
              href={restaurant.mapsUrl}
              event="directions_click"
              variant="ghost"
              size="lg"
              external
            >
              Get Directions
            </Button>
          </div>

          <p className="animate-fade-up mt-8 flex items-center gap-2 text-sm text-cream/70 opacity-0 [animation-delay:460ms]">
            <MapPin className="h-4 w-4 text-gold-soft" strokeWidth={1.75} aria-hidden />
            Authentic Bosnian Ćevapi &middot; {restaurant.neighborhood}, {restaurant.city}
          </p>
        </div>
      </Container>

      <div className="absolute inset-x-0 bottom-6 z-10 hidden justify-center sm:flex">
        <a
          href="#trust"
          className="flex flex-col items-center gap-1 text-cream/60 transition-colors hover:text-cream"
          aria-label="Scroll to explore more"
        >
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.28em]">
            Explore
          </span>
          <ChevronDown className="h-4 w-4 animate-bounce" strokeWidth={1.5} />
        </a>
      </div>
    </section>
  );
}

import { MapPin, Phone, Clock, Accessibility } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { OpeningHours } from "@/components/sections/OpeningHours";
import { LocationMap } from "@/components/sections/LocationMap";
import { restaurant } from "@/lib/restaurant";

export function LocationSection() {
  return (
    <section id="visit" className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Bize Ulaşın" title="Bizi Bulun" />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col gap-8">
            <div className="flex items-start gap-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" strokeWidth={1.75} />
              <div>
                <h3 className="font-display text-lg text-ink">{restaurant.legalName}</h3>
                <a
                  href={restaurant.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm leading-relaxed text-ink/65 underline decoration-ink/20 underline-offset-4 hover:text-ink"
                >
                  {restaurant.address.line1}
                  <br />
                  {restaurant.address.line2}, {restaurant.address.postalCode}{" "}
                  {restaurant.address.city}/{restaurant.address.region}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" strokeWidth={1.75} />
              <div className="w-full max-w-xs">
                <h3 className="font-display text-lg text-ink">Çalışma Saatleri</h3>
                <div className="mt-2">
                  <OpeningHours />
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" strokeWidth={1.75} />
              <div>
                <h3 className="font-display text-lg text-ink">Telefon</h3>
                <a
                  href={`tel:${restaurant.phone}`}
                  className="mt-1 block text-sm text-ink/65 hover:text-ink"
                >
                  {restaurant.phoneDisplay}
                </a>
              </div>
            </div>

            {restaurant.amenities.wheelchairAccessible && (
              <div className="flex items-start gap-4">
                <Accessibility className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" strokeWidth={1.75} />
                <p className="text-sm text-ink/65">Tekerlekli sandalye erişimine uygun giriş ve oturma alanı.</p>
              </div>
            )}

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Button href={restaurant.mapsUrl} event="directions_click" external size="lg">
                Yol Tarifi Al
              </Button>
              <Button
                href={`tel:${restaurant.phone}`}
                event="call_click"
                variant="secondary"
                size="lg"
              >
                Bizi Arayın
              </Button>
            </div>
          </div>

          <div className="min-h-[320px]">
            <LocationMap />
          </div>
        </div>
      </Container>
    </section>
  );
}

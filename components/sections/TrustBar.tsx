import { Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { restaurant } from "@/lib/restaurant";

const POINTS = [
  "Otantik Boşnak tarifi",
  "Siparişe özel taze ızgara",
  "Premium malzemeler",
  "Geleneksel somun",
  "Aile sıcaklığında misafirperverlik",
];

export function TrustBar() {
  return (
    <section id="trust" className="border-b border-line bg-cream-dim">
      <Container className="flex flex-col gap-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:py-8">
        <div className="flex items-center gap-4">
          <div className="flex" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-gold text-gold"
                strokeWidth={1}
              />
            ))}
          </div>
          <p className="text-sm text-ink/80">
            <span className="font-semibold text-ink">
              {restaurant.rating.value.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}
            </span>{" "}
            &middot; {restaurant.rating.count.toLocaleString("tr-TR")} {restaurant.rating.source}{" "}
            yorumu
            <span className="ml-1 text-ink/55">
              — yerel halk ve Balkan mutfağı severlerin favorisi
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 sm:justify-end">
          {POINTS.map((point, i) => (
            <span key={point} className="flex items-center gap-2 text-sm text-ink/70">
              {i > 0 && <span className="hidden h-1 w-1 rounded-full bg-ink/25 sm:block" aria-hidden />}
              {point}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}

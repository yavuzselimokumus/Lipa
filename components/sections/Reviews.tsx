import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reviews } from "@/lib/content";
import { restaurant } from "@/lib/restaurant";

export function Reviews() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Misafir Yorumları" title="Misafirlerimiz Ne Diyor" />
          <div className="flex items-center gap-2 text-sm text-ink/60">
            <div className="flex" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold text-gold" strokeWidth={1} />
              ))}
            </div>
            {restaurant.rating.source}&apos;da{" "}
            {restaurant.rating.value.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {reviews.map((review, i) => (
            <figure
              key={i}
              className="flex flex-col rounded-2xl border border-dashed border-ink/20 bg-cream p-6"
            >
              <Quote className="h-6 w-6 text-burgundy/50" strokeWidth={1.5} aria-hidden />
              <blockquote className="mt-4 flex-1 text-base italic leading-relaxed text-ink/55">
                {review.quote}
              </blockquote>
              <figcaption className="mt-5 flex items-center justify-between text-xs text-ink/40">
                <span>{review.author}</span>
                <span className="rounded-full bg-ink/5 px-2 py-1 font-semibold uppercase tracking-wide">
                  Senkronizasyon bekleniyor
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

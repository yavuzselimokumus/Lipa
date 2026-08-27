import { Container } from "@/components/ui/Container";

export function CultureSection() {
  return (
    <section id="culture" className="relative overflow-hidden bg-burgundy py-20 sm:py-24">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-ink/20 blur-3xl" aria-hidden />

      <Container className="relative max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-soft">
          Balkan Food Culture
        </p>
        <h2 className="font-display mt-5 text-3xl leading-tight text-cream sm:text-4xl">
          More Than a Meal.
          <br />
          It&apos;s a Tradition.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
          Across Bosnia, ćevapi is a social dish — grilled to order, eaten with
          your hands, and shared across a crowded table. It&apos;s less about the
          recipe than the ritual: good fire, good bread, and good company.
        </p>
      </Container>
    </section>
  );
}

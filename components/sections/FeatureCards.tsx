import { Flame, Hand, Wheat, MapPinned } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FEATURES = [
  {
    icon: Hand,
    title: "Hand-Formed",
    description: "Prepared with care rather than mass-produced, one batch at a time.",
  },
  {
    icon: Flame,
    title: "Fire-Grilled",
    description: "Cooked over high heat for authentic char, smoke and flavor.",
  },
  {
    icon: Wheat,
    title: "Fresh Somun",
    description: "Soft, warm flatbread made to complement the meat.",
  },
  {
    icon: MapPinned,
    title: "Bosnian Tradition",
    description: "Inspired by the grilling traditions of Bosnia and Sarajevo.",
  },
];

export function FeatureCards() {
  return (
    <section className="bg-ink py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why Our Ćevapi"
          title="What Makes Our Ćevapi Different?"
          tone="dark"
        />

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line-dark">
          {FEATURES.map(({ icon: Icon, title, description }, i) => (
            <div key={title} className="flex flex-col gap-4 lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <div className="flex items-center gap-4">
                <span className="font-display text-sm text-gold-soft/50">
                  0{i + 1}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-soft/30 text-gold-soft">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                </span>
              </div>
              <h3 className="font-display text-xl text-cream">{title}</h3>
              <p className="text-sm leading-relaxed text-cream/65">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

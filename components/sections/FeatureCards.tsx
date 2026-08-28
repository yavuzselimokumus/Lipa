import { Flame, Hand, Wheat, MapPinned } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FEATURES = [
  {
    icon: Hand,
    title: "Elde Şekillendirilir",
    description: "Seri üretim değil, özenle ve tek tek hazırlanır.",
  },
  {
    icon: Flame,
    title: "Ateşte Izgara",
    description: "Otantik kömür kokusu, tütsü ve lezzet için yüksek ateşte pişer.",
  },
  {
    icon: Wheat,
    title: "Taze Somun",
    description: "Eti tamamlayan, yumuşacık ve sıcak ekmek.",
  },
  {
    icon: MapPinned,
    title: "Boşnak Geleneği",
    description: "Bosna ve Saraybosna'nın mangal geleneğinden ilham alır.",
  },
];

export function FeatureCards() {
  return (
    <section className="bg-ink py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Neden Bizim Ćevapimiz"
          title="Ćevapimizi Farklı Kılan Ne?"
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

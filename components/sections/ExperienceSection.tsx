import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { cn } from "@/lib/cn";

const EXPERIENCES = [
  {
    title: "Mangal",
    description: "Taze yemek, sipariş üzerine sıcak pişer.",
    image: "/images/experience-grill.jpg",
    alt: "Tavada cızırdayan kuru et, sofrada taze dilimlenir",
    tall: false,
  },
  {
    title: "Sofra",
    description: "Paylaşmak için hazırlanmış bol porsiyonlar.",
    image: "/images/experience-table.jpg",
    alt: "Kuru et, mezeler ve sıcak ekmekle bol bir paylaşım sofrası",
    tall: true,
  },
  {
    title: "Karşılama",
    description: "Her ziyarette sıcak Balkan misafirperverliği.",
    image: "/images/experience-welcome.jpg",
    alt: "Bir misafirin elle sıcak lavaşı kavurma et ve biberle doldurması",
    tall: false,
  },
];

export function ExperienceSection() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Deneyim"
          title="Aç Gelin. Mutlu Gidin."
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.title}
              className={cn(
                "group relative overflow-hidden rounded-3xl",
                exp.tall ? "aspect-[3/4.4] sm:mt-0" : "aspect-[3/4] sm:mt-10"
              )}
            >
              <ImageWithFallback
                src={exp.image}
                alt={exp.alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-2xl text-cream">{exp.title}</h3>
                <p className="mt-1 text-sm text-cream/80">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

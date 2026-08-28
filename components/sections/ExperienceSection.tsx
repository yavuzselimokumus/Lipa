import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { cn } from "@/lib/cn";

const EXPERIENCES = [
  {
    title: "The Grill",
    description: "Fresh food, prepared hot and fired to order.",
    image: "/images/experience-grill.jpg",
    alt: "Cured beef sizzling in a pan, sliced fresh at the table",
    tall: false,
  },
  {
    title: "The Table",
    description: "Generous portions, meant to be shared.",
    image: "/images/experience-table.jpg",
    alt: "A generously shared table of cured beef, dips and warm bread",
    tall: true,
  },
  {
    title: "The Welcome",
    description: "Warm Balkan hospitality, every visit.",
    image: "/images/experience-welcome.jpg",
    alt: "A guest hand-filling warm lavash with pulled beef and pepper",
    tall: false,
  },
];

export function ExperienceSection() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Visit Us"
          title="Come Hungry. Leave Happy."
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

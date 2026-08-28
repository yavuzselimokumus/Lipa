import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

/**
 * Placeholder brand narrative — no specific restaurant history was supplied.
 * Replace this copy with Lipa's actual founding story, family history and
 * dates before launch.
 */
export function StorySection() {
  return (
    <section id="story" className="bg-cream py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <SectionHeading eyebrow="Our Story" title="From Bosnia, With Love." />
          <div className="mt-6 space-y-4 max-w-lg text-base leading-relaxed text-ink/75 sm:text-lg">
            <p>
              Ćevapi has never been fast food in Bosnia — it&apos;s a reason to sit
              down together. The grill goes on, the somun comes out warm, and
              the table fills with people before the food even arrives.
            </p>
            <p>
              That&apos;s the spirit we&apos;ve tried to bring to{" "}
              <span className="italic">Lipa</span>: recipes rooted in Balkan
              grill tradition, made fresh every day, and served the way
              they&apos;re meant to be shared — hot, generous, and without fuss.
            </p>
          </div>
          <div className="mt-9">
            <Button href="#culture" variant="secondary" size="lg">
              Discover Our Story
            </Button>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] lg:aspect-[6/5]">
            <ImageWithFallback
              src="/images/story-atmosphere.jpg"
              alt="A shared table spread of cured beef, dips, warm bread and a saç tava skillet at Lipa"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

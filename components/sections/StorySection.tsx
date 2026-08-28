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
          <SectionHeading eyebrow="Hikayemiz" title="Bosna'dan, Sevgiyle." />
          <div className="mt-6 space-y-4 max-w-lg text-base leading-relaxed text-ink/75 sm:text-lg">
            <p>
              Ćevapi, Bosna&apos;da hiçbir zaman fast food olmadı — bir araya
              gelmek için bir bahaneydi. Mangal yanar, somun sıcak sıcak
              çıkar, yemek daha sofraya gelmeden masa insanla dolar.
            </p>
            <p>
              <span className="italic">Lipa</span>&apos;ya taşımaya
              çalıştığımız ruh da bu: Balkan mangal geleneğine kök salmış
              tarifler, her gün taze hazırlanır ve olması gerektiği gibi
              paylaşılır — sıcak, bol ve süssüz.
            </p>
          </div>
          <div className="mt-9">
            <Button href="#culture" variant="secondary" size="lg">
              Hikayemizi Keşfedin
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

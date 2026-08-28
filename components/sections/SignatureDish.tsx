import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { Container } from "@/components/ui/Container";

export function SignatureDish() {
  return (
    <section className="overflow-hidden bg-cream py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <div className="relative">
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] sm:aspect-[5/6]">
              <ImageWithFallback
                src="/images/signature-cevapi-plate.jpg"
                alt="A plated wrap with pulled beef, bulgur pilaf and grilled green pepper at Lipa"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 h-40 w-40 overflow-hidden rounded-2xl border-4 border-cream shadow-xl sm:-right-10 sm:h-52 sm:w-52">
              <ImageWithFallback
                src="/images/cevapi-grill-detail.jpg"
                alt="Close-up of pan-seared cured beef being cut at the table"
                fill
                sizes="208px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:pl-6">
            <SectionHeading
              eyebrow="İmza Lezzet"
              title="Ćevapi ile Tanışın"
              className="max-w-xl"
            />
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/75 sm:text-lg">
              Baharatlı dana kıymadan elde şekillendirilen küçük ızgara
              sosisler — kuşaklardır aynı sadelikle servis edilen bir Boşnak
              klasiği. Bizimkiler elde yuvarlanır, açık ateşte pişer ve sıcak
              somunla, taze soğan ve kaymakla servis edilir.
            </p>
            <p className="font-display mt-6 text-xl italic text-burgundy sm:text-2xl">
              Elde şekillendirilir. Ateşte pişer. Boşnak usulü servis edilir.
            </p>
            <div className="mt-9">
              <Button href="/menu" event="menu_click" size="lg">
                Menüyü İncele
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

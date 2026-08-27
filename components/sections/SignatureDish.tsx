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
                alt="A hand-formed ćevapi plate fire-grilled with char marks, served with somun and onions"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 h-40 w-40 overflow-hidden rounded-2xl border-4 border-cream shadow-xl sm:-right-10 sm:h-52 sm:w-52">
              <ImageWithFallback
                src="/images/cevapi-grill-detail.jpg"
                alt="Close-up detail of ćevapi on the grill showing char and texture"
                fill
                sizes="208px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:pl-6">
            <SectionHeading
              eyebrow="The Signature"
              title="Meet the Ćevapi"
              className="max-w-xl"
            />
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/75 sm:text-lg">
              Small, hand-shaped grilled sausages of seasoned beef — a Bosnian
              staple served simply, the way it&apos;s been done for generations.
              Ours are rolled by hand, grilled over open flame, and served in
              warm somun with fresh onions and kajmak.
            </p>
            <p className="font-display mt-6 text-xl italic text-burgundy sm:text-2xl">
              Hand-formed. Fire-grilled. Served the Bosnian way.
            </p>
            <div className="mt-9">
              <Button href="/menu" event="menu_click" size="lg">
                See the Menu
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

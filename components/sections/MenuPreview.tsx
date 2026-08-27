import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { menuCategories, getItemsByCategory } from "@/lib/menu-data";
import { MenuItemCard } from "@/components/sections/MenuItemCard";

export function MenuPreview() {
  return (
    <section id="menu" className="bg-paper py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="The Menu" title="Straight From the Grill" />
          <Button href="/menu" event="menu_click" variant="secondary" className="shrink-0">
            View Full Menu
          </Button>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-x-16">
          {menuCategories.map((category) => (
            <div key={category.id}>
              <div className="mb-2 flex items-baseline justify-between border-b border-ink/15 pb-3">
                <h3 className="font-display text-2xl text-ink">{category.label}</h3>
                <span className="text-xs uppercase tracking-widest text-ink/40">
                  {category.description}
                </span>
              </div>
              <div>
                {getItemsByCategory(category.id)
                  .slice(0, 3)
                  .map((item) => (
                    <MenuItemCard key={item.slug} item={item} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

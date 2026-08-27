import { Leaf, Flame } from "lucide-react";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import type { MenuItem } from "@/lib/menu-data";
import { cn } from "@/lib/cn";

export function MenuItemCard({
  item,
  withImage = false,
  className,
}: {
  item: MenuItem;
  withImage?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group flex gap-4 border-b border-line py-5 first:pt-0 last:border-b-0",
        className
      )}
    >
      {withImage && (
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-24">
          <ImageWithFallback
            src={item.image}
            alt={`${item.name} — ${item.description}`}
            fill
            sizes="96px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-lg leading-snug text-ink sm:text-xl">
            {item.name}
          </h3>
          <span className="whitespace-nowrap font-display text-lg text-burgundy sm:text-xl">
            {item.price}
          </span>
        </div>
        <p className="mt-1 text-sm leading-relaxed text-ink/60">{item.description}</p>
        {(item.vegetarian || item.spicy) && (
          <div className="mt-2 flex items-center gap-3">
            {item.vegetarian && (
              <span className="flex items-center gap-1 text-xs font-medium text-ink/45">
                <Leaf className="h-3.5 w-3.5" strokeWidth={1.75} /> Vegetarian
              </span>
            )}
            {item.spicy && (
              <span className="flex items-center gap-1 text-xs font-medium text-ink/45">
                <Flame className="h-3.5 w-3.5" strokeWidth={1.75} /> Spicy
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

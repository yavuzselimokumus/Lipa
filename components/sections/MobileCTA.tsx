"use client";

import { MapPin, Phone, ShoppingBag, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { restaurant } from "@/lib/restaurant";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";

export function MobileCTA() {
  const hasOrdering = Boolean(restaurant.orderingUrl);

  const items = [
    {
      key: "menu",
      label: "Menü",
      icon: UtensilsCrossed,
      href: "/menu",
      event: "menu_click" as const,
    },
    hasOrdering
      ? {
          key: "order",
          label: "Sipariş",
          icon: ShoppingBag,
          href: restaurant.orderingUrl as string,
          event: "order_click" as const,
        }
      : null,
    {
      key: "directions",
      label: "Yol Tarifi",
      icon: MapPin,
      href: restaurant.mapsUrl,
      event: "directions_click" as const,
    },
    {
      key: "call",
      label: "Ara",
      icon: Phone,
      href: `tel:${restaurant.phone}`,
      event: "call_click" as const,
    },
  ].filter(Boolean) as {
    key: string;
    label: string;
    icon: typeof MapPin;
    href: string;
    event: "menu_click" | "order_click" | "directions_click" | "call_click";
  }[];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-cream/97 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm lg:hidden"
      aria-label="Hızlı işlemler"
    >
      <ul className={cn("grid", items.length === 3 ? "grid-cols-3" : "grid-cols-4")}>
        {items.map(({ key, label, icon: Icon, href, event }) => {
          const isInternal = href.startsWith("/") && !href.startsWith("tel:");
          const content = (
            <>
              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              <span className="text-[0.6875rem] font-semibold uppercase tracking-wider">
                {label}
              </span>
            </>
          );
          const className =
            "flex flex-col items-center justify-center gap-1 py-2.5 text-ink transition-colors active:bg-ink/5";

          return (
            <li key={key} className="border-r border-ink/10 last:border-r-0">
              {isInternal ? (
                <Link href={href} onClick={() => trackEvent(event)} className={className}>
                  {content}
                </Link>
              ) : (
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  onClick={() => trackEvent(event)}
                  className={className}
                >
                  {content}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

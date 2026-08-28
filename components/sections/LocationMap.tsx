"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { restaurant } from "@/lib/restaurant";

export function LocationMap() {
  const [loaded, setLoaded] = useState(false);

  if (!loaded) {
    return (
      <button
        type="button"
        onClick={() => setLoaded(true)}
        className="group relative flex h-full min-h-[320px] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-3xl bg-cream-dim text-ink transition-colors hover:bg-cream-dim/80"
        aria-label="Etkileşimli haritayı yükle"
      >
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(var(--color-ink)_1px,transparent_1px),linear-gradient(90deg,var(--color-ink)_1px,transparent_1px)] [background-size:28px_28px]" />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-burgundy text-cream shadow-lg transition-transform group-hover:scale-105">
          <MapPin className="h-6 w-6" strokeWidth={1.75} />
        </span>
        <span className="relative text-sm font-semibold uppercase tracking-wide">
          Haritayı Yükle
        </span>
        <span className="relative max-w-xs text-center text-xs text-ink/50">
          {restaurant.address.full}
        </span>
      </button>
    );
  }

  return (
    <iframe
      title={`${restaurant.name} konumunu gösteren harita`}
      src={restaurant.mapsEmbedUrl}
      className="h-full min-h-[320px] w-full rounded-3xl border-0"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}

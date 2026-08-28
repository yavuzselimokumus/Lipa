import type { MetadataRoute } from "next";
import { restaurant } from "@/lib/restaurant";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: restaurant.legalName,
    short_name: restaurant.name,
    description: `${restaurant.city}'da otantik Boşnak ćevapi ve Balkan mangalı.`,
    start_url: "/",
    display: "standalone",
    background_color: "#f7f0e2",
    theme_color: "#7c2530",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
    ],
  };
}

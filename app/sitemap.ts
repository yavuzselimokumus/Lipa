import type { MetadataRoute } from "next";
import { restaurant } from "@/lib/restaurant";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/menu", "/privacy", "/terms"];

  return routes.map((route) => ({
    url: `${restaurant.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/menu" ? 0.9 : 0.3,
  }));
}

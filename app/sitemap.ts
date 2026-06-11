import type { MetadataRoute } from "next";
import { site, hubs } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    ...hubs.map((h) => `/${h.slug}`),
    "/best-20-inch-carry-on-luggage",
    "/reviews/bagsmart-blast-backpack",
  ];
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
}

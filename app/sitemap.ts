import type { MetadataRoute } from "next";
import { site, hubs } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    ...hubs.map((h) => `/${h.slug}`),
    "/gildan-vs-comfort-colors",
    "/gildan-blanks/gildan-5000-vs-64000",
    "/reviews/comfort-colors-1717",
    "/reviews/bella-canvas-3001",
    "/printing-guides/best-blanks-for-dtg-vs-screen-print",
    "/printing-guides/blank-tee-weight-shrink-comparison",
    "/about",
    "/contact",
    "/disclosure",
  ];
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
}

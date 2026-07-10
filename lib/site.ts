export const site = {
  name: "The Blank Edit",
  tagline:
    "Honest blank apparel comparisons for print-on-demand sellers.",
  url: "https://the-blank-edit.vercel.app",
  amazonTag: "lekkerandco-20",
  email: "hello@theblankedit.com",
};

export function amazonLink(asin: string): string {
  return `https://www.amazon.com/dp/${asin}?tag=${site.amazonTag}&linkCode=ogi&th=1&psc=1`;
}

export function amazonSearchLink(query: string): string {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${site.amazonTag}`;
}

export const hubs = [
  {
    slug: "gildan-blanks",
    title: "Gildan Blanks",
    blurb:
      "The 5000, the 64000, the 18000 — which Gildan is right for your next print run?",
  },
  {
    slug: "premium-blanks",
    title: "Premium Blanks",
    blurb:
      "Comfort Colors, Bella+Canvas, and Next Level — when the blank IS the product.",
  },
  {
    slug: "printing-guides",
    title: "Printing Guides",
    blurb:
      "DTG vs screen print, shrinkage data, weight charts — the reference shelf for POD sellers.",
  },
];

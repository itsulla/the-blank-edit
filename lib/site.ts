// Central site configuration. Update AMAZON_TAG to your Associates tag.
export const site = {
  name: "The Carry Edit",
  tagline: "Honest reviews of the bags and luggage worth your money.",
  url: "https://thecarryedit.com",
  // Amazon Associates tracking tag — every product link appends this.
  amazonTag: "lekkerandco-20",
  email: "hello@thecarryedit.com",
};

// Build an Amazon affiliate URL from an ASIN. Centralised so the tag is
// applied consistently and can be swapped in one place.
export function amazonLink(asin: string): string {
  return `https://www.amazon.com/dp/${asin}?tag=${site.amazonTag}&linkCode=ogi&th=1&psc=1`;
}

// Tagged Amazon search link — for products we recommend but don't have a
// verified ASIN for. Search links carry the affiliate tag and credit the
// session like any other link.
export function amazonSearchLink(query: string): string {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${site.amazonTag}`;
}

// Primary navigation — the three hubs the keyword data surfaced.
export const hubs = [
  {
    slug: "carry-on-luggage",
    title: "Carry-On Luggage",
    blurb: "Hardshell, softside, and aluminium — sized to actually fit the bin.",
  },
  {
    slug: "tote-bags",
    title: "Tote Bags",
    blurb: "Canvas workhorses to designer icons (and the dupes worth buying).",
  },
  {
    slug: "travel-backpacks",
    title: "Travel Backpacks",
    blurb: "Carry-on backpacks and personal items that earn their straps.",
  },
];

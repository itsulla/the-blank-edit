// Product catalogue. ASINs + prices are real (sourced from current Amazon
// best-seller data); prices drift, so they render as "around $X" and should
// be refreshed periodically. Add products here and reference them by id in
// articles — keeps affiliate data in one auditable place.

export interface Product {
  id: string;
  asin: string;
  name: string;
  brand: string;
  priceApprox: number;
  rating: number; // editorial score out of 5
  blurb: string;
  bestFor: string;
  pros: string[];
  cons: string[];
}

export const products: Record<string, Product> = {
  amazonbasics21: {
    id: "amazonbasics21",
    asin: "B0711DPSXT",
    name: 'Amazon Basics 21" Hardside Spinner',
    brand: "Amazon Basics",
    priceApprox: 61,
    rating: 4.0,
    blurb:
      "The default budget hardshell. Not exciting, but it swallows a week of clothes and survives the belt.",
    bestFor: "The traveller who wants a no-drama carry-on under $70.",
    pros: [
      "Genuinely cheap for a hardshell spinner",
      "Fits most US domestic bins (22 x 14 x 9 with wheels)",
      "Four spinner wheels roll straight",
    ],
    cons: [
      "Zip, not latch — less secure than aluminium",
      "Plain looks; easy to mistake at baggage claim",
    ],
  },
  bagsmartBlast: {
    id: "bagsmartBlast",
    asin: "B09MQWWP87",
    name: "BAGSMART Travel Backpack (Blast)",
    brand: "BAGSMART",
    priceApprox: 46,
    rating: 4.5,
    blurb:
      "A flight-approved personal-item backpack that opens flat like a suitcase. The breakout pick of the year.",
    bestFor: "One-bag travellers who want suitcase access in a backpack.",
    pros: [
      "Lies completely flat for packing-cube loading",
      "Fits under the seat on most airlines",
      "Dedicated padded laptop sleeve + water-bottle pockets",
    ],
    cons: [
      "No hip belt — heavy loads sit on the shoulders",
      "Water-resistant, not waterproof",
    ],
  },
  bagailCubes: {
    id: "bagailCubes",
    asin: "B08S35399Y",
    name: "BAGAIL 8-Set Packing Cubes",
    brand: "BAGAIL",
    priceApprox: 17,
    rating: 4.5,
    blurb:
      "The cubes that turn any bag into an organised one. Eight pieces for the price of one branded cube.",
    bestFor: "Anyone who still packs in loose piles.",
    pros: ["Eight-piece set covers a full carry-on", "Mesh tops to see contents", "Holds up wash after wash"],
    cons: ["Not compression-style", "Zippers are fine, not premium"],
  },
  compressionCubes: {
    id: "compressionCubes",
    asin: "B0D99J3X5L",
    name: "10-Set Compression Packing Cubes",
    brand: "Generic",
    priceApprox: 30,
    rating: 4.0,
    blurb:
      "Compression zip squeezes a few extra outfits into the same carry-on. Worth it for longer trips.",
    bestFor: "Over-packers fighting the carry-on size limit.",
    pros: ["Expandable + compression zip", "Ten pieces", "Good for bulky knits"],
    cons: ["Compression adds weight", "Bulkier seams than flat cubes"],
  },
  luggageScale: {
    id: "luggageScale",
    asin: "B07QFTGGYF",
    name: "Travel Inspira Digital Luggage Scale",
    brand: "Travel Inspira",
    priceApprox: 10,
    rating: 4.5,
    blurb: "Ten dollars of insurance against a $100 overweight-bag fee at the gate.",
    bestFor: "Anyone flying a fare with strict weight limits.",
    pros: ["Accurate to 0.1 lb", "Tare + hold function", "Pocket-sized"],
    cons: ["Battery not always included"],
  },
  tessanAdapter: {
    id: "tessanAdapter",
    asin: "B0B27HX6P7",
    name: "TESSAN European Travel Adapter",
    brand: "TESSAN",
    priceApprox: 24,
    rating: 4.5,
    blurb: "One adapter, four outlets, three USB ports — the only plug you need for Europe.",
    bestFor: "Europe-bound travellers with multiple devices.",
    pros: ["Charges 7 devices at once", "Compact for the outlet count", "Surge protection"],
    cons: ["Not a voltage converter", "Europe plug type only"],
  },
  toiletryBag: {
    id: "toiletryBag",
    asin: "B07SL2RKJK",
    name: "BAGSMART Hanging Toiletry Bag",
    brand: "BAGSMART",
    priceApprox: 15,
    rating: 4.5,
    blurb: "Hangs on the back of any hotel door so your counter stays clear.",
    bestFor: "Hotel-hoppers tired of cluttered bathroom counters.",
    pros: ["Sturdy hanging hook", "Water-resistant lining", "Holds full-size bottles"],
    cons: ["Bulky when fully loaded"],
  },
};

export function getProduct(id: string): Product {
  const p = products[id];
  if (!p) throw new Error(`Unknown product id: ${id}`);
  return p;
}

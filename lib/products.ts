import { amazonLink, amazonSearchLink } from "./site";

// Product catalogue. ASINs, prices, and image URLs are real — harvested from
// current Amazon best-seller data. Prices drift, so they render as "~$X" and
// should be refreshed periodically. Products without a verified ASIN carry a
// searchQuery instead; their links go to a tagged Amazon search (still
// commissionable). Swap image URLs to API-served ones once Creators API
// credentials are active.

export interface Product {
  id: string;
  asin: string; // empty when only a searchQuery is known
  searchQuery?: string;
  externalUrl?: string; // direct-to-brand link (DTC products not on Amazon)
  name: string;
  brand: string;
  priceApprox: number;
  rating: number; // editorial score out of 5
  image?: string;
  blurb: string;
  bestFor: string;
  pros: string[];
  cons: string[];
}

// Resolve the monetised link for a product: verified ASIN first, tagged
// search next, brand site last.
export function productLink(p: Product): string {
  if (p.asin) return amazonLink(p.asin);
  if (p.searchQuery) return amazonSearchLink(p.searchQuery);
  return p.externalUrl ?? "#";
}

export const products: Record<string, Product> = {
  amazonbasics21: {
    id: "amazonbasics21",
    asin: "B0711DPSXT",
    name: 'Amazon Basics 21" Hardside Spinner',
    brand: "Amazon Basics",
    priceApprox: 61,
    rating: 4.0,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/7143PrBmkRL._AC_UL600_SR600,400_.jpg",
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
    asin: "",
    searchQuery: "bagsmart blast travel backpack",
    name: "BAGSMART Blast Travel Backpack",
    brand: "BAGSMART",
    priceApprox: 50,
    rating: 4.5,
    blurb:
      "A flight-approved personal-item backpack that opens flat like a suitcase. The breakout bag of the fastest-rising luggage brand of the year.",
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
  taygeer: {
    id: "taygeer",
    asin: "B09MQWWP87",
    name: "Taygeer Travel Backpack",
    brand: "Taygeer",
    priceApprox: 24,
    rating: 4.0,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/71K30PIVQmL._AC_UL600_SR600,400_.jpg",
    blurb:
      "A top-10 bestselling carry-on backpack at half the price of the big names. USB pass-through, trolley sleeve, laptop pocket.",
    bestFor: "Budget one-bag trips and commuter-to-cabin double duty.",
    pros: [
      "Remarkable spec for ~$24",
      "Trolley sleeve slides over roller handles",
      "Separate shoe/dirty-clothes pocket",
    ],
    cons: ["Thinner fabric than premium packs", "Straps are adequate, not plush"],
  },
  bagailCubes: {
    id: "bagailCubes",
    asin: "B08S35399Y",
    name: "BAGAIL 8-Set Packing Cubes",
    brand: "BAGAIL",
    priceApprox: 17,
    rating: 4.5,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/61aFuRVWe3L._AC_UL600_SR600,400_.jpg",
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
    image:
      "https://images-na.ssl-images-amazon.com/images/I/71YBZNxTiRL._AC_UL600_SR600,400_.jpg",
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
    image:
      "https://images-na.ssl-images-amazon.com/images/I/618h550nUsL._AC_UL600_SR600,400_.jpg",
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
    image:
      "https://images-na.ssl-images-amazon.com/images/I/61cl-IrRJbL._AC_UL600_SR600,400_.jpg",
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
    image:
      "https://images-na.ssl-images-amazon.com/images/I/61gMY7ZvcrL._AC_UL600_SR600,400_.jpg",
    blurb: "Hangs on the back of any hotel door so your counter stays clear.",
    bestFor: "Hotel-hoppers tired of cluttered bathroom counters.",
    pros: ["Sturdy hanging hook", "Water-resistant lining", "Holds full-size bottles"],
    cons: ["Bulky when fully loaded"],
  },

  // ── Totes ──────────────────────────────────────────────────────────
  bagsmartTote: {
    id: "bagsmartTote",
    asin: "B0CS2X23RY",
    name: "BAGSMART Puffy Tote Bag",
    brand: "BAGSMART",
    priceApprox: 28,
    rating: 4.5,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/61e7U63hQ6L._AC_UL600_SR600,400_.jpg",
    blurb:
      "The #1 bestselling tote on Amazon right now. Quilted, light as air, with actual compartments inside.",
    bestFor: "Everyday carry that swallows a laptop, lunch, and gym kit.",
    pros: [
      "Internal organisation most totes skip",
      "Featherweight quilted body",
      "Zips fully shut",
    ],
    cons: ["Puffer look isn't for everyone", "Not structured — slouches when half-full"],
  },
  dreubea: {
    id: "dreubea",
    asin: "B07MJR4YKF",
    name: "Dreubea Soft Faux-Leather Tote",
    brand: "Dreubea",
    priceApprox: 18,
    rating: 4.0,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/618k6ccMxdL._AC_UL600_SR600,400_.jpg",
    blurb:
      "The internet's favourite designer-tote stand-in: same slouchy silhouette, one-tenth the price.",
    bestFor: "Getting the soft designer-tote look without the designer spend.",
    pros: [
      "Convincing slouchy leather look",
      "Big capacity, feather-light",
      "Dozens of colours",
    ],
    cons: ["No zipper — open top only", "Unlined; faux leather will wear at corners"],
  },
  oversizeWeekender: {
    id: "oversizeWeekender",
    asin: "B09QSVL5LS",
    name: "Oversize PU Leather Weekender Tote",
    brand: "Generic",
    priceApprox: 29,
    rating: 4.0,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/713Q4cAWaPL._AC_UL600_SR600,400_.jpg",
    blurb:
      "A tote big enough to be a personal item on a flight — laptop, charger, and an overnight kit included.",
    bestFor: "Work-to-weekend trips where one bag has to do both.",
    pros: ["Genuine overnighter capacity", "Looks far pricier than it is", "Zip top"],
    cons: ["Heavy when full — it lets you overpack", "PU, not real leather"],
  },
  topdesignCanvas: {
    id: "topdesignCanvas",
    asin: "B0927BVZCK",
    name: "TOPDesign Monogram Canvas Tote",
    brand: "TOPDesign",
    priceApprox: 18,
    rating: 4.0,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/61CWVKGSwpS._AC_UL600_SR600,400_.jpg",
    blurb:
      "A clean canvas tote with an initial embroidered on — the gift-able version of the everyday bag.",
    bestFor: "Gifts, beach days, and an easy personalised everyday tote.",
    pros: ["Personalised initial included", "True canvas construction", "Inner zip pocket"],
    cons: ["Lighter canvas than heritage brands", "Open top"],
  },
  bagsmartWorkTote: {
    id: "bagsmartWorkTote",
    asin: "B0DHYZ2GFK",
    name: "BAGSMART Expandable Work Tote",
    brand: "BAGSMART",
    priceApprox: 28,
    rating: 4.5,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/61DSXjAXQnL._AC_UL600_SR600,400_.jpg",
    blurb:
      "The commuter version of the bestselling puffy tote — laptop sleeve, expandable gusset, zip top.",
    bestFor: "The laptop-lunch-layers commute.",
    pros: ["Padded laptop section", "Expands for the heavy days", "Zips closed"],
    cons: ["Quilted style reads casual for formal offices"],
  },
  kalidiCorduroy: {
    id: "kalidiCorduroy",
    asin: "B09P4V72F8",
    name: "KALIDI Corduroy Tote",
    brand: "KALIDI",
    priceApprox: 12,
    rating: 4.0,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/61Rsx4fLwSL._AC_UL600_SR600,400_.jpg",
    blurb: "The campus favourite: big corduroy tote with a zip, in every colour, for lunch money.",
    bestFor: "Students and anyone who wants texture on a budget.",
    pros: ["Zipper top (rare at this price)", "Machine-washable", "Under $15"],
    cons: ["Corduroy attracts lint", "Soft base — no structure"],
  },
  marcJacobsTote: {
    id: "marcJacobsTote",
    asin: "",
    searchQuery: "marc jacobs the tote bag",
    name: 'Marc Jacobs "The Tote Bag"',
    brand: "Marc Jacobs",
    priceApprox: 195,
    rating: 4.0,
    blurb:
      'The canvas icon with "THE TOTE BAG" printed on the side — the bag this whole trend orbits around.',
    bestFor: "Buying the original, not the look.",
    pros: ["The genuine status piece", "Heavyweight canvas, quality hardware", "Holds value"],
    cons: ["~$200 for a canvas tote", "The print does the heavy lifting"],
  },
  noblCarryOn: {
    id: "noblCarryOn",
    asin: "",
    searchQuery: "nobl carry on luggage",
    externalUrl: "https://nobltravel.com",
    name: "NOBL Carry-On",
    brand: "NOBL",
    priceApprox: 295,
    rating: 4.0,
    blurb:
      "The direct-to-consumer carry-on whose search interest jumped 8x this year. Premium build, sold mostly through its own site.",
    bestFor: "Early adopters who want the next Away before everyone has one.",
    pros: ["Distinctive look — you'll spot it at the carousel", "Premium polycarbonate build", "Rising-brand cachet"],
    cons: ["DTC pricing, limited retail availability", "Young brand — long-term durability unproven"],
  },
};

export function getProduct(id: string): Product {
  const p = products[id];
  if (!p) throw new Error(`Unknown product id: ${id}`);
  return p;
}

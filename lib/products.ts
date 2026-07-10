import { amazonLink, amazonSearchLink } from "./site";

export interface Product {
  id: string;
  asin: string;
  searchQuery?: string;
  externalUrl?: string;
  name: string;
  brand: string;
  priceApprox: number;
  rating: number;
  image?: string;
  blurb: string;
  bestFor: string;
  pros: string[];
  cons: string[];
}

export function productLink(p: Product): string {
  if (p.asin) return amazonLink(p.asin);
  if (p.searchQuery) return amazonSearchLink(p.searchQuery);
  return p.externalUrl ?? "#";
}

export const products: Record<string, Product> = {
  gildan5000: {
    id: "gildan5000",
    asin: "B005X2L7K2",
    name: "Gildan 5000 Heavy Cotton T-Shirt",
    brand: "Gildan",
    priceApprox: 7,
    rating: 4.0,
    image:
      "https://m.media-amazon.com/images/I/61cPC5iVezL._AC_SL1500_.jpg",
    blurb:
      "The industry-standard 5.3 oz heavy cotton blank — the most popular tee for screen printing and heat transfer worldwide.",
    bestFor: "Screen printing and high-volume bulk orders on a budget.",
    pros: [
      "Lowest bulk pricing in the industry",
      "70+ color options available",
      "Pre-shrunk and consistent sizing batch to batch",
      "Extended sizing up to 5XL",
    ],
    cons: [
      "Boxy fit reads more workwear than retail",
      "Stiffer hand-feel compared to ringspun cottons",
      "Tubular construction can twist after washing",
    ],
  },
  gildan64000: {
    id: "gildan64000",
    asin: "B00KC6NSMO",
    name: "Gildan 64000 Softstyle T-Shirt",
    brand: "Gildan",
    priceApprox: 7,
    rating: 4.3,
    image:
      "https://m.media-amazon.com/images/I/51kfLmVUlyL._AC_SL1500_.jpg",
    blurb:
      "Gildan's ringspun upgrade — smoother print surface, better drape, and a softer hand-feel at nearly the same price as the 5000.",
    bestFor:
      "Sellers who want the Gildan price with a softer, more retail-ready feel.",
    pros: [
      "Ringspun cotton is noticeably softer than open-end yarn",
      "Side-seamed construction prevents twisting",
      "Slimmer, more modern fit than the 5000",
      "Strong ink adhesion for both DTG and screen",
    ],
    cons: [
      "Lighter weight (4.5 oz) shows more transparency on pale colors",
      "Fewer color options than the 5000 line",
      "Slightly higher per-unit cost than the 5000",
    ],
  },
  comfortColors1717: {
    id: "comfortColors1717",
    asin: "B00BF0WTS0",
    name: "Comfort Colors 1717 Garment-Dyed Heavyweight T-Shirt",
    brand: "Comfort Colors",
    priceApprox: 11,
    rating: 4.7,
    image:
      "https://m.media-amazon.com/images/I/61-GregqcjL._AC_SL1500_.jpg",
    blurb:
      "The garment-dyed heavyweight that built a cult following — 6.1 oz ringspun cotton with an authentic vintage wash POD customers love.",
    bestFor:
      "Premium POD brands selling that vintage, lived-in aesthetic.",
    pros: [
      "Garment-dyed colors with real depth and vintage character",
      "6.1 oz heavyweight feels substantial and premium",
      "Minimal additional shrinkage after first wash",
      "70+ colors including trending earth tones",
    ],
    cons: [
      "~2x the cost of basic Gildan blanks",
      "Garment-dyed surface can absorb more ink during DTG printing",
      "Slight color variation between dye lots is normal",
    ],
  },
  bellaCanvas3001: {
    id: "bellaCanvas3001",
    asin: "B01D526AEY",
    name: "Bella+Canvas 3001 Unisex Jersey Short-Sleeve Tee",
    brand: "Bella+Canvas",
    priceApprox: 12,
    rating: 4.6,
    image:
      "https://m.media-amazon.com/images/I/51RAPmqTG5L._AC_SL1500_.jpg",
    blurb:
      "The premium retail-feel blank — Airlume combed cotton, side-seamed, modern fit. The tee serious POD brands graduate to.",
    bestFor:
      "Fashion-forward POD brands and DTG printing where print detail matters.",
    pros: [
      "Airlume cotton has 2.5x fewer impurities for cleaner prints",
      "Modern, flattering retail fit customers recognize",
      "Side-seamed construction eliminates torque",
      "Excellent DTG ink adhesion on the smooth surface",
    ],
    cons: [
      "Premium pricing at ~$12/unit",
      "4.2 oz weight feels delicate to some buyers",
      "Runs slightly small — size-up guidance needed",
    ],
  },
  fruitOfTheLoom3931: {
    id: "fruitOfTheLoom3931",
    asin: "B014WBNR0W",
    name: "Fruit of the Loom 3931 HD Cotton T-Shirt",
    brand: "Fruit of the Loom",
    priceApprox: 6,
    rating: 3.8,
    image:
      "https://m.media-amazon.com/images/I/71FNYm8+dvL._AC_SL1500_.jpg",
    blurb:
      "The budget workhorse — 5 oz heavy cotton at the lowest per-unit cost in the blank market.",
    bestFor: "Maximum-volume orders where per-unit cost is everything.",
    pros: [
      "Lowest price point of any name-brand blank",
      "Durable heavy cotton holds up to industrial washing",
      "Widely available with short lead times",
      "Consistent sizing for repeat orders",
    ],
    cons: [
      "Stiffest hand-feel in the comparison",
      "Open-end yarn creates a rougher print surface",
      "Brand perception trails Gildan and Bella+Canvas",
    ],
  },
  nextLevel3600: {
    id: "nextLevel3600",
    asin: "B0CDH359P9",
    searchQuery: "Next Level 3600 cotton tee",
    name: "Next Level 3600 Unisex Cotton Tee",
    brand: "Next Level",
    priceApprox: 8,
    rating: 4.5,
    image:
      "https://m.media-amazon.com/images/I/617RA1ub3QL._AC_SL1500_.jpg",
    blurb:
      "A premium fitted blank with exceptional softness — combed ringspun cotton and a retail-ready silhouette at a mid-range price.",
    bestFor:
      "Indie brands wanting a premium feel without Bella+Canvas pricing.",
    pros: [
      "Combed ringspun cotton is genuinely soft",
      "Fitted, modern cut that looks retail",
      "Strong value at the mid-range price point",
      "Tear-away label makes rebranding easy",
    ],
    cons: [
      "More fitted than unisex — runs small for some body types",
      "4.3 oz weight is on the lighter side",
      "Smaller color selection than heavyweight lines",
    ],
  },
  hanes5250: {
    id: "hanes5250",
    asin: "B001O4BOYC",
    name: "Hanes 5250 Tagless ComfortSoft T-Shirt",
    brand: "Hanes",
    priceApprox: 8,
    rating: 3.9,
    image:
      "https://m.media-amazon.com/images/I/71yVF4VxBkL._AC_SL1500_.jpg",
    blurb:
      "The tagless comfort blank with a soft-brushed interior — a solid mid-range choice for screen printing.",
    bestFor:
      "Screen printing operations that want tagless comfort at value pricing.",
    pros: [
      "Tagless neck label is comfortable out of the box",
      "Soft-brushed interior finish",
      "5.2 oz weight balances durability and softness",
      "Wide availability at wholesale distributors",
    ],
    cons: [
      "Brushed interior coating can interfere with DTG ink adhesion",
      "Less color variety than Gildan or Comfort Colors",
      "Perception as a mid-tier brand for retail POD",
    ],
  },
  gildan18000: {
    id: "gildan18000",
    asin: "B0BMGWN58X",
    name: "Gildan 18000 Heavy Blend Crewneck Sweatshirt",
    brand: "Gildan",
    priceApprox: 13,
    rating: 4.2,
    image:
      "https://m.media-amazon.com/images/I/61cq2dB+8TL._AC_SL1500_.jpg",
    blurb:
      "The default blank sweatshirt for screen printing — 8 oz 50/50 fleece with pill-resistant air-jet yarn.",
    bestFor:
      "Screen-printed and embroidered sweatshirts at wholesale pricing.",
    pros: [
      "Most affordable name-brand blank sweatshirt",
      "Pill-resistant air-jet yarn holds up to washing",
      "43 color options",
      "Relaxed fit works for most body types",
    ],
    cons: [
      "50/50 blend can show dye unevenness on darks",
      "Not ideal for DTG — poly content causes ink issues",
      "Heavier hand-feel than all-cotton fleece",
    ],
  },
  comfortColors6030: {
    id: "comfortColors6030",
    asin: "B07HJJTFWY",
    searchQuery: "Comfort Colors 6030 pocket tee",
    name: "Comfort Colors 6030 Heavyweight Pocket T-Shirt",
    brand: "Comfort Colors",
    priceApprox: 10,
    rating: 4.5,
    image:
      "https://m.media-amazon.com/images/I/71R1B6COSyL._AC_SL1500_.jpg",
    blurb:
      "The 1717's pocket sibling — same garment-dyed heavyweight cotton, plus a functional chest pocket for small-logo designs.",
    bestFor:
      "Left-chest logo designs and pocket-print POD sellers.",
    pros: [
      "Same premium garment-dyed quality as the 1717",
      "Pocket adds a design element and perceived value",
      "6.1 oz heavyweight feels substantial",
      "Authentic soft-washed vintage character",
    ],
    cons: [
      "Pocket placement limits full-front print designs",
      "Premium pricing similar to the 1717",
      "Fewer colors available than the pocketless 1717",
    ],
  },
  bellaCanvas3001CVC: {
    id: "bellaCanvas3001CVC",
    asin: "B08SQYNFJW",
    searchQuery: "Bella Canvas 3001CVC heather tee",
    name: "Bella+Canvas 3001CVC Unisex Heather CVC T-Shirt",
    brand: "Bella+Canvas",
    priceApprox: 14,
    rating: 4.4,
    image:
      "https://m.media-amazon.com/images/I/61RwjJlbSzL._AC_SL1500_.jpg",
    blurb:
      "The heather blend version of the 3001 — cotton softness with poly durability for a vintage-look aesthetic.",
    bestFor:
      "Heather colorways and vintage-look POD designs.",
    pros: [
      "Airlume cotton base keeps it soft",
      "Heather texture adds visual depth to prints",
      "Better durability than 100% cotton versions",
      "Same modern retail fit as the standard 3001",
    ],
    cons: [
      "Higher price point than the standard 3001",
      "Limited to heather color palette only",
      "Poly content can cause issues with some DTG inks",
    ],
  },
  gildan5000L: {
    id: "gildan5000L",
    asin: "B09K5ZH8WN",
    searchQuery: "Gildan 5000L heavy cotton ladies tee",
    name: "Gildan 5000L Heavy Cotton Ladies T-Shirt",
    brand: "Gildan",
    priceApprox: 7,
    rating: 3.9,
    image:
      "https://m.media-amazon.com/images/I/51efjI9GqAL._AC_SL1500_.jpg",
    blurb:
      "The women's-cut version of the 5000 — same durable 100% cotton in a contoured missy fit.",
    bestFor:
      "POD sellers offering women's sizing alongside unisex blanks.",
    pros: [
      "Matched quality and colors to the men's 5000",
      "Contoured women's fit customers appreciate",
      "Same affordable bulk pricing as the 5000",
      "Pre-shrunk for consistent sizing",
    ],
    cons: [
      "Fewer color options than the men's 5000",
      "Fit runs inconsistent in mid-sizes per buyer reviews",
      "Limited extended sizing",
    ],
  },
  nextLevel6210: {
    id: "nextLevel6210",
    asin: "B08S5JCLB3",
    searchQuery: "Next Level 6210 CVC tee",
    name: "Next Level 6210 Unisex CVC T-Shirt",
    brand: "Next Level",
    priceApprox: 8,
    rating: 4.3,
    image:
      "https://m.media-amazon.com/images/I/51cKNZLkJdL._AC_SL1500_.jpg",
    blurb:
      "A 60/40 cotton-poly blend that balances softness and durability — strong value for sellers who want premium without premium pricing.",
    bestFor:
      "Mid-range POD brands wanting soft CVC blends at reasonable cost.",
    pros: [
      "Excellent softness-to-price ratio",
      "60/40 blend resists shrinking and pilling",
      "Modern tailored fit",
      "Tear-away label for clean rebranding",
    ],
    cons: [
      "CVC blend requires DTG pre-treatment adjustments",
      "More fitted cut than traditional unisex",
      "Smaller color palette than heavyweight lines",
    ],
  },
};

export function getProduct(id: string): Product {
  const p = products[id];
  if (!p) throw new Error(`Unknown product id: ${id}`);
  return p;
}

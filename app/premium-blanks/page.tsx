import type { Metadata } from "next";
import Link from "next/link";
import { getProduct } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";
import Disclosure from "@/components/Disclosure";

export const metadata: Metadata = {
  title: "Premium Blanks — Comfort Colors, Bella+Canvas, Next Level",
  description:
    "Compare premium blank tees: Comfort Colors 1717, Bella+Canvas 3001, and Next Level 3600. Which premium blank is worth the upgrade for your POD brand?",
};

const guides = [
  {
    href: "/reviews/comfort-colors-1717",
    kicker: "Review",
    title: "Comfort Colors 1717 review: the garment-dyed heavyweight",
    blurb:
      "6.1 oz of vintage-washed cotton that built a cult following. Is it worth double the price of a Gildan?",
  },
  {
    href: "/reviews/bella-canvas-3001",
    kicker: "Review",
    title: "Bella+Canvas 3001 review: the retail-feel blank",
    blurb:
      "Airlume cotton, side-seamed, modern fit — the blank serious brands graduate to.",
  },
  {
    href: "/gildan-vs-comfort-colors",
    kicker: "Comparison",
    title: "Gildan vs Comfort Colors: the full breakdown",
    blurb:
      "Budget workhorse vs premium garment-dyed — price, quality, and printability compared.",
  },
];

export default function PremiumBlanksHub() {
  return (
    <div className="container-prose py-14">
      <div className="eyebrow">Hub</div>
      <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
        Premium Blanks
      </h1>
      <p className="mt-5 text-xl leading-relaxed text-muted">
        When the blank itself is part of the product — when customers notice the weight, the
        softness, the fit — you need a premium. Here are the three brands that compete for
        that tier.
      </p>
      <div className="mt-6">
        <Disclosure />
      </div>

      <div className="prose-edit mt-10">
        <p>
          Premium blanks cost roughly 2x what a Gildan 5000 does, but for brands selling
          direct to consumers at $25–$40 per tee, the blank cost difference is a rounding
          error compared to the perceived quality upgrade. The big three in this tier are{" "}
          <strong>Comfort Colors</strong> (garment-dyed heavyweight),{" "}
          <strong>Bella+Canvas</strong> (modern retail fit), and{" "}
          <strong>Next Level</strong> (soft mid-weight).
        </p>
      </div>

      <h2 className="mt-12 font-serif text-2xl font-semibold">Reviews &amp; comparisons</h2>
      <div className="mt-6 space-y-5">
        {guides.map((g) => (
          <Link
            key={g.href}
            href={g.href}
            className="group block rounded-2xl border border-line bg-white/50 p-6 transition hover:border-clay"
          >
            <div className="eyebrow">{g.kicker}</div>
            <h3 className="mt-1 font-serif text-xl font-semibold group-hover:text-clay">
              {g.title}
            </h3>
            <p className="mt-1 text-muted">{g.blurb}</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-12 font-serif text-2xl font-semibold">The premium lineup</h2>
      <ProductCard product={getProduct("comfortColors1717")} award="Best garment-dyed" />
      <ProductCard product={getProduct("bellaCanvas3001")} award="Best retail fit" />
      <ProductCard product={getProduct("nextLevel3600")} award="Best mid-range" />
      <ProductCard product={getProduct("comfortColors6030")} />
      <ProductCard product={getProduct("bellaCanvas3001CVC")} />
      <ProductCard product={getProduct("nextLevel6210")} />

      <Newsletter />
    </div>
  );
}

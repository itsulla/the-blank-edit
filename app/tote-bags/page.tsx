import type { Metadata } from "next";
import Link from "next/link";
import { getProduct } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";
import Disclosure from "@/components/Disclosure";

const guides = [
  {
    href: "/tote-bags/marc-jacobs-tote-bag-dupes",
    kicker: "Dupes",
    title: 'Marc Jacobs "The Tote Bag" dupes that actually hold up',
    blurb: "Four bags from $12 that nail the oversized canvas look — and what you give up with each.",
  },
  {
    href: "/tote-bags/best-tote-bags-for-work",
    kicker: "Buying guide",
    title: "The best tote bags for work: laptop-tested, commute-approved",
    blurb: "Zip tops, padded laptop sections, and nothing that collapses when half-empty.",
  },
];

export const metadata: Metadata = {
  title: "Tote Bag Guides",
  description:
    "Canvas work totes, designer icons, and the dupes worth buying. Honest tote bag guides from The Carry Edit.",
};

export default function ToteHub() {
  return (
    <div className="container-prose py-14">
      <div className="eyebrow">Hub</div>
      <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
        Tote Bags
      </h1>
      <p className="mt-5 text-xl leading-relaxed text-muted">
        The tote went from beach bag to the most-searched bag of the year — driven by the
        designer canvas icons and the wave of dupes chasing them. We sort the workhorses from
        the wannabes.
      </p>

      <div className="mt-6">
        <Disclosure />
      </div>

      <div className="prose-edit mt-10">
        <h2>The trend, briefly</h2>
        <p>
          Search interest in canvas and work totes has roughly doubled year on year, with the
          designer &quot;The Tote Bag&quot; silhouette pulling everyday shoppers toward a
          $200+ icon — and a much larger crowd toward the $30 canvas versions that capture the
          same look. That gap is exactly where the smart buys live.
        </p>

      </div>

      <h2 className="mt-12 font-serif text-2xl font-semibold">Guides &amp; dupes</h2>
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

      <h2 className="mt-12 font-serif text-2xl font-semibold">Top pick right now</h2>
      <ProductCard product={getProduct("bagsmartTote")} award="Amazon's #1 bestselling tote" />

      <Newsletter />
    </div>
  );
}

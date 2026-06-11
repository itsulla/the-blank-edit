import type { Metadata } from "next";
import Link from "next/link";
import { getProduct } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";

export const metadata: Metadata = {
  title: "Travel Backpack Guides",
  description:
    "Carry-on travel backpacks and flight-approved personal items, reviewed for one-bag travel.",
};

export default function BackpackHub() {
  return (
    <div className="container-prose py-14">
      <div className="eyebrow">Hub</div>
      <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
        Travel Backpacks
      </h1>
      <p className="mt-5 text-xl leading-relaxed text-muted">
        The right travel backpack turns a weekend trip into a carry-on-only trip — and on the
        right fare, a personal-item-only one. We review the packs that earn their straps.
      </p>

      <h2 className="mt-12 font-serif text-2xl font-semibold">Reviews</h2>
      <Link
        href="/reviews/bagsmart-blast-backpack"
        className="group mt-6 block rounded-2xl border border-line bg-white/50 p-6 transition hover:border-clay"
      >
        <div className="eyebrow">Review · Editor&apos;s choice</div>
        <h3 className="mt-1 font-serif text-xl font-semibold group-hover:text-clay">
          BAGSMART Blast: the one-bag backpack that opens like a suitcase
        </h3>
        <p className="mt-1 text-muted">
          The breakout bag of the year, tested through a month of one-bag travel.
        </p>
      </Link>

      <h2 className="mt-12 font-serif text-2xl font-semibold">Top pick</h2>
      <ProductCard product={getProduct("bagsmartBlast")} award="Editor's choice" />

      <Newsletter />
    </div>
  );
}

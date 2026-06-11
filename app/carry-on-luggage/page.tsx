import type { Metadata } from "next";
import Link from "next/link";
import { getProduct } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";

export const metadata: Metadata = {
  title: "Carry-On Luggage Guides",
  description:
    "Reviews and buying guides for carry-on luggage — hardshell spinners, aluminium, and budget picks that actually fit the bin.",
};

const guides = [
  {
    href: "/best-20-inch-carry-on-luggage",
    kicker: "Buying guide",
    title: 'The best 20" carry-on luggage for 2026',
    blurb: "The spinners and one-bag alternatives that clear the bin — measured with wheels on.",
  },
  {
    href: "/carry-on-luggage/nobl-carry-on-luggage",
    kicker: "Brand watch",
    title: "NOBL carry-on luggage: what to know before you buy",
    blurb: "The fastest-rising name in carry-ons — where to buy it and who it's actually for.",
  },
];

export default function CarryOnHub() {
  return (
    <div className="container-prose py-14">
      <div className="eyebrow">Hub</div>
      <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
        Carry-On Luggage
      </h1>
      <p className="mt-5 text-xl leading-relaxed text-muted">
        The bag you fight with most is the one you live out of every trip. We test carry-ons
        for the things that actually matter: does it fit the bin, survive the belt, and pack
        a real trip?
      </p>

      <h2 className="mt-12 font-serif text-2xl font-semibold">Guides &amp; reviews</h2>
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

      <h2 className="mt-12 font-serif text-2xl font-semibold">Top picks right now</h2>
      <ProductCard product={getProduct("amazonbasics21")} award="Best value hardshell" />
      <ProductCard product={getProduct("compressionCubes")} award="Fit more in" />

      <Newsletter />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { getProduct } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";
import Disclosure from "@/components/Disclosure";

export const metadata: Metadata = {
  title: "Gildan Blanks — 5000, 64000, 18000 Compared",
  description:
    "Compare every Gildan blank tee and sweatshirt: the 5000 Heavy Cotton, 64000 Softstyle, 5000L Ladies, and 18000 crewneck. Specs, pricing, and which to pick for your print method.",
};

const guides = [
  {
    href: "/gildan-blanks/gildan-5000-vs-64000",
    kicker: "Comparison",
    title: "Gildan 5000 vs 64000: which Gildan blank should you print on?",
    blurb:
      "Heavy Cotton vs Softstyle — weight, fit, fabric, and print quality compared side by side.",
  },
  {
    href: "/gildan-vs-comfort-colors",
    kicker: "Comparison",
    title: "Gildan vs Comfort Colors: the full breakdown",
    blurb:
      "Budget workhorse vs premium garment-dyed — which one is right for your brand?",
  },
];

export default function GildanBlanksHub() {
  return (
    <div className="container-prose py-14">
      <div className="eyebrow">Hub</div>
      <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
        Gildan Blanks
      </h1>
      <p className="mt-5 text-xl leading-relaxed text-muted">
        Gildan dominates the blank market for a reason: consistent quality, the widest color
        range, and pricing that makes bulk orders painless. But their lineup has grown — here
        is how the main styles compare.
      </p>
      <div className="mt-6">
        <Disclosure />
      </div>

      <div className="prose-edit mt-10">
        <p>
          Gildan offers dozens of styles, but for most POD sellers and screen printers, the
          decision comes down to three tees and one sweatshirt: the <strong>5000 Heavy
          Cotton</strong> (the volume workhorse), the <strong>64000 Softstyle</strong> (the
          retail-feel upgrade), the <strong>5000L Ladies</strong> (the women&apos;s cut), and
          the <strong>18000 Heavy Blend</strong> crewneck sweatshirt.
        </p>
      </div>

      <h2 className="mt-12 font-serif text-2xl font-semibold">Guides &amp; comparisons</h2>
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

      <h2 className="mt-12 font-serif text-2xl font-semibold">The Gildan lineup</h2>
      <ProductCard product={getProduct("gildan5000")} award="Best value" />
      <ProductCard product={getProduct("gildan64000")} award="Softer upgrade" />
      <ProductCard product={getProduct("gildan5000L")} />
      <ProductCard product={getProduct("gildan18000")} award="Best blank sweatshirt" />

      <Newsletter />
    </div>
  );
}

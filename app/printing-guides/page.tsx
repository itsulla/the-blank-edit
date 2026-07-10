import type { Metadata } from "next";
import Link from "next/link";
import Newsletter from "@/components/Newsletter";
import Disclosure from "@/components/Disclosure";

export const metadata: Metadata = {
  title: "Printing Guides — DTG, Screen Print, Blank Selection",
  description:
    "Reference guides for POD sellers: DTG vs screen print blank selection, weight and shrinkage comparison charts, and print-method compatibility data.",
};

const guides = [
  {
    href: "/printing-guides/best-blanks-for-dtg-vs-screen-print",
    kicker: "Guide",
    title: "Best blanks for DTG vs screen print",
    blurb:
      "The fabric and construction details that determine print quality — and which blanks get each method right.",
  },
  {
    href: "/printing-guides/blank-tee-weight-shrink-comparison",
    kicker: "Reference",
    title: "Blank tee weight and shrink comparison table",
    blurb:
      "Every major blank compared on weight, fabric, shrinkage, and construction — the chart you bookmark.",
  },
];

export default function PrintingGuidesHub() {
  return (
    <div className="container-prose py-14">
      <div className="eyebrow">Hub</div>
      <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
        Printing Guides
      </h1>
      <p className="mt-5 text-xl leading-relaxed text-muted">
        Your print is only as good as the blank underneath it. These guides cover the specs,
        compatibility, and tradeoffs that separate a great print from a wasted run.
      </p>
      <div className="mt-6">
        <Disclosure />
      </div>

      <div className="prose-edit mt-10">
        <p>
          Whether you are running DTG, screen printing, heat transfer, or embroidery, the
          blank you choose affects ink adhesion, wash durability, color vibrancy, and
          customer perception. These guides break down the data so you can match the right
          blank to your print method and price point.
        </p>
      </div>

      <h2 className="mt-12 font-serif text-2xl font-semibold">Guides &amp; references</h2>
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

      <h2 className="mt-12 font-serif text-2xl font-semibold">Quick reference</h2>
      <div className="mt-6 rounded-2xl border border-line bg-white/50 p-6">
        <h3 className="font-serif text-lg font-semibold">DTG printing needs:</h3>
        <ul className="mt-3 space-y-1 text-sm text-muted">
          <li>• 100% cotton or high-cotton blends (ringspun preferred)</li>
          <li>• Smooth, tight-knit surface for ink adhesion</li>
          <li>• Pre-treatment compatibility</li>
          <li>• Top picks: Bella+Canvas 3001, Comfort Colors 1717, Next Level 3600</li>
        </ul>
      </div>
      <div className="mt-4 rounded-2xl border border-line bg-white/50 p-6">
        <h3 className="font-serif text-lg font-semibold">Screen printing needs:</h3>
        <ul className="mt-3 space-y-1 text-sm text-muted">
          <li>• Medium-to-heavy weight (5+ oz) for platen stability</li>
          <li>• Cotton or cotton-dominant blend</li>
          <li>• Consistent sizing for registration accuracy</li>
          <li>• Top picks: Gildan 5000, Gildan 64000, Fruit of the Loom 3931</li>
        </ul>
      </div>

      <Newsletter />
    </div>
  );
}

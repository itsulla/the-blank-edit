import type { Metadata } from "next";
import { getProduct } from "@/lib/products";
import ArticleHeader from "@/components/ArticleHeader";
import ProductCard from "@/components/ProductCard";
import ComparisonTable from "@/components/ComparisonTable";
import Newsletter from "@/components/Newsletter";

export const metadata: Metadata = {
  title: 'Marc Jacobs "The Tote Bag" Dupes: 4 Bags That Nail the Look for Less',
  description:
    "The Marc Jacobs Tote Bag costs $200+. These four Amazon totes capture the same oversized canvas look from $12 — here's how each compares to the real thing.",
};

const mj = getProduct("marcJacobsTote");
const dreubea = getProduct("dreubea");
const weekender = getProduct("oversizeWeekender");
const topdesign = getProduct("topdesignCanvas");
const kalidi = getProduct("kalidiCorduroy");

export default function MJDupes() {
  return (
    <article className="container-prose py-14">
      <ArticleHeader
        category="Tote Bags · Dupes"
        title='Marc Jacobs "The Tote Bag" dupes that actually hold up'
        standfirst="Search interest in The Tote Bag has nearly quadrupled in a year — and most of those searchers stop at the price. These are the bags that scratch the same itch for $12–$30."
        updated="June 2026"
        readTime="8 min read"
      />

      <div className="prose-edit">
        <p>
          Marc Jacobs&apos; The Tote Bag pulled off a rare trick: it made a plain canvas tote
          a status object by literally printing &quot;THE TOTE BAG&quot; on the side. It&apos;s
          a genuinely well-made bag — heavyweight canvas, solid hardware — but it&apos;s also
          roughly ${mj.priceApprox} for a silhouette the high street has made for decades.
        </p>
        <p>
          If what you want is the <em>shape</em> — oversized, structured-but-slouchy, carried
          in the crook of the arm — the look is very reproducible. Here are the four we&apos;d
          actually buy, and what you give up with each.
        </p>
      </div>

      <h2 className="mt-10 font-serif text-2xl font-semibold">At a glance</h2>
      <ComparisonTable
        rows={[
          { product: dreubea, verdict: "Closest look-for-money" },
          { product: weekender, verdict: "Best for work + travel" },
          { product: topdesign, verdict: "Best true-canvas option" },
          { product: kalidi, verdict: "Cheapest with a zipper" },
        ]}
      />

      <div className="prose-edit">
        <h2>1. The crowd favourite: Dreubea soft tote</h2>
      </div>
      <ProductCard product={dreubea} rank={1} award="Closest look" />
      <div className="prose-edit">
        <p>
          The Dreubea is the internet&apos;s default answer to &quot;designer tote energy,
          lunch-money budget.&quot; The slouchy faux leather drapes the way the soft designer
          totes do, it weighs nothing, and it comes in more colours than the original ever
          will. The honest trade-offs: there&apos;s no zip — it&apos;s an open-top bag — and
          the corners will show wear after a year of daily use. At ~${dreubea.priceApprox},
          you can replace it ten times before you&apos;ve spent Marc Jacobs money.
        </p>

        <h2>2. The practical upgrade: oversize weekender</h2>
      </div>
      <ProductCard product={weekender} rank={2} award="Most practical" />
      <div className="prose-edit">
        <p>
          If the tote needs to earn a living — laptop, gym kit, an overnight bag that slides
          under an airline seat — this is the one. It zips shut (the thing we miss most on
          the original), and the structure means it stands up on the floor instead of
          puddling. It reads less &quot;fashion object,&quot; more &quot;extremely competent
          bag,&quot; which for a lot of people is the point.
        </p>

        <h2>3. The real-canvas one: TOPDesign monogram tote</h2>
      </div>
      <ProductCard product={topdesign} rank={3} award="True canvas" />
      <div className="prose-edit">
        <p>
          Part of The Tote Bag&apos;s appeal is the workwear honesty of raw canvas. The
          TOPDesign is the closest material match here — actual cotton canvas, with an
          embroidered initial standing in for the logo as the personalisation. It&apos;s the
          best gift option of the four for the same reason.
        </p>

        <h2>4. The student special: KALIDI corduroy</h2>
      </div>
      <ProductCard product={kalidi} rank={4} award="Under $15" />
      <div className="prose-edit">
        <p>
          Not canvas — corduroy — but the same oversized East-West shape, with the zipper the
          Dreubea lacks, at a price where &quot;just try it&quot; is a rational decision. It
          machine-washes, which none of the others (including the original) appreciate.
        </p>

        <h2>And if you just want the real one</h2>
        <p>
          No judgement — the original is well made, holds its resale value, and the print is
          the product. Buy it once, buy it genuine, and skip the &quot;inspired by&quot;
          listings that copy the typography, which are counterfeit-adjacent and worth
          avoiding entirely.
        </p>
      </div>

      <ProductCard product={mj} award="The original" />

      <Newsletter />
    </article>
  );
}

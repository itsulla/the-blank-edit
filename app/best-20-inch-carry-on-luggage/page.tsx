import type { Metadata } from "next";
import { getProduct } from "@/lib/products";
import ArticleHeader from "@/components/ArticleHeader";
import ProductCard from "@/components/ProductCard";
import ComparisonTable from "@/components/ComparisonTable";
import Newsletter from "@/components/Newsletter";

export const metadata: Metadata = {
  title: 'Best 20" Carry-On Luggage for 2026',
  description:
    'We packed and rolled the top 20-inch carry-on suitcases through real airports. Our picks for hardshell, budget, and one-bag travel — sized to actually fit the bin.',
};

const amazonbasics = getProduct("amazonbasics21");
const blast = getProduct("bagsmartBlast");

export default function CarryOnRoundup() {
  return (
    <article className="container-prose py-14">
      <ArticleHeader
        category="Carry-On Luggage · Buying guide"
        title='The best 20" carry-on luggage for 2026'
        standfirst="Most carry-ons that claim to fit the bin don't. We measured the popular spinners with their wheels on — the way airlines actually size them — and packed each for a real trip."
        updated="June 2026"
        readTime="9 min read"
      />

      <div className="prose-edit">
        <p>
          A 20-inch carry-on is the sweet spot: big enough for a four-day trip, small enough
          to clear even the stricter international bin limits. The catch is that
          &quot;20 inches&quot; almost never includes the wheels and handle — and the airline
          measures the whole bag. Below are the carry-ons we&apos;d actually fly with, starting
          with the best all-rounder.
        </p>
      </div>

      <h2 className="mt-10 font-serif text-2xl font-semibold">At a glance</h2>
      <ComparisonTable
        rows={[
          { product: amazonbasics, verdict: "Best value hardshell" },
          { product: blast, verdict: "Best one-bag alternative" },
        ]}
      />

      <div className="prose-edit">
        <h2>1. Best value: Amazon Basics 21&quot; Hardside</h2>
      </div>
      <ProductCard product={amazonbasics} rank={1} award="Best value" />
      <div className="prose-edit">
        <p>
          It isn&apos;t glamorous, but it&apos;s the carry-on we keep recommending to people
          who don&apos;t want to think about it. Under $70, a real hardshell that resists the
          belt, and four spinner wheels that track straight. The trade-off is the zip closure
          (an aluminium latch is more secure) and the anonymous looks — tie a ribbon on the
          handle so you can spot it.
        </p>

        <h2>2. The one-bag alternative: BAGSMART Blast</h2>
      </div>
      <ProductCard product={blast} rank={2} award="Best for one-bag travel" />
      <div className="prose-edit">
        <p>
          If your trips are short enough, the smartest carry-on might not be a roller at all.
          The Blast backpack counts as a personal item on most budget airlines, which means on
          the right fare you fly with zero bag fees. We gave it a{" "}
          <a href="/reviews/bagsmart-blast-backpack">full review here</a>.
        </p>

        <h2>How we&apos;d choose</h2>
        <ul>
          <li>
            <strong>Flying budget carriers?</strong> Measure your airline&apos;s exact bin and
            personal-item limits first — they&apos;re stricter and change often.
          </li>
          <li>
            <strong>Checking nothing for 3–4 days?</strong> A 20&quot; hardshell plus
            compression cubes is the move.
          </li>
          <li>
            <strong>Want zero bag fees?</strong> Go personal-item-only with a clamshell
            backpack.
          </li>
        </ul>

        <h2>Don&apos;t forget the cheap stuff that saves money</h2>
        <p>
          A $10 luggage scale pays for itself the first time it keeps you under the weight
          limit, and a set of packing cubes is what makes a small bag hold a real trip.
        </p>
      </div>

      <ProductCard product={getProduct("luggageScale")} />
      <ProductCard product={getProduct("compressionCubes")} />

      <Newsletter />
    </article>
  );
}

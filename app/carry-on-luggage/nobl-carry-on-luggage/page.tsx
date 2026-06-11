import type { Metadata } from "next";
import { getProduct, productLink } from "@/lib/products";
import ArticleHeader from "@/components/ArticleHeader";
import ProductCard from "@/components/ProductCard";
import AffiliateButton from "@/components/AffiliateButton";
import Newsletter from "@/components/Newsletter";

export const metadata: Metadata = {
  title: "NOBL Carry-On Luggage: What to Know Before You Buy (2026)",
  description:
    "NOBL is the fastest-rising name in carry-on luggage this year. Where to buy it, how it compares to Away and Amazon Basics, and whether the hype is justified.",
};

const nobl = getProduct("noblCarryOn");
const basics = getProduct("amazonbasics21");

export default function NoblGuide() {
  return (
    <article className="container-prose py-14">
      <ArticleHeader
        category="Carry-On Luggage · Brand watch"
        title="NOBL carry-on luggage: what to know before you buy"
        standfirst="Search interest in NOBL carry-ons is up roughly 8x year-over-year — the kind of curve Away rode a few years ago. Here's what's driving it, and how to decide if it's your bag."
        updated="June 2026"
        readTime="6 min read"
      />

      <div className="prose-edit">
        <p>
          Every couple of years a direct-to-consumer luggage brand breaks out of Instagram and
          into airports. Away did it. Monos did it. The search data says NOBL is doing it
          right now — interest has roughly octupled in a year, and it&apos;s climbing fastest
          among exactly the queries (&quot;nobl carry on luggage&quot;) that signal purchase
          research rather than idle curiosity.
        </p>

        <h2>What NOBL is</h2>
        <p>
          NOBL sells premium polycarbonate carry-ons primarily through its own site, in the
          ~$300 bracket — Away territory, not Amazon Basics territory. The pitch is the usual
          DTC trifecta: distinctive design you&apos;ll recognise at the carousel, premium
          materials, and a brand small enough that you won&apos;t see four of them at every
          gate. Yet.
        </p>

        <h2>The honest buying calculus</h2>
        <ul>
          <li>
            <strong>Buy it if</strong> you want the rising-brand cachet while it&apos;s still
            rising, and a ~$300 carry-on is comfortable spend. Early-curve DTC bags tend to
            have attentive customer service — the company is still earning its reputation.
          </li>
          <li>
            <strong>Wait if</strong> you need a decade of durability evidence. Young brands
            haven&apos;t had time to prove their wheels at year five — that&apos;s not a
            criticism, just arithmetic.
          </li>
          <li>
            <strong>Skip it if</strong> the bag is transport, not statement. A $60 hardshell
            does the physical job — see below.
          </li>
        </ul>
      </div>

      <div className="my-8 flex flex-wrap items-center gap-4 rounded-xl border border-line bg-white/60 p-5">
        <div className="flex-1">
          <div className="eyebrow mb-1">Where to buy</div>
          <p className="text-sm text-muted">
            NOBL sells direct via its own site; limited stock occasionally appears on Amazon.
          </p>
        </div>
        <div className="flex gap-3">
          <AffiliateButton href={productLink(nobl)} label="Search on Amazon" />
          <AffiliateButton href={nobl.externalUrl!} label="NOBL direct" subtle />
        </div>
      </div>

      <div className="prose-edit">
        <h2>The grounded alternative</h2>
        <p>
          If this article talked you <em>out</em> of a $300 statement bag, this is the one we
          recommend instead — a fifth of the price, and it does the same physical job:
        </p>
      </div>
      <ProductCard product={basics} award="The sensible alternative" />

      <div className="prose-edit">
        <p>
          And if what you actually want is to skip the overhead bin entirely, our{" "}
          <a href="/reviews/bagsmart-blast-backpack">BAGSMART Blast review</a> covers the
          personal-item-only route — zero bag fees on most budget fares.
        </p>
      </div>

      <Newsletter />
    </article>
  );
}

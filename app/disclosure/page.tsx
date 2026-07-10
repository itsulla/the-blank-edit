import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description:
    "How The Blank Edit earns money and how affiliate links work on this site.",
};

export default function DisclosurePage() {
  return (
    <div className="container-prose py-14">
      <h1 className="font-serif text-4xl font-semibold">Affiliate Disclosure</h1>
      <div className="prose-edit mt-8">
        <p>
          {site.name} is reader-supported. When you buy through affiliate links on this
          site, we may earn a small commission at no additional cost to you.
        </p>
        <h2>How it works</h2>
        <p>
          Many of the product links on this site are affiliate links — primarily through the
          Amazon Associates program. When you click one of these links and make a purchase
          on Amazon, we receive a small percentage of the sale. The price you pay is exactly
          the same whether you use our link or go directly to Amazon.
        </p>
        <h2>What this means for our content</h2>
        <p>
          Affiliate commissions never influence our recommendations. We choose which products
          to cover based on what POD sellers and screen printers actually search for and buy.
          We recommend products we believe offer genuine value based on their published
          specifications, pricing, and verified buyer reviews.
        </p>
        <h2>What we don&apos;t do</h2>
        <ul>
          <li>We do not accept paid placements or sponsored reviews</li>
          <li>We do not accept free product in exchange for coverage</li>
          <li>We do not claim hands-on testing or lab credentials we don&apos;t have</li>
          <li>We do not alter recommendations based on commission rates</li>
        </ul>
        <h2>Our research method</h2>
        <p>
          Our comparisons are based on manufacturer specifications, published product data,
          wholesale pricing from major distributors, and aggregated verified buyer reviews.
          When we cite a specific claim, we reference where the data came from.
        </p>
        <p>
          Questions about our disclosure policy? Email us at{" "}
          <a href={`mailto:${site.email}`} className="text-clay hover:text-clay-dark">
            {site.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}

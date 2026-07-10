import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "The Blank Edit helps print-on-demand sellers choose the right blank apparel through honest, data-driven comparisons.",
};

export default function AboutPage() {
  return (
    <div className="container-prose py-14">
      <h1 className="font-serif text-4xl font-semibold">About {site.name}</h1>
      <div className="prose-edit mt-8">
        <p>
          {site.name} exists because picking the right blank tee shouldn&apos;t require a
          spreadsheet and three Reddit threads.
        </p>
        <p>
          We compare Gildan, Comfort Colors, Bella+Canvas, Next Level, Hanes, Fruit of the
          Loom, and every other blank that matters to print-on-demand sellers and screen
          printers. Our comparisons are based on published specifications, manufacturer
          documentation, wholesale pricing data, and verified buyer reviews — not hands-on
          lab testing.
        </p>
        <h2>What we do</h2>
        <p>
          We research blank apparel so you can spend your time on designs instead of
          guessing which blank will shrink, which one holds ink, and which one your
          customers will actually keep wearing. Every article on this site answers a
          specific question a POD seller has asked.
        </p>
        <h2>How we make money</h2>
        <p>
          Some links on this site are affiliate links — primarily to Amazon. If you click
          one and make a purchase, we may earn a small commission at no extra cost to you.
          This never affects our recommendations. Full details are on our{" "}
          <Link href="/disclosure" className="text-clay hover:text-clay-dark">
            disclosure page
          </Link>
          .
        </p>
        <h2>What we don&apos;t do</h2>
        <p>
          We don&apos;t accept paid placements, sponsored reviews, or free product in
          exchange for coverage. We don&apos;t claim to have tested every blank in a lab.
          When we reference data, we cite where it came from — usually the
          manufacturer&apos;s spec sheet or aggregated buyer reviews.
        </p>
      </div>
    </div>
  );
}

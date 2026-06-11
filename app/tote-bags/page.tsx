import type { Metadata } from "next";
import Newsletter from "@/components/Newsletter";
import Disclosure from "@/components/Disclosure";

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

        <h2>Guides coming next</h2>
        <p>
          We&apos;re photographing and packing our shortlist now. First up:
        </p>
        <ul>
          <li>The best large canvas totes for work and commuting</li>
          <li>Designer tote dupes: the $30 bags that nail the $200 look</li>
          <li>Black canvas totes that don&apos;t show every scuff</li>
        </ul>
        <p>
          Want them first? Join the list below and we&apos;ll send the tote guide the day it
          goes live.
        </p>
      </div>

      <Newsletter />
    </div>
  );
}

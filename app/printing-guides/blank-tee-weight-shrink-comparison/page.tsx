import type { Metadata } from "next";
import Link from "next/link";
import { getProduct, productLink } from "@/lib/products";
import ArticleHeader from "@/components/ArticleHeader";
import Newsletter from "@/components/Newsletter";

export const metadata: Metadata = {
  title: "Blank Tee Weight & Shrink Comparison Table",
  description:
    "Every major blank tee compared on weight, fabric, shrinkage, construction, and print compatibility. The reference chart for POD sellers and screen printers.",
};

const specs: {
  id: string;
  weight: string;
  fabric: string;
  construction: string;
  shrinkage: string;
  dtg: boolean;
  screenPrint: boolean;
}[] = [
  { id: "gildan5000", weight: "5.3 oz", fabric: "100% cotton", construction: "Tubular", shrinkage: "3–5%", dtg: true, screenPrint: true },
  { id: "gildan64000", weight: "4.5 oz", fabric: "100% combed ringspun", construction: "Side-seamed", shrinkage: "2–4%", dtg: true, screenPrint: true },
  { id: "gildan5000L", weight: "5.3 oz", fabric: "100% cotton", construction: "Tubular (women's)", shrinkage: "3–5%", dtg: true, screenPrint: true },
  { id: "gildan18000", weight: "8.0 oz", fabric: "50/50 cotton/poly fleece", construction: "Tubular", shrinkage: "1–3%", dtg: false, screenPrint: true },
  { id: "comfortColors1717", weight: "6.1 oz", fabric: "100% ringspun, garment-dyed", construction: "Tubular", shrinkage: "1–3%", dtg: true, screenPrint: true },
  { id: "comfortColors6030", weight: "6.1 oz", fabric: "100% ringspun, garment-dyed", construction: "Tubular + pocket", shrinkage: "1–3%", dtg: true, screenPrint: true },
  { id: "bellaCanvas3001", weight: "4.2 oz", fabric: "100% Airlume ringspun", construction: "Side-seamed", shrinkage: "2–4%", dtg: true, screenPrint: true },
  { id: "bellaCanvas3001CVC", weight: "4.2 oz", fabric: "52/48 cotton/poly heather", construction: "Side-seamed", shrinkage: "1–3%", dtg: false, screenPrint: true },
  { id: "fruitOfTheLoom3931", weight: "5.0 oz", fabric: "100% cotton", construction: "Tubular", shrinkage: "3–5%", dtg: true, screenPrint: true },
  { id: "nextLevel3600", weight: "4.3 oz", fabric: "100% combed ringspun", construction: "Side-seamed", shrinkage: "2–4%", dtg: true, screenPrint: true },
  { id: "nextLevel6210", weight: "4.5 oz", fabric: "60/40 cotton/poly CVC", construction: "Side-seamed", shrinkage: "1–3%", dtg: true, screenPrint: true },
  { id: "hanes5250", weight: "5.2 oz", fabric: "100% cotton, soft-brushed", construction: "Tubular", shrinkage: "3–5%", dtg: true, screenPrint: true },
];

export default function BlankTeeWeightShrinkComparison() {
  return (
    <article className="container-prose py-14">
      <ArticleHeader
        category="Printing Guides · Reference"
        title="Blank Tee Weight and Shrink Comparison Table"
        standfirst="Every major blank compared on weight, fabric, shrinkage, construction, and print-method compatibility — the chart you bookmark."
        updated="July 2026"
        readTime="4 min read"
      />

      <div className="prose-edit">
        <p>
          This table covers the 12 most popular blank tees and sweatshirts in the POD and
          screen-printing market. All data comes from manufacturer spec sheets and
          aggregated buyer feedback — not lab testing. Bookmark this page; we update it
          when specs change.
        </p>
      </div>

      <h2 className="mt-10 font-serif text-2xl font-semibold">
        Complete comparison table
      </h2>

      <div className="my-6 overflow-x-auto rounded-xl border border-line">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-clay-light/50 text-left">
              <th className="px-4 py-3 font-semibold">Blank</th>
              <th className="px-4 py-3 font-semibold">Weight</th>
              <th className="px-4 py-3 font-semibold">Fabric</th>
              <th className="px-4 py-3 font-semibold">Construction</th>
              <th className="px-4 py-3 font-semibold">Shrinkage</th>
              <th className="px-4 py-3 font-semibold">DTG</th>
              <th className="px-4 py-3 font-semibold">Screen</th>
              <th className="px-4 py-3 font-semibold">Price</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {specs.map((s) => {
              const p = getProduct(s.id);
              return (
                <tr key={s.id} className="border-t border-line align-top">
                  <td className="px-4 py-3 font-semibold text-ink">{p.name}</td>
                  <td className="px-4 py-3 text-muted">{s.weight}</td>
                  <td className="px-4 py-3 text-muted">{s.fabric}</td>
                  <td className="px-4 py-3 text-muted">{s.construction}</td>
                  <td className="px-4 py-3 text-muted">{s.shrinkage}</td>
                  <td className="px-4 py-3">
                    <span className={s.dtg ? "font-semibold text-sage" : "text-muted"}>
                      {s.dtg ? "✓" : "✗"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={s.screenPrint ? "font-semibold text-sage" : "text-muted"}>
                      {s.screenPrint ? "✓" : "✗"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted">~${p.priceApprox}</td>
                  <td className="px-4 py-3">
                    <a
                      href={productLink(p)}
                      target="_blank"
                      rel="sponsored nofollow noopener"
                      className="whitespace-nowrap font-semibold text-clay hover:text-clay-dark"
                    >
                      Check price →
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="prose-edit">
        <h2>How to read this table</h2>
        <p>
          <strong>Weight (oz):</strong> Ounces per square yard. Heavier blanks (5+ oz) are
          more durable and better for screen printing. Lighter blanks (4–4.5 oz) are
          softer and drape better.
        </p>
        <p>
          <strong>Construction:</strong> Tubular shirts are cut from a single tube of
          fabric (cheaper, but can twist). Side-seamed shirts have two panels sewn at the
          sides (better fit, no torque).
        </p>
        <p>
          <strong>Shrinkage:</strong> Estimated on cold-wash, low-dry cycles. Garment-dyed
          blanks (Comfort Colors) are pre-washed and shrink least. Standard 100% cotton
          shrinks most. Always factor shrinkage into your sizing guidance.
        </p>
        <p>
          <strong>DTG / Screen Print:</strong> A check means the blank is commonly used
          and recommended for that method. An ✗ means the blank has compatibility issues
          — for example, the Gildan 18000 fleece and Bella+Canvas 3001CVC poly-blend both
          resist DTG pre-treatment.
        </p>

        <h2>Key takeaways</h2>
        <ul>
          <li>
            <strong>Budget tier:</strong>{" "}
            <Link href="/gildan-blanks">Gildan 5000</Link> and Fruit of the Loom 3931
            deliver solid 100% cotton at ~$6–7
          </li>
          <li>
            <strong>Premium comfort:</strong>{" "}
            <Link href="/reviews/bella-canvas-3001">Bella+Canvas 3001</Link> and{" "}
            <Link href="/reviews/comfort-colors-1717">Comfort Colors 1717</Link> feel
            substantially better and shrink less
          </li>
          <li>
            <strong>DTG-friendly:</strong> Stick to 100% cotton, ringspun, side-seamed
            blanks for the best DTG results
          </li>
          <li>
            <strong>Shrinkage management:</strong> Garment-dyed and blended fabrics shrink
            1–3%; plain 100% cotton shrinks 3–5%
          </li>
        </ul>

        <h2>FAQ</h2>

        <h3>What is the practical difference between 4 oz and 6 oz?</h3>
        <p>
          A 6 oz shirt is 50% heavier, noticeably thicker, and more durable. It feels
          premium and prints better with screen ink. A 4 oz shirt is softer, drapes more
          like a retail tee, and works better for DTG. The choice depends on your brand
          positioning and print method.
        </p>

        <h3>Will 3–5% shrinkage cause returns?</h3>
        <p>
          Not if you communicate it. Include wash-care guidance (cold water, air dry) with
          every order. Some sellers size up by default for 100% cotton blanks. Transparent
          sizing guidance turns shrinkage into a non-issue.
        </p>

        <h3>Can I DTG print on fleece (Gildan 18000)?</h3>
        <p>
          Results are poor. The fuzzy fleece surface and 50% polyester content resist
          pre-treatment and cause ink to sit on top rather than bond. Screen printing or
          embroidery are far better options for fleece blanks.
        </p>

        <p>
          For more detail on specific brands, browse our{" "}
          <Link href="/gildan-blanks">Gildan blanks</Link> and{" "}
          <Link href="/premium-blanks">premium blanks</Link> hubs, or read the{" "}
          <Link href="/gildan-vs-comfort-colors">Gildan vs Comfort Colors</Link>{" "}
          comparison.
        </p>
      </div>

      <Newsletter />
    </article>
  );
}

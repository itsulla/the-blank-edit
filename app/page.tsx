import Link from "next/link";
import { hubs } from "@/lib/site";
import { getProduct } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";

const featured = [
  {
    href: "/gildan-vs-comfort-colors",
    kicker: "Comparison",
    title: "Gildan vs Comfort Colors: which blank wins for your print shop?",
    blurb:
      "The two most popular blanks in POD, compared on price, weight, shrinkage, and printability.",
  },
  {
    href: "/reviews/bella-canvas-3001",
    kicker: "Review",
    title: "Bella+Canvas 3001 review: is the premium worth it?",
    blurb:
      "Airlume cotton, retail fit, and a price tag to match — we break down who should (and shouldn't) upgrade.",
  },
  {
    href: "/printing-guides/best-blanks-for-dtg-vs-screen-print",
    kicker: "Guide",
    title: "Best blanks for DTG vs screen print",
    blurb:
      "The fabric and construction details that make or break your print — and which blanks get each method right.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-wide grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <div className="eyebrow">Blank apparel, honestly compared</div>
            <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.05] sm:text-6xl">
              Pick the right blank before you print.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              We compare Gildan, Comfort Colors, Bella+Canvas, and every major blank tee on
              the specs that matter to POD sellers: weight, shrinkage, printability, and
              cost per unit. No paid placements — just data.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/gildan-vs-comfort-colors"
                className="rounded-full bg-clay px-6 py-3 font-semibold text-paper transition hover:bg-clay-dark"
              >
                Gildan vs Comfort Colors
              </Link>
              <Link
                href="/printing-guides"
                className="rounded-full border border-ink/20 px-6 py-3 font-semibold transition hover:border-clay hover:text-clay"
              >
                Printing guides
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-white/60 p-8">
            <div className="eyebrow mb-4">POD seller favourite</div>
            <ProductCard
              product={getProduct("comfortColors1717")}
              award="Most requested blank"
            />
          </div>
        </div>
      </section>

      <section className="container-wide py-16">
        <h2 className="font-serif text-3xl font-semibold">Browse by category</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {hubs.map((h) => (
            <Link
              key={h.slug}
              href={`/${h.slug}`}
              className="group rounded-2xl border border-line bg-white/50 p-7 transition hover:border-clay hover:shadow-sm"
            >
              <h3 className="font-serif text-2xl font-semibold group-hover:text-clay">
                {h.title}
              </h3>
              <p className="mt-2 text-muted">{h.blurb}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-clay">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-wide">
        <h2 className="font-serif text-3xl font-semibold">Latest from the edit</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {featured.map((f) => (
            <Link key={f.href} href={f.href} className="group">
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-line bg-white transition group-hover:opacity-90">
                <div className="h-full w-full bg-gradient-to-br from-clay-light to-line" />
              </div>
              <div className="eyebrow mt-4">{f.kicker}</div>
              <h3 className="mt-2 font-serif text-xl font-semibold leading-snug group-hover:text-clay">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{f.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="container-wide">
        <Newsletter />
      </div>
    </>
  );
}

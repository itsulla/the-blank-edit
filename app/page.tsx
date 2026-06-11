import Link from "next/link";
import { hubs } from "@/lib/site";
import { getProduct } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";

const featured = [
  {
    href: "/best-20-inch-carry-on-luggage",
    kicker: "Buying guide",
    title: 'The best 20" carry-on luggage for 2026',
    blurb:
      "We sized, packed, and rolled the top spinners through real airports. Here's what actually fits the bin.",
    image: getProduct("amazonbasics21").image,
  },
  {
    href: "/tote-bags/marc-jacobs-tote-bag-dupes",
    kicker: "Dupes",
    title: 'Marc Jacobs "The Tote Bag" dupes that hold up',
    blurb:
      "Four bags from $12 that nail the oversized canvas look — and what you give up with each.",
    image: getProduct("dreubea").image,
  },
  {
    href: "/tote-bags/best-tote-bags-for-work",
    kicker: "Buying guide",
    title: "The best tote bags for work",
    blurb:
      "Laptop-tested, commute-approved — led by the brand behind Amazon's #1 bestselling tote.",
    image: getProduct("bagsmartWorkTote").image,
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="container-wide grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <div className="eyebrow">Bags &amp; luggage, honestly reviewed</div>
            <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.05] sm:text-6xl">
              Carry only what&apos;s worth carrying.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              We test carry-ons, totes, and travel backpacks against the only question that
              matters: would we pack it for our own trip? No fluff, no paid placements.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/best-20-inch-carry-on-luggage"
                className="rounded-full bg-clay px-6 py-3 font-semibold text-paper transition hover:bg-clay-dark"
              >
                See the top carry-ons
              </Link>
              <Link
                href="/tote-bags"
                className="rounded-full border border-ink/20 px-6 py-3 font-semibold transition hover:border-clay hover:text-clay"
              >
                Browse tote guides
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-white/60 p-8">
            <div className="eyebrow mb-4">This week&apos;s pick</div>
            <ProductCard product={getProduct("bagsmartBlast")} award="Editor&apos;s choice" />
          </div>
        </div>
      </section>

      {/* Hubs */}
      <section className="container-wide py-16">
        <h2 className="font-serif text-3xl font-semibold">Start with your bag</h2>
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

      {/* Featured articles */}
      <section className="container-wide">
        <h2 className="font-serif text-3xl font-semibold">Latest from the edit</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {featured.map((f) => (
            <Link key={f.href} href={f.href} className="group">
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-line bg-white transition group-hover:opacity-90">
                {f.image ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={f.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-contain p-6"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-clay-light to-line" />
                )}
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

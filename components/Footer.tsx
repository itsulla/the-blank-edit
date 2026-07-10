import Link from "next/link";
import { site, hubs } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-clay-light/40">
      <div className="container-wide grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="font-serif text-lg font-semibold">{site.name}</div>
          <p className="mt-2 max-w-xs text-sm text-muted">{site.tagline}</p>
        </div>
        <div>
          <div className="eyebrow mb-3">Guides</div>
          <ul className="space-y-2 text-sm">
            {hubs.map((h) => (
              <li key={h.slug}>
                <Link href={`/${h.slug}`} className="text-muted hover:text-ink">
                  {h.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="eyebrow mb-3">Popular</div>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/gildan-vs-comfort-colors" className="text-muted hover:text-ink">
                Gildan vs Comfort Colors
              </Link>
            </li>
            <li>
              <Link href="/reviews/comfort-colors-1717" className="text-muted hover:text-ink">
                Comfort Colors 1717 review
              </Link>
            </li>
            <li>
              <Link href="/reviews/bella-canvas-3001" className="text-muted hover:text-ink">
                Bella+Canvas 3001 review
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="eyebrow mb-3">About</div>
          <p className="text-sm text-muted">
            We research blank apparel so POD sellers don&apos;t have to guess. Our
            comparisons are based on specs, buyer data, and print-shop experience — not
            paid placements.
          </p>
          <ul className="mt-3 space-y-1 text-sm">
            <li>
              <Link href="/disclosure" className="text-muted hover:text-ink">
                Affiliate disclosure
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-muted hover:text-ink">
                About us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-muted hover:text-ink">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-wide flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {site.name}. As an Amazon Associate we earn from
            qualifying purchases.
          </span>
          <span>{site.email}</span>
        </div>
      </div>
    </footer>
  );
}

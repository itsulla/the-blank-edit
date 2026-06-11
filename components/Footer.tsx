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
              <Link href="/best-20-inch-carry-on-luggage" className="text-muted hover:text-ink">
                Best 20&quot; carry-ons
              </Link>
            </li>
            <li>
              <Link href="/reviews/bagsmart-blast-backpack" className="text-muted hover:text-ink">
                BAGSMART Blast review
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="eyebrow mb-3">About</div>
          <p className="text-sm text-muted">
            We buy, pack, and travel with the bags we review. When you buy through our
            links we may earn a commission — it never changes our verdict.
          </p>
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

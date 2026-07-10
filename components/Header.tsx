import Link from "next/link";
import { site, hubs } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
      <div className="container-wide flex h-16 items-center justify-between">
        <Link href="/" className="font-serif text-xl font-semibold tracking-tight">
          {site.name}
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {hubs.map((h) => (
            <Link
              key={h.slug}
              href={`/${h.slug}`}
              className="text-sm font-medium text-muted transition hover:text-ink"
            >
              {h.title}
            </Link>
          ))}
        </nav>
        <Link
          href="/gildan-vs-comfort-colors"
          className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition hover:bg-clay"
        >
          Top comparison
        </Link>
      </div>
    </header>
  );
}

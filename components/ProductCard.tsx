import { Product } from "@/lib/products";
import AffiliateButton from "./AffiliateButton";
import StarRating from "./StarRating";

// Highlight card for a single product — used inline in articles and roundups.
export default function ProductCard({
  product,
  rank,
  award,
}: {
  product: Product;
  rank?: number;
  award?: string;
}) {
  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-line bg-white/70">
      <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start">
        {rank !== undefined && (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink font-serif text-lg font-semibold text-paper">
            {rank}
          </div>
        )}
        <div className="flex-1">
          {award && <div className="eyebrow mb-1">{award}</div>}
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-serif text-xl font-semibold">{product.name}</h3>
            <span className="text-sm font-medium text-muted">~${product.priceApprox}</span>
          </div>
          <div className="mt-1">
            <StarRating value={product.rating} />
          </div>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/85">{product.blurb}</p>
          <p className="mt-2 text-sm text-muted">
            <span className="font-semibold text-ink">Best for:</span> {product.bestFor}
          </p>
          <div className="mt-4">
            <AffiliateButton asin={product.asin} />
          </div>
        </div>
      </div>
    </div>
  );
}

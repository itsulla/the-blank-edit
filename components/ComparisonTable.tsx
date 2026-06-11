import { Product } from "@/lib/products";
import { amazonLink } from "@/lib/site";

// At-a-glance comparison. The "winner of" column gives scanners a reason to
// click each row's affiliate link.
export default function ComparisonTable({
  rows,
}: {
  rows: { product: Product; verdict: string }[];
}) {
  return (
    <div className="my-8 overflow-x-auto rounded-xl border border-line">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-clay-light/50 text-left">
            <th className="px-4 py-3 font-semibold">Bag</th>
            <th className="px-4 py-3 font-semibold">Best for</th>
            <th className="px-4 py-3 font-semibold">Score</th>
            <th className="px-4 py-3 font-semibold">Price</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody>
          {rows.map(({ product, verdict }) => (
            <tr key={product.id} className="border-t border-line align-top">
              <td className="px-4 py-3 font-semibold text-ink">{product.name}</td>
              <td className="px-4 py-3 text-muted">{verdict}</td>
              <td className="px-4 py-3 text-clay">{product.rating.toFixed(1)}</td>
              <td className="px-4 py-3 text-muted">~${product.priceApprox}</td>
              <td className="px-4 py-3">
                <a
                  href={amazonLink(product.asin)}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="whitespace-nowrap font-semibold text-clay hover:text-clay-dark"
                >
                  Check price →
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

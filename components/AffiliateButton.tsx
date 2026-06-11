import { amazonLink } from "@/lib/site";

// Affiliate CTA. rel="sponsored nofollow" is required by Amazon's operating
// agreement and Google's link guidance; target=_blank keeps the article open.
export default function AffiliateButton({
  asin,
  label = "Check price on Amazon",
  subtle = false,
}: {
  asin: string;
  label?: string;
  subtle?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition";
  const style = subtle
    ? "border border-ink/20 text-ink hover:border-clay hover:text-clay"
    : "bg-clay text-paper hover:bg-clay-dark shadow-sm";
  return (
    <a
      href={amazonLink(asin)}
      target="_blank"
      rel="sponsored nofollow noopener"
      className={`${base} ${style}`}
    >
      {label}
      <span aria-hidden>→</span>
    </a>
  );
}

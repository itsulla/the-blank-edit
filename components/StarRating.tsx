export default function StarRating({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${value} out of 5`}>
      <span className="text-clay" aria-hidden>
        {"★".repeat(full)}
        {half ? "⯨" : ""}
        <span className="text-line">{"★".repeat(5 - full - (half ? 1 : 0))}</span>
      </span>
      <span className="text-sm font-semibold text-ink">{value.toFixed(1)}</span>
    </span>
  );
}

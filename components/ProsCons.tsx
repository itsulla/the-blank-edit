export default function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <div className="my-8 grid gap-4 sm:grid-cols-2">
      <div className="rounded-xl border border-line bg-white/60 p-5">
        <div className="mb-3 flex items-center gap-2 font-semibold text-sage">
          <span className="text-lg">＋</span> What we liked
        </div>
        <ul className="space-y-2 text-sm text-ink/85">
          {pros.map((p) => (
            <li key={p} className="flex gap-2">
              <span className="text-sage">✓</span>
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-line bg-white/60 p-5">
        <div className="mb-3 flex items-center gap-2 font-semibold text-clay-dark">
          <span className="text-lg">－</span> Worth noting
        </div>
        <ul className="space-y-2 text-sm text-ink/85">
          {cons.map((c) => (
            <li key={c} className="flex gap-2">
              <span className="text-clay-dark">✗</span>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

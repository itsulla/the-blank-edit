import Disclosure from "./Disclosure";

export default function ArticleHeader({
  category,
  title,
  standfirst,
  updated,
  readTime,
}: {
  category: string;
  title: string;
  standfirst: string;
  updated: string;
  readTime: string;
}) {
  return (
    <header className="mb-10">
      <div className="eyebrow">{category}</div>
      <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.1] sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 text-xl leading-relaxed text-muted">{standfirst}</p>
      <div className="mt-5 flex items-center gap-3 text-sm text-muted">
        <span>By the Carry Edit team</span>
        <span aria-hidden>·</span>
        <span>Updated {updated}</span>
        <span aria-hidden>·</span>
        <span>{readTime}</span>
      </div>
      <div className="mt-6">
        <Disclosure />
      </div>
    </header>
  );
}

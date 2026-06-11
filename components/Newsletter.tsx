// Email capture. Wire `action` to your provider (ConvertKit / Beehiiv / etc.).
// Lead magnet: the carry-on packing + TSA-rules checklist referenced in articles.
export default function Newsletter() {
  return (
    <section className="my-14 rounded-2xl bg-ink px-6 py-10 text-paper sm:px-10">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
          Get the free carry-on packing checklist
        </h2>
        <p className="mt-3 text-paper/70">
          TSA size and liquid rules, a one-bag packing list, and the gear that earns its
          space. One email, no spam.
        </p>
        <form
          action="#"
          method="post"
          className="mt-6 flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            placeholder="you@email.com"
            aria-label="Email address"
            className="w-full rounded-full border border-paper/20 bg-paper/10 px-5 py-3 text-paper placeholder:text-paper/40 focus:border-clay focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-clay px-6 py-3 font-semibold text-paper transition hover:bg-clay-dark"
          >
            Send it
          </button>
        </form>
      </div>
    </section>
  );
}

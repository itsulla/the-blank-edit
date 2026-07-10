export default function Newsletter() {
  return (
    <section className="my-14 rounded-2xl bg-ink px-6 py-10 text-paper sm:px-10">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
          Get the free blank-tee cheat sheet
        </h2>
        <p className="mt-3 text-paper/70">
          Weight, shrinkage, and print-method compatibility for every major blank — one
          page, no spam.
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

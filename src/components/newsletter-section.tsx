"use client";

export function NewsletterSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
      <div className="grid gap-6 rounded-[2rem] bg-banner px-6 py-8 text-white lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-12">
        <div>
          <h2 className="max-w-[12ch] text-3xl font-black uppercase tracking-[-0.04em] sm:text-4xl lg:text-5xl">
            Stay upto date about our latest offers
          </h2>
        </div>
        <form
          className="flex flex-col gap-3 self-center rounded-[1.5rem] bg-white p-4 text-black shadow-card sm:flex-row"
          onSubmit={(event) => event.preventDefault()}
        >
          <label className="sr-only" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email address"
            className="h-12 flex-1 rounded-full border border-border bg-soft px-5 outline-none transition focus:border-black"
          />
          <button className="h-12 rounded-full bg-accent px-6 text-sm font-semibold text-white transition hover:opacity-90" type="submit">
            Subscribe to Newsletter
          </button>
        </form>
      </div>
    </section>
  );
}
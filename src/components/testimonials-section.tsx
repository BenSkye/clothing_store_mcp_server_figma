import { testimonials } from '@/data/homepage';

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex items-end justify-between gap-4">
        <h2 className="max-w-[12ch] text-3xl font-black uppercase tracking-[-0.04em] sm:text-4xl lg:text-5xl">
          Our Happy Customers
        </h2>
        <div className="hidden gap-2 lg:flex">
          <button aria-label="Previous testimonial" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white" type="button">
            ←
          </button>
          <button aria-label="Next testimonial" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white" type="button">
            →
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
        {testimonials.map((testimonial) => (
          <article key={testimonial.name} className="rounded-[1.75rem] border border-border bg-surface p-6 shadow-card">
            <div className="flex gap-1 text-sm text-black">
              {Array.from({ length: testimonial.rating }).map((_, index) => (
                <span key={`${testimonial.name}-${index}`} aria-hidden="true">
                  ★
                </span>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-soft text-sm font-bold">{testimonial.name.slice(0, 1)}</div>
              <div>
                <h3 className="text-sm font-semibold">{testimonial.name}</h3>
                <p className="text-xs text-muted">{testimonial.role}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-muted">“{testimonial.quote}”</p>
          </article>
        ))}
      </div>
    </section>
  );
}
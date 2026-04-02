import { styleCategories } from '@/data/homepage';

export function StyleSection() {
  return (
    <section id="browse-style" className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="rounded-[2rem] bg-[#ededed] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <h2 className="text-center text-3xl font-black uppercase tracking-[-0.04em] sm:text-4xl lg:text-5xl">
          Browse by dress style
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3 md:grid-rows-2">
          {styleCategories.map((item) => (
            <article
              key={item.title}
              className={`${item.span} group relative min-h-[190px] overflow-hidden rounded-[1.5rem] border border-white/70 bg-gradient-to-br from-white to-[#d6d6d6] p-6 shadow-card`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.9),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.12),transparent_35%)] opacity-80 transition group-hover:opacity-100" />
              <div className="relative z-10 flex h-full items-start">
                <span className="rounded-full bg-black/85 px-4 py-2 text-xl font-semibold text-white sm:text-2xl">
                  {item.title}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
import { statistics } from '@/data/homepage';

export function HeroSection() {
  return (
    <section id="top" className="bg-white">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 pb-8 pt-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pb-12 lg:pt-14">
        <div className="flex flex-col justify-center">
          <h1 className="max-w-[12ch] text-4xl font-black uppercase leading-[0.92] tracking-[-0.04em] sm:text-5xl lg:text-7xl">
            Find clothes that matches your style
          </h1>
          <p className="mt-6 max-w-[40rem] text-sm leading-7 text-muted sm:text-base">
            Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#new-arrivals"
              className="inline-flex h-14 items-center justify-center rounded-full bg-accent px-8 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Shop Now
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6 sm:gap-6">
            {statistics.map((item) => (
              <div key={item.label} className="min-w-0">
                <dt className="text-2xl font-bold tracking-tight sm:text-4xl">{item.value}</dt>
                <dd className="mt-1 text-xs leading-5 text-muted sm:text-sm">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#f5f5f5] to-[#e4e4e4] p-4 shadow-card lg:min-h-[620px] lg:p-6">
          <div className="absolute left-6 top-6 h-20 w-20 rounded-full bg-black/5 blur-2xl" />
          <div className="absolute bottom-6 right-6 h-32 w-32 rounded-full bg-black/10 blur-3xl" />
          <div className="flex h-full min-h-[480px] flex-col justify-end rounded-[1.5rem] border border-white/70 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.9),_rgba(255,255,255,0.45))] p-6 sm:p-10">
            <div className="ml-auto w-full max-w-[360px] rounded-[2rem] border border-white/80 bg-white/75 p-5 shadow-card backdrop-blur">
              <div className="aspect-[4/5] rounded-[1.5rem] bg-[linear-gradient(180deg,#d9d9d9_0%,#bfbfbf_100%)]" />
              <div className="mt-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">Premium Streetwear</p>
                  <p className="text-xs text-muted">Spring collection</p>
                </div>
                <div className="rounded-full bg-black px-4 py-2 text-xs font-semibold text-white">New</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
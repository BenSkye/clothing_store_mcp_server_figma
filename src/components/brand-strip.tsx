import { partners } from '@/data/homepage';

export function BrandStrip() {
  return (
    <section id="brands" className="border-y border-border bg-accent text-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-4 px-4 py-6 text-center text-sm font-bold tracking-[0.2em] sm:grid-cols-3 lg:grid-cols-5 lg:px-8">
        {partners.map((partner) => (
          <div key={partner} className="opacity-80">
            {partner}
          </div>
        ))}
      </div>
    </section>
  );
}
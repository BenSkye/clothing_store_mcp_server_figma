import { newArrivals, topSelling } from '@/data/homepage';
import { ProductCard } from './product-card';

export function ProductSection() {
  return (
    <>
      <section id="new-arrivals" className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading title="New Arrivals" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {newArrivals.map((item, index) => (
            <ProductCard
              key={item.name}
              name={item.name}
              price={item.price}
              originalPrice={item.originalPrice}
              discount={item.discount}
              tone={['warm', 'cool', 'neutral', 'ink'][index] as 'warm' | 'cool' | 'neutral' | 'ink'}
            />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <a href="#top-selling" className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-white px-7 text-sm font-semibold transition hover:bg-soft">
            View All
          </a>
        </div>
      </section>

      <section id="top-selling" className="mx-auto max-w-[1440px] px-4 py-2 sm:px-6 lg:px-8 lg:py-8">
        <SectionHeading title="Top Selling" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {topSelling.map((item, index) => (
            <ProductCard
              key={item.name}
              name={item.name}
              price={item.price}
              originalPrice={item.originalPrice}
              discount={item.discount}
              tone={['neutral', 'warm', 'cool', 'ink'][index] as 'warm' | 'cool' | 'neutral' | 'ink'}
            />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <a href="#browse-style" className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-white px-7 text-sm font-semibold transition hover:bg-soft">
            View All
          </a>
        </div>
      </section>
    </>
  );
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-black uppercase tracking-[-0.04em] sm:text-4xl lg:text-5xl">{title}</h2>
    </div>
  );
}
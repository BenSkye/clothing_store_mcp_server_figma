'use client';

import { useMemo, useState } from 'react';
import { CatalogProductCard } from '@/components/catalog-product-card';
import { FilterPanel } from '@/components/filter-panel';
import { NewsletterSection } from '@/components/newsletter-section';
import { ShopHeader } from '@/components/shop-header';
import { SiteFooter } from '@/components/site-footer';
import { catalogProducts } from '@/data/catalog';

export default function CategoryPage() {
  const [openFilters, setOpenFilters] = useState(false);
  const products = useMemo(() => catalogProducts.filter((item) => item.category === 'casual').slice(0, 9), []);

  return (
    <main className="min-h-screen bg-[#f2f2f2] text-black">
      <div className="bg-black px-4 py-2 text-center text-xs text-white">Sign up and get 20% off to your first order. <span className="underline">Sign Up Now</span></div>
      <ShopHeader />

      <section className="mx-auto max-w-[1240px] px-4 pb-12 pt-5 sm:px-6 lg:px-8">
        <div className="mb-5 text-sm text-black/60">Home › <span className="text-black">Casual</span></div>

        <div className="mb-4 flex items-center justify-between md:hidden">
          <h1 className="text-3xl font-bold">Casual</h1>
          <button type="button" onClick={() => setOpenFilters(true)} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-soft">
            ⚙
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-[295px_1fr]">
          <div className="hidden md:block">
            <FilterPanel />
          </div>

          <div>
            <div className="mb-5 hidden items-center justify-between md:flex">
              <h1 className="text-4xl font-bold">Casual</h1>
              <p className="text-sm text-black/60">Showing 1-10 of 100 Products &nbsp; Sort by: <span className="font-semibold text-black">Most Popular</span></p>
            </div>

            <div className="grid gap-x-5 gap-y-8 grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <CatalogProductCard key={product.slug} product={product} />
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-border pt-5 text-sm">
              <button type="button" className="rounded-lg border border-border px-4 py-2">← Previous</button>
              <div className="flex items-center gap-2 text-black/60">
                <span className="rounded-md bg-black/5 px-3 py-2 text-black">1</span>
                <span>2</span>
                <span>3</span>
                <span>...</span>
                <span>9</span>
                <span>10</span>
              </div>
              <button type="button" className="rounded-lg border border-border px-4 py-2">Next →</button>
            </div>
          </div>
        </div>
      </section>

      <NewsletterSection />
      <SiteFooter />

      {openFilters ? (
        <div className="fixed inset-0 z-50 bg-black/30 md:hidden" onClick={() => setOpenFilters(false)}>
          <div className="absolute bottom-0 left-0 right-0 max-h-[90vh] overflow-y-auto" onClick={(event) => event.stopPropagation()}>
            <FilterPanel mobile onClose={() => setOpenFilters(false)} />
          </div>
        </div>
      ) : null}
    </main>
  );
}

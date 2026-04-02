import Link from 'next/link';
import { CatalogProductCard } from '@/components/catalog-product-card';
import { NewsletterSection } from '@/components/newsletter-section';
import { RatingStars } from '@/components/rating-stars';
import { ReviewCard } from '@/components/review-card';
import { ShopHeader } from '@/components/shop-header';
import { SiteFooter } from '@/components/site-footer';
import { catalogProducts, reviewItems } from '@/data/catalog';

export default function ProductDetailPage() {
  const product = catalogProducts.find((item) => item.slug === 'one-life-graphic-t-shirt') ?? catalogProducts[0];
  const related = catalogProducts.filter((item) => item.slug !== product.slug).slice(0, 4);

  return (
    <main className="min-h-screen bg-[#f2f2f2] text-black">
      <div className="bg-black px-4 py-2 text-center text-xs text-white">Sign up and get 20% off to your first order. <span className="underline">Sign Up Now</span></div>
      <ShopHeader />

      <section className="mx-auto max-w-[1240px] px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        <div className="text-sm text-black/60">Home › Shop › Men › <span className="text-black">T-shirts</span></div>

        <div className="mt-5 grid gap-7 lg:grid-cols-[1fr_1fr]">
          <div className="grid gap-4 md:grid-cols-[152px_1fr]">
            <div className="order-2 grid grid-cols-3 gap-3 md:order-1 md:grid-cols-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className={`aspect-[4/5] rounded-xl border ${i === 0 ? 'border-black' : 'border-border'} bg-gradient-to-br from-[#d1d8c7] to-[#6d7655]`} />
              ))}
            </div>
            <div className="order-1 aspect-[4/5] rounded-2xl bg-gradient-to-br from-[#c8d0bf] to-[#5f6849] md:order-2" />
          </div>

          <div>
            <h1 className="text-3xl font-black uppercase md:text-4xl">{product.name}</h1>
            <div className="mt-3 flex items-center gap-3">
              <RatingStars rating={product.rating} size="md" />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-3xl font-bold">
              <span>${product.price}</span>
              {product.originalPrice ? <span className="text-black/40 line-through">${product.originalPrice}</span> : null}
              {product.discount ? <span className="rounded-full bg-[#ff33331a] px-3 py-1 text-base font-semibold text-[#ff3333]">{product.discount}</span> : null}
            </div>
            <p className="mt-4 border-b border-border pb-5 text-black/60">This graphic t-shirt is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.</p>

            <div className="mt-5 border-b border-border pb-5">
              <p className="mb-3 text-sm text-black/60">Select Colors</p>
              <div className="flex gap-3">
                <span className="h-9 w-9 rounded-full bg-[#4f4631]" />
                <span className="h-9 w-9 rounded-full bg-[#314f4a]" />
                <span className="h-9 w-9 rounded-full bg-[#31344f]" />
              </div>
            </div>

            <div className="mt-5 border-b border-border pb-5">
              <p className="mb-3 text-sm text-black/60">Choose Size</p>
              <div className="flex flex-wrap gap-2">
                {['Small', 'Medium', 'Large', 'X-Large'].map((size) => (
                  <span key={size} className={`rounded-full px-5 py-2 text-sm ${size === 'Large' ? 'bg-black text-white' : 'bg-soft text-black/60'}`}>
                    {size}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              <div className="flex h-12 items-center justify-between rounded-full bg-soft px-5 text-lg w-[170px]">
                <span>−</span>
                <span className="text-sm font-semibold">1</span>
                <span>+</span>
              </div>
              <button type="button" className="h-12 flex-1 rounded-full bg-black px-6 text-sm font-semibold text-white">Add to Cart</button>
            </div>
          </div>
        </div>

        <div className="mt-10 border-b border-border">
          <div className="grid grid-cols-3 text-center text-sm sm:text-base">
            <span className="border-b-2 border-transparent pb-4 text-black/60">Product Details</span>
            <span className="border-b-2 border-black pb-4 font-semibold">Rating & Reviews</span>
            <span className="border-b-2 border-transparent pb-4 text-black/60">FAQs</span>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold">All Reviews <span className="text-base font-normal text-black/60">(451)</span></h2>
          <div className="flex gap-2">
            <button type="button" className="rounded-full bg-soft px-4 py-2 text-sm">⚙</button>
            <button type="button" className="rounded-full bg-soft px-4 py-2 text-sm">Latest ▾</button>
            <button type="button" className="rounded-full bg-black px-5 py-2 text-sm text-white">Write a Review</button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {reviewItems.map((review) => (
            <ReviewCard key={review.name} name={review.name} rating={review.rating} text={review.text} date={review.date} />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button type="button" className="rounded-full border border-border px-6 py-3 text-sm font-semibold">Load More Reviews</button>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 pb-14 sm:px-6 lg:px-8">
        <h2 className="text-center text-4xl font-black uppercase tracking-tight">You might also like</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {related.map((item) => (
            <CatalogProductCard key={item.slug} product={item} />
          ))}
        </div>
        <div className="mt-8 text-center text-sm text-black/60">
          <Link href="/shop/category/casual" className="underline">Back to category</Link>
        </div>
      </section>

      <NewsletterSection />
      <SiteFooter />
    </main>
  );
}

'use client';

import { NewsletterSection } from '@/components/newsletter-section';
import { OrderSummary } from '@/components/order-summary';
import { ShopHeader } from '@/components/shop-header';
import { SiteFooter } from '@/components/site-footer';

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-[#f2f2f2] text-black">
      <div className="bg-black px-4 py-2 text-center text-xs text-white">Sign up and get 20% off to your first order. <span className="underline">Sign Up Now</span></div>
      <ShopHeader />

      <section className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="text-sm text-black/60">Home › Cart › <span className="text-black">Checkout</span></div>
        <h1 className="mt-3 text-4xl font-black uppercase">Checkout</h1>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <form className="space-y-5 rounded-2xl border border-border bg-white p-6" onSubmit={(e) => e.preventDefault()}>
            <h2 className="text-2xl font-bold">Billing details</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm">
                <span className="mb-2 block text-black/60">First name</span>
                <input className="h-11 w-full rounded-xl border border-border bg-soft px-4 outline-none" placeholder="John" />
              </label>
              <label className="text-sm">
                <span className="mb-2 block text-black/60">Last name</span>
                <input className="h-11 w-full rounded-xl border border-border bg-soft px-4 outline-none" placeholder="Doe" />
              </label>
              <label className="text-sm sm:col-span-2">
                <span className="mb-2 block text-black/60">Email</span>
                <input type="email" className="h-11 w-full rounded-xl border border-border bg-soft px-4 outline-none" placeholder="john@example.com" />
              </label>
              <label className="text-sm sm:col-span-2">
                <span className="mb-2 block text-black/60">Address</span>
                <input className="h-11 w-full rounded-xl border border-border bg-soft px-4 outline-none" placeholder="123 Main Street" />
              </label>
              <label className="text-sm">
                <span className="mb-2 block text-black/60">City</span>
                <input className="h-11 w-full rounded-xl border border-border bg-soft px-4 outline-none" placeholder="HCM City" />
              </label>
              <label className="text-sm">
                <span className="mb-2 block text-black/60">Postal code</span>
                <input className="h-11 w-full rounded-xl border border-border bg-soft px-4 outline-none" placeholder="700000" />
              </label>
            </div>

            <h2 className="pt-2 text-2xl font-bold">Payment</h2>
            <div className="space-y-3 text-sm">
              <label className="flex items-center gap-3 rounded-xl border border-border bg-soft px-4 py-3">
                <input type="radio" name="payment" defaultChecked />
                Credit / Debit Card
              </label>
              <label className="flex items-center gap-3 rounded-xl border border-border bg-soft px-4 py-3">
                <input type="radio" name="payment" />
                PayPal
              </label>
              <label className="flex items-center gap-3 rounded-xl border border-border bg-soft px-4 py-3">
                <input type="radio" name="payment" />
                Cash on Delivery
              </label>
            </div>
          </form>

          <OrderSummary subtotal={565} discount={113} deliveryFee={15} actionLabel="Place Order" actionHref="/shop/category/casual" />
        </div>
      </section>

      <NewsletterSection />
      <SiteFooter />
    </main>
  );
}

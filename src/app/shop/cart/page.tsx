import { CartItemRow } from '@/components/cart-item-row';
import { NewsletterSection } from '@/components/newsletter-section';
import { OrderSummary } from '@/components/order-summary';
import { ShopHeader } from '@/components/shop-header';
import { SiteFooter } from '@/components/site-footer';

const cartItems = [
  {
    name: 'Gradient Graphic T-shirt',
    size: 'Large',
    color: 'White',
    price: 145,
    qty: 1,
    tone: 'from-[#dce9ff] to-[#8aa8e4]'
  },
  {
    name: 'Checkered Shirt',
    size: 'Medium',
    color: 'Red',
    price: 180,
    qty: 1,
    tone: 'from-[#ddd8e8] to-[#66708a]'
  },
  {
    name: 'Skinny Fit Jeans',
    size: 'Large',
    color: 'Blue',
    price: 240,
    qty: 1,
    tone: 'from-[#c7d6ea] to-[#597ca2]'
  }
] as const;

export default function CartPage() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <main className="min-h-screen bg-[#f2f2f2] text-black">
      <div className="bg-black px-4 py-2 text-center text-xs text-white">Sign up and get 20% off to your first order. <span className="underline">Sign Up Now</span></div>
      <ShopHeader />

      <section className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="text-sm text-black/60">Home › <span className="text-black">Cart</span></div>
        <h1 className="mt-3 text-4xl font-black uppercase">Your cart</h1>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <CartItemRow key={item.name} name={item.name} size={item.size} color={item.color} price={item.price} qty={item.qty} tone={item.tone} />
            ))}
          </div>
          <OrderSummary subtotal={subtotal} discount={113} deliveryFee={15} actionLabel="Go to Checkout" actionHref="/shop/checkout" />
        </div>
      </section>

      <NewsletterSection />
      <SiteFooter />
    </main>
  );
}

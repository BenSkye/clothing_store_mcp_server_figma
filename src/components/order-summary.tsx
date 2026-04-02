type OrderSummaryProps = {
  subtotal: number;
  discount: number;
  deliveryFee: number;
  actionLabel: string;
  actionHref: string;
};

export function OrderSummary({ subtotal, discount, deliveryFee, actionLabel, actionHref }: OrderSummaryProps) {
  const total = subtotal - discount + deliveryFee;

  return (
    <aside className="rounded-2xl border border-border bg-white p-6">
      <h3 className="text-2xl font-bold">Order Summary</h3>

      <dl className="mt-6 space-y-4 text-base">
        <div className="flex items-center justify-between text-black/60">
          <dt>Subtotal</dt>
          <dd className="text-black">${subtotal}</dd>
        </div>
        <div className="flex items-center justify-between text-black/60">
          <dt>Discount (-20%)</dt>
          <dd className="text-red-500">-${discount}</dd>
        </div>
        <div className="flex items-center justify-between text-black/60">
          <dt>Delivery Fee</dt>
          <dd className="text-black">${deliveryFee}</dd>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-4 text-xl font-bold text-black">
          <dt>Total</dt>
          <dd>${total}</dd>
        </div>
      </dl>

      <div className="mt-5 flex gap-2 rounded-full bg-soft p-2">
        <input
          type="text"
          placeholder="Add promo code"
          className="h-10 w-full rounded-full bg-transparent px-4 text-sm outline-none"
        />
        <button type="button" className="rounded-full bg-black px-5 text-sm font-semibold text-white">
          Apply
        </button>
      </div>

      <a href={actionHref} className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
        {actionLabel} →
      </a>
    </aside>
  );
}

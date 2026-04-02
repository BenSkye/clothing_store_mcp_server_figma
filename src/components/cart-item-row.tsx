type CartItemRowProps = {
  name: string;
  size: string;
  color: string;
  price: number;
  qty: number;
  tone: string;
};

export function CartItemRow({ name, size, color, price, qty, tone }: CartItemRowProps) {
  return (
    <article className="flex gap-4 rounded-2xl border border-border bg-white p-4">
      <div className={`h-24 w-24 shrink-0 rounded-xl bg-gradient-to-br ${tone}`} />
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-2 text-lg font-bold leading-6">{name}</h3>
            <button type="button" aria-label="Remove item" className="text-red-500">
              🗑
            </button>
          </div>
          <p className="mt-1 text-sm text-black/60">Size: {size}</p>
          <p className="text-sm text-black/60">Color: {color}</p>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-2xl font-bold">${price}</p>
          <div className="flex items-center gap-5 rounded-full bg-soft px-4 py-2 text-sm font-semibold">
            <span>−</span>
            <span>{qty}</span>
            <span>+</span>
          </div>
        </div>
      </div>
    </article>
  );
}

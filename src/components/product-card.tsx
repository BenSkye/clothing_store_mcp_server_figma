type ProductCardProps = {
  name: string;
  price: string;
  originalPrice: string;
  discount: string;
  tone: 'warm' | 'cool' | 'neutral' | 'ink';
};

const toneStyles: Record<ProductCardProps['tone'], string> = {
  warm: 'from-[#f6d9c3] to-[#c58d64]',
  cool: 'from-[#d7e2f7] to-[#9eb2db]',
  neutral: 'from-[#f1f1f1] to-[#cccccc]',
  ink: 'from-[#d6d6d6] to-[#8a8a8a]'
};

export function ProductCard({ name, price, originalPrice, discount, tone }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-border bg-surface p-3 shadow-card transition hover:-translate-y-1 hover:shadow-lg">
      <div className={`aspect-[4/5] rounded-[1.35rem] bg-gradient-to-br ${toneStyles[tone]}`} />
      <div className="px-2 pb-2 pt-4">
        <h3 className="text-sm font-semibold leading-6 sm:text-base">{name}</h3>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm font-semibold">
          <span>{price}</span>
          {originalPrice ? <span className="text-muted line-through">{originalPrice}</span> : null}
          {discount ? <span className="rounded-full bg-black px-2 py-0.5 text-xs text-white">{discount}</span> : null}
        </div>
      </div>
    </article>
  );
}
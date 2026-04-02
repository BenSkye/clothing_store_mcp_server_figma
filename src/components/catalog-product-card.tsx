import Link from 'next/link';
import type { CatalogProduct } from '@/data/catalog';
import { RatingStars } from './rating-stars';

const tones: Record<CatalogProduct['imageTone'], string> = {
  warm: 'from-[#f5bf9a] to-[#cf7841]',
  cool: 'from-[#dce9ff] to-[#8aa8e4]',
  neutral: 'from-[#efefef] to-[#cfcfcf]',
  ink: 'from-[#ddd8e8] to-[#66708a]',
  rose: 'from-[#f4d6db] to-[#bc7881]',
  olive: 'from-[#cdd6c2] to-[#65724f]',
  denim: 'from-[#c7d6ea] to-[#597ca2]'
};

type CatalogProductCardProps = {
  product: CatalogProduct;
};

export function CatalogProductCard({ product }: CatalogProductCardProps) {
  return (
    <article>
      <Link href={`/shop/product/${product.slug}`} className="block overflow-hidden rounded-2xl border border-border bg-[#f0eeed] p-3 transition hover:-translate-y-0.5">
        <div className={`aspect-[4/5] rounded-xl bg-gradient-to-br ${tones[product.imageTone]}`} />
      </Link>
      <h3 className="mt-3 text-lg font-bold leading-6">{product.name}</h3>
      <div className="mt-1">
        <RatingStars rating={product.rating} />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xl font-bold">
        <span>${product.price}</span>
        {product.originalPrice ? <span className="text-black/40 line-through">${product.originalPrice}</span> : null}
        {product.discount ? <span className="rounded-full bg-[#ff33331a] px-2 py-0.5 text-xs font-semibold text-[#ff3333]">{product.discount}</span> : null}
      </div>
    </article>
  );
}

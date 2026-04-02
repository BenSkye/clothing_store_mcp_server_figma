import Link from 'next/link';

const navItems = [
  { label: 'Shop', href: '/shop/category/casual' },
  { label: 'On Sale', href: '/shop/category/casual' },
  { label: 'New Arrivals', href: '/#new-arrivals' },
  { label: 'Brands', href: '/#brands' }
] as const;

export function ShopHeader() {
  return (
    <header className="border-b border-border bg-white">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Open navigation" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-lg md:hidden">
            ☰
          </button>
          <Link href="/" className="text-2xl font-black tracking-tight">
            SHOP.CO
          </Link>
        </div>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="text-sm text-black/80 transition hover:text-black">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden flex-1 rounded-full bg-soft px-4 py-3 text-sm text-muted md:flex md:max-w-[520px]">⌕ Search for products...</div>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Search" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white md:hidden">
            ⌕
          </button>
          <Link href="/shop/cart" aria-label="Cart" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white">
            🛒
          </Link>
          <button type="button" aria-label="Account" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white">
            👤
          </button>
        </div>
      </div>
    </header>
  );
}

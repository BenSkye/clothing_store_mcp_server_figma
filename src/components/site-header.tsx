import { navigationItems } from '@/data/homepage';

export function SiteHeader() {
  const navLinks = [
    { label: 'Shop', href: '#top' },
    { label: 'On Sale', href: '#top-selling' },
    { label: 'New Arrivals', href: '#new-arrivals' },
    { label: 'Brands', href: '#brands' }
  ] as const;

  return (
    <header className="border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            aria-label="Open menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-xl md:hidden"
            type="button"
          >
            ☰
          </button>
          <a href="#top" className="text-xl font-black tracking-tight sm:text-2xl">
            SHOP.CO
          </a>
        </div>

        <nav className="hidden items-center gap-8 text-sm font-medium text-text md:flex">
          {navLinks.map((item) => (
            <a key={item.label} href={item.href} className="transition hover:opacity-60">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-3 md:flex-none">
          <label className="hidden min-w-0 flex-1 items-center gap-3 rounded-full bg-soft px-4 py-3 text-sm text-muted md:flex md:w-[420px] lg:w-[577px]">
            <span aria-hidden="true">⌕</span>
            <span className="truncate">Search for products...</span>
          </label>
          <button aria-label="Search" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white md:hidden" type="button">
            ⌕
          </button>
          <button aria-label="View cart" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white" type="button">
            🛒
          </button>
          <button aria-label="Open profile" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white" type="button">
            👤
          </button>
        </div>
      </div>
    </header>
  );
}
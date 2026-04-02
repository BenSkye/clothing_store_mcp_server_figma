const helpColumns = [
  {
    title: 'Company',
    items: ['About', 'Features', 'Works', 'Career']
  },
  {
    title: 'Help',
    items: ['Customer Support', 'Delivery Details', 'Terms & Conditions', 'Privacy Policy']
  },
  {
    title: 'FAQ',
    items: ['Account', 'Manage Deliveries', 'Orders', 'Payments']
  },
  {
    title: 'Resources',
    items: ['Free eBooks', 'Development Tutorial', 'How to - Blog', 'YouTube Playlist']
  }
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1.8fr]">
          <div>
            <a href="#top" className="text-2xl font-black tracking-tight">
              SHOP.CO
            </a>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted">
              We have clothes that suits your style and which you’re proud to wear. From women to men.
            </p>
            <div className="mt-6 flex gap-3">
              {['IG', 'X', 'FB', 'GH'].map((item) => (
                <span key={item} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-soft text-xs font-bold">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {helpColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">{column.title}</h3>
                <ul className="mt-4 space-y-3 text-sm text-muted">
                  {column.items.map((item) => (
                    <li key={item}>
                      <a href="#top" className="transition hover:text-black">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2000-2021, All rights reserved</p>
          <div className="flex flex-wrap gap-2">
            {['Visa', 'MC', 'PayPal', 'Apple Pay', 'G Pay'].map((item) => (
              <span key={item} className="rounded-full border border-border bg-white px-3 py-1 text-xs font-medium">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
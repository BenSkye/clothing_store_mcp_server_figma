type FilterPanelProps = {
  mobile?: boolean;
  onClose?: () => void;
};

const sections = ['T-shirts', 'Shorts', 'Shirts', 'Hoodie', 'Jeans'] as const;
const sizes = ['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '3X-Large', '4X-Large'] as const;
const styles = ['Casual', 'Formal', 'Party', 'Gym'] as const;

export function FilterPanel({ mobile = false, onClose }: FilterPanelProps) {
  return (
    <aside className={`${mobile ? 'w-full rounded-t-2xl border-none' : 'rounded-2xl border'} border-border bg-white p-5`}>
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">Filters</h3>
        <button type="button" onClick={onClose} className="text-xl text-black/50" aria-label="Close filters">
          ✕
        </button>
      </div>

      <div className="mt-5 space-y-5 border-t border-border pt-5">
        <div className="space-y-4">
          {sections.map((item) => (
            <div key={item} className="flex items-center justify-between text-black/60">
              <span>{item}</span>
              <span>›</span>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-5">
          <div className="flex items-center justify-between">
            <h4 className="text-3 font-bold">Price</h4>
            <span>⌃</span>
          </div>
          <div className="mt-4 h-2 rounded-full bg-soft">
            <div className="relative h-2 rounded-full bg-black">
              <span className="absolute -left-2 -top-1.5 h-5 w-5 rounded-full bg-black" />
              <span className="absolute -right-2 -top-1.5 h-5 w-5 rounded-full bg-black" />
            </div>
          </div>
          <div className="mt-2 flex justify-between text-sm">
            <span>$50</span>
            <span>$200</span>
          </div>
        </div>

        <div className="border-t border-border pt-5">
          <div className="flex items-center justify-between">
            <h4 className="font-bold">Colors</h4>
            <span>⌃</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {['#00C12B', '#F50606', '#F5DD06', '#F57906', '#06CAF5', '#063AF5', '#7D06F5', '#F506A4', '#FFFFFF', '#000000'].map((color, index) => (
              <span key={color} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10" style={{ backgroundColor: color }}>
                {index === 5 ? '✓' : ''}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-5">
          <div className="flex items-center justify-between">
            <h4 className="font-bold">Size</h4>
            <span>⌃</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {sizes.map((size) => (
              <span key={size} className={`rounded-full px-4 py-2 text-sm ${size === 'Large' ? 'bg-black text-white' : 'bg-soft text-black/60'}`}>
                {size}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-5">
          <div className="flex items-center justify-between">
            <h4 className="font-bold">Dress Style</h4>
            <span>⌃</span>
          </div>
          <div className="mt-4 space-y-4 text-black/60">
            {styles.map((item) => (
              <div key={item} className="flex items-center justify-between">
                <span>{item}</span>
                <span>›</span>
              </div>
            ))}
          </div>
        </div>

        <button type="button" className="w-full rounded-full bg-black py-3 text-sm font-semibold text-white">
          Apply Filter
        </button>
      </div>
    </aside>
  );
}

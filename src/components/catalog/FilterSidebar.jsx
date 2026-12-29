import { RotateCcw, Star } from 'lucide-react'
import { formatINR } from '../../utils/format'

export default function FilterSidebar({
  categories,
  categoryCounts = {},
  brands,
  brandCounts = {},
  totalCount = 0,
  maxCatalogPrice,
  selectedCategory,
  onCategoryChange,
  selectedBrands,
  onToggleBrand,
  priceRange,
  onPriceChange,
  minRating,
  onRatingChange,
  inStockOnly,
  onInStockChange,
  onReset,
}) {
  return (
    <aside className="bg-surface border border-line rounded-xl p-4 sm:p-5 space-y-6 h-fit sticky top-20">
      <div className="flex items-center justify-between pb-3 border-b border-line">
        <h3 className="font-display font-bold text-sm uppercase tracking-wider text-ink">
          Filters
        </h3>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Categories */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
          Category
        </h4>
        <div className="space-y-1">
          <button
            onClick={() => onCategoryChange('All')}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-badge text-badge-fg font-semibold'
                : 'text-ink-muted hover:bg-surface-alt hover:text-ink'
            }`}
          >
            <span>All Categories</span>
            <span className="text-[11px] font-mono opacity-75">{totalCount}</span>
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-badge text-badge-fg font-semibold'
                  : 'text-ink-muted hover:bg-surface-alt hover:text-ink'
              }`}
            >
              <span className="truncate">{cat}</span>
              <span className="text-[11px] font-mono opacity-75">
                {categoryCounts[cat] || 0}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Slider */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            Max Price
          </h4>
          <span className="text-xs font-bold font-mono text-ink">
            {formatINR(priceRange)}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={maxCatalogPrice}
          step={maxCatalogPrice > 5000 ? 100 : 10}
          value={priceRange}
          onChange={(e) => onPriceChange(Number(e.target.value))}
          className="w-full theme-range"
        />
        <div className="flex justify-between text-[10px] font-mono text-ink-muted">
          <span>₹0</span>
          <span>{formatINR(maxCatalogPrice)}</span>
        </div>
      </div>

      {/* Brands */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
          Brand
        </h4>
        <div className="space-y-1.5">
          {brands.map((brand) => {
            const checked = selectedBrands.includes(brand)
            return (
              <label
                key={brand}
                className="flex items-center justify-between text-sm text-ink cursor-pointer select-none"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleBrand(brand)}
                    className="w-4 h-4 rounded accent-[var(--theme-primary)] cursor-pointer"
                  />
                  <span className={`truncate ${checked ? 'font-semibold' : 'text-ink-muted'}`}>
                    {brand}
                  </span>
                </span>
                <span className="text-[11px] font-mono text-ink-muted ml-2">
                  {brandCounts[brand] || 0}
                </span>
              </label>
            )
          })}
        </div>
      </div>

      {/* Rating */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
          Customer Rating
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {[0, 4.5, 4.7, 4.8].map((rating) => (
            <button
              key={rating}
              onClick={() => onRatingChange(rating)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                minRating === rating
                  ? 'bg-primary text-primary-fg border-primary'
                  : 'bg-bg border-line text-ink-muted hover:text-ink'
              }`}
            >
              {rating === 0 ? (
                'Any'
              ) : (
                <>
                  <span>{rating}+</span>
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* In stock */}
      <label className="flex items-center justify-between pt-3 border-t border-line cursor-pointer select-none">
        <span className="text-sm font-medium text-ink">In Stock Only</span>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => onInStockChange(e.target.checked)}
          className="w-4 h-4 rounded accent-[var(--theme-primary)] cursor-pointer"
        />
      </label>
    </aside>
  )
}

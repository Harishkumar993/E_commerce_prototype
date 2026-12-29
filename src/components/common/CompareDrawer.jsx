import { GitCompareArrows, ShoppingBag, Star, Trash2, X } from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import { useCart } from '../../context/CartContext'
import { formatINR, getMonthlyEMI } from '../../utils/format'
import SmartImage from './SmartImage'

export default function CompareDrawer() {
  const {
    compareProducts,
    compareDrawerOpen,
    setCompareDrawerOpen,
    toggleCompare,
    clearCompare,
  } = useDemo()
  const { addItem } = useCart()

  if (!compareDrawerOpen) return null

  const allSpecKeys = Array.from(
    new Set(compareProducts.flatMap((p) => Object.keys(p.specs || {})))
  )

  return (
    <div
      className="fixed inset-0 z-[75] bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={() => setCompareDrawerOpen(false)}
    >
      <div
        className="bg-surface border border-line rounded-t-2xl sm:rounded-2xl max-w-4xl w-full max-h-[88vh] overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-line flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GitCompareArrows className="w-5 h-5 text-primary" />
            <h2 className="font-display font-bold text-lg text-ink">
              Side-by-Side Spec Comparison
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-badge text-badge-fg text-xs font-bold">
              {compareProducts.length}/3
            </span>
          </div>
          <div className="flex items-center gap-2">
            {compareProducts.length > 0 && (
              <button
                onClick={clearCompare}
                className="text-xs font-semibold text-rose-600 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </button>
            )}
            <button
              onClick={() => setCompareDrawerOpen(false)}
              className="p-1.5 rounded-lg hover:bg-surface-alt cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-5 overflow-auto">
          {compareProducts.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <GitCompareArrows className="w-10 h-10 text-ink-muted mx-auto opacity-50" />
              <p className="font-semibold text-ink">No models selected yet</p>
              <p className="text-xs text-ink-muted">
                Click &quot;Compare&quot; on up to 3 electronics products to inspect specs side by side.
              </p>
            </div>
          ) : (
            <table className="w-full text-left text-xs min-w-[540px]">
              <thead>
                <tr className="border-b border-line">
                  <th className="w-36 py-3 pr-3 text-ink-muted font-semibold uppercase tracking-wider text-[10px]">
                    Specification
                  </th>
                  {compareProducts.map((p) => (
                    <th key={p.id} className="p-3 align-top">
                      <div className="relative rounded-xl border border-line bg-bg p-3 space-y-2">
                        <button
                          onClick={() => toggleCompare(p.id)}
                          className="absolute top-2 right-2 p-1 rounded-full bg-surface border border-line hover:text-rose-600 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                        <div className="aspect-[4/3] rounded-lg overflow-hidden bg-surface-alt">
                          <SmartImage
                            src={p.image}
                            alt={p.title}
                            className="w-full h-full object-cover"
                            fallbackLabel={p.title}
                          />
                        </div>
                        <div className="text-[10px] font-bold uppercase text-primary">
                          {p.brand}
                        </div>
                        <div className="font-bold text-ink line-clamp-2">{p.title}</div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                <tr>
                  <td className="py-3 pr-3 font-semibold text-ink-muted">Price</td>
                  {compareProducts.map((p) => (
                    <td key={p.id} className="p-3 font-extrabold text-sm text-ink">
                      {formatINR(p.price)}
                      <div className="text-[10px] font-medium text-accent">
                        EMI {formatINR(getMonthlyEMI(p.price))}/mo
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-3 font-semibold text-ink-muted">Rating</td>
                  {compareProducts.map((p) => (
                    <td key={p.id} className="p-3">
                      <span className="inline-flex items-center gap-1 font-bold text-ink">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {p.rating}
                      </span>{' '}
                      <span className="text-ink-muted">({p.reviewsCount})</span>
                    </td>
                  ))}
                </tr>
                {allSpecKeys.map((specKey) => (
                  <tr key={specKey}>
                    <td className="py-3 pr-3 font-semibold text-ink-muted">{specKey}</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="p-3 text-ink font-medium">
                        {p.specs?.[specKey] || '—'}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="py-3 pr-3" />
                  {compareProducts.map((p) => (
                    <td key={p.id} className="p-3">
                      <button
                        disabled={!p.inStock}
                        onClick={() => {
                          addItem(p, { openDrawer: true })
                          setCompareDrawerOpen(false)
                        }}
                        className="w-full py-2 theme-btn bg-primary text-primary-fg hover:bg-primary-hover disabled:opacity-40 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        {p.inStock ? 'Add to Cart' : 'Out of Stock'}
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

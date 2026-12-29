import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Minus, Plus, Ruler, ShoppingBag, Star, X } from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import { useCart } from '../../context/CartContext'
import { buildSkuCode, formatINR, getBulkUnitPrice } from '../../utils/format'
import SmartImage from '../common/SmartImage'

export default function QuickViewModal() {
  const { quickViewProduct: product, setQuickViewProduct, mode, setSizeChartOpen } = useDemo()
  const { addItem } = useCart()

  const [color, setColor] = useState(null)
  const [size, setSize] = useState(null)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    if (product) {
      setColor(product.variants?.colors?.[0] || null)
      setSize(product.variants?.sizes?.[0] || null)
      setQty(product.moq || 1)
    }
  }, [product])

  if (!product) return null

  const unitPrice = product.bulkTiers ? getBulkUnitPrice(product, qty) : product.price
  const sku = buildSkuCode(product, color?.name, size)

  const handleAdd = () => {
    addItem(product, { quantity: qty, color, size, openDrawer: true })
    setQuickViewProduct(null)
  }

  return (
    <div
      className="fixed inset-0 z-[70] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setQuickViewProduct(null)}
    >
      <div
        className="relative bg-surface border border-line rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-surface/90 border border-line text-ink flex items-center justify-center hover:bg-surface-alt cursor-pointer"
          aria-label="Close quick view"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[4/3] sm:aspect-auto bg-surface-alt overflow-hidden">
          <SmartImage
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
            fallbackLabel={product.title}
          />
        </div>

        <div className="p-5 sm:p-6 flex flex-col gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
              {product.brand}
            </span>
            <h3 className="font-display font-bold text-xl text-ink mt-0.5 leading-snug">
              {product.title}
            </h3>
            <div className="flex items-center gap-2 mt-1.5 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1 font-semibold text-ink">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {product.rating}
              </span>
              <span>({product.reviewsCount} reviews)</span>
              <span className="font-mono text-[10px]">SKU: {sku}</span>
            </div>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-ink">{formatINR(unitPrice)}</span>
            {product.originalPrice && (
              <span className="text-sm text-ink-muted line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="text-xs text-ink-muted leading-relaxed">{product.description}</p>

          {product.variants?.colors && (
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-ink">
                Color: <span className="text-ink-muted">{color?.name}</span>
              </div>
              <div className="flex items-center gap-2">
                {product.variants.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c)}
                    className={`w-6 h-6 rounded-full border cursor-pointer transition ${
                      color?.name === c.name
                        ? 'ring-2 ring-offset-2 ring-ink border-white'
                        : 'border-line'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          )}

          {product.variants?.sizes && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-ink">Select Option</span>
                {mode === 'fashion' && (
                  <button
                    onClick={() => setSizeChartOpen(true)}
                    className="inline-flex items-center gap-1 text-accent font-semibold hover:underline cursor-pointer"
                  >
                    <Ruler className="w-3 h-3" />
                    Size Chart
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {product.variants.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSize(sz)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition ${
                      size === sz
                        ? 'bg-primary text-primary-fg border-primary'
                        : 'bg-bg border-line text-ink hover:bg-surface-alt'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 pt-2">
            <div className="flex items-center border border-line rounded-lg bg-bg">
              <button
                onClick={() => setQty((q) => Math.max(product.moq || 1, q - 1))}
                className="p-2 hover:bg-surface-alt cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-9 text-center text-sm font-bold font-mono">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="p-2 hover:bg-surface-alt cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              disabled={!product.inStock}
              onClick={handleAdd}
              className="flex-1 py-2.5 theme-btn bg-primary text-primary-fg hover:bg-primary-hover disabled:opacity-45 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition"
            >
              <ShoppingBag className="w-4 h-4" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>

          <Link
            to={`/product/${product.id}`}
            onClick={() => setQuickViewProduct(null)}
            className="mt-auto pt-2 inline-flex items-center justify-center gap-1 text-xs font-semibold text-accent hover:underline"
          >
            View full specifications
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

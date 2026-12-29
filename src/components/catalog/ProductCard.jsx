import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Award,
  Check,
  Eye,
  FileSpreadsheet,
  FileText,
  GitCompareArrows,
  Heart,
  Leaf,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
} from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import { useCart } from '../../context/CartContext'
import {
  formatINR,
  getBulkUnitPrice,
  getDiscountPercent,
  getMonthlyEMI,
} from '../../utils/format'
import SmartImage from '../common/SmartImage'

export default function ProductCard({ product, viewMode = 'grid' }) {
  const {
    mode,
    wishlistIds,
    toggleWishlist,
    compareIds,
    toggleCompare,
    setQuickViewProduct,
    setQuoteModalProduct,
    setRxModalOpen,
    prescription,
  } = useDemo()
  const { addItem } = useCart()

  const defaultColor = product.variants?.colors?.[0] || null
  const defaultSize = product.variants?.sizes?.[0] || null
  const [selectedColor, setSelectedColor] = useState(defaultColor)
  const [selectedSize, setSelectedSize] = useState(defaultSize)
  const [hovered, setHovered] = useState(false)
  const [qty, setQty] = useState(product.moq || 1)

  const isWished = wishlistIds.includes(product.id)
  const isCompared = compareIds.includes(product.id)
  const discount = getDiscountPercent(product.price, product.originalPrice)

  const handleAdd = (e) => {
    e?.preventDefault()
    if (!product.inStock) return
    addItem(product, {
      quantity: mode === 'wholesale' || mode === 'supermarket' ? qty : 1,
      color: selectedColor,
      size: selectedSize,
      openDrawer: false,
    })
  }

  /* ==============================================================
     LIST VIEW (Used by Compact Pro Design & Catalog List Mode)
     ============================================================== */
  if (viewMode === 'list') {
    const unitPrice =
      mode === 'wholesale' ? getBulkUnitPrice(product, qty) : product.price

    return (
      <div className="theme-card bg-surface border border-line p-3.5 sm:p-4 flex flex-col sm:flex-row gap-3.5 sm:gap-4 items-stretch sm:items-center force-mobile-col-flex">
        <Link
          to={`/product/${product.id}`}
          className="relative w-full sm:w-28 h-40 sm:h-24 rounded-lg overflow-hidden bg-surface-alt shrink-0 force-mobile-media"
        >
          <SmartImage
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
            fallbackLabel={product.title}
          />
          {discount > 0 && (
            <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-accent text-accent-fg text-[10px] font-bold">
              -{discount}%
            </span>
          )}
        </Link>

        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-bold uppercase tracking-wider text-accent">
              {product.brand}
            </span>
            <span className="text-[11px] text-ink-muted">• {product.category}</span>
            {product.rxRequired && (
              <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[10px] font-bold">
                Rx Required
              </span>
            )}
            {product.moq && (
              <span className="px-1.5 py-0.5 rounded bg-badge text-badge-fg text-[10px] font-bold">
                MOQ {product.moq}
              </span>
            )}
            {product.freshnessTag && (
              <span className="px-1.5 py-0.5 rounded bg-badge text-badge-fg text-[10px] font-bold">
                {product.freshnessTag}
              </span>
            )}
            {product.dimensions && (
              <span className="px-1.5 py-0.5 rounded bg-surface-alt text-ink text-[10px] font-mono">
                {product.dimensions}
              </span>
            )}
            {product.purityLabel && (
              <span className="px-1.5 py-0.5 rounded bg-badge text-badge-fg text-[10px] font-bold">
                {product.purityLabel}
              </span>
            )}
          </div>

          <Link
            to={`/product/${product.id}`}
            className="block font-bold text-sm text-ink hover:text-accent transition line-clamp-1"
          >
            {product.title}
          </Link>

          <p className="text-xs text-ink-muted line-clamp-1">
            {product.saltComposition || product.description}
          </p>

          {product.bulkTiers && (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {product.bulkTiers.map((tier) => (
                <button
                  key={tier.minQty}
                  onClick={() => setQty(tier.minQty)}
                  className={`text-[10px] font-mono px-2 py-0.5 rounded border cursor-pointer ${
                    qty >= tier.minQty && qty <= tier.maxQty
                      ? 'bg-primary text-primary-fg border-primary font-bold'
                      : 'bg-surface-alt text-ink-muted border-line'
                  }`}
                >
                  {tier.minQty}+: {formatINR(tier.unitPrice)}
                </button>
              ))}
            </div>
          )}

          {product.variants?.sizes && !product.bulkTiers && (
            <div className="flex flex-wrap gap-1 pt-0.5">
              {product.variants.sizes.slice(0, 4).map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`px-2 py-0.5 text-[10px] font-semibold rounded border cursor-pointer transition ${
                    selectedSize === sz
                      ? 'bg-primary text-primary-fg border-primary'
                      : 'bg-bg text-ink-muted border-line hover:text-ink'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-line force-mobile-row">
          <div className="text-left sm:text-right">
            <div className="text-lg font-extrabold font-mono text-ink">
              {formatINR(unitPrice)}
            </div>
            {product.originalPrice && (
              <div className="text-xs text-ink-muted line-through font-mono">
                {formatINR(product.originalPrice)}
              </div>
            )}
            {mode === 'electronics' && (
              <div className="text-[10px] text-accent font-semibold">
                EMI {formatINR(getMonthlyEMI(product.price))}/mo
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {(mode === 'wholesale' || mode === 'supermarket') && product.inStock && (
              <div className="flex items-center border border-line rounded-md bg-bg">
                <button
                  onClick={() => setQty((q) => Math.max(product.moq || 1, q - 1))}
                  className="p-1.5 hover:bg-surface-alt cursor-pointer"
                  aria-label="Decrease"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-7 text-center text-xs font-bold font-mono text-ink">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="p-1.5 hover:bg-surface-alt cursor-pointer"
                  aria-label="Increase"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            )}
            <button
              disabled={!product.inStock}
              onClick={handleAdd}
              className="px-3.5 py-2 theme-btn bg-primary text-primary-fg hover:bg-primary-hover disabled:opacity-45 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {product.inStock ? 'Add' : 'Waitlist'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  /* ==============================================================
     WHOLESALE GRID CARD (Tiered Volume Slab Matrix)
     ============================================================== */
  if (mode === 'wholesale') {
    const currentUnitPrice = getBulkUnitPrice(product, qty)
    const baseTierPrice = product.bulkTiers?.[0]?.unitPrice || product.price
    const unitSavingsPct = getDiscountPercent(currentUnitPrice, baseTierPrice)
    const lineTotal = currentUnitPrice * qty

    return (
      <article className="theme-card bg-surface border border-line overflow-hidden flex flex-col">
        <div className="relative aspect-[16/10] overflow-hidden bg-surface-alt">
          <Link to={`/product/${product.id}`} className="block w-full h-full">
            <SmartImage
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
              fallbackLabel={product.title}
            />
          </Link>
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded bg-slate-950/85 text-white text-[10px] font-bold">
              MOQ: {product.moq || 1}
            </span>
          </div>
          <button
            onClick={() => setQuoteModalProduct(product)}
            className="absolute bottom-2 right-2 px-2 py-1 rounded bg-surface/95 text-ink hover:text-primary text-[10px] font-bold flex items-center gap-1 shadow-sm cursor-pointer"
          >
            <FileSpreadsheet className="w-3 h-3 text-accent" />
            Quote
          </button>
        </div>

        <div className="p-3.5 flex-1 flex flex-col gap-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-primary uppercase tracking-wide">{product.brand}</span>
            <span className="text-ink-muted">{product.unitLabel || 'Unit'}</span>
          </div>
          <Link
            to={`/product/${product.id}`}
            className="font-bold text-sm text-ink hover:text-primary transition line-clamp-2 min-h-[2.5rem]"
          >
            {product.title}
          </Link>

          {product.bulkTiers && (
            <div className="grid grid-cols-3 gap-1 bg-surface-alt/70 p-1.5 rounded-lg border border-line">
              {product.bulkTiers.map((tier) => {
                const active = qty >= tier.minQty && qty <= tier.maxQty
                return (
                  <button
                    key={tier.minQty}
                    onClick={() => setQty(tier.minQty)}
                    className={`rounded px-1 py-1 text-center transition cursor-pointer ${
                      active ? 'bg-primary text-primary-fg shadow-xs' : 'hover:bg-surface text-ink'
                    }`}
                  >
                    <div className={`text-[9px] font-semibold ${active ? 'opacity-85' : 'text-ink-muted'}`}>
                      {tier.minQty}+
                    </div>
                    <div className="text-[11px] font-bold font-mono">{formatINR(tier.unitPrice)}</div>
                  </button>
                )
              })}
            </div>
          )}

          <div className="flex items-baseline justify-between pt-0.5">
            <div>
              <span className="text-lg font-extrabold font-mono text-ink">
                {formatINR(currentUnitPrice)}
              </span>
              <span className="text-[10px] text-ink-muted"> / unit</span>
            </div>
            {unitSavingsPct > 0 && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-badge text-badge-fg">
                Save {unitSavingsPct}%
              </span>
            )}
          </div>

          <div className="mt-auto pt-2 flex items-center gap-2 border-t border-line">
            <div className="flex items-center border border-line rounded-lg bg-bg">
              <button
                onClick={() => setQty((q) => Math.max(product.moq || 1, q - 1))}
                className="p-1.5 hover:bg-surface-alt rounded-l-lg cursor-pointer"
                aria-label="Decrease"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-xs font-bold font-mono text-ink">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="p-1.5 hover:bg-surface-alt rounded-r-lg cursor-pointer"
                aria-label="Increase"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              disabled={!product.inStock}
              onClick={handleAdd}
              className="flex-1 py-2 theme-btn bg-primary text-primary-fg hover:bg-primary-hover disabled:opacity-45 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{product.inStock ? formatINR(lineTotal) : 'Waitlist'}</span>
            </button>
          </div>
        </div>
      </article>
    )
  }

  /* ==============================================================
     UNIVERSAL ADAPTIVE GRID CARD (Supermarket, Textiles, Ceramics,
     Medical, Electronics, Jewelry, Furniture)
     ============================================================== */
  const activeImg = hovered && product.hoverImage ? product.hoverImage : product.image
  const aspectClass =
    mode === 'fashion' || mode === 'jewelry'
      ? 'aspect-[3/4]'
      : 'aspect-[4/3]'

  return (
    <article
      className="theme-card bg-surface border border-line overflow-hidden flex flex-col group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={`relative ${aspectClass} overflow-hidden bg-surface-alt`}>
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <SmartImage
            src={activeImg}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            fallbackLabel={product.title}
          />
        </Link>

        {/* Top Left Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
          {product.rxRequired ? (
            <span className="px-2 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-bold shadow-xs">
              Rx Required
            </span>
          ) : (
            product.badge && (
              <span className="px-2 py-0.5 rounded-md bg-slate-950/85 text-white text-[10px] font-bold uppercase tracking-wide">
                {product.badge}
              </span>
            )
          )}
          {discount > 0 && (
            <span className="px-2 py-0.5 rounded-md bg-accent text-accent-fg text-[10px] font-bold w-fit">
              {discount}% OFF
            </span>
          )}
        </div>

        {/* Top Right Actions */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          <button
            onClick={() => toggleWishlist(product.id)}
            className="w-8 h-8 rounded-full bg-surface/95 text-ink flex items-center justify-center shadow-sm hover:scale-105 transition cursor-pointer"
            aria-label="Toggle wishlist"
          >
            <Heart className={`w-4 h-4 ${isWished ? 'fill-accent text-accent' : ''}`} />
          </button>
          <button
            onClick={() => setQuickViewProduct(product)}
            className="w-8 h-8 rounded-full bg-surface/95 text-ink flex items-center justify-center shadow-sm hover:scale-105 transition cursor-pointer"
            aria-label="Quick view"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Subtle Bottom Meta Pill */}
        {product.freshnessTag && (
          <div className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface/95 text-ink text-[10px] font-bold shadow-xs">
            <Leaf className="w-3 h-3 text-emerald-600" />
            {product.freshnessTag}
          </div>
        )}
        {product.dimensions && (
          <div className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-950/80 text-white text-[10px] font-mono">
            <Ruler className="w-3 h-3" />
            {product.dimensions}
          </div>
        )}
      </div>

      <div className="p-3.5 flex-1 flex flex-col gap-2">
        {/* Brand + Rating */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-accent truncate">
            {product.brand}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink shrink-0">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            {product.rating}
          </span>
        </div>

        {/* Title */}
        <Link
          to={`/product/${product.id}`}
          className="font-display font-bold text-sm leading-snug text-ink hover:text-primary transition line-clamp-2 min-h-[2.45rem]"
        >
          {product.title}
        </Link>

        {/* Category-Specific Meta Info */}
        {mode === 'medical' && product.saltComposition && (
          <div className="text-[11px] text-ink-muted line-clamp-1">
            {product.saltComposition} · <span className="font-semibold text-ink">{product.expiryDate}</span>
          </div>
        )}
        {mode === 'jewelry' && product.purityLabel && (
          <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink">
            <Award className="w-3.5 h-3.5 text-accent shrink-0" />
            <span className="truncate">{product.purityLabel}</span>
          </div>
        )}
        {mode === 'ceramics' && product.careTags && (
          <div className="flex flex-wrap gap-1">
            {product.careTags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-1.5 py-0.5 rounded bg-badge text-badge-fg text-[10px] font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        {mode === 'electronics' && product.highlights && (
          <div className="flex flex-wrap gap-1">
            {product.highlights.slice(0, 2).map((spec) => (
              <span
                key={spec}
                className="px-1.5 py-0.5 rounded bg-badge text-badge-fg text-[10px] font-semibold"
              >
                {spec}
              </span>
            ))}
          </div>
        )}

        {/* Price + EMI */}
        <div className="pt-0.5">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold font-mono text-ink">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-ink-muted line-through font-mono">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>
          {mode === 'electronics' && (
            <div className="text-[10px] font-semibold text-accent">
              No-Cost EMI from {formatINR(getMonthlyEMI(product.price))}/mo
            </div>
          )}
          {mode === 'electronics' && (
            <div className="flex items-center gap-1 text-[10px] text-ink-muted mt-0.5">
              <ShieldCheck className="w-3 h-3 text-emerald-500 shrink-0" />
              <span className="truncate">{product.specs?.Warranty || '1 Year Warranty'}</span>
            </div>
          )}
        </div>

        {/* Swatches & Pack/Size Pills */}
        <div className="flex items-center justify-between gap-2 flex-wrap pt-0.5">
          {product.variants?.colors && (
            <div className="flex items-center gap-1.5">
              {product.variants.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c)}
                  title={c.name}
                  className={`w-4 h-4 rounded-full border transition cursor-pointer ${
                    selectedColor?.name === c.name
                      ? 'ring-2 ring-offset-1 ring-ink border-white scale-110'
                      : 'border-line'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
          {product.variants?.sizes && (
            <div className="flex items-center gap-1 flex-wrap">
              {product.variants.sizes.slice(0, 3).map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`px-1.5 py-0.5 text-[10px] font-semibold rounded border transition cursor-pointer ${
                    selectedSize === sz
                      ? 'bg-primary text-primary-fg border-primary'
                      : 'bg-bg text-ink-muted border-line hover:text-ink'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Action Row */}
        <div className="mt-auto pt-2.5 flex items-center gap-2 border-t border-line">
          {mode === 'electronics' && (
            <button
              onClick={() => toggleCompare(product.id)}
              className={`px-2.5 py-2 theme-btn text-[11px] font-semibold border flex items-center gap-1 transition cursor-pointer ${
                isCompared
                  ? 'bg-badge border-primary text-badge-fg'
                  : 'bg-surface border-line text-ink-muted hover:text-ink'
              }`}
              title="Compare specs"
            >
              {isCompared ? <Check className="w-3.5 h-3.5" /> : <GitCompareArrows className="w-3.5 h-3.5" />}
            </button>
          )}

          {mode === 'supermarket' && product.inStock && (
            <div className="flex items-center border border-line rounded-lg bg-bg">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-1.5 hover:bg-surface-alt cursor-pointer"
                aria-label="Decrease"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-6 text-center text-xs font-bold font-mono text-ink">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="p-1.5 hover:bg-surface-alt cursor-pointer"
                aria-label="Increase"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          )}

          {mode === 'medical' && product.rxRequired && !prescription ? (
            <button
              onClick={() => setRxModalOpen(true)}
              className="flex-1 py-2 theme-btn bg-accent text-accent-fg hover:opacity-90 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              Attach Rx to Buy
            </button>
          ) : (
            <button
              disabled={!product.inStock}
              onClick={handleAdd}
              className="flex-1 py-2 theme-btn bg-primary text-primary-fg hover:bg-primary-hover disabled:opacity-45 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

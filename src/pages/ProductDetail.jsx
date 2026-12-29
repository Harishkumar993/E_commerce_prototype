import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react'
import { useDemo } from '../context/DemoContext'
import { useCart } from '../context/CartContext'
import {
  buildSkuCode,
  formatINR,
  getBulkUnitPrice,
  getDiscountPercent,
  getMonthlyEMI,
} from '../utils/format'
import SmartImage from '../components/common/SmartImage'
import ProductCard from '../components/catalog/ProductCard'

export default function ProductDetail() {
  const { id } = useParams()
  const {
    allProducts,
    mode,
    setMode,
    wishlistIds,
    toggleWishlist,
    setSizeChartOpen,
    setQuoteModalProduct,
    setRxModalOpen,
    prescription,
    deliverySlot,
    giftWrap,
  } = useDemo()
  const { addItem } = useCart()

  const product = allProducts.find((p) => p.id === id)

  const [activeImage, setActiveImage] = useState('')
  const [selectedColor, setSelectedColor] = useState(null)
  const [selectedSize, setSelectedSize] = useState(null)
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState('description')

  useEffect(() => {
    if (product) {
      if (product.industry !== mode) {
        setMode(product.industry)
      }
      setActiveImage(product.gallery?.[0] || product.image)
      setSelectedColor(product.variants?.colors?.[0] || null)
      setSelectedSize(product.variants?.sizes?.[0] || null)
      setQty(product.moq || 1)
      setActiveTab('description')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [product, id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl text-ink">Product not found</h1>
        <Link
          to="/catalog"
          className="inline-flex items-center gap-2 px-5 py-2.5 theme-btn bg-primary text-primary-fg text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Catalog
        </Link>
      </div>
    )
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image]
  const unitPrice = product.bulkTiers ? getBulkUnitPrice(product, qty) : product.price
  const discount = getDiscountPercent(product.price, product.originalPrice)
  const sku = buildSkuCode(product, selectedColor?.name, selectedSize)
  const isWished = wishlistIds.includes(product.id)

  const related = allProducts
    .filter((p) => p.industry === product.industry && p.id !== product.id)
    .slice(0, 4)

  const handleAdd = () => {
    if (!product.inStock) return
    addItem(product, {
      quantity: qty,
      color: selectedColor,
      size: selectedSize,
      openDrawer: true,
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-ink-muted">
        <Link to="/" className="hover:text-ink">Home</Link>
        <span>/</span>
        <Link to="/catalog" className="hover:text-ink">Catalog</Link>
        <span>/</span>
        <Link
          to={`/catalog?category=${encodeURIComponent(product.category)}`}
          className="hover:text-ink"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-ink font-semibold truncate">{product.title}</span>
      </div>

      {/* Top Product Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Media Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="relative aspect-[4/4] rounded-2xl overflow-hidden bg-surface-alt border border-line group">
            <SmartImage
              src={activeImage}
              alt={product.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              fallbackLabel={product.title}
            />
            {discount > 0 && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-accent text-accent-fg text-xs font-bold shadow">
                Save {discount}%
              </span>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {gallery.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition cursor-pointer ${
                    activeImage === img
                      ? 'border-primary shadow-sm'
                      : 'border-line opacity-70 hover:opacity-100'
                  }`}
                >
                  <SmartImage src={img} alt={`${product.title} ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info & Live Variant Selector */}
        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                {product.brand}
              </span>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-surface-alt border border-line text-ink-muted">
                SKU: {sku}
              </span>
            </div>

            <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink leading-tight">
              {product.title}
            </h1>

            <div className="flex items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1 font-bold text-ink">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {product.rating}
              </span>
              <span className="text-ink-muted">({product.reviewsCount} verified reviews)</span>
              {product.inStock ? (
                <span className="inline-flex items-center gap-1 text-emerald-700 text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> In Stock
                </span>
              ) : (
                <span className="text-rose-600 text-xs font-bold">Currently Out of Stock</span>
              )}
            </div>
          </div>

          {/* Pricing Block */}
          <div className="p-4 rounded-2xl bg-surface border border-line space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-ink font-mono">
                {formatINR(unitPrice)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-ink-muted line-through font-mono">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              {product.unitLabel && (
                <span className="text-xs text-ink-muted">/ {product.unitLabel}</span>
              )}
            </div>
            <div className="text-xs text-ink-muted">Inclusive of all taxes · GST invoice available</div>
            {product.industry === 'electronics' && (
              <div className="text-xs font-semibold text-accent pt-1">
                No-Cost EMI starts at {formatINR(getMonthlyEMI(product.price))}/month (12 mos)
              </div>
            )}
          </div>

          {/* Wholesale Tiered Table */}
          {product.bulkTiers && (
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                Volume Tier Pricing (MOQ: {product.moq})
              </div>
              <div className="grid grid-cols-3 gap-2">
                {product.bulkTiers.map((tier) => {
                  const active = qty >= tier.minQty && qty <= tier.maxQty
                  return (
                    <button
                      key={tier.minQty}
                      onClick={() => setQty(tier.minQty)}
                      className={`p-3 rounded-xl border text-center transition cursor-pointer ${
                        active
                          ? 'bg-primary text-primary-fg border-primary shadow-sm'
                          : 'bg-surface border-line text-ink hover:bg-surface-alt'
                      }`}
                    >
                      <div className={`text-[11px] font-semibold ${active ? 'text-white/85' : 'text-ink-muted'}`}>
                        {tier.minQty} – {tier.maxQty} units
                      </div>
                      <div className="text-base font-extrabold font-mono mt-0.5">
                        {formatINR(tier.unitPrice)}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Highlights */}
          {product.highlights && (
            <div className="flex flex-wrap gap-2">
              {product.highlights.map((h) => (
                <span
                  key={h}
                  className="px-3 py-1 rounded-full bg-badge text-badge-fg text-xs font-semibold"
                >
                  {h}
                </span>
              ))}
            </div>
          )}

          {/* Color Swatches */}
          {product.variants?.colors && (
            <div className="space-y-2">
              <div className="text-xs font-bold text-ink">
                Color: <span className="font-normal text-ink-muted">{selectedColor?.name}</span>
              </div>
              <div className="flex items-center gap-2.5">
                {product.variants.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c)}
                    className={`w-8 h-8 rounded-full border cursor-pointer transition ${
                      selectedColor?.name === c.name
                        ? 'ring-2 ring-offset-2 ring-ink border-white scale-105'
                        : 'border-line'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size / Option Selector */}
          {product.variants?.sizes && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-ink">Select Option</span>
                {product.industry === 'fashion' && (
                  <button
                    onClick={() => setSizeChartOpen(true)}
                    className="inline-flex items-center gap-1 font-semibold text-accent hover:underline cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    Size Chart
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {product.variants.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-4 py-2 rounded-lg border text-xs font-bold transition cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-primary text-primary-fg border-primary'
                        : 'bg-surface border-line text-ink hover:bg-surface-alt'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + CTA */}
          <div className="flex items-center gap-3 pt-2">
            <div className="flex items-center border border-line rounded-xl bg-surface">
              <button
                onClick={() => setQty((q) => Math.max(product.moq || 1, q - 1))}
                className="p-3 hover:bg-surface-alt rounded-l-xl cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-bold font-mono text-sm">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="p-3 hover:bg-surface-alt rounded-r-xl cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {product.industry === 'medical' && product.rxRequired && !prescription ? (
              <button
                onClick={() => setRxModalOpen(true)}
                className="flex-1 py-3.5 theme-btn bg-accent text-accent-fg hover:opacity-90 text-sm font-bold flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                Upload Prescription (Rx) to Order
              </button>
            ) : (
              <button
                disabled={!product.inStock}
                onClick={handleAdd}
                className="flex-1 py-3.5 theme-btn bg-primary text-primary-fg hover:bg-primary-hover disabled:opacity-45 text-sm font-bold flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                {product.inStock
                  ? `Add to Cart · ${formatINR(unitPrice * qty)}`
                  : 'Out of Stock'}
              </button>
            )}

            <button
              onClick={() => toggleWishlist(product.id)}
              className="p-3.5 rounded-xl border border-line bg-surface hover:bg-surface-alt transition cursor-pointer"
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 ${isWished ? 'fill-accent text-accent' : 'text-ink'}`} />
            </button>
          </div>

          {product.industry === 'supermarket' && (
            <div className="p-3 rounded-xl bg-badge/60 border border-line text-xs font-semibold text-ink">
              Selected Delivery Slot: <span className="text-primary">{deliverySlot}</span>
            </div>
          )}

          {product.industry === 'jewelry' && giftWrap && (
            <div className="p-3 rounded-xl bg-badge/60 border border-line text-xs font-semibold text-ink">
              Complimentary velvet ring box &amp; luxury gift wrap included ✓
            </div>
          )}

          {product.industry === 'wholesale' && (
            <button
              onClick={() => setQuoteModalProduct(product)}
              className="w-full py-2.5 theme-btn border border-accent text-accent bg-accent-soft/60 hover:bg-accent hover:text-accent-fg text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Need Custom Pricing? Request Bulk Quote
            </button>
          )}

          {/* Guarantees */}
          <div className="grid grid-cols-3 gap-2.5 pt-2 text-[11px] text-ink-muted">
            <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-surface-alt/70 border border-line">
              <Truck className="w-4 h-4 text-accent shrink-0" />
              <span>Fast Dispatch</span>
            </div>
            <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-surface-alt/70 border border-line">
              <RefreshCw className="w-4 h-4 text-accent shrink-0" />
              <span>Easy Returns</span>
            </div>
            <div className="flex items-center gap-1.5 p-2.5 rounded-lg bg-surface-alt/70 border border-line">
              <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
              <span>GST Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Info Tabs */}
      <div className="bg-surface border border-line rounded-2xl overflow-hidden">
        <div className="flex border-b border-line overflow-x-auto">
          {[
            { id: 'description', label: 'Product Description' },
            { id: 'specs', label: 'Technical Specifications' },
            { id: 'shipping', label: 'Shipping & Returns' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3.5 text-sm font-bold border-b-2 whitespace-nowrap transition cursor-pointer ${
                activeTab === tab.id
                  ? 'border-primary text-ink bg-surface-alt/40'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 text-sm text-ink-muted leading-relaxed">
          {activeTab === 'description' && <p>{product.description}</p>}
          {activeTab === 'specs' && (
            <table className="w-full max-w-2xl text-left text-xs">
              <tbody className="divide-y divide-line">
                {Object.entries(product.specs || {}).map(([key, val]) => (
                  <tr key={key}>
                    <th className="py-3 pr-4 font-bold text-ink w-48">{key}</th>
                    <td className="py-3 text-ink-muted">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {activeTab === 'shipping' && (
            <ul className="space-y-2 list-disc list-inside">
              <li>Orders placed before 2:00 PM IST dispatch the same business day.</li>
              <li>Digital GST-compliant invoice emailed immediately after order confirmation.</li>
              <li>7-day hassle-free returns and exchanges on eligible unopened items.</li>
            </ul>
          )}
        </div>
      </div>

      {/* Related Products */}
      <section className="space-y-5">
        <h2 className="font-display font-bold text-2xl text-ink">You May Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  )
}

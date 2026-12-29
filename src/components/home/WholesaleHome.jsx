import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ClipboardList,
  FileSpreadsheet,
  Minus,
  Package,
  Plus,
  Search,
  ShoppingBag,
  TrendingDown,
  Truck,
} from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import { useCart } from '../../context/CartContext'
import { formatINR, getBulkUnitPrice, getDiscountPercent } from '../../utils/format'
import SmartImage from '../common/SmartImage'
import ProductCard from '../catalog/ProductCard'

function QuickOrderRow({ product }) {
  const { addItem } = useCart()
  const { setQuoteModalProduct } = useDemo()
  const [qty, setQty] = useState(product.moq || 5)

  const unitPrice = getBulkUnitPrice(product, qty)
  const basePrice = product.bulkTiers?.[0]?.unitPrice || product.price
  const savingsPct = getDiscountPercent(unitPrice, basePrice)

  return (
    <tr className="hover:bg-surface-alt/45 transition">
      <td className="py-3 px-4">
        <Link to={`/product/${product.id}`} className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-md overflow-hidden bg-surface-alt border border-line shrink-0">
            <SmartImage src={product.image} alt={product.title} className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-primary">
              {product.brand}
            </div>
            <div className="text-xs font-bold text-ink group-hover:text-primary line-clamp-1">
              {product.title}
            </div>
            <div className="text-[10px] text-ink-muted">{product.unitLabel || 'Unit'}</div>
          </div>
        </Link>
      </td>

      <td className="py-3 px-3 font-mono text-xs font-bold text-ink whitespace-nowrap">
        <span className="px-2 py-0.5 rounded bg-surface-alt border border-line">
          {product.moq || 1} units
        </span>
      </td>

      <td className="py-3 px-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          {product.bulkTiers?.map((tier) => {
            const active = qty >= tier.minQty && qty <= tier.maxQty
            return (
              <button
                key={tier.minQty}
                onClick={() => setQty(tier.minQty)}
                className={`px-2 py-1 rounded text-[10px] font-mono border transition cursor-pointer ${
                  active
                    ? 'bg-primary text-primary-fg border-primary font-bold'
                    : 'bg-bg border-line text-ink-muted hover:text-ink'
                }`}
              >
                {tier.minQty}+: {formatINR(tier.unitPrice)}
              </button>
            )
          })}
        </div>
      </td>

      <td className="py-3 px-3">
        <div className="inline-flex items-center border border-line rounded-md bg-bg">
          <button
            onClick={() => setQty((q) => Math.max(product.moq || 1, q - 1))}
            className="p-1.5 hover:bg-surface-alt cursor-pointer"
            aria-label="Decrease"
          >
            <Minus className="w-3 h-3" />
          </button>
          <span className="w-9 text-center font-mono text-xs font-bold">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="p-1.5 hover:bg-surface-alt cursor-pointer"
            aria-label="Increase"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
      </td>

      <td className="py-3 px-3 text-right whitespace-nowrap">
        <div className="font-mono text-sm font-extrabold text-ink">
          {formatINR(unitPrice * qty)}
        </div>
        {savingsPct > 0 ? (
          <div className="text-[10px] font-bold text-accent">Saving {savingsPct}%</div>
        ) : (
          <div className="text-[10px] text-ink-muted">Standard slab</div>
        )}
      </td>

      <td className="py-3 px-4 text-right whitespace-nowrap">
        <div className="inline-flex items-center gap-1.5">
          <button
            onClick={() => setQuoteModalProduct(product)}
            className="p-2 rounded-md border border-line bg-surface hover:border-accent hover:text-accent cursor-pointer"
            title="Request custom quote"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
          </button>
          <button
            disabled={!product.inStock}
            onClick={() => addItem(product, { quantity: qty, openDrawer: false })}
            className="px-3 py-1.5 rounded-md bg-primary text-primary-fg hover:bg-primary-hover disabled:opacity-40 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </td>
    </tr>
  )
}

export default function WholesaleHome() {
  const { preset, modeProducts, setQuoteModalProduct } = useDemo()
  const { applyPromo } = useCart()
  const navigate = useNavigate()

  const [calcQty, setCalcQty] = useState(25)
  const [sheetCategory, setSheetCategory] = useState('All')
  const [sheetSearch, setSheetSearch] = useState('')
  const calcProduct = modeProducts[0]
  const calcBase = calcProduct?.bulkTiers?.[0]?.unitPrice || calcProduct?.price || 0
  const calcUnit = calcProduct ? getBulkUnitPrice(calcProduct, calcQty) : 0
  const calcSaved = Math.max(0, (calcBase - calcUnit) * calcQty)

  const sheetProducts = modeProducts.filter((p) => {
    if (sheetCategory !== 'All' && p.category !== sheetCategory) return false
    if (sheetSearch.trim()) {
      const q = sheetSearch.toLowerCase()
      return `${p.title} ${p.brand} ${p.category}`.toLowerCase().includes(q)
    }
    return true
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* 1. COMPACT B2B PROCUREMENT COMMAND CENTER (Utility Dashboard Pattern) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 8 Cols: Direct Supply Notice + Embedded Volume Savings Calculator */}
        <div className="lg:col-span-8 bg-[#0B3A26] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6 border border-emerald-900 shadow-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded bg-amber-500 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider">
                Wholesale Trade Portal
              </span>
              <span className="text-[11px] font-mono text-emerald-200">
                HSN &amp; GST Ready · Net-30 Credit Eligible
              </span>
            </div>

            <h1 className="font-display font-extrabold text-2xl sm:text-4xl leading-tight">
              Bulk pantry &amp; HoReCa procurement, priced by volume slab.
            </h1>

            <p className="text-sm text-emerald-100/85 max-w-2xl">
              Skip back-and-forth PDF price lists. Adjust unit quantities directly inside the rate sheet below to unlock up to 24% tiered estate discounts.
            </p>
          </div>

          {/* Embedded Live Bulk Savings Calculator */}
          {calcProduct && (
            <div className="rounded-lg bg-white/10 border border-white/15 p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-7 space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  <Calculator className="w-3.5 h-3.5" />
                  Live Margin Calculator · {calcProduct.title.slice(0, 32)}...
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={5}
                    max={80}
                    step={5}
                    value={calcQty}
                    onChange={(e) => setCalcQty(Number(e.target.value))}
                    className="flex-1 accent-amber-400 cursor-pointer"
                  />
                  <span className="font-mono text-sm font-bold bg-black/30 px-2.5 py-1 rounded">
                    {calcQty} units
                  </span>
                </div>
              </div>
              <div className="sm:col-span-5 flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 sm:border-l border-white/15 pt-3 sm:pt-0 sm:pl-4">
                <div className="text-[11px] text-emerald-200 font-mono">
                  Unit Rate: <strong className="text-white">{formatINR(calcUnit)}</strong>
                </div>
                <div className="text-sm font-extrabold text-amber-300 font-mono flex items-center gap-1">
                  <TrendingDown className="w-4 h-4" />
                  Save {formatINR(calcSaved)}
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2.5">
            <a
              href="#rate-sheet"
              className="px-5 py-2.5 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold uppercase tracking-wide inline-flex items-center gap-2 transition"
            >
              Jump to Quick Order Sheet
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              onClick={() => setQuoteModalProduct(modeProducts[0] || null)}
              className="px-5 py-2.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Request Custom Proforma
            </button>
          </div>
        </div>

        {/* Right 4 Cols: Department Quick Directory + Trade Perks */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-surface border border-line rounded-xl p-4 flex-1">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-ink-muted pb-2.5 border-b border-line flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-primary" />
              Supply Departments
            </h2>
            <div className="divide-y divide-line mt-1">
              {preset.categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => navigate(`/catalog?category=${encodeURIComponent(cat.name)}`)}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-primary transition group cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold text-ink group-hover:text-primary">
                      {cat.name}
                    </div>
                    <div className="text-[11px] text-ink-muted">{cat.subtitle}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-ink-muted group-hover:translate-x-0.5 transition" />
                </button>
              ))}
            </div>
          </div>

          <div className="bg-accent-soft/75 border border-amber-300/70 rounded-xl p-4 flex items-start gap-3">
            <Truck className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <div className="font-bold text-amber-950">Free Pallet Freight Above ₹5,000</div>
              <p className="text-amber-900/80">
                Use code{' '}
                <button
                  onClick={() => applyPromo('WELCOME200')}
                  className="font-mono font-bold underline cursor-pointer"
                >
                  WELCOME200
                </button>{' '}
                for ₹200 off your first test order.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIVE INTERACTIVE B2B RATE SHEET & QUICK ORDER MATRIX */}
      <section
        id="rate-sheet"
        className="bg-surface border border-line rounded-xl overflow-hidden shadow-sm"
      >
        <div className="px-5 py-3.5 bg-surface-alt/70 border-b border-line space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Package className="w-5 h-5 text-primary" />
              <div>
                <h2 className="font-display font-bold text-base text-ink">
                  Live Wholesale Rate Sheet — {sheetProducts.length} Active SKUs
                </h2>
                <p className="text-[11px] text-ink-muted">
                  Click any tier slab pill or step quantities to recalculate unit rate in real time
                </p>
              </div>
            </div>
            <div className="relative w-full sm:w-60">
              <Search className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={sheetSearch}
                onChange={(e) => setSheetSearch(e.target.value)}
                placeholder="Filter SKU or brand..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-md bg-surface border border-line focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {['All', ...preset.navCategories].map((cat) => (
              <button
                key={cat}
                onClick={() => setSheetCategory(cat)}
                className={`px-3 py-1 rounded-md text-[11px] font-bold whitespace-nowrap border transition cursor-pointer ${
                  sheetCategory === cat
                    ? 'bg-primary text-primary-fg border-primary'
                    : 'bg-surface border-line text-ink-muted hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto max-h-[540px]">
          <table className="w-full text-left min-w-[760px]">
            <thead className="bg-bg border-b border-line text-[10px] font-bold uppercase tracking-wider text-ink-muted sticky top-0 z-10">
              <tr>
                <th className="py-2.5 px-4">Item &amp; Pack Size</th>
                <th className="py-2.5 px-3">MOQ</th>
                <th className="py-2.5 px-3">Tier Slab Pricing (Click to Set)</th>
                <th className="py-2.5 px-3">Order Qty</th>
                <th className="py-2.5 px-3 text-right">Line Total</th>
                <th className="py-2.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {sheetProducts.slice(0, 12).map((product) => (
                <QuickOrderRow key={product.id} product={product} />
              ))}
              {sheetProducts.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-xs text-ink-muted">
                    No matching SKUs in the rate sheet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. TOP PALLET DEALS CARDS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-accent">
              Warehouse Specials
            </span>
            <h2 className="font-display font-bold text-2xl text-ink">
              Featured Carton &amp; Sack Deals
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs font-semibold text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-primary" /> Quality Lab Tested
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-primary" /> Same-Day Loading
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {modeProducts.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  )
}

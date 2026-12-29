import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  FileText,
  Gift,
  GitCompareArrows,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Upload,
} from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import { useCart } from '../../context/CartContext'
import { formatINR, getBulkUnitPrice, getDiscountPercent, getMonthlyEMI } from '../../utils/format'
import SmartImage from '../common/SmartImage'

function WholesaleQuickRow({ product }) {
  const { addItem } = useCart()
  const [qty, setQty] = useState(product.moq || 5)
  const unitPrice = getBulkUnitPrice(product, qty)
  const basePrice = product.bulkTiers?.[0]?.unitPrice || product.price
  const savingsPct = getDiscountPercent(unitPrice, basePrice)

  return (
    <tr className="hover:bg-surface-alt/45 transition">
      <td className="py-3 px-4">
        <Link to={`/product/${product.id}`} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-md overflow-hidden bg-surface-alt border border-line shrink-0">
            <SmartImage src={product.image} alt={product.title} className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-accent">
              {product.brand}
            </div>
            <div className="text-xs font-bold text-ink group-hover:text-primary line-clamp-1">
              {product.title}
            </div>
          </div>
        </Link>
      </td>
      <td className="py-3 px-3 text-xs font-mono font-bold text-ink whitespace-nowrap">
        MOQ {product.moq || 1}
      </td>
      <td className="py-3 px-3">
        <div className="flex items-center gap-1 flex-wrap">
          {product.bulkTiers?.map((tier) => {
            const active = qty >= tier.minQty && qty <= tier.maxQty
            return (
              <button
                key={tier.minQty}
                onClick={() => setQty(tier.minQty)}
                className={`px-2 py-0.5 rounded text-[10px] font-mono border cursor-pointer transition ${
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
          <span className="w-9 text-center text-xs font-mono font-bold text-ink">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="p-1.5 hover:bg-surface-alt cursor-pointer"
            aria-label="Increase"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
      </td>
      <td className="py-3 px-4 text-right whitespace-nowrap">
        <div className="flex items-center justify-end gap-2">
          <div>
            <div className="text-xs font-extrabold font-mono text-ink">
              {formatINR(unitPrice * qty)}
            </div>
            {savingsPct > 0 && (
              <div className="text-[10px] font-bold text-accent">Save {savingsPct}%</div>
            )}
          </div>
          <button
            onClick={() => addItem(product, { quantity: qty, openDrawer: false })}
            className="px-3 py-1.5 theme-btn bg-primary text-primary-fg hover:bg-primary-hover text-[11px] font-bold cursor-pointer"
          >
            Add
          </button>
        </div>
      </td>
    </tr>
  )
}

export default function CategoryFeatureBand() {
  const {
    mode,
    category,
    modeProducts,
    deliverySlot,
    setDeliverySlot,
    setRxModalOpen,
    prescription,
    setSizeChartOpen,
    setQuoteModalProduct,
    setCompareDrawerOpen,
    toggleCompare,
    compareIds,
    giftWrap,
    setGiftWrap,
  } = useDemo()
  const { addItem } = useCart()
  const navigate = useNavigate()
  const [emiMonths, setEmiMonths] = useState(12)

  /* 1. SUPERMARKET — Live Delivery Slot Picker */
  if (mode === 'supermarket') {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 force-mobile-section-pad">
        <div className="theme-card bg-surface border border-line p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center force-mobile-stack">
          <div className="lg:col-span-5 force-mobile-span-full space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent">
              <Clock className="w-3.5 h-3.5" />
              <span>Supermarket Function · Delivery Scheduler</span>
            </div>
            <h3 className="font-display font-bold text-xl text-ink">
              Choose your freshness delivery slot
            </h3>
            <p className="text-xs text-ink-muted">
              Cold-chain insulated vans keep produce, dairy, and chilled juices farm-fresh to your doorstep.
            </p>
          </div>
          <div className="lg:col-span-7 force-mobile-span-full grid grid-cols-2 sm:grid-cols-4 gap-2 force-mobile-2col">
            {category.deliverySlots.map((slot) => {
              const active = deliverySlot === slot
              return (
                <button
                  key={slot}
                  onClick={() => setDeliverySlot(slot)}
                  className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                    active
                      ? 'bg-primary text-primary-fg border-primary shadow-sm'
                      : 'bg-bg border-line text-ink hover:border-primary/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <Clock className="w-3.5 h-3.5 opacity-80" />
                    {active && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <div className="text-[11px] font-bold leading-snug">{slot}</div>
                </button>
              )
            })}
          </div>
        </div>
      </section>
    )
  }

  /* 2. MEDICAL — Interactive Prescription Upload Hub */
  if (mode === 'medical') {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="theme-card bg-surface border border-line p-4 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 force-mobile-col-flex">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent">
              <FileText className="w-3.5 h-3.5" />
              <span>Pharmacy Function · Prescription Upload (Rx)</span>
            </div>
            <h3 className="font-display font-bold text-2xl text-ink">
              {prescription
                ? `Rx attached: ${prescription.fileName}`
                : 'Have a doctor’s prescription? Upload in 15 seconds.'}
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted">
              {prescription
                ? `Verified for ${prescription.patientName} · Prescribed by ${prescription.doctorName}`
                : 'Licensed pharmacists review every Schedule H medicine order before dispatch. OTC supplements checkout immediately.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setRxModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 theme-btn bg-primary text-primary-fg hover:bg-primary-hover text-xs font-bold shadow-md cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              {prescription ? 'Update Rx File' : 'Upload Prescription'}
            </button>
            <button
              onClick={() => navigate('/catalog?category=OTC%20%26%20Relief')}
              className="inline-flex items-center gap-1.5 px-4 py-3 theme-btn border border-line bg-bg text-ink hover:border-primary text-xs font-bold cursor-pointer"
            >
              Browse OTC
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    )
  }

  /* 3. TEXTILES — Shop the Look Bundle + Size Chart */
  if (mode === 'fashion' && category.bundle) {
    const bundleItems = category.bundle.productIds
      .map((id) => modeProducts.find((p) => p.id === id))
      .filter(Boolean)
    const rawTotal = bundleItems.reduce((s, p) => s + p.price, 0)
    const bundleTotal = Math.round(rawTotal * (1 - category.bundle.discountPercent / 100))

    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="theme-card bg-surface border border-line p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center force-mobile-stack">
          <div className="lg:col-span-5 force-mobile-span-full space-y-3">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bundle Builder · Save {category.bundle.discountPercent}%</span>
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink leading-tight">
              {category.bundle.title}
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              {category.bundle.subtitle}
            </p>
            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-2xl font-extrabold font-mono text-ink">
                {formatINR(bundleTotal)}
              </span>
              <span className="text-sm text-ink-muted line-through font-mono">
                {formatINR(rawTotal)}
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                onClick={() =>
                  bundleItems.forEach((p, idx) =>
                    addItem(p, {
                      quantity: 1,
                      color: p.variants?.colors?.[0] || null,
                      size: p.variants?.sizes?.[0] || null,
                      openDrawer: idx === bundleItems.length - 1,
                    })
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 theme-btn bg-primary text-primary-fg hover:bg-primary-hover text-xs font-bold cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                Add Full Look
              </button>
              <button
                onClick={() => setSizeChartOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 theme-btn border border-line bg-bg text-ink hover:border-primary text-xs font-bold cursor-pointer"
              >
                <Ruler className="w-4 h-4 text-accent" />
                Size Guide
              </button>
            </div>
          </div>
          <div className="lg:col-span-7 force-mobile-span-full grid grid-cols-3 gap-2 sm:gap-3">
            {bundleItems.map((p) => (
              <Link
                key={p.id}
                to={`/product/${p.id}`}
                className="group rounded-xl overflow-hidden bg-surface-alt border border-line"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <SmartImage
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-2.5 bg-surface">
                  <div className="text-[11px] font-bold text-ink line-clamp-1">{p.title}</div>
                  <div className="text-[11px] font-mono text-accent font-semibold">
                    {formatINR(p.price)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    )
  }

  /* 4. ELECTRONICS — Live EMI & Spec Compare Bar */
  if (mode === 'electronics') {
    const spotlight = modeProducts[2] || modeProducts[0]
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="theme-card bg-surface border border-line p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 force-mobile-span-full space-y-2">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent">
              <GitCompareArrows className="w-3.5 h-3.5" />
              <span>Tech Function · Side-by-Side Spec Compare</span>
            </div>
            <h3 className="font-display font-bold text-xl text-ink">
              Compare up to 3 devices before checkout
            </h3>
            <p className="text-xs text-ink-muted">
              Select models right from the catalog or pre-load our top-rated audio &amp; display pair instantly.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() => {
                  modeProducts.slice(0, 2).forEach((p) => {
                    if (!compareIds.includes(p.id)) toggleCompare(p.id)
                  })
                  setCompareDrawerOpen(true)
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 theme-btn bg-primary text-primary-fg hover:bg-primary-hover text-xs font-bold cursor-pointer"
              >
                <GitCompareArrows className="w-3.5 h-3.5" />
                Launch Sample Comparison
              </button>
            </div>
          </div>

          {spotlight && (
            <div className="lg:col-span-6 force-mobile-span-full p-4 rounded-xl bg-bg border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3 force-mobile-col-flex">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                  No-Cost EMI Estimator ({spotlight.title})
                </div>
                <div className="text-2xl font-extrabold font-mono text-ink mt-1">
                  {formatINR(getMonthlyEMI(spotlight.price, emiMonths))}
                  <span className="text-xs font-normal text-ink-muted"> / mo</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {[3, 6, 9, 12].map((m) => (
                  <button
                    key={m}
                    onClick={() => setEmiMonths(m)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono border cursor-pointer transition ${
                      emiMonths === m
                        ? 'bg-primary text-primary-fg border-primary'
                        : 'bg-surface border-line text-ink hover:border-primary'
                    }`}
                  >
                    {m}m
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    )
  }

  /* 5. WHOLESALE — Quick Order Volume Matrix */
  if (mode === 'wholesale') {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent">
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>B2B Function · Quick Order Volume Sheet</span>
            </div>
            <h3 className="font-display font-bold text-2xl text-ink mt-0.5">
              Click any slab tier to lock bulk pricing
            </h3>
          </div>
          <button
            onClick={() => setQuoteModalProduct(modeProducts[0] || null)}
            className="inline-flex items-center gap-1.5 px-4 py-2 theme-btn bg-accent text-accent-fg text-xs font-bold cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            Request Custom RFQ
          </button>
        </div>

        <div className="theme-card bg-surface border border-line overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead className="bg-surface-alt/75 border-b border-line text-[10px] font-bold uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="py-2.5 px-4">SKU / Product</th>
                <th className="py-2.5 px-3">MOQ</th>
                <th className="py-2.5 px-3">Volume Slabs</th>
                <th className="py-2.5 px-3">Quantity</th>
                <th className="py-2.5 px-4 text-right">Line Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {modeProducts.slice(0, 5).map((p) => (
                <WholesaleQuickRow key={p.id} product={p} />
              ))}
            </tbody>
          </table>
        </div>
      </section>
    )
  }

  /* 6. CERAMICS — Glaze Finish & Safe-Shipping Guarantee */
  if (mode === 'ceramics') {
    const glazes = [
      { name: 'Speckled Oat', hex: '#E7DFD3', note: 'Satin iron fleck' },
      { name: 'Moss Celadon', hex: '#839788', note: 'Translucent jade' },
      { name: 'Raw Terracotta', hex: '#B86644', note: 'Warm unglazed foot' },
      { name: 'Delft Cobalt', hex: '#1D4ED8', note: 'High-gloss kiln blue' },
    ]
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 force-mobile-section-pad">
        <div className="theme-card bg-surface border border-line p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center force-mobile-stack">
          <div className="lg:col-span-5 force-mobile-span-full space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ceramics Function · Studio Glaze Library</span>
            </div>
            <h3 className="font-display font-bold text-xl text-ink">
              Food-safe mineral glazes fired at 1280°C
            </h3>
            <p className="text-xs text-ink-muted">
              Every vessel is lead-free, dishwasher-safe, and shipped in double-boxed eco honeycomb wrap with free breakage replacement.
            </p>
          </div>
          <div className="lg:col-span-7 force-mobile-span-full grid grid-cols-2 sm:grid-cols-4 gap-2.5 force-mobile-2col">
            {glazes.map((g) => (
              <Link
                key={g.name}
                to="/catalog"
                className="p-3 rounded-xl bg-bg border border-line hover:border-primary transition flex flex-col items-center text-center gap-2"
              >
                <span
                  className="w-10 h-10 rounded-full border border-black/15 shadow-inner"
                  style={{ backgroundColor: g.hex }}
                />
                <div>
                  <div className="text-xs font-bold text-ink">{g.name}</div>
                  <div className="text-[10px] text-ink-muted">{g.note}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    )
  }

  /* 7. JEWELRY — Certification & Complimentary Gift-Wrap Toggle */
  if (mode === 'jewelry') {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="theme-card bg-surface border border-line p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 force-mobile-col-flex">
          <div className="flex items-start gap-3.5 max-w-2xl">
            <div className="w-11 h-11 rounded-xl bg-badge text-badge-fg flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-accent">
                Fine Jewelry Assurance · BIS Hallmark &amp; GIA
              </div>
              <h3 className="font-display font-bold text-xl text-ink mt-0.5">
                Complimentary illuminated velvet box &amp; engraving
              </h3>
              <p className="text-xs text-ink-muted mt-1">
                100% insured armored delivery with lifetime buyback value and laser-inscribed lab certificates on every piece.
              </p>
            </div>
          </div>

          <button
            onClick={() => setGiftWrap((v) => !v)}
            className={`inline-flex items-center gap-2 px-5 py-3 theme-btn border text-xs font-bold transition cursor-pointer shrink-0 ${
              giftWrap
                ? 'bg-primary text-primary-fg border-primary'
                : 'bg-bg text-ink border-line hover:border-primary'
            }`}
          >
            <Gift className="w-4 h-4" />
            <span>{giftWrap ? 'Luxury Gift Wrap Enabled ✓' : 'Enable Free Gift Wrap'}</span>
          </button>
        </div>
      </section>
    )
  }

  /* 8. FURNITURE — Room Explorer & White-Glove Setup */
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="theme-card bg-surface border border-line p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-5 space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Interiors Function · Room-Ready Specifications</span>
          </div>
          <h3 className="font-display font-bold text-xl text-ink">
            Shop by room with L×W×H dimensions
          </h3>
          <p className="text-xs text-ink-muted">
            Every product includes exact footprint dimensions, finish swatches, and complimentary in-room white-glove assembly.
          </p>
        </div>
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {category.subCategories.map((room) => (
            <Link
              key={room.name}
              to={`/catalog?category=${encodeURIComponent(room.name)}`}
              className="group p-3 rounded-xl bg-bg border border-line hover:border-primary transition text-center space-y-2"
            >
              <div className="h-14 rounded-lg overflow-hidden">
                <SmartImage
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="text-xs font-bold text-ink">{room.name}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

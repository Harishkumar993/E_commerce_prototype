import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Ruler, ShoppingBag } from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import { useCart } from '../../context/CartContext'
import { formatINR } from '../../utils/format'
import SmartImage from '../common/SmartImage'
import ProductCard from '../catalog/ProductCard'

export default function FashionHome() {
  const { preset, modeProducts, setSizeChartOpen } = useDemo()
  const { addItem, applyPromo } = useCart()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('All')

  const displayedProducts = (
    activeTab === 'All'
      ? modeProducts
      : modeProducts.filter((p) => p.category === activeTab)
  ).slice(0, 8)
  const bundleProducts = preset.bundle
    ? preset.bundle.productIds
        .map((id) => modeProducts.find((p) => p.id === id))
        .filter(Boolean)
    : []

  const bundleTotal = bundleProducts.reduce((s, p) => s + p.price, 0)
  const bundleDiscounted = Math.round(
    bundleTotal * (1 - (preset.bundle?.discountPercent || 0) / 100)
  )

  const handleAddBundle = () => {
    bundleProducts.forEach((p, idx) => {
      addItem(p, {
        quantity: 1,
        color: p.variants?.colors?.[0] || null,
        size: p.variants?.sizes?.[0] || null,
        openDrawer: idx === bundleProducts.length - 1,
      })
    })
  }

  const [catMain, catSecond, catThird, catFourth] = preset.categories

  return (
    <div className="space-y-16 sm:space-y-24 pb-10">
      {/* 1. FULL-BLEED EDITORIAL LOOKBOOK HERO */}
      <section className="relative w-full min-h-[72vh] lg:min-h-[78vh] flex items-end overflow-hidden bg-stone-900">
        <SmartImage
          src={preset.hero.image}
          alt={preset.brandName}
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
          fallbackLabel={preset.hero.headline}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/90 via-[#1C1917]/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/70 via-transparent to-transparent" />

        {/* Vertical Editorial Issue Stamp */}
        <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 [writing-mode:vertical-rl] rotate-180 items-center gap-3 text-white/75 text-[11px] tracking-[0.35em] uppercase">
          <span>Issue 04</span>
          <span className="w-px h-14 bg-white/40" />
          <span>Autumn / Winter 2026</span>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pb-12 sm:pb-16 pt-28 text-white">
          <div className="max-w-2xl space-y-5">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#E6C7B2]">
              <span className="w-10 h-px bg-[#E6C7B2]" />
              <span>Atelier Lookbook</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] tracking-tight">
              Quiet luxury, <span className="italic font-normal text-[#F2D5C0]">tailored</span> for effortless ease.
            </h1>

            <p className="text-sm sm:text-base text-white/80 max-w-lg leading-relaxed font-light">
              {preset.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-3">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-3 px-8 py-3.5 bg-[#FAF7F2] text-[#1C1917] hover:bg-[#E7DAC9] text-xs font-semibold uppercase tracking-[0.2em] transition"
              >
                {preset.hero.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={() =>
                  document.getElementById('editorial-look')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="text-xs font-semibold uppercase tracking-[0.2em] text-white border-b border-white/60 pb-1 hover:border-[#E6C7B2] hover:text-[#E6C7B2] transition cursor-pointer"
              >
                View Shop the Look
              </button>
            </div>
          </div>

          {/* Minimal Bottom Right Stats */}
          <div className="hidden md:flex items-center gap-8 absolute right-8 bottom-12 text-white/85">
            {preset.hero.stats.map((s) => (
              <div key={s.label} className="text-right">
                <div className="font-display text-xl font-medium">{s.value}</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL BRAND MANIFESTO STRIP */}
      <section className="max-w-4xl mx-auto px-5 text-center space-y-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
          The Philosophy
        </p>
        <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl text-ink leading-snug font-normal italic">
          &ldquo;Fewer pieces, better weaves. Silhouettes conceived to move gracefully from weekday studio to weekend escape.&rdquo;
        </blockquote>
        <div className="flex items-center justify-center gap-6 pt-2 text-[11px] uppercase tracking-[0.2em] text-ink-muted">
          <button
            onClick={() => applyPromo('DEMO10')}
            className="border-b border-accent text-accent pb-0.5 cursor-pointer hover:opacity-75"
          >
            Code: DEMO10 — 10% Off
          </button>
          <span>•</span>
          <button
            onClick={() => setSizeChartOpen(true)}
            className="inline-flex items-center gap-1.5 hover:text-ink transition cursor-pointer"
          >
            <Ruler className="w-3.5 h-3.5" />
            Size Guide
          </button>
        </div>
      </section>

      {/* 3. ASYMMETRIC MAGAZINE CATEGORY SPREAD */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
        <div className="flex items-end justify-between border-b border-line pb-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-ink-muted">
              Chapters
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-ink font-medium mt-1">
              Curated Wardrobe
            </h2>
          </div>
          <Link
            to="/catalog"
            className="text-xs font-semibold uppercase tracking-[0.18em] text-ink hover:text-accent inline-flex items-center gap-1.5"
          >
            Index All <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left tall feature */}
          {catMain && (
            <button
              onClick={() => navigate(`/catalog?category=${encodeURIComponent(catMain.name)}`)}
              className="lg:col-span-6 group relative aspect-[4/5] lg:aspect-auto lg:min-h-[540px] overflow-hidden bg-surface-alt text-left cursor-pointer"
            >
              <SmartImage
                src={catMain.image}
                alt={catMain.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-7 left-7 right-7 text-white flex items-end justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#E6C7B2]">
                    01 / Featured
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl mt-1">{catMain.name}</h3>
                  <p className="text-xs text-white/80 mt-1">{catMain.subtitle}</p>
                </div>
                <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </button>
          )}

          {/* Right stacked magazine grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-5">
            {[catSecond, catThird].filter(Boolean).map((cat, idx) => (
              <button
                key={cat.name}
                onClick={() => navigate(`/catalog?category=${encodeURIComponent(cat.name)}`)}
                className="group relative aspect-[3/4] overflow-hidden bg-surface-alt text-left cursor-pointer"
              >
                <SmartImage
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#E6C7B2]">
                    0{idx + 2}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl">{cat.name}</h3>
                  <p className="text-[11px] text-white/75 line-clamp-1">{cat.subtitle}</p>
                </div>
              </button>
            ))}

            {catFourth && (
              <button
                onClick={() => navigate(`/catalog?category=${encodeURIComponent(catFourth.name)}`)}
                className="col-span-2 group relative aspect-[21/9] overflow-hidden bg-surface-alt text-left cursor-pointer"
              >
                <SmartImage
                  src={catFourth.image}
                  alt={catFourth.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent" />
                <div className="absolute inset-y-0 left-6 flex flex-col justify-center text-white">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#E6C7B2]">
                    04 / Finishing Touches
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl mt-0.5">{catFourth.name}</h3>
                  <p className="text-xs text-white/80 mt-0.5">{catFourth.subtitle}</p>
                </div>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 4. SEASON RUNWAY PICKS (Tall 3:4 Editorial Cards w/ Interactive Tabs) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-semibold">
            Most Coveted · {modeProducts.length} Pieces
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-ink font-medium">
            The Seasonal Edit
          </h2>
          <div className="flex items-center justify-center gap-5 pt-3 flex-wrap border-b border-line pb-3 max-w-2xl mx-auto">
            {['All', ...preset.navCategories].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-[11px] uppercase tracking-[0.2em] pb-1 border-b transition cursor-pointer ${
                  activeTab === tab
                    ? 'text-ink font-bold border-accent'
                    : 'text-ink-muted border-transparent hover:text-ink'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center pt-2">
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 px-10 py-3 border border-ink text-ink hover:bg-ink hover:text-[#FAF7F2] text-xs font-semibold uppercase tracking-[0.22em] transition"
          >
            View All {modeProducts.length} Pieces
          </Link>
        </div>
      </section>

      {/* 5. SPLIT "SHOP THE LOOK" EDITORIAL SPREAD */}
      {bundleProducts.length > 0 && (
        <section id="editorial-look" className="bg-surface-alt/80 border-y border-line">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
            {/* Giant Left Photo */}
            <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-[580px] overflow-hidden">
              <SmartImage
                src={bundleProducts[0].image}
                alt="Complete editorial look"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 left-6 px-4 py-2 bg-[#FAF7F2]/95 text-[#1C1917] text-[10px] uppercase tracking-[0.25em] font-semibold">
                Look 01 · Weekend Minimalist
              </div>
            </div>

            {/* Right Garment Checklist */}
            <div className="lg:col-span-6 p-7 sm:p-12 lg:p-14 flex flex-col justify-center gap-7">
              <div className="space-y-2.5">
                <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-semibold">
                  Styled Pairing · Save {preset.bundle.discountPercent}%
                </span>
                <h2 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
                  Shop the Complete Look
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {preset.bundle.subtitle}
                </p>
              </div>

              <div className="divide-y divide-line border-y border-line">
                {bundleProducts.map((p, idx) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.id}`}
                    className="py-4 flex items-center gap-4 group"
                  >
                    <span className="font-display text-lg text-ink-muted w-6">
                      0{idx + 1}
                    </span>
                    <div className="w-14 h-[4.5rem] bg-surface overflow-hidden shrink-0">
                      <SmartImage src={p.image} alt={p.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] uppercase tracking-widest text-ink-muted">
                        {p.brand}
                      </div>
                      <div className="text-sm font-medium text-ink group-hover:text-accent transition truncate">
                        {p.title}
                      </div>
                    </div>
                    <div className="text-sm font-semibold text-ink">
                      {formatINR(p.price)}
                    </div>
                  </Link>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-ink-muted">
                    Bundle Total
                  </div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-2xl font-semibold text-ink">
                      {formatINR(bundleDiscounted)}
                    </span>
                    <span className="text-sm text-ink-muted line-through">
                      {formatINR(bundleTotal)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleAddBundle}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-primary text-primary-fg hover:bg-primary-hover text-xs font-semibold uppercase tracking-[0.2em] transition cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add Entire Look
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

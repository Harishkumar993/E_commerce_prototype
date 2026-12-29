import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Flame,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Tag,
  Truck,
} from 'lucide-react'
import { useDemo } from '../context/DemoContext'
import { useCart } from '../context/CartContext'
import SmartImage from '../components/common/SmartImage'
import ProductCard from '../components/catalog/ProductCard'
import CategoryFeatureBand from '../components/home/CategoryFeatureBand'
import { formatINR, getDiscountPercent } from '../utils/format'

/* ========================================================================
   ARCHETYPE 1: EDITORIAL — Full-Bleed Lookbook Hero
   ======================================================================== */
function EditorialHomeLayout({ category, modeProducts, activeDesign }) {
  const [activeTab, setActiveTab] = useState('All')
  const displayed = (
    activeTab === 'All'
      ? modeProducts
      : modeProducts.filter((p) => p.category === activeTab)
  ).slice(0, 8)

  return (
    <div className="space-y-10 sm:space-y-16 pb-10 overflow-x-clip">
      <section className="relative w-full min-h-[420px] sm:min-h-[60vh] lg:min-h-[68vh] flex items-end overflow-hidden bg-slate-950 force-mobile-hero-pad">
        <SmartImage
          src={category.hero.image}
          alt={category.label}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(130deg, ${activeDesign.tokens['--theme-hero-from']}EE 0%, ${activeDesign.tokens['--theme-hero-to']}80 65%, rgba(0,0,0,0.45) 100%)`,
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 pb-10 sm:pb-16 pt-20 sm:pt-28 text-white">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-[10px] uppercase tracking-[0.18em] font-mono text-white/90">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
              <span className="truncate">{category.hero.badge}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight force-mobile-h1">
              {category.hero.headline}
            </h1>

            <p className="text-xs sm:text-base text-white/80 max-w-lg leading-relaxed">
              {category.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 px-5 py-3 theme-btn bg-white text-slate-950 hover:bg-white/90 text-xs font-bold uppercase tracking-[0.12em] transition shadow-lg"
              >
                {category.hero.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/catalog"
                className="inline-flex items-center gap-1.5 px-4 py-3 theme-btn border border-white/30 bg-white/10 backdrop-blur text-xs font-semibold text-white hover:bg-white/20 transition"
              >
                {category.hero.ctaSecondary}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CategoryFeatureBand />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5 force-mobile-section-pad">
        <div className="flex items-end justify-between border-b border-line pb-3 gap-2">
          <div>
            <p className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-accent">
              Departments
            </p>
            <h2 className="font-display text-xl sm:text-3xl font-bold text-ink mt-0.5">
              Explore {category.shortLabel}
            </h2>
          </div>
          <Link to="/catalog" className="text-xs font-bold text-ink hover:text-accent shrink-0">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 force-mobile-stack">
          {category.subCategories.map((sub, i) => (
            <Link
              key={sub.name}
              to={`/catalog?category=${encodeURIComponent(sub.name)}`}
              className={`group relative overflow-hidden theme-card border border-line ${
                i < 2 ? 'h-52 sm:h-64' : 'h-44 sm:h-52'
              }`}
            >
              <SmartImage
                src={sub.image}
                alt={sub.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-display text-lg sm:text-2xl font-bold truncate">
                    {sub.name}
                  </div>
                  <div className="text-xs text-white/80 truncate">{sub.subtitle}</div>
                </div>
                <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur border border-white/25 flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5 force-mobile-section-pad">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-line pb-3 force-mobile-col-flex">
          <div>
            <p className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-accent">
              Curated Edit
            </p>
            <h2 className="font-display text-xl sm:text-3xl font-bold text-ink mt-0.5">
              Featured {category.shortLabel}
            </h2>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {['All', ...category.navCategories].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-primary text-primary-fg border-primary'
                    : 'bg-surface border-line text-ink-muted hover:text-ink'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 store-product-grid">
          {displayed.map((p) => (
            <ProductCard key={p.id} product={p} viewMode="grid" />
          ))}
        </div>
      </section>
    </div>
  )
}

/* ========================================================================
   ARCHETYPE 2: MODERN — Classic High-Converting E-Commerce Storefront
   (Shoppable Promo Banner + Quick Categories + Deals Row + Best Sellers)
   ======================================================================== */
function ModernStoreHomeLayout({ category, modeProducts }) {
  const { addItem } = useCart()
  const [activeTab, setActiveTab] = useState('All')
  const [bannerIdx, setBannerIdx] = useState(0)

  const promoItems = modeProducts.slice(0, 3)
  const activePromo = promoItems[bannerIdx] || modeProducts[0]
  const promoDiscount = activePromo
    ? getDiscountPercent(activePromo.price, activePromo.originalPrice)
    : 0

  const flashDeals = modeProducts
    .filter((p) => p.originalPrice && p.originalPrice > p.price)
    .slice(0, 4)
  const dealList = flashDeals.length >= 2 ? flashDeals : modeProducts.slice(0, 4)

  const displayed = (
    activeTab === 'All'
      ? modeProducts
      : modeProducts.filter((p) => p.category === activeTab)
  ).slice(0, 8)

  return (
    <div className="space-y-8 sm:space-y-10 pb-12 overflow-x-clip">
      {/* 1. Shoppable E-Commerce Promo Banner (Product-forward, not portfolio) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 force-mobile-section-pad">
        <div className="theme-card bg-surface border border-line overflow-hidden grid grid-cols-1 lg:grid-cols-12 force-mobile-stack">
          {/* Left Copy & Offer CTA */}
          <div className="lg:col-span-7 force-mobile-span-full p-5 sm:p-8 lg:p-10 flex flex-col justify-center gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-accent text-accent-fg text-[10px] font-bold uppercase tracking-wider">
                <Tag className="w-3 h-3" />
                {promoDiscount > 0 ? `Save ${promoDiscount}% Today` : category.hero.badge}
              </span>
              <span className="text-xs font-semibold text-ink-muted">
                Code: <strong className="text-ink font-mono">DEMO10</strong>
              </span>
            </div>

            <h1 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-[2.6rem] text-ink leading-[1.12] tracking-tight force-mobile-h1">
              {activePromo ? activePromo.title : category.hero.headline}
            </h1>

            {activePromo && (
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-extrabold font-mono text-primary">
                  {formatINR(activePromo.price)}
                </span>
                {activePromo.originalPrice && (
                  <span className="text-sm sm:text-base text-ink-muted line-through font-mono">
                    {formatINR(activePromo.originalPrice)}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {activePromo.rating} ({activePromo.reviewsCount} reviews)
                </span>
              </div>
            )}

            <p className="text-xs sm:text-sm text-ink-muted max-w-lg line-clamp-2">
              {activePromo?.description || category.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {activePromo && activePromo.inStock && (
                <button
                  onClick={() =>
                    addItem(activePromo, {
                      quantity: activePromo.moq || 1,
                      color: activePromo.variants?.colors?.[0] || null,
                      size: activePromo.variants?.sizes?.[0] || null,
                      openDrawer: true,
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 theme-btn bg-primary text-primary-fg hover:bg-primary-hover text-xs font-bold shadow-sm cursor-pointer transition"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
              )}
              <Link
                to={activePromo ? `/product/${activePromo.id}` : '/catalog'}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 theme-btn border border-line bg-bg hover:border-primary text-xs font-bold text-ink transition"
              >
                View Product
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Slide Thumbnails Switcher */}
            {promoItems.length > 1 && (
              <div className="flex items-center gap-2 pt-2">
                {promoItems.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setBannerIdx(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      bannerIdx === idx
                        ? 'w-7 bg-primary'
                        : 'w-2 bg-line hover:bg-ink-muted'
                    }`}
                    aria-label={`Show featured deal ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Product Image Frame */}
          {activePromo && (
            <Link
              to={`/product/${activePromo.id}`}
              className="lg:col-span-5 force-mobile-span-full relative min-h-[230px] sm:min-h-[300px] lg:min-h-[360px] bg-surface-alt overflow-hidden group"
            >
              <SmartImage
                src={activePromo.image}
                alt={activePromo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              {promoDiscount > 0 && (
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/85 text-white text-[11px] font-bold font-mono">
                  -{promoDiscount}%
                </div>
              )}
            </Link>
          )}
        </div>
      </section>

      {/* 2. Shop by Category Quick Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-3 force-mobile-section-pad">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-lg sm:text-xl text-ink">
            Shop by Category
          </h2>
          <Link to="/catalog" className="text-xs font-bold text-primary hover:underline">
            All Categories →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 force-mobile-2col">
          {category.subCategories.map((sub) => (
            <Link
              key={sub.name}
              to={`/catalog?category=${encodeURIComponent(sub.name)}`}
              className="theme-card bg-surface border border-line hover:border-primary p-2.5 flex items-center gap-3 group min-w-0"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden bg-surface-alt shrink-0">
                <SmartImage
                  src={sub.image}
                  alt={sub.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-xs sm:text-sm text-ink truncate group-hover:text-primary">
                  {sub.name}
                </div>
                <div className="text-[10px] sm:text-[11px] text-ink-muted truncate">
                  {sub.subtitle}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Today's Best Deals Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-3 force-mobile-section-pad">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-lg sm:text-xl text-ink flex items-center gap-2">
            <Flame className="w-5 h-5 text-accent" />
            Today&apos;s Top Deals
          </h2>
          <Link to="/catalog" className="text-xs font-bold text-primary hover:underline">
            See All Deals →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 store-product-grid">
          {dealList.map((p) => (
            <ProductCard key={p.id} product={p} viewMode="grid" />
          ))}
        </div>
      </section>

      {/* 4. Category-Specific Function Module */}
      <CategoryFeatureBand />

      {/* 5. Full Best Sellers Tabbed Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4 force-mobile-section-pad">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-line pb-3 force-mobile-col-flex">
          <h2 className="font-display font-bold text-lg sm:text-2xl text-ink">
            Best Sellers in {category.shortLabel}
          </h2>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {['All', ...category.navCategories].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-primary text-primary-fg border-primary'
                    : 'bg-surface border-line text-ink-muted hover:text-ink'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 store-product-grid">
          {displayed.map((p) => (
            <ProductCard key={p.id} product={p} viewMode="grid" />
          ))}
        </div>
      </section>

      {/* 6. E-Commerce Service Guarantees Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 force-mobile-section-pad">
        <div className="theme-card bg-surface border border-line p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 force-mobile-stack">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-badge text-badge-fg flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-ink">Fast Doorstep Delivery</div>
              <div className="text-[11px] text-ink-muted">
                Free over ₹{category.freeShippingThreshold.toLocaleString('en-IN')}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-badge text-badge-fg flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-ink">Hassle-Free Returns</div>
              <div className="text-[11px] text-ink-muted">Easy 7-day replacement window</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-badge text-badge-fg flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-ink">Secure Payments &amp; GST</div>
              <div className="text-[11px] text-ink-muted">UPI, Cards, NetBanking &amp; COD</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ========================================================================
   ARCHETYPE 3: COMPACT PRO — High-Density Rapid-Order View
   ======================================================================== */
function CompactProHomeLayout({ category, modeProducts, activeDesign }) {
  const [viewMode, setViewMode] = useState('list')
  const [activeTab, setActiveTab] = useState('All')
  const displayed = (
    activeTab === 'All'
      ? modeProducts
      : modeProducts.filter((p) => p.category === activeTab)
  ).slice(0, 8)

  return (
    <div className="space-y-8 pb-10 overflow-x-clip">
      <section
        className="text-white py-7 sm:py-10 border-b border-white/10 relative overflow-hidden"
        style={{
          background: `linear-gradient(120deg, ${activeDesign.tokens['--theme-hero-from']} 0%, ${activeDesign.tokens['--theme-hero-to']} 100%)`,
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 force-mobile-col-flex force-mobile-section-pad">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-white/80">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{category.hero.eyebrow}</span>
            </div>
            <h1 className="font-display font-bold text-2xl sm:text-4xl leading-tight force-mobile-h1">
              {category.hero.headline}
            </h1>
            <p className="text-xs sm:text-sm text-white/80">{category.hero.subheadline}</p>
          </div>

          <div className="grid grid-cols-3 gap-2 shrink-0">
            {category.hero.stats.map((st) => (
              <div
                key={st.label}
                className="px-3 py-2.5 rounded-xl bg-white/10 backdrop-blur border border-white/15 text-center"
              >
                <div className="font-display font-extrabold text-sm sm:text-lg truncate">
                  {st.value}
                </div>
                <div className="text-[10px] text-white/75 truncate">{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CategoryFeatureBand />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4 force-mobile-section-pad">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-line pb-3 force-mobile-col-flex">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {['All', ...category.navCategories].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-md text-xs font-bold border transition cursor-pointer whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-primary text-primary-fg border-primary'
                    : 'bg-surface border-line text-ink-muted hover:text-ink'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
            <div className="flex items-center bg-surface border border-line rounded-lg p-0.5 text-[11px] font-bold">
              <button
                onClick={() => setViewMode('list')}
                className={`px-2.5 py-1 rounded-md cursor-pointer transition ${
                  viewMode === 'list' ? 'bg-primary text-primary-fg' : 'text-ink-muted'
                }`}
              >
                List
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-2.5 py-1 rounded-md cursor-pointer transition ${
                  viewMode === 'grid' ? 'bg-primary text-primary-fg' : 'text-ink-muted'
                }`}
              >
                Grid
              </button>
            </div>
            <Link
              to="/catalog"
              className="text-xs font-bold text-primary hover:underline whitespace-nowrap"
            >
              All ({modeProducts.length}) →
            </Link>
          </div>
        </div>

        {viewMode === 'list' ? (
          <div className="space-y-2.5">
            {displayed.map((p) => (
              <ProductCard key={p.id} product={p} viewMode="list" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 store-product-grid">
            {displayed.map((p) => (
              <ProductCard key={p.id} product={p} viewMode="grid" />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default function HomePage() {
  const { category, modeProducts, activeDesign } = useDemo()

  if (activeDesign.layoutArchetype === 'modern') {
    return (
      <ModernStoreHomeLayout
        category={category}
        modeProducts={modeProducts}
        activeDesign={activeDesign}
      />
    )
  }

  if (activeDesign.layoutArchetype === 'compact') {
    return (
      <CompactProHomeLayout
        category={category}
        modeProducts={modeProducts}
        activeDesign={activeDesign}
      />
    )
  }

  return (
    <EditorialHomeLayout
      category={category}
      modeProducts={modeProducts}
      activeDesign={activeDesign}
    />
  )
}

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BatteryCharging,
  Cpu,
  GitCompareArrows,
  Headphones,
  Monitor,
  ShieldCheck,
  Star,
  Watch,
  Zap,
} from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import { useCart } from '../../context/CartContext'
import { formatINR, getMonthlyEMI } from '../../utils/format'
import SmartImage from '../common/SmartImage'
import ProductCard from '../catalog/ProductCard'

const CATEGORY_ICON = {
  Audio: Headphones,
  Wearables: Watch,
  Computing: Monitor,
  'Power & GaN': BatteryCharging,
}

export default function ElectronicsHome() {
  const { preset, modeProducts, compareProducts, setCompareDrawerOpen, toggleCompare } =
    useDemo()
  const { addItem, applyPromo } = useCart()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('All')

  const heroSpotlight = modeProducts[0]
  const comparePair = modeProducts.slice(0, 2)
  const displayedProducts = (
    activeTab === 'All'
      ? modeProducts
      : modeProducts.filter((p) => p.category === activeTab)
  ).slice(0, 8)

  return (
    <div className="space-y-12 pb-8">
      {/* 1. DARK FUTURISTIC BENTO GRID HERO */}
      <section className="bg-[#091124] text-white pt-8 pb-10 sm:pt-10 sm:pb-12 border-b border-blue-500/20 relative overflow-hidden">
        {/* Ambient radial tech glow */}
        <div
          className="pointer-events-none absolute -top-24 -right-20 w-[480px] h-[480px] rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #2563EB 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute bottom-0 left-10 w-[340px] h-[340px] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Bento Tile A: Headline + CTAs */}
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur p-6 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-sky-300 text-[11px] font-mono font-semibold">
                <Zap className="w-3.5 h-3.5" />
                <span>FLAGSHIP LAB · 12-MO NO-COST EMI</span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-5xl leading-[1.06] tracking-tight">
                Precision tech.{' '}
                <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-300 bg-clip-text text-transparent">
                  Zero guesswork.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                {preset.hero.subheadline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold shadow-lg shadow-blue-600/30 transition"
              >
                Explore Hardware
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={() => setCompareDrawerOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-semibold text-white transition cursor-pointer"
              >
                <GitCompareArrows className="w-4 h-4 text-cyan-300" />
                Compare ({compareProducts.length}/3)
              </button>
              <button
                onClick={() => applyPromo('DEMO10')}
                className="px-3.5 py-2.5 rounded-xl border border-dashed border-cyan-400/40 text-[11px] font-mono font-semibold text-cyan-300 hover:bg-cyan-500/10 cursor-pointer"
              >
                CODE: DEMO10
              </button>
            </div>
          </div>

          {/* Right Bento Stack */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {/* Tile B: Spotlight Hardware Card */}
            {heroSpotlight && (
              <Link
                to={`/product/${heroSpotlight.id}`}
                className="col-span-2 group rounded-2xl border border-white/10 bg-gradient-to-br from-slate-800/80 to-blue-950/70 p-4 flex items-center gap-4 hover:border-blue-400/50 transition"
              >
                <div className="w-28 h-24 rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-white/10">
                  <SmartImage
                    src={heroSpotlight.image}
                    alt={heroSpotlight.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase text-cyan-300">
                    Spotlight Drop
                  </span>
                  <h3 className="font-display font-bold text-sm leading-snug line-clamp-2">
                    {heroSpotlight.title}
                  </h3>
                  <div className="flex items-baseline gap-2 pt-0.5">
                    <span className="font-mono font-bold text-base text-white">
                      {formatINR(heroSpotlight.price)}
                    </span>
                    <span className="text-[10px] text-sky-300 font-mono">
                      {formatINR(getMonthlyEMI(heroSpotlight.price))}/mo
                    </span>
                  </div>
                </div>
              </Link>
            )}

            {/* Tile C: Stat */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 space-y-1">
              <Cpu className="w-5 h-5 text-blue-400" />
              <div className="font-display font-bold text-2xl font-mono">40dB</div>
              <div className="text-[11px] text-slate-400">Adaptive Hybrid ANC</div>
            </div>

            {/* Tile D: Stat */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 space-y-1">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <div className="font-display font-bold text-2xl font-mono">1–2 Yr</div>
              <div className="text-[11px] text-slate-400">Official India Warranty</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SLEEK HARDWARE CATEGORY DOCK (Icon Pills — totally distinct from photo grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {preset.categories.map((cat) => {
            const Icon = CATEGORY_ICON[cat.name] || Cpu
            return (
              <button
                key={cat.name}
                onClick={() => navigate(`/catalog?category=${encodeURIComponent(cat.name)}`)}
                className="group p-4 rounded-2xl bg-surface border border-line hover:border-primary hover:shadow-lg hover:shadow-blue-500/10 flex items-center gap-3.5 text-left transition cursor-pointer"
              >
                <div className="w-11 h-11 rounded-xl bg-badge text-badge-fg group-hover:bg-primary group-hover:text-white flex items-center justify-center shrink-0 transition">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm text-ink">{cat.name}</div>
                  <div className="text-[11px] text-ink-muted truncate">{cat.subtitle}</div>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* 3. BENCHMARKED HARDWARE GRID WITH FILTER TABS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-badge text-badge-fg font-mono text-[10px] font-bold uppercase tracking-wider">
              Hardware Matrix · {modeProducts.length} Models
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mt-1.5">
              Top-Rated Tech Gear
            </h2>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {['All', ...preset.navCategories].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  activeTab === tab
                    ? 'bg-primary text-primary-fg shadow-xs'
                    : 'bg-surface border border-line text-ink-muted hover:text-ink'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center pt-1">
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-line bg-surface hover:border-primary text-sm font-bold text-primary transition"
          >
            Browse Full Catalog ({modeProducts.length} Products)
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 4. INLINE SIDE-BY-SIDE SPEC VERSUS PANEL */}
      {comparePair.length === 2 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-[#0B1220] text-white border border-blue-500/20 overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-white/[0.03]">
              <div className="flex items-center gap-2.5">
                <GitCompareArrows className="w-5 h-5 text-cyan-400" />
                <div>
                  <h2 className="font-display font-bold text-lg">Live Spec Versus Preview</h2>
                  <p className="text-[11px] text-slate-400">
                    Side-by-side comparison engineered for confident tech purchases
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  comparePair.forEach((p) => {
                    if (!compareProducts.some((c) => c.id === p.id)) toggleCompare(p.id)
                  })
                  setCompareDrawerOpen(true)
                }}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-bold transition cursor-pointer"
              >
                Open Full Matrix
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
              {comparePair.map((item) => (
                <div key={item.id} className="p-6 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-800 shrink-0 border border-white/10">
                      <SmartImage src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono font-bold uppercase text-cyan-300">
                        {item.brand}
                      </span>
                      <h3 className="font-display font-bold text-base leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1 text-xs">
                        <span className="font-mono font-bold text-white">
                          {formatINR(item.price)}
                        </span>
                        <span className="inline-flex items-center gap-0.5 text-amber-400 font-bold">
                          <Star className="w-3 h-3 fill-amber-400" />
                          {item.rating}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    {Object.entries(item.specs || {}).map(([k, v]) => (
                      <div
                        key={k}
                        className="flex justify-between gap-4 py-2 border-b border-white/10"
                      >
                        <span className="text-slate-400 font-mono">{k}</span>
                        <span className="text-slate-100 font-semibold text-right">{v}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => addItem(item, { openDrawer: true })}
                    className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-blue-600 text-white text-xs font-bold transition cursor-pointer"
                  >
                    Add to Cart · {formatINR(getMonthlyEMI(item.price))}/mo EMI
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Check,
  CreditCard,
  FileText,
  Grid2x2,
  Layers,
  RefreshCw,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import CategoryIcon from '../common/CategoryIcon'

function TrustIcon({ type, cls = 'w-4 h-4' }) {
  switch (type) {
    case 'truck':
      return <Truck className={cls} />
    case 'refresh':
      return <RefreshCw className={cls} />
    case 'file':
      return <FileText className={cls} />
    case 'credit':
      return <CreditCard className={cls} />
    case 'layers':
      return <Layers className={cls} />
    default:
      return <ShieldCheck className={cls} />
  }
}

export default function Footer() {
  const { category, activeDesign, setDesign, openCategoryHub } = useDemo()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="mt-16 theme-footer-surface border-t border-white/10">
      {/* Trust Pillars */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 grid grid-cols-2 lg:grid-cols-4 gap-5 border-b border-white/10 force-mobile-2col">
        {category.trustBadges.map((b) => (
          <div key={b.title} className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
              <TrustIcon type={b.icon} cls="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold leading-snug">{b.title}</div>
              <div className="text-[11px] opacity-75 mt-0.5">{b.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Footer Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 force-mobile-col-flex">
        <div className="space-y-2.5 max-w-md">
          <div className="flex items-center gap-2.5 font-display font-bold text-xl tracking-wide">
            <CategoryIcon name={category.icon} className="w-5 h-5 opacity-90" />
            <span>{category.brandName}</span>
          </div>
          <p className="text-xs opacity-75 leading-relaxed">{category.footerNote}</p>

          <div className="flex flex-wrap gap-3 pt-1 text-[11px] font-semibold opacity-80">
            {category.navCategories.map((cat) => (
              <Link
                key={cat}
                to={`/catalog?category=${encodeURIComponent(cat)}`}
                className="hover:opacity-100 underline-offset-4 hover:underline"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="w-full max-w-sm space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider opacity-85">
            Updates &amp; Promo Code
          </div>
          {subscribed ? (
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <Check className="w-4 h-4" /> Subscribed! Use DEMO10 at checkout.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/15 text-xs placeholder:opacity-60 focus:outline-none focus:border-white/40"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-white text-slate-950 text-xs font-bold hover:bg-slate-200 transition cursor-pointer"
              >
                Join
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom Switcher Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-[11px]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="opacity-65">Try other {category.shortLabel} designs:</span>
            {category.designs.map((d) => (
              <button
                key={d.id}
                onClick={() => {
                  setDesign(d.id)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className={`px-2.5 py-1 rounded-full border transition cursor-pointer font-semibold ${
                  activeDesign.id === d.id
                    ? 'bg-white text-slate-950 border-white'
                    : 'border-white/20 opacity-80 hover:opacity-100'
                }`}
              >
                {d.name}
              </button>
            ))}
          </div>

          <button
            onClick={openCategoryHub}
            className="inline-flex items-center gap-1.5 font-bold opacity-90 hover:opacity-100 cursor-pointer"
          >
            <Grid2x2 className="w-3.5 h-3.5" />
            Switch Category (8 Verticals)
          </button>
        </div>
      </div>
    </footer>
  )
}

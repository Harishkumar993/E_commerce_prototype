import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  RotateCcw,
  Search,
  ShoppingBag,
} from 'lucide-react'
import { useDemo } from '../context/DemoContext'
import { CATEGORY_GROUPS } from '../data/categories'
import CategoryIcon from '../components/common/CategoryIcon'
import SmartImage from '../components/common/SmartImage'

export default function CategoryHubPage() {
  const {
    categories,
    allProducts,
    designByCategory,
    enterStore,
    replayIntro,
  } = useDemo()
  const navigate = useNavigate()

  const [selectedGroup, setSelectedGroup] = useState('all')
  const [query, setQuery] = useState('')

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase()
    return categories.filter((cat) => {
      if (selectedGroup !== 'all' && cat.group !== selectedGroup) return false
      if (!q) return true
      const hay = `${cat.label} ${cat.brandName} ${cat.summary} ${cat.featureTags.join(' ')}`.toLowerCase()
      return hay.includes(q)
    })
  }, [categories, selectedGroup, query])

  const getProductCount = (catId) =>
    allProducts.filter((p) => p.industry === catId).length

  // Direct launch: click category -> immediately open storefront with 1 default design
  const handleSelectCategory = (cat) => {
    const targetDesign = designByCategory[cat.id] || cat.designs[0].id
    enterStore(cat.id, targetDesign)
    navigate('/')
  }

  return (
    <div
      className="min-h-screen bg-[#F5F7FA] text-[#0F172A] flex flex-col"
      style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
    >
      {/* Clean Light E-Commerce Header (No Color Picker Here) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0 shadow-sm">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="leading-tight truncate">
              <div className="font-extrabold text-base sm:text-lg text-[#0F172A] truncate">
                StoreFront Demo
              </div>
              <div className="hidden sm:block text-[11px] text-[#64748B]">
                E-Commerce Prototype Selector
              </div>
            </div>
          </div>

          <button
            onClick={replayIntro}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-semibold text-[#334155] transition cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Replay Loader</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-7">
        {/* Clean Commercial Page Heading */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
              Choose your e-commerce category
            </h1>
            <p className="text-sm text-[#64748B] leading-relaxed">
              Select a business type to open a live interactive store with products,
              filters, cart, and checkout. You can switch between 3 designs and color
              themes inside the store.
            </p>
          </div>

          <div className="text-xs font-semibold text-[#475569] bg-white border border-[#E2E8F0] rounded-xl px-4 py-2.5 shrink-0 w-fit">
            {categories.length} Categories · {allProducts.length} Sample Products
          </div>
        </section>

        {/* Filter Pills + Search */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-3 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 md:pb-0">
            {CATEGORY_GROUPS.map((grp) => {
              const active = selectedGroup === grp.id
              return (
                <button
                  key={grp.id}
                  onClick={() => setSelectedGroup(grp.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] text-white shadow-xs'
                      : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                  }`}
                >
                  {grp.label}
                </button>
              )
            })}
          </div>

          <div className="relative md:w-72">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search supermarket, medical, ceramics..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-[#2563EB]"
            />
          </div>
        </section>

        {/* Clean Light Store Type Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredCategories.map((cat) => {
            const productCount = getProductCount(cat.id)
            return (
              <article
                key={cat.id}
                onClick={() => handleSelectCategory(cat)}
                className="group cursor-pointer bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#2563EB] overflow-hidden flex flex-col shadow-xs hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                {/* Clean Store Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F1F5F9]">
                  <SmartImage
                    src={cat.coverImage}
                    alt={cat.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackLabel={cat.label}
                  />
                  <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-[#0F172A] text-[10px] font-bold shadow-xs">
                    {productCount} items
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col gap-3">
                  <div className="flex items-start gap-2.5">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white shadow-xs"
                      style={{ backgroundColor: cat.accentColor }}
                    >
                      <CategoryIcon name={cat.icon} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-bold text-base text-[#0F172A] leading-snug group-hover:text-[#2563EB] transition-colors">
                        {cat.label}
                      </h2>
                      <div className="text-[11px] font-medium text-[#64748B]">
                        Demo brand: {cat.brandName}
                      </div>
                    </div>
                  </div>

                  {/* Practical Included Features */}
                  <ul className="space-y-1.5 text-xs text-[#475569]">
                    {cat.featureTags.slice(0, 3).map((tag) => (
                      <li key={tag} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                        <span>{tag}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Action Button */}
                  <div className="mt-auto pt-3 border-t border-[#F1F5F9]">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleSelectCategory(cat)
                      }}
                      className="w-full py-2.5 px-3 rounded-xl bg-[#0F172A] group-hover:bg-[#2563EB] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Open Demo Store</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </section>

        {filteredCategories.length === 0 && (
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-12 text-center space-y-3">
            <p className="text-base font-bold text-[#0F172A]">
              No categories found for &ldquo;{query}&rdquo;
            </p>
            <button
              onClick={() => {
                setQuery('')
                setSelectedGroup('all')
              }}
              className="px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-bold cursor-pointer"
            >
              Show All Categories
            </button>
          </div>
        )}
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
          <span>StoreFront Demo · Interactive E-Commerce Prototypes</span>
          <span>3 layouts &amp; 6 color themes available inside each store</span>
        </div>
      </footer>
    </div>
  )
}

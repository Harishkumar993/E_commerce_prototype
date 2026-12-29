import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  GitCompareArrows,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { useDemo } from '../context/DemoContext'
import FilterSidebar from '../components/catalog/FilterSidebar'
import ProductCard from '../components/catalog/ProductCard'
import { formatINR } from '../utils/format'

export default function CatalogPage() {
  const {
    mode,
    preset,
    modeProducts,
    searchQuery,
    setSearchQuery,
    wishlistIds,
    compareProducts,
    setCompareDrawerOpen,
  } = useDemo()
  const [searchParams, setSearchParams] = useSearchParams()

  const categories = useMemo(
    () => Array.from(new Set(modeProducts.map((p) => p.category))),
    [modeProducts]
  )
  const brands = useMemo(
    () => Array.from(new Set(modeProducts.map((p) => p.brand))),
    [modeProducts]
  )

  const categoryCounts = useMemo(() => {
    const map = {}
    modeProducts.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1
    })
    return map
  }, [modeProducts])

  const brandCounts = useMemo(() => {
    const map = {}
    modeProducts.forEach((p) => {
      map[p.brand] = (map[p.brand] || 0) + 1
    })
    return map
  }, [modeProducts])

  const maxCatalogPrice = useMemo(
    () => Math.max(500, ...modeProducts.map((p) => p.price)),
    [modeProducts]
  )

  const initialCategory = searchParams.get('category') || 'All'
  const initialWishlistOnly = searchParams.get('wishlist') === '1'

  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedBrands, setSelectedBrands] = useState([])
  const [priceRange, setPriceRange] = useState(maxCatalogPrice)
  const [minRating, setMinRating] = useState(0)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [wishlistOnly, setWishlistOnly] = useState(initialWishlistOnly)
  const [sortBy, setSortBy] = useState('featured')
  const [viewMode, setViewMode] = useState(mode === 'wholesale' ? 'list' : 'grid')
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  const pageSize = viewMode === 'list' ? 10 : 9

  useEffect(() => {
    setSelectedCategory('All')
    setSelectedBrands([])
    setPriceRange(maxCatalogPrice)
    setMinRating(0)
    setInStockOnly(false)
    setWishlistOnly(false)
    setViewMode(mode === 'wholesale' ? 'list' : 'grid')
    setCurrentPage(1)
  }, [mode, maxCatalogPrice])

  useEffect(() => {
    const paramCat = searchParams.get('category')
    const paramWish = searchParams.get('wishlist')
    if (paramCat && categories.includes(paramCat)) {
      setSelectedCategory(paramCat)
    } else if (!paramCat) {
      setSelectedCategory('All')
    }
    setWishlistOnly(paramWish === '1')
    setCurrentPage(1)
  }, [searchParams, categories])

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat)
    setCurrentPage(1)
    const next = new URLSearchParams(searchParams)
    if (cat === 'All') next.delete('category')
    else next.set('category', cat)
    setSearchParams(next, { replace: true })
  }

  const toggleBrand = (brand) => {
    setCurrentPage(1)
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    )
  }

  const resetAll = () => {
    setSelectedCategory('All')
    setSelectedBrands([])
    setPriceRange(maxCatalogPrice)
    setMinRating(0)
    setInStockOnly(false)
    setWishlistOnly(false)
    setSearchQuery('')
    setCurrentPage(1)
    setSearchParams({}, { replace: true })
  }

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const list = modeProducts.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false
      if (p.price > priceRange) return false
      if (p.rating < minRating) return false
      if (inStockOnly && !p.inStock) return false
      if (wishlistOnly && !wishlistIds.includes(p.id)) return false
      if (q) {
        const hay = `${p.title} ${p.brand} ${p.category} ${p.description || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price)
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [
    modeProducts,
    selectedCategory,
    selectedBrands,
    priceRange,
    minRating,
    inStockOnly,
    wishlistOnly,
    wishlistIds,
    searchQuery,
    sortBy,
  ])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * pageSize
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + pageSize)

  const goToPage = (page) => {
    const next = Math.max(1, Math.min(totalPages, page))
    setCurrentPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const activeChips = []
  if (selectedCategory !== 'All') {
    activeChips.push({
      label: selectedCategory,
      onRemove: () => handleCategoryChange('All'),
    })
  }
  selectedBrands.forEach((brand) => {
    activeChips.push({
      label: brand,
      onRemove: () => toggleBrand(brand),
    })
  })
  if (priceRange < maxCatalogPrice) {
    activeChips.push({
      label: `≤ ${formatINR(priceRange)}`,
      onRemove: () => {
        setPriceRange(maxCatalogPrice)
        setCurrentPage(1)
      },
    })
  }
  if (minRating > 0) {
    activeChips.push({
      label: `${minRating}+ ★`,
      onRemove: () => {
        setMinRating(0)
        setCurrentPage(1)
      },
    })
  }
  if (inStockOnly) {
    activeChips.push({
      label: 'In Stock',
      onRemove: () => {
        setInStockOnly(false)
        setCurrentPage(1)
      },
    })
  }
  if (wishlistOnly) {
    activeChips.push({
      label: 'Wishlist',
      onRemove: () => {
        setWishlistOnly(false)
        setCurrentPage(1)
        const next = new URLSearchParams(searchParams)
        next.delete('wishlist')
        setSearchParams(next, { replace: true })
      },
    })
  }
  if (searchQuery.trim()) {
    activeChips.push({
      label: `"${searchQuery.trim()}"`,
      onRemove: () => {
        setSearchQuery('')
        setCurrentPage(1)
      },
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-accent">
            {preset.brandName} · {preset.label}
          </p>
          <h1 className="font-display font-bold text-3xl text-ink mt-0.5">
            {selectedCategory === 'All' ? 'All Products' : selectedCategory}
          </h1>
          <p className="text-xs text-ink-muted mt-1">
            {filteredProducts.length === 0
              ? 'No items found'
              : `Showing ${startIndex + 1}–${Math.min(
                  startIndex + pageSize,
                  filteredProducts.length
                )} of ${filteredProducts.length} products`}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative md:hidden flex-1 min-w-[160px]">
            <Search className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1)
              }}
              placeholder="Search..."
              className="w-full pl-8 pr-3 py-2 text-xs rounded-lg bg-surface border border-line"
            />
          </div>

          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface border border-line text-xs font-semibold text-ink cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
          </button>

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value)
              setCurrentPage(1)
            }}
            className="px-3 py-2 rounded-lg bg-surface border border-line text-xs font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-ring/30 cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          <div className="flex items-center bg-surface border border-line rounded-lg p-0.5">
            <button
              onClick={() => {
                setViewMode('grid')
                setCurrentPage(1)
              }}
              className={`p-1.5 rounded-md cursor-pointer transition ${
                viewMode === 'grid'
                  ? 'bg-primary text-primary-fg'
                  : 'text-ink-muted hover:text-ink'
              }`}
              title="Grid view"
              aria-label="Grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setViewMode('list')
                setCurrentPage(1)
              }}
              className={`p-1.5 rounded-md cursor-pointer transition ${
                viewMode === 'list'
                  ? 'bg-primary text-primary-fg'
                  : 'text-ink-muted hover:text-ink'
              }`}
              title="List view"
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Category Pill Strip */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {['All', ...categories].map((cat) => {
          const active = selectedCategory === cat
          const count = cat === 'All' ? modeProducts.length : categoryCounts[cat] || 0
          return (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition cursor-pointer ${
                active
                  ? 'bg-primary text-primary-fg border-primary shadow-xs'
                  : 'bg-surface border-line text-ink-muted hover:text-ink hover:border-ink/30'
              }`}
            >
              {cat} <span className="opacity-70 font-mono ml-1">{count}</span>
            </button>
          )
        })}
      </div>

      {/* Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          {activeChips.map((chip) => (
            <button
              key={chip.label}
              onClick={chip.onRemove}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-badge text-badge-fg text-xs font-semibold border border-line hover:opacity-80 cursor-pointer"
            >
              <span>{chip.label}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
          <button
            onClick={resetAll}
            className="text-xs font-semibold text-accent hover:underline ml-1 cursor-pointer"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start force-mobile-stack">
        <div className="hidden lg:block lg:col-span-3 force-mobile-hide">
          <FilterSidebar
            categories={categories}
            categoryCounts={categoryCounts}
            brands={brands}
            brandCounts={brandCounts}
            totalCount={modeProducts.length}
            maxCatalogPrice={maxCatalogPrice}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            selectedBrands={selectedBrands}
            onToggleBrand={toggleBrand}
            priceRange={priceRange}
            onPriceChange={(v) => {
              setPriceRange(v)
              setCurrentPage(1)
            }}
            minRating={minRating}
            onRatingChange={(v) => {
              setMinRating(v)
              setCurrentPage(1)
            }}
            inStockOnly={inStockOnly}
            onInStockChange={(v) => {
              setInStockOnly(v)
              setCurrentPage(1)
            }}
            onReset={resetAll}
          />
        </div>

        <div className="lg:col-span-9 force-mobile-span-full space-y-8">
          {paginatedProducts.length === 0 ? (
            <div className="bg-surface border border-line rounded-2xl p-12 text-center space-y-3">
              <p className="font-display font-bold text-xl text-ink">
                No matching products found
              </p>
              <p className="text-sm text-ink-muted">
                Try adjusting your filters or clearing the search query.
              </p>
              <button
                onClick={resetAll}
                className="px-5 py-2.5 theme-btn bg-primary text-primary-fg text-sm font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === 'list' ? (
            <div className="space-y-3">
              {paginatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} viewMode="list" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 store-product-grid">
              {paginatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} viewMode="grid" />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 border-t border-line">
              <button
                disabled={safePage === 1}
                onClick={() => goToPage(safePage - 1)}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-line bg-surface text-xs font-semibold text-ink hover:bg-surface-alt disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`w-9 h-9 rounded-lg text-xs font-bold font-mono transition cursor-pointer ${
                      safePage === page
                        ? 'bg-primary text-primary-fg shadow-sm'
                        : 'bg-surface border border-line text-ink-muted hover:text-ink hover:bg-surface-alt'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                disabled={safePage === totalPages}
                onClick={() => goToPage(safePage + 1)}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-line bg-surface text-xs font-semibold text-ink hover:bg-surface-alt disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-[70] bg-slate-950/55 lg:hidden flex"
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            className="w-80 max-w-[85vw] bg-bg h-full overflow-y-auto p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end mb-2">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1.5 rounded-lg bg-surface border border-line cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <FilterSidebar
              categories={categories}
              categoryCounts={categoryCounts}
              brands={brands}
              brandCounts={brandCounts}
              totalCount={modeProducts.length}
              maxCatalogPrice={maxCatalogPrice}
              selectedCategory={selectedCategory}
              onCategoryChange={(cat) => {
                handleCategoryChange(cat)
                setMobileFilterOpen(false)
              }}
              selectedBrands={selectedBrands}
              onToggleBrand={toggleBrand}
              priceRange={priceRange}
              onPriceChange={(v) => {
                setPriceRange(v)
                setCurrentPage(1)
              }}
              minRating={minRating}
              onRatingChange={(v) => {
                setMinRating(v)
                setCurrentPage(1)
              }}
              inStockOnly={inStockOnly}
              onInStockChange={(v) => {
                setInStockOnly(v)
                setCurrentPage(1)
              }}
              onReset={resetAll}
            />
          </div>
        </div>
      )}

      {/* Floating Compare Pill for Electronics */}
      {mode === 'electronics' && compareProducts.length > 0 && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40">
          <button
            onClick={() => setCompareDrawerOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white shadow-2xl border border-white/15 text-xs font-bold hover:scale-105 transition cursor-pointer"
          >
            <GitCompareArrows className="w-4 h-4 text-sky-400" />
            Compare {compareProducts.length} Selected Model{compareProducts.length > 1 ? 's' : ''}
          </button>
        </div>
      )}
    </div>
  )
}

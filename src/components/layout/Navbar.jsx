import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  ChevronRight,
  Clock,
  FileSpreadsheet,
  FileText,
  Gift,
  GitCompareArrows,
  Heart,
  Home,
  LayoutGrid,
  Menu,
  Ruler,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import { useCart } from '../../context/CartContext'
import CategoryIcon from '../common/CategoryIcon'

function CategoryUtilityPill() {
  const {
    mode,
    category,
    deliverySlot,
    setDeliverySlot,
    setRxModalOpen,
    prescription,
    setQuoteModalProduct,
    modeProducts,
    compareProducts,
    setCompareDrawerOpen,
    setSizeChartOpen,
    giftWrap,
    setGiftWrap,
  } = useDemo()

  if (mode === 'supermarket') {
    return (
      <div className="hidden md:flex desktop-only-preview items-center gap-1.5 px-2.5 py-1 rounded-full bg-badge text-badge-fg text-[11px] font-semibold shrink-0">
        <Clock className="w-3.5 h-3.5 shrink-0" />
        <select
          value={deliverySlot}
          onChange={(e) => setDeliverySlot(e.target.value)}
          className="bg-transparent focus:outline-none cursor-pointer font-semibold max-w-[140px]"
          aria-label="Choose delivery slot"
        >
          {category.deliverySlots.map((slot) => (
            <option key={slot} value={slot} className="text-slate-900 bg-white">
              {slot}
            </option>
          ))}
        </select>
      </div>
    )
  }

  if (mode === 'medical') {
    return (
      <button
        onClick={() => setRxModalOpen(true)}
        className="hidden sm:inline-flex desktop-only-preview items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-badge text-badge-fg hover:opacity-90 text-[11px] font-bold transition cursor-pointer shrink-0"
      >
        <FileText className="w-3.5 h-3.5" />
        <span>{prescription ? 'Rx ✓' : 'Upload Rx'}</span>
      </button>
    )
  }

  if (mode === 'electronics') {
    return (
      <button
        onClick={() => setCompareDrawerOpen(true)}
        className="hidden sm:inline-flex desktop-only-preview items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-badge text-badge-fg text-[11px] font-bold transition cursor-pointer shrink-0"
        title="Compare specs"
      >
        <GitCompareArrows className="w-3.5 h-3.5" />
        <span>{compareProducts.length}/3</span>
      </button>
    )
  }

  if (mode === 'wholesale') {
    return (
      <button
        onClick={() => setQuoteModalProduct(modeProducts[0] || null)}
        className="hidden sm:inline-flex desktop-only-preview items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-accent text-accent-fg text-[11px] font-bold transition hover:opacity-90 cursor-pointer shrink-0"
      >
        <FileSpreadsheet className="w-3.5 h-3.5" />
        <span>Quote</span>
      </button>
    )
  }

  if (mode === 'fashion') {
    return (
      <button
        onClick={() => setSizeChartOpen(true)}
        className="hidden md:inline-flex desktop-only-preview items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-line text-[11px] font-semibold hover:border-primary transition cursor-pointer shrink-0"
      >
        <Ruler className="w-3.5 h-3.5 text-accent" />
        <span>Size</span>
      </button>
    )
  }

  if (mode === 'jewelry') {
    return (
      <button
        onClick={() => setGiftWrap((v) => !v)}
        className={`hidden md:inline-flex desktop-only-preview items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-[11px] font-semibold transition cursor-pointer shrink-0 ${
          giftWrap
            ? 'bg-badge text-badge-fg border-transparent'
            : 'border-line opacity-75'
        }`}
      >
        <Gift className="w-3.5 h-3.5" />
        <span>{giftWrap ? 'Gift Wrap' : 'No Wrap'}</span>
      </button>
    )
  }

  return null
}

/* Floating Dropdown Menu for Mobile Options Button (No search bar inside) */
function MobileOptionsDropdown({ open, onClose, onCategoryClick, wishlistCount }) {
  const { category } = useDemo()
  const navigate = useNavigate()

  if (!open) return null

  return (
    <>
      {/* Subtle click-outside backdrop */}
      <div
        className="fixed inset-0 z-30 bg-black/20 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dropdown Card anchored near the menu button */}
      <div
        role="menu"
        aria-label="Store navigation menu"
        className="absolute left-3 top-[calc(100%+6px)] z-50 w-64 max-w-[calc(100%-1.5rem)] rounded-2xl bg-surface text-ink border border-line shadow-2xl overflow-hidden animate-fade-in-scale"
      >
        <div className="px-4 py-2.5 border-b border-line bg-surface-alt/60 flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
            {category.brandName}
          </span>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-ink-muted hover:text-ink hover:bg-surface-alt cursor-pointer"
            aria-label="Close menu"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Core Links */}
        <div className="p-1.5 space-y-0.5 border-b border-line">
          <Link
            to="/"
            role="menuitem"
            onClick={onClose}
            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:bg-surface-alt transition"
          >
            <span className="flex items-center gap-2.5">
              <Home className="w-4 h-4 text-primary" />
              Home
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-ink-muted" />
          </Link>
          <Link
            to="/catalog"
            role="menuitem"
            onClick={onClose}
            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:bg-surface-alt transition"
          >
            <span className="flex items-center gap-2.5">
              <LayoutGrid className="w-4 h-4 text-primary" />
              All Products
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-ink-muted" />
          </Link>
          <button
            role="menuitem"
            onClick={() => {
              navigate('/catalog?wishlist=1')
              onClose()
            }}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-ink hover:bg-surface-alt transition cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <Heart className="w-4 h-4 text-accent" />
              Saved Wishlist
            </span>
            {wishlistCount > 0 ? (
              <span className="px-1.5 py-0.5 rounded-full bg-badge text-badge-fg text-[10px] font-bold">
                {wishlistCount}
              </span>
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-ink-muted" />
            )}
          </button>
        </div>

        {/* Category Links */}
        <div className="p-1.5">
          <div className="px-3 pt-1.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-ink-muted">
            Shop by Category
          </div>
          {category.navCategories.map((cat) => (
            <button
              key={cat}
              role="menuitem"
              onClick={() => onCategoryClick(cat)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-ink hover:bg-surface-alt transition cursor-pointer text-left"
            >
              <span>{cat}</span>
              <ChevronRight className="w-3.5 h-3.5 text-ink-muted opacity-70" />
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

export default function Navbar() {
  const {
    category,
    activeDesign,
    searchQuery,
    setSearchQuery,
    wishlistIds,
  } = useDemo()
  const { itemCount, setCartOpen } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const headerRef = useRef(null)

  const layout = activeDesign.layoutArchetype // 'editorial' | 'modern' | 'compact'

  useEffect(() => {
    setMobileMenuOpen(false)
    setSearchOpen(false)
  }, [location.pathname])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (location.pathname !== '/catalog') {
      navigate('/catalog')
    }
    setMobileMenuOpen(false)
    setSearchOpen(false)
  }

  const handleCategoryClick = (cat) => {
    navigate(`/catalog?category=${encodeURIComponent(cat)}`)
    setMobileMenuOpen(false)
  }

  const renderSearchBar = () =>
    searchOpen && (
      <div className="border-t border-line bg-surface px-4 py-2.5 text-ink animate-fade-in">
        <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto flex items-center gap-2 bg-bg border border-line rounded-xl px-3 py-1.5">
          <Search className="w-4 h-4 text-ink-muted shrink-0" />
          <input
            autoFocus
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${category.shortLabel.toLowerCase()} products...`}
            className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none min-w-0 py-0.5"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="p-1 text-ink-muted hover:text-ink cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="submit"
            className="px-3 py-1 rounded-lg bg-primary text-primary-fg text-xs font-bold cursor-pointer shrink-0"
          >
            Search
          </button>
        </form>
      </div>
    )

  /* =========================================================
     ARCHETYPE 1: EDITORIAL — Clean Wordmark Header
     ========================================================= */
  if (layout === 'editorial') {
    return (
      <header ref={headerRef} className="sticky top-0 z-40 theme-header-surface border-b border-line w-full relative">
        <div className="bg-primary text-primary-fg text-[10px] tracking-[0.16em] uppercase text-center py-1.5 px-3 truncate">
          {category.hero.badge} · Free shipping ₹{category.freeShippingThreshold.toLocaleString('en-IN')}+ · DEMO10
        </div>

        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-15 flex items-center justify-between gap-2 min-w-0">
          {/* Left: Options Dropdown Trigger (mobile) or Links (desktop) */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <button
              className="lg:hidden mobile-only-preview p-2 -ml-1 rounded-lg hover:bg-black/10 cursor-pointer items-center justify-center"
              onClick={() => {
                setMobileMenuOpen((v) => !v)
                setSearchOpen(false)
              }}
              aria-label="Toggle options menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <nav className="hidden lg:flex desktop-only-preview items-center gap-5 text-[11px] uppercase tracking-[0.15em] font-semibold opacity-80">
              <Link to="/catalog" className="hover:opacity-100 transition whitespace-nowrap">
                Shop All
              </Link>
              {category.navCategories.slice(0, 3).map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className="hover:opacity-100 transition cursor-pointer whitespace-nowrap"
                >
                  {cat}
                </button>
              ))}
            </nav>
          </div>

          {/* Center Brand */}
          <Link
            to="/"
            className="font-display text-lg sm:text-2xl tracking-[0.14em] sm:tracking-[0.2em] font-semibold truncate text-center"
          >
            {category.brandName}
          </Link>

          {/* Right: Search RIGHT BESIDE Cart */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-2 shrink-0">
            <CategoryUtilityPill />
            <button
              onClick={() => {
                setSearchOpen((v) => !v)
                setMobileMenuOpen(false)
              }}
              className="p-2 rounded-lg hover:bg-black/10 hover:text-accent transition cursor-pointer"
              aria-label="Search products"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/catalog?wishlist=1')}
              className="hidden sm:flex desktop-only-preview relative p-2 rounded-lg hover:text-accent transition cursor-pointer"
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlistIds.length > 0 && (
                <span className="absolute top-0.5 right-0.5 text-[9px] font-bold text-accent">
                  {wishlistIds.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-primary text-primary-fg text-xs font-bold hover:bg-primary-hover transition cursor-pointer"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="font-mono text-[11px]">{itemCount}</span>
            </button>
          </div>
        </div>

        {renderSearchBar()}
        <MobileOptionsDropdown
          open={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          onCategoryClick={handleCategoryClick}
          wishlistCount={wishlistIds.length}
        />
      </header>
    )
  }

  /* =========================================================
     ARCHETYPE 2: MODERN — Classic E-Commerce Store Header
     ========================================================= */
  if (layout === 'modern') {
    return (
      <header ref={headerRef} className="sticky top-0 z-40 theme-header-surface border-b border-line w-full relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
          {/* Left: Dropdown Menu (mobile) + Logo */}
          <div className="flex items-center gap-2 min-w-0 shrink-0">
            <button
              className="lg:hidden mobile-only-preview p-2 -ml-1 rounded-lg hover:bg-black/10 cursor-pointer items-center justify-center shrink-0"
              onClick={() => {
                setMobileMenuOpen((v) => !v)
                setSearchOpen(false)
              }}
              aria-label="Toggle options menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <Link to="/" className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-primary text-primary-fg flex items-center justify-center shadow-xs shrink-0">
                <CategoryIcon name={category.icon} className="w-4 h-4" />
              </div>
              <span className="font-display font-bold tracking-tight text-base sm:text-lg truncate">
                {category.brandName}
              </span>
            </Link>
          </div>

          {/* Center Desktop Search Bar (Amazon/Retail style) */}
          <form onSubmit={handleSearchSubmit} className="hidden lg:flex desktop-only-preview flex-1 max-w-xl">
            <div className="relative flex w-full">
              <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${category.shortLabel.toLowerCase()} products, brands...`}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-l-lg bg-bg border border-line text-ink placeholder:text-ink-muted focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="px-4 rounded-r-lg bg-primary text-primary-fg hover:bg-primary-hover text-xs font-bold cursor-pointer"
              >
                Search
              </button>
            </div>
          </form>

          {/* Right: Mobile Search Icon RIGHT NEXT TO Cart */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <CategoryUtilityPill />
            <button
              onClick={() => {
                setSearchOpen((v) => !v)
                setMobileMenuOpen(false)
              }}
              className="lg:hidden mobile-only-preview p-2 rounded-lg hover:bg-black/10 transition cursor-pointer items-center justify-center"
              aria-label="Search products"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/catalog?wishlist=1')}
              className="hidden sm:flex desktop-only-preview relative p-2 rounded-lg border border-line bg-surface text-ink hover:border-primary transition cursor-pointer"
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlistIds.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent text-accent-fg text-[9px] font-bold flex items-center justify-center">
                  {wishlistIds.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 theme-btn bg-primary text-primary-fg hover:bg-primary-hover text-xs font-bold shadow-xs transition cursor-pointer"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline desktop-only-preview">Cart</span>
              <span className="px-1.5 py-0.5 rounded bg-black/20 font-mono text-[10px]">
                {itemCount}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Sub-Nav Category Rail */}
        <div className="hidden lg:block desktop-only-preview border-t border-line bg-surface-alt/50">
          <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between text-xs">
            <nav className="flex items-center gap-6 font-semibold text-ink-muted">
              <Link to="/catalog" className="text-ink font-bold hover:text-primary flex items-center gap-1.5">
                <LayoutGrid className="w-3.5 h-3.5" />
                All Categories
              </Link>
              {category.navCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className="hover:text-primary transition cursor-pointer"
                >
                  {cat}
                </button>
              ))}
            </nav>
            <span className="text-[11px] font-semibold text-accent">
              Free Delivery ₹{category.freeShippingThreshold.toLocaleString('en-IN')}+
            </span>
          </div>
        </div>

        {renderSearchBar()}
        <MobileOptionsDropdown
          open={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          onCategoryClick={handleCategoryClick}
          wishlistCount={wishlistIds.length}
        />
      </header>
    )
  }

  /* =========================================================
     ARCHETYPE 3: COMPACT — High-Density Retail Header
     ========================================================= */
  return (
    <header ref={headerRef} className="sticky top-0 z-40 bg-surface text-ink border-b border-line shadow-xs w-full relative">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2.5 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <button
            className="lg:hidden mobile-only-preview p-2 -ml-1 rounded-md hover:bg-surface-alt cursor-pointer items-center justify-center shrink-0"
            onClick={() => {
              setMobileMenuOpen((v) => !v)
              setSearchOpen(false)
            }}
            aria-label="Toggle options menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link to="/" className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-md bg-primary text-primary-fg flex items-center justify-center shrink-0">
              <CategoryIcon name={category.icon} className="w-4 h-4" />
            </div>
            <div className="leading-none truncate">
              <div className="font-display font-extrabold text-sm sm:text-lg tracking-tight truncate">
                {category.brandName}
              </div>
              <div className="hidden sm:block desktop-only-preview text-[9px] font-mono uppercase tracking-wider text-accent mt-0.5">
                {category.shortLabel} Direct
              </div>
            </div>
          </Link>
        </div>

        <form onSubmit={handleSearchSubmit} className="hidden md:flex desktop-only-preview flex-1 max-w-xl">
          <div className="relative flex w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${category.shortLabel.toLowerCase()} products, brands...`}
              className="w-full pl-3.5 pr-3 py-1.5 text-xs rounded-l-md bg-bg border border-line text-ink focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="px-3.5 rounded-r-md bg-primary text-primary-fg hover:bg-primary-hover text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              Search
            </button>
          </div>
        </form>

        {/* Right: Search RIGHT NEXT TO Basket on mobile */}
        <div className="flex items-center gap-1.5 shrink-0">
          <CategoryUtilityPill />
          <button
            onClick={() => {
              setSearchOpen((v) => !v)
              setMobileMenuOpen(false)
            }}
            className="md:hidden mobile-only-preview p-2 rounded-md hover:bg-surface-alt transition cursor-pointer items-center justify-center"
            aria-label="Search products"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 theme-btn bg-primary text-primary-fg hover:bg-primary-hover text-xs font-bold cursor-pointer"
            aria-label="Open basket"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline desktop-only-preview">Basket</span>
            <span className="px-1.5 py-0.5 rounded bg-black/20 font-mono text-[10px]">
              {itemCount}
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Category Rail */}
      <div className="hidden lg:block desktop-only-preview border-t border-line bg-surface-alt/55">
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between text-xs font-semibold text-ink-muted">
          <div className="flex items-center gap-6">
            <Link to="/catalog" className="text-ink font-bold hover:text-primary">
              All Products
            </Link>
            {category.navCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className="hover:text-primary transition cursor-pointer"
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-[11px] font-mono text-accent font-semibold">
            {category.hero.badge} · DEMO10
          </span>
        </div>
      </div>

      {renderSearchBar()}
      <MobileOptionsDropdown
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onCategoryClick={handleCategoryClick}
        wishlistCount={wishlistIds.length}
      />
    </header>
  )
}

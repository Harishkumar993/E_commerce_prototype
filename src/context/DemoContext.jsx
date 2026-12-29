import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { CATEGORIES, CATEGORY_MAP, getDesignById } from '../data/categories'
import {
  COLOR_PALETTES,
  COLOR_PALETTE_MAP,
  buildCustomPalette,
} from '../data/colorPalettes'
import { ALL_PRODUCTS } from '../data/allProducts'

const DemoContext = createContext(null)

function applyDesignTokens(tokens, categoryId, design, paletteOverride) {
  const root = document.documentElement
  const merged = paletteOverride
    ? { ...tokens, ...paletteOverride.storeTokens }
    : tokens
  Object.entries(merged || {}).forEach(([key, value]) => {
    root.style.setProperty(key, value)
  })
  const isDark = paletteOverride ? paletteOverride.isDark : design.isDark
  root.setAttribute('data-category', categoryId)
  root.setAttribute('data-design', design.id)
  root.setAttribute('data-layout', design.layoutArchetype)
  root.setAttribute('data-polarity', isDark ? 'dark' : 'light')
  if (paletteOverride) {
    root.setAttribute('data-palette', paletteOverride.id)
  } else {
    root.removeAttribute('data-palette')
  }
}

export function DemoProvider({ children }) {
  // App lifecycle stage: 'loading' -> 'hub' -> 'store'
  const [stage, setStage] = useState('loading')

  const [mode, setModeState] = useState(() => {
    try {
      const saved = localStorage.getItem('studio_category')
      if (saved && CATEGORY_MAP[saved]) return saved
    } catch {
      // ignore
    }
    return 'supermarket'
  })

  // Remember chosen layout design per category
  const [designByCategory, setDesignByCategory] = useState(() => {
    const defaults = Object.fromEntries(
      CATEGORIES.map((c) => [c.id, c.designs[0].id])
    )
    try {
      const raw = localStorage.getItem('studio_designs_map')
      if (raw) return { ...defaults, ...JSON.parse(raw) }
    } catch {
      // ignore
    }
    return defaults
  })

  // Optional store color override: null | paletteId | 'custom'
  const [storePaletteId, setStorePaletteId] = useState(() => {
    try {
      const saved = localStorage.getItem('studio_store_palette')
      if (saved === 'custom' || (saved && COLOR_PALETTE_MAP[saved])) return saved
    } catch {
      // ignore
    }
    return null
  })

  // User-created custom color combination
  const [customColors, setCustomColors] = useState(() => {
    const fallback = {
      primary: '#2563EB',
      accent: '#F59E0B',
      bg: '#F6F7FB',
      isDark: false,
    }
    try {
      const raw = localStorage.getItem('studio_custom_colors')
      if (raw) return { ...fallback, ...JSON.parse(raw) }
    } catch {
      // ignore
    }
    return fallback
  })

  const [viewportMode, setViewportMode] = useState('desktop') // 'desktop' | 'mobile'
  const [searchQuery, setSearchQuery] = useState('')
  const [adminOpen, setAdminOpen] = useState(false)
  const [quoteModalProduct, setQuoteModalProduct] = useState(null)
  const [sizeChartOpen, setSizeChartOpen] = useState(false)
  const [rxModalOpen, setRxModalOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState(null)
  const [compareIds, setCompareIds] = useState([])
  const [compareDrawerOpen, setCompareDrawerOpen] = useState(false)

  // Category-specific interactive states
  const [deliverySlot, setDeliverySlot] = useState('Express (20–30 mins)')
  const [prescription, setPrescription] = useState(null)
  const [giftWrap, setGiftWrap] = useState(true)

  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const raw = localStorage.getItem('demo_wishlist')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  const category = CATEGORY_MAP[mode] || CATEGORIES[0]
  const activeDesignId = designByCategory[category.id] || category.designs[0].id
  const rawDesign = useMemo(
    () => getDesignById(category.id, activeDesignId),
    [category.id, activeDesignId]
  )

  const customPalette = useMemo(
    () => buildCustomPalette(customColors),
    [customColors]
  )

  const storePaletteOverride = useMemo(() => {
    if (!storePaletteId) return null
    if (storePaletteId === 'custom') return customPalette
    return COLOR_PALETTE_MAP[storePaletteId] || null
  }, [storePaletteId, customPalette])

  const activeDesign = useMemo(() => {
    if (!storePaletteOverride) return rawDesign
    return {
      ...rawDesign,
      tokens: { ...rawDesign.tokens, ...storePaletteOverride.storeTokens },
      swatches: storePaletteOverride.swatches,
      isDark: storePaletteOverride.isDark,
    }
  }, [rawDesign, storePaletteOverride])

  const modeProducts = useMemo(
    () => ALL_PRODUCTS.filter((p) => p.industry === category.id),
    [category.id]
  )

  const compareProducts = useMemo(
    () =>
      compareIds
        .map((id) => ALL_PRODUCTS.find((p) => p.id === id))
        .filter((p) => p && p.industry === category.id),
    [compareIds, category.id]
  )

  const preset = useMemo(
    () => ({
      ...category,
      categories: category.subCategories,
      switcherAccent: activeDesign.tokens['--theme-primary'] || category.accentColor,
      paletteName: `${activeDesign.name}${storePaletteOverride ? ` · ${storePaletteOverride.name}` : ''}`,
      activeDesign,
    }),
    [category, activeDesign, storePaletteOverride]
  )

  useEffect(() => {
    applyDesignTokens(rawDesign.tokens, category.id, rawDesign, storePaletteOverride)
    document.title =
      stage === 'store'
        ? `${category.brandName} — ${category.label}`
        : 'StoreFront Demo — E-Commerce Prototypes'
    try {
      localStorage.setItem('studio_category', category.id)
      localStorage.setItem('studio_designs_map', JSON.stringify(designByCategory))
      localStorage.setItem('studio_custom_colors', JSON.stringify(customColors))
      if (storePaletteId) {
        localStorage.setItem('studio_store_palette', storePaletteId)
      } else {
        localStorage.removeItem('studio_store_palette')
      }
    } catch {
      // ignore
    }
  }, [rawDesign, category, designByCategory, stage, storePaletteId, storePaletteOverride, customColors])

  useEffect(() => {
    try {
      localStorage.setItem('demo_wishlist', JSON.stringify(wishlistIds))
    } catch {
      // ignore
    }
  }, [wishlistIds])

  const setMode = (nextCategoryId, nextDesignId = null) => {
    if (!CATEGORY_MAP[nextCategoryId]) return
    setModeState(nextCategoryId)
    if (nextDesignId) {
      setDesignByCategory((prev) => ({
        ...prev,
        [nextCategoryId]: nextDesignId,
      }))
    }
    setSearchQuery('')
    setCompareIds([])
    setCompareDrawerOpen(false)
    setQuickViewProduct(null)
  }

  const setDesign = (designId) => {
    const valid = category.designs.find((d) => d.id === designId)
    if (!valid) return
    setDesignByCategory((prev) => ({
      ...prev,
      [category.id]: designId,
    }))
    setStorePaletteId(null)
  }

  const selectColorPalette = (paletteId) => {
    if (paletteId === 'custom') {
      setStorePaletteId('custom')
      return
    }
    if (!COLOR_PALETTE_MAP[paletteId]) return
    setStorePaletteId(paletteId)
  }

  const updateCustomColors = (patch) => {
    setCustomColors((prev) => {
      const next = { ...prev, ...patch }
      if (patch.isDark !== undefined && patch.bg === undefined) {
        next.bg = patch.isDark ? '#0B0F17' : '#F6F7FB'
      }
      return next
    })
    setStorePaletteId('custom')
  }

  const resetStorePalette = () => {
    setStorePaletteId(null)
  }

  const enterStore = (categoryId, designId = null) => {
    setMode(categoryId, designId)
    setStage('store')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const openCategoryHub = () => {
    setStage('hub')
    setQuickViewProduct(null)
    setCompareDrawerOpen(false)
    setAdminOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const replayIntro = () => {
    setStage('loading')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const toggleWishlist = (productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    )
  }

  const toggleCompare = (productId) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) return prev.filter((id) => id !== productId)
      if (prev.length >= 3) return [...prev.slice(1), productId]
      return [...prev, productId]
    })
  }

  const clearCompare = () => {
    setCompareIds([])
    setCompareDrawerOpen(false)
  }

  const value = {
    stage,
    setStage,
    enterStore,
    openCategoryHub,
    replayIntro,
    mode: category.id,
    setMode,
    categories: CATEGORIES,
    category,
    presets: CATEGORY_MAP,
    preset,
    activeDesign,
    designByCategory,
    setDesign,
    colorPalettes: COLOR_PALETTES,
    storePaletteId,
    storePaletteOverride,
    selectColorPalette,
    customColors,
    updateCustomColors,
    resetStorePalette,
    allProducts: ALL_PRODUCTS,
    modeProducts,
    viewportMode,
    setViewportMode,
    searchQuery,
    setSearchQuery,
    adminOpen,
    setAdminOpen,
    quoteModalProduct,
    setQuoteModalProduct,
    sizeChartOpen,
    setSizeChartOpen,
    rxModalOpen,
    setRxModalOpen,
    prescription,
    setPrescription,
    deliverySlot,
    setDeliverySlot,
    giftWrap,
    setGiftWrap,
    quickViewProduct,
    setQuickViewProduct,
    compareIds,
    compareProducts,
    toggleCompare,
    clearCompare,
    compareDrawerOpen,
    setCompareDrawerOpen,
    wishlistIds,
    toggleWishlist,
  }

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

export function useDemo() {
  const ctx = useContext(DemoContext)
  if (!ctx) throw new Error('useDemo must be used within DemoProvider')
  return ctx
}

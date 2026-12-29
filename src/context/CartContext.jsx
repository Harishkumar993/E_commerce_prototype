import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useDemo } from './DemoContext'
import { getBulkUnitPrice, buildSkuCode } from '../utils/format'

const CartContext = createContext(null)

const PROMO_CODES = {
  DEMO10: { code: 'DEMO10', type: 'percent', value: 10, label: '10% off demo promo' },
  WELCOME200: { code: 'WELCOME200', type: 'flat', value: 200, label: '₹200 flat off' },
}

export function CartProvider({ children }) {
  const { mode, preset } = useDemo()
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem('demo_cart_items')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })
  const [cartOpen, setCartOpen] = useState(false)
  const [appliedPromo, setAppliedPromo] = useState(null)
  const [promoError, setPromoError] = useState('')
  const [toastMessage, setToastMessage] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem('demo_cart_items', JSON.stringify(items))
    } catch {
      // ignore
    }
  }, [items])

  const showToast = (message) => {
    setToastMessage(message)
    window.clearTimeout(window.__cartToastTimer)
    window.__cartToastTimer = window.setTimeout(() => {
      setToastMessage(null)
    }, 2600)
  }

  const addItem = (product, { quantity = 1, color = null, size = null, openDrawer = false } = {}) => {
    const qtyToAdd = product.moq ? Math.max(quantity, product.moq) : Math.max(1, quantity)
    const sku = buildSkuCode(product, color?.name, size)

    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.sku === sku)
      if (existingIndex >= 0) {
        const updated = [...prev]
        const nextQty = updated[existingIndex].quantity + qtyToAdd
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: nextQty,
          unitPrice: product.bulkTiers ? getBulkUnitPrice(product, nextQty) : product.price,
        }
        return updated
      }
      const unitPrice = product.bulkTiers ? getBulkUnitPrice(product, qtyToAdd) : product.price
      return [
        ...prev,
        {
          sku,
          productId: product.id,
          industry: product.industry,
          title: product.title,
          brand: product.brand,
          image: product.image,
          unitPrice,
          basePrice: product.price,
          quantity: qtyToAdd,
          color,
          size,
          moq: product.moq || 1,
          bulkTiers: product.bulkTiers || null,
          unitLabel: product.unitLabel || null,
        },
      ]
    })

    showToast(`Added ${product.title} to cart`)
    if (openDrawer) setCartOpen(true)
  }

  const updateQuantity = (sku, nextQty) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.sku !== sku) return item
          const minQty = item.moq || 1
          if (nextQty < minQty) return null
          return {
            ...item,
            quantity: nextQty,
            unitPrice: item.bulkTiers
              ? getBulkUnitPrice({ bulkTiers: item.bulkTiers, moq: item.moq, price: item.basePrice }, nextQty)
              : item.basePrice,
          }
        })
        .filter(Boolean)
    )
  }

  const removeItem = (sku) => {
    setItems((prev) => prev.filter((item) => item.sku !== sku))
  }

  const clearCart = () => {
    setItems((prev) => prev.filter((item) => item.industry !== mode))
    setAppliedPromo(null)
    setPromoError('')
  }

  const activeItems = useMemo(
    () => items.filter((item) => item.industry === mode),
    [items, mode]
  )

  const itemCount = useMemo(
    () => activeItems.reduce((sum, item) => sum + item.quantity, 0),
    [activeItems]
  )

  const subtotal = useMemo(
    () => activeItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [activeItems]
  )

  const applyPromo = (rawCode) => {
    const code = (rawCode || '').trim().toUpperCase()
    if (!code) {
      setPromoError('Enter a promo code (try DEMO10 or WELCOME200).')
      return false
    }
    const found = PROMO_CODES[code]
    if (!found) {
      setPromoError('Invalid code. Try DEMO10 or WELCOME200.')
      return false
    }
    setAppliedPromo(found)
    setPromoError('')
    showToast(`Promo ${found.code} applied!`)
    return true
  }

  const removePromo = () => {
    setAppliedPromo(null)
    setPromoError('')
  }

  const discount = useMemo(() => {
    if (!appliedPromo || subtotal <= 0) return 0
    if (appliedPromo.type === 'percent') {
      return Math.round((subtotal * appliedPromo.value) / 100)
    }
    return Math.min(appliedPromo.value, subtotal)
  }, [appliedPromo, subtotal])

  const freeShippingThreshold = preset.freeShippingThreshold || 1999
  const amountForFreeShipping = Math.max(0, freeShippingThreshold - subtotal)
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100)
  const shippingFee = subtotal === 0 || amountForFreeShipping === 0 ? 0 : preset.shippingFee || 99
  const grandTotal = Math.max(0, subtotal - discount + shippingFee)

  const value = {
    items: activeItems,
    itemCount,
    subtotal,
    discount,
    shippingFee,
    grandTotal,
    freeShippingThreshold,
    amountForFreeShipping,
    freeShippingProgress,
    cartOpen,
    setCartOpen,
    appliedPromo,
    promoError,
    applyPromo,
    removePromo,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    toastMessage,
    showToast,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

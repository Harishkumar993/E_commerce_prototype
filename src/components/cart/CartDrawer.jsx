import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useDemo } from '../../context/DemoContext'
import { formatINR } from '../../utils/format'
import SmartImage from '../common/SmartImage'

export default function CartDrawer() {
  const {
    items,
    subtotal,
    discount,
    shippingFee,
    grandTotal,
    amountForFreeShipping,
    freeShippingProgress,
    cartOpen,
    setCartOpen,
    appliedPromo,
    promoError,
    applyPromo,
    removePromo,
    updateQuantity,
    removeItem,
  } = useCart()
  const { mode, preset } = useDemo()
  const navigate = useNavigate()
  const [promoInput, setPromoInput] = useState('')

  if (!cartOpen) return null

  const handlePromoSubmit = (e) => {
    e.preventDefault()
    if (applyPromo(promoInput)) {
      setPromoInput('')
    }
  }

  const handleCheckout = () => {
    setCartOpen(false)
    navigate('/checkout')
  }

  return (
    <div
      className="fixed inset-0 z-[70] bg-slate-950/55 backdrop-blur-xs flex justify-end"
      onClick={() => setCartOpen(false)}
    >
      <aside
        className="w-full max-w-md bg-surface h-full shadow-2xl border-l border-line flex flex-col"
        onClick={(e) => e.stopPropagation()}
        aria-label="Shopping cart drawer"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-line flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-accent" />
            <h2 className="font-display font-bold text-lg text-ink">
              Your {mode === 'wholesale' ? 'Bulk Order' : 'Cart'}
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-surface-alt text-xs font-bold text-ink">
              {items.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-surface-alt transition cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Gamified Free-Shipping Bar */}
        <div className="px-5 py-3 bg-surface-alt/70 border-b border-line space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-ink">
            <Truck className="w-4 h-4 text-accent shrink-0" />
            {amountForFreeShipping === 0 && subtotal > 0 ? (
              <span className="text-emerald-700">
                Unlocked Free Express Delivery!
              </span>
            ) : (
              <span>
                Add <strong className="text-accent">{formatINR(amountForFreeShipping)}</strong> more to unlock Free Express Delivery
              </span>
            )}
          </div>
          <div className="w-full h-2 rounded-full bg-line overflow-hidden">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-14 h-14 rounded-2xl bg-surface-alt flex items-center justify-center mb-3">
                <ShoppingBag className="w-7 h-7 text-ink-muted" />
              </div>
              <h3 className="font-semibold text-ink">Your cart is empty</h3>
              <p className="text-xs text-ink-muted mt-1 max-w-xs">
                Browse the {preset.label} catalog and add items to test live discounts and simulated UPI checkout.
              </p>
              <button
                onClick={() => {
                  setCartOpen(false)
                  navigate('/catalog')
                }}
                className="mt-4 px-5 py-2.5 theme-btn bg-primary text-primary-fg text-sm font-semibold cursor-pointer hover:bg-primary-hover transition"
              >
                Explore Products
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.sku}
                className="flex gap-3 p-3 rounded-xl bg-bg border border-line"
              >
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-surface-alt shrink-0">
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    fallbackLabel={item.title}
                  />
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-ink line-clamp-2 leading-snug">
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-1.5 flex-wrap mt-0.5 text-[10px] text-ink-muted">
                        {item.color && <span>{item.color.name}</span>}
                        {item.size && <span>• {item.size}</span>}
                        {item.moq > 1 && (
                          <span className="text-accent font-semibold">MOQ {item.moq}</span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.sku)}
                      className="p-1 text-ink-muted hover:text-rose-600 transition cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center border border-line rounded-lg bg-surface">
                      <button
                        onClick={() => updateQuantity(item.sku, item.quantity - 1)}
                        className="p-1 hover:bg-surface-alt rounded-l-lg cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold font-mono">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.sku, item.quantity + 1)}
                        className="p-1 hover:bg-surface-alt rounded-r-lg cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-ink">
                        {formatINR(item.unitPrice * item.quantity)}
                      </div>
                      {item.quantity > 1 && (
                        <div className="text-[10px] text-ink-muted font-mono">
                          {formatINR(item.unitPrice)} each
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals & Promo */}
        {items.length > 0 && (
          <div className="border-t border-line bg-surface p-5 space-y-3">
            {/* Promo input */}
            {appliedPromo ? (
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
                <div className="flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{appliedPromo.code}</span>
                  <span className="font-normal">({appliedPromo.label})</span>
                </div>
                <button
                  onClick={removePromo}
                  className="text-emerald-700 hover:underline font-semibold cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="space-y-1.5">
                <form onSubmit={handlePromoSubmit} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo: DEMO10 or WELCOME200"
                      className="w-full pl-8 pr-3 py-2 text-xs rounded-lg bg-bg border border-line text-ink uppercase placeholder:normal-case focus:outline-none focus:ring-2 focus:ring-ring/30"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-lg bg-surface-alt border border-line text-xs font-bold text-ink hover:bg-badge transition cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
                {promoError && (
                  <p className="text-[11px] text-rose-600 font-medium">{promoError}</p>
                )}
              </div>
            )}

            {/* Quick apply chips */}
            {!appliedPromo && (
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] text-ink-muted">Try:</span>
                {['DEMO10', 'WELCOME200'].map((code) => (
                  <button
                    key={code}
                    onClick={() => applyPromo(code)}
                    className="px-2 py-0.5 rounded bg-accent-soft text-accent text-[10px] font-bold font-mono hover:opacity-80 cursor-pointer"
                  >
                    {code}
                  </button>
                ))}
              </div>
            )}

            {/* Price breakdown */}
            <div className="space-y-1.5 pt-2 border-t border-line text-xs">
              <div className="flex justify-between text-ink-muted">
                <span>Subtotal</span>
                <span className="font-mono font-semibold text-ink">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Promo Discount</span>
                  <span className="font-mono">-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-ink-muted">
                <span>Shipping</span>
                <span className="font-mono font-semibold text-ink">
                  {shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-line text-sm font-extrabold text-ink">
                <span>Total (incl. GST)</span>
                <span className="font-mono">{formatINR(grandTotal)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-3 theme-btn bg-primary text-primary-fg hover:bg-primary-hover text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-md"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}

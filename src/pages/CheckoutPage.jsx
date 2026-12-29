import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Banknote,
  Building2,
  CheckCircle2,
  CreditCard,
  Lock,
  Printer,
  QrCode,
  ShieldCheck,
  Tag,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useDemo } from '../context/DemoContext'
import { formatINR } from '../utils/format'
import SmartImage from '../components/common/SmartImage'

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI / QR', icon: QrCode, desc: 'GPay, PhonePe, Paytm' },
  { id: 'card', label: 'Card', icon: CreditCard, desc: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', label: 'NetBanking', icon: Building2, desc: 'All major Indian banks' },
  { id: 'cod', label: 'Cash on Delivery', icon: Banknote, desc: 'Pay upon arrival' },
]

function MockQrCode() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-32 h-32 rounded-lg bg-white p-2 border border-line shadow-sm"
      aria-label="Simulated UPI QR code"
    >
      <rect x="6" y="6" width="32" height="32" fill="#0F172A" rx="3" />
      <rect x="12" y="12" width="20" height="20" fill="#FFFFFF" rx="2" />
      <rect x="17" y="17" width="10" height="10" fill="#0F172A" />

      <rect x="82" y="6" width="32" height="32" fill="#0F172A" rx="3" />
      <rect x="88" y="12" width="20" height="20" fill="#FFFFFF" rx="2" />
      <rect x="93" y="17" width="10" height="10" fill="#0F172A" />

      <rect x="6" y="82" width="32" height="32" fill="#0F172A" rx="3" />
      <rect x="12" y="88" width="20" height="20" fill="#FFFFFF" rx="2" />
      <rect x="17" y="93" width="10" height="10" fill="#0F172A" />

      <rect x="46" y="10" width="8" height="8" fill="#0F172A" />
      <rect x="62" y="10" width="8" height="8" fill="#0F172A" />
      <rect x="46" y="26" width="8" height="8" fill="#0F172A" />
      <rect x="54" y="34" width="16" height="8" fill="#0F172A" />
      <rect x="10" y="48" width="12" height="8" fill="#0F172A" />
      <rect x="30" y="50" width="8" height="16" fill="#0F172A" />
      <rect x="48" y="48" width="22" height="22" fill="#2563EB" rx="4" />
      <rect x="55" y="55" width="8" height="8" fill="#FFFFFF" rx="2" />
      <rect x="78" y="48" width="12" height="8" fill="#0F172A" />
      <rect x="98" y="50" width="12" height="12" fill="#0F172A" />
      <rect x="46" y="82" width="10" height="10" fill="#0F172A" />
      <rect x="62" y="88" width="12" height="8" fill="#0F172A" />
      <rect x="82" y="76" width="10" height="18" fill="#0F172A" />
      <rect x="98" y="82" width="14" height="10" fill="#0F172A" />
      <rect x="46" y="102" width="20" height="10" fill="#0F172A" />
      <rect x="74" y="102" width="12" height="10" fill="#0F172A" />
      <rect x="96" y="100" width="14" height="12" fill="#0F172A" />
    </svg>
  )
}

export default function CheckoutPage() {
  const {
    items,
    subtotal,
    discount,
    shippingFee,
    grandTotal,
    appliedPromo,
    applyPromo,
    removePromo,
    promoError,
    clearCart,
  } = useCart()
  const { mode, preset } = useDemo()

  const [paymentMethod, setPaymentMethod] = useState('upi')
  const [promoInput, setPromoInput] = useState('')
  const [name, setName] = useState('Aarav Mehta')
  const [email, setEmail] = useState('aarav.mehta@example.com')
  const [phone, setPhone] = useState('+91 98765 43210')
  const [address, setAddress] = useState('42 Residency Road, Indiranagar, Bengaluru 560038')
  const [gstin, setGstin] = useState('')
  const [upiId, setUpiId] = useState('aarav@okhdfcbank')
  const [confirmedOrder, setConfirmedOrder] = useState(null)

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    const orderId = `${preset.brandName.slice(0, 3).toUpperCase()}-${Math.floor(
      100000 + Math.random() * 900000
    )}`
    setConfirmedOrder({
      orderId,
      placedAt: new Date().toLocaleString('en-IN'),
      name,
      email,
      address,
      gstin,
      paymentMethod,
      items: [...items],
      subtotal,
      discount,
      shippingFee,
      grandTotal,
    })
    clearCart()
  }

  /* Confirmation Screen */
  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-surface border border-line rounded-3xl p-6 sm:p-10 shadow-lg space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Order Confirmed (Simulated)
            </p>
            <h1 className="font-display font-bold text-3xl text-ink">
              Thank you, {confirmedOrder.name.split(' ')[0]}!
            </h1>
            <p className="text-sm text-ink-muted">
              Receipt emailed to <strong>{confirmedOrder.email}</strong>
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-bg border border-line text-xs">
            <div>
              <div className="text-ink-muted">Order ID</div>
              <div className="font-mono font-bold text-ink mt-0.5">{confirmedOrder.orderId}</div>
            </div>
            <div>
              <div className="text-ink-muted">Payment</div>
              <div className="font-bold text-ink uppercase mt-0.5">
                {confirmedOrder.paymentMethod}
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="text-ink-muted">Timestamp</div>
              <div className="font-semibold text-ink mt-0.5">{confirmedOrder.placedAt}</div>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <h3 className="font-bold text-sm text-ink">Invoice Summary</h3>
            {confirmedOrder.items.map((item) => (
              <div key={item.sku} className="flex justify-between py-2 border-b border-line">
                <div>
                  <div className="font-semibold text-ink">{item.title}</div>
                  <div className="text-ink-muted">
                    Qty {item.quantity} × {formatINR(item.unitPrice)}
                  </div>
                </div>
                <div className="font-mono font-bold text-ink">
                  {formatINR(item.unitPrice * item.quantity)}
                </div>
              </div>
            ))}
            {confirmedOrder.discount > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Promo Savings</span>
                <span className="font-mono">-{formatINR(confirmedOrder.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-extrabold text-ink pt-2">
              <span>Total Paid</span>
              <span className="font-mono">{formatINR(confirmedOrder.grandTotal)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => window.print()}
              className="flex-1 py-2.5 theme-btn border border-line bg-bg hover:bg-surface-alt text-sm font-bold text-ink flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Print GST Invoice
            </button>
            <Link
              to="/catalog"
              className="flex-1 py-2.5 theme-btn bg-primary text-primary-fg hover:bg-primary-hover text-sm font-bold flex items-center justify-center"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  /* Empty Cart Guard */
  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl text-ink">Nothing to checkout yet</h1>
        <p className="text-sm text-ink-muted">
          Add items from the {preset.label} catalog to experience the simulated 1-page UPI checkout.
        </p>
        <Link
          to="/catalog"
          className="inline-flex items-center gap-2 px-6 py-3 theme-btn bg-primary text-primary-fg text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          Browse Catalog
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link to="/catalog" className="text-xs font-semibold text-accent hover:underline inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Catalog
          </Link>
          <h1 className="font-display font-bold text-3xl text-ink mt-1">
            Express 1-Page Checkout
          </h1>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
          <Lock className="w-3.5 h-3.5" />
          256-Bit Simulated Gateway
        </div>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Delivery + Payment */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-surface border border-line rounded-2xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-ink">1. Delivery Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">Full Name</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-bg border border-line text-ink focus:outline-none focus:ring-2 focus:ring-ring/30"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">Phone Number</label>
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-bg border border-line text-ink focus:outline-none focus:ring-2 focus:ring-ring/30"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink">Email (for GST Invoice)</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-bg border border-line text-ink focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-ink">Shipping Address</label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-bg border border-line text-ink focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </div>
            {mode === 'wholesale' && (
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">
                  Business GSTIN (Optional — claim input credit)
                </label>
                <input
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                  placeholder="29ABCDE1234F1Z5"
                  className="w-full px-3 py-2 text-sm rounded-lg bg-bg border border-line text-ink font-mono uppercase focus:outline-none focus:ring-2 focus:ring-ring/30"
                />
              </div>
            )}
          </div>

          <div className="bg-surface border border-line rounded-2xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-ink">2. Payment Method</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PAYMENT_METHODS.map((pm) => {
                const Icon = pm.icon
                const active = paymentMethod === pm.id
                return (
                  <button
                    type="button"
                    key={pm.id}
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                      active
                        ? 'border-primary bg-badge/50 shadow-sm'
                        : 'border-line bg-bg hover:bg-surface-alt'
                    }`}
                  >
                    <Icon className={`w-5 h-5 mb-1.5 ${active ? 'text-primary' : 'text-ink-muted'}`} />
                    <div className="text-xs font-bold text-ink">{pm.label}</div>
                    <div className="text-[10px] text-ink-muted leading-tight mt-0.5">{pm.desc}</div>
                  </button>
                )
              })}
            </div>

            {paymentMethod === 'upi' && (
              <div className="p-4 rounded-xl bg-bg border border-line flex flex-col sm:flex-row items-center gap-5">
                <MockQrCode />
                <div className="flex-1 space-y-2 w-full">
                  <div className="text-xs font-bold text-ink">Scan QR with any UPI App</div>
                  <p className="text-[11px] text-ink-muted">
                    Or enter your UPI ID below to receive an instant simulated collect prompt.
                  </p>
                  <input
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="name@okhdfcbank"
                    className="w-full px-3 py-2 text-xs font-mono rounded-lg bg-surface border border-line text-ink"
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'card' && (
              <div className="p-4 rounded-xl bg-bg border border-line space-y-3">
                <input
                  placeholder="Card Number (4532 •••• •••• 8891)"
                  defaultValue="4532 8810 4421 8891"
                  className="w-full px-3 py-2 text-xs font-mono rounded-lg bg-surface border border-line text-ink"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    placeholder="MM/YY"
                    defaultValue="09/28"
                    className="px-3 py-2 text-xs font-mono rounded-lg bg-surface border border-line text-ink"
                  />
                  <input
                    placeholder="CVV"
                    defaultValue="842"
                    className="px-3 py-2 text-xs font-mono rounded-lg bg-surface border border-line text-ink"
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'netbanking' && (
              <div className="p-4 rounded-xl bg-bg border border-line">
                <select className="w-full px-3 py-2 text-xs font-semibold rounded-lg bg-surface border border-line text-ink">
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>State Bank of India</option>
                  <option>Axis Bank</option>
                  <option>Kotak Mahindra Bank</option>
                </select>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                Cash on Delivery is available for this demo order. Pay digitally via UPI or cash when your parcel arrives.
              </div>
            )}
          </div>
        </div>

        {/* Right: Summary */}
        <aside className="lg:col-span-5 bg-surface border border-line rounded-2xl p-5 sm:p-6 space-y-4 sticky top-20 shadow-sm">
          <h2 className="font-display font-bold text-lg text-ink">Order Summary</h2>

          <div className="divide-y divide-line max-h-64 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.sku} className="py-3 flex gap-3 items-center">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-surface-alt shrink-0 border border-line">
                  <SmartImage src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-ink line-clamp-1">{item.title}</div>
                  <div className="text-[11px] text-ink-muted">
                    Qty {item.quantity} × {formatINR(item.unitPrice)}
                  </div>
                </div>
                <div className="text-xs font-bold font-mono text-ink">
                  {formatINR(item.unitPrice * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          {/* Promo */}
          {appliedPromo ? (
            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
              <span className="font-semibold">Applied: {appliedPromo.code}</span>
              <button type="button" onClick={removePromo} className="font-bold hover:underline cursor-pointer">
                Remove
              </button>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="DEMO10 or WELCOME200"
                    className="w-full pl-8 pr-3 py-2 text-xs rounded-lg bg-bg border border-line uppercase placeholder:normal-case"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (applyPromo(promoInput)) setPromoInput('')
                  }}
                  className="px-3.5 py-2 rounded-lg bg-surface-alt border border-line text-xs font-bold cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-[11px] text-rose-600">{promoError}</p>}
            </div>
          )}

          <div className="space-y-1.5 pt-3 border-t border-line text-xs">
            <div className="flex justify-between text-ink-muted">
              <span>Subtotal</span>
              <span className="font-mono font-semibold text-ink">{formatINR(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Discount</span>
                <span className="font-mono">-{formatINR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-ink-muted">
              <span>Shipping</span>
              <span className="font-mono font-semibold text-ink">
                {shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-line text-base font-extrabold text-ink">
              <span>Grand Total</span>
              <span className="font-mono">{formatINR(grandTotal)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 theme-btn bg-primary text-primary-fg hover:bg-primary-hover text-sm font-bold shadow-lg transition cursor-pointer flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            Complete Simulated Order · {formatINR(grandTotal)}
          </button>
        </aside>
      </form>
    </div>
  )
}

import { useState } from 'react'
import { CheckCircle2, FileSpreadsheet, X } from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import { formatINR, getBulkUnitPrice } from '../../utils/format'

export default function BulkQuoteModal() {
  const { quoteModalProduct: product, setQuoteModalProduct } = useDemo()
  const [company, setCompany] = useState('')
  const [gstin, setGstin] = useState('')
  const [qty, setQty] = useState(50)
  const [submitted, setSubmitted] = useState(false)

  if (!product) return null

  const estUnit = getBulkUnitPrice(product, qty)
  const estTotal = estUnit * qty

  const handleClose = () => {
    setSubmitted(false)
    setCompany('')
    setGstin('')
    setQuoteModalProduct(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-[85] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="bg-surface border border-line rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-line flex items-center justify-between bg-surface-alt/60">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-accent" />
            <h3 className="font-display font-bold text-lg text-ink">
              Request Bulk B2B Quote
            </h3>
          </div>
          <button onClick={handleClose} className="p-1.5 rounded-lg hover:bg-surface cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="font-display font-bold text-xl text-ink">Quote Request Received</h4>
              <p className="text-sm text-ink-muted max-w-sm mx-auto">
                Our wholesale desk has queued a custom proforma invoice for{' '}
                <strong>{qty} units</strong> of <strong>{product.title}</strong> for{' '}
                <strong>{company || 'your business'}</strong>.
              </p>
              <div className="inline-block px-4 py-2 rounded-lg bg-accent-soft text-accent text-xs font-mono font-bold">
                Estimated Value: {formatINR(estTotal)} (incl. tier slab)
              </div>
              <div className="pt-2">
                <button
                  onClick={handleClose}
                  className="px-6 py-2.5 theme-btn bg-primary text-primary-fg text-sm font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="p-3 rounded-xl bg-bg border border-line">
                <div className="text-[11px] font-bold uppercase text-primary">{product.brand}</div>
                <div className="text-sm font-bold text-ink">{product.title}</div>
                <div className="text-xs text-ink-muted mt-1 font-mono">
                  Est. slab price: {formatINR(estUnit)}/unit × {qty} ={' '}
                  <strong className="text-ink">{formatINR(estTotal)}</strong>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-ink">Business / Café Name</label>
                  <input
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Cafe Botanica LLP"
                    className="w-full px-3 py-2 text-sm rounded-lg bg-bg border border-line text-ink focus:outline-none focus:ring-2 focus:ring-ring/30"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-ink">GSTIN (Optional)</label>
                  <input
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    placeholder="29ABCDE1234F1Z5"
                    className="w-full px-3 py-2 text-sm rounded-lg bg-bg border border-line text-ink font-mono uppercase focus:outline-none focus:ring-2 focus:ring-ring/30"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">Required Quantity (Units)</label>
                <input
                  type="number"
                  min={product.moq || 5}
                  value={qty}
                  onChange={(e) => setQty(Math.max(product.moq || 1, Number(e.target.value) || 1))}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-bg border border-line text-ink font-mono focus:outline-none focus:ring-2 focus:ring-ring/30"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 theme-btn bg-primary text-primary-fg hover:bg-primary-hover text-sm font-bold transition cursor-pointer"
              >
                Submit Quote Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

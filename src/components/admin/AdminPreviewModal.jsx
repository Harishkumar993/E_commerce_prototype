import {
  AlertTriangle,
  IndianRupee,
  LayoutDashboard,
  PackageCheck,
  ShoppingCart,
  TrendingUp,
  X,
} from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import { formatINR } from '../../utils/format'

const STATUS_STYLE = {
  Shipped: 'bg-blue-100 text-blue-800',
  Dispatched: 'bg-blue-100 text-blue-800',
  Processing: 'bg-amber-100 text-amber-800',
  Packed: 'bg-purple-100 text-purple-800',
  Delivered: 'bg-emerald-100 text-emerald-800',
}

export default function AdminPreviewModal() {
  const { adminOpen, setAdminOpen, preset } = useDemo()

  if (!adminOpen) return null

  const totalRevenue = preset.adminOrders.reduce((s, o) => s + o.total, 0)

  return (
    <div
      className="fixed inset-0 z-[80] bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setAdminOpen(false)}
    >
      <div
        className="bg-surface border border-line rounded-2xl max-w-4xl w-full max-h-[88vh] overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: preset.switcherAccent }}
            >
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base sm:text-lg leading-tight">
                {preset.brandName} — Merchant Admin Preview
              </h2>
              <p className="text-[11px] text-slate-300">
                Read-only demo dashboard · Zero-code pricing, inventory &amp; invoice view
              </p>
            </div>
          </div>
          <button
            onClick={() => setAdminOpen(false)}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 bg-bg">
          {/* KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="bg-surface border border-line rounded-xl p-4">
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span>Today&apos;s Revenue</span>
                <IndianRupee className="w-4 h-4 text-accent" />
              </div>
              <div className="text-xl font-extrabold text-ink mt-1 font-mono">
                {formatINR(totalRevenue)}
              </div>
              <span className="text-[11px] font-semibold text-emerald-700">
                +18.4% vs yesterday
              </span>
            </div>

            <div className="bg-surface border border-line rounded-xl p-4">
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span>Recent Orders</span>
                <ShoppingCart className="w-4 h-4 text-accent" />
              </div>
              <div className="text-xl font-extrabold text-ink mt-1 font-mono">
                {preset.adminOrders.length} active
              </div>
              <span className="text-[11px] text-ink-muted">Auto-invoice enabled</span>
            </div>

            <div className="bg-surface border border-line rounded-xl p-4">
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span>Low-Stock Alerts</span>
                <AlertTriangle className="w-4 h-4 text-amber-500" />
              </div>
              <div className="text-xl font-extrabold text-amber-600 mt-1 font-mono">
                {preset.lowStock.length} SKUs
              </div>
              <span className="text-[11px] text-ink-muted">Needs restock review</span>
            </div>

            <div className="bg-surface border border-line rounded-xl p-4">
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span>Conversion Rate</span>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-xl font-extrabold text-ink mt-1 font-mono">4.2%</div>
              <span className="text-[11px] text-emerald-700 font-semibold">
                Mobile UPI leading
              </span>
            </div>
          </div>

          {/* Orders Table */}
          <div className="bg-surface border border-line rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-line flex items-center justify-between">
              <h3 className="font-bold text-sm text-ink flex items-center gap-2">
                <PackageCheck className="w-4 h-4 text-accent" />
                Recent Order Statuses
              </h3>
              <span className="text-[11px] font-mono text-ink-muted">Live mock feed</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-alt/70 text-ink-muted uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="py-2.5 px-4">Order ID</th>
                    <th className="py-2.5 px-4">Customer</th>
                    <th className="py-2.5 px-4">Units</th>
                    <th className="py-2.5 px-4">Amount</th>
                    <th className="py-2.5 px-4">Status</th>
                    <th className="py-2.5 px-4">Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {preset.adminOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-surface-alt/40">
                      <td className="py-3 px-4 font-mono font-bold text-ink">{order.id}</td>
                      <td className="py-3 px-4 font-medium text-ink">{order.customer}</td>
                      <td className="py-3 px-4 text-ink-muted">{order.items}</td>
                      <td className="py-3 px-4 font-mono font-bold text-ink">
                        {formatINR(order.total)}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            STATUS_STYLE[order.status] || 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-ink-muted">{order.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Low Stock Alerts */}
          <div className="bg-surface border border-amber-500/35 rounded-xl overflow-hidden">
            <div className="px-4 py-3 bg-amber-500/10 border-b border-amber-500/25 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <h3 className="font-bold text-sm text-ink">Low-Stock Inventory Alerts</h3>
            </div>
            <div className="divide-y divide-line">
              {preset.lowStock.map((item) => (
                <div
                  key={item.sku}
                  className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="font-mono text-[11px] font-bold text-accent mr-2">
                      {item.sku}
                    </span>
                    <span className="font-semibold text-ink">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold text-[10px]">
                      {item.stock} left
                    </span>
                    <span className="text-ink-muted">Reorder at {item.reorder}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

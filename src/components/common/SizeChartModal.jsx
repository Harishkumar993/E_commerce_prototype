import { Ruler, X } from 'lucide-react'
import { useDemo } from '../../context/DemoContext'

const ROWS = [
  { size: 'XS', chest: '34–36"', waist: '28"', length: '26.5"' },
  { size: 'S', chest: '36–38"', waist: '30"', length: '27.5"' },
  { size: 'M', chest: '38–40"', waist: '32"', length: '28.5"' },
  { size: 'L', chest: '40–42"', waist: '34"', length: '29.5"' },
  { size: 'XL', chest: '42–44"', waist: '36"', length: '30.5"' },
]

export default function SizeChartModal() {
  const { sizeChartOpen, setSizeChartOpen } = useDemo()

  if (!sizeChartOpen) return null

  return (
    <div
      className="fixed inset-0 z-[85] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setSizeChartOpen(false)}
    >
      <div
        className="bg-surface border border-line rounded-2xl max-w-md w-full shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-line flex items-center justify-between">
          <h3 className="font-display font-bold text-lg text-ink flex items-center gap-2">
            <Ruler className="w-5 h-5 text-accent" />
            Size Guide (Inches)
          </h3>
          <button
            onClick={() => setSizeChartOpen(false)}
            className="p-1.5 rounded-lg hover:bg-surface-alt cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs text-ink-muted">
            All relaxed-fit silhouettes run true to size. Between sizes? Size down for a closer drape.
          </p>
          <table className="w-full text-xs text-left border border-line rounded-lg overflow-hidden">
            <thead className="bg-surface-alt text-ink-muted uppercase text-[10px]">
              <tr>
                <th className="py-2.5 px-3">Size</th>
                <th className="py-2.5 px-3">Chest</th>
                <th className="py-2.5 px-3">Waist</th>
                <th className="py-2.5 px-3">Length</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {ROWS.map((r) => (
                <tr key={r.size}>
                  <td className="py-2.5 px-3 font-bold text-ink">{r.size}</td>
                  <td className="py-2.5 px-3 font-mono text-ink-muted">{r.chest}</td>
                  <td className="py-2.5 px-3 font-mono text-ink-muted">{r.waist}</td>
                  <td className="py-2.5 px-3 font-mono text-ink-muted">{r.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button
            onClick={() => setSizeChartOpen(false)}
            className="w-full py-2.5 theme-btn bg-primary text-primary-fg text-xs font-bold cursor-pointer"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}

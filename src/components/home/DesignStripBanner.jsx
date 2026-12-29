import { Check, Palette } from 'lucide-react'
import { useDemo } from '../../context/DemoContext'

export default function DesignStripBanner() {
  const { category, activeDesign, setDesign } = useDemo()

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="theme-card bg-surface border border-line p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-badge text-badge-fg flex items-center justify-center shrink-0">
            <Palette className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-accent">
              3 Unique Designs Available · {category.label}
            </div>
            <p className="text-xs text-ink-muted mt-0.5">
              Tap any theme below to switch colors, typography, polarity &amp; storefront layout instantaneously.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 lg:w-[560px] shrink-0">
          {category.designs.map((design, idx) => {
            const active = activeDesign.id === design.id
            return (
              <button
                key={design.id}
                onClick={() => setDesign(design.id)}
                className={`text-left p-2.5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-2 ${
                  active
                    ? 'border-primary bg-surface-alt shadow-sm ring-1 ring-primary/30'
                    : 'border-line bg-bg hover:border-ink/30'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-mono font-bold text-ink-muted">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-bold text-ink truncate">
                      {design.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-1.5">
                    {design.swatches.slice(0, 4).map((hex) => (
                      <span
                        key={hex}
                        className="w-3 h-3 rounded-full border border-black/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                    <span className="text-[9px] text-ink-muted ml-1 capitalize">
                      {design.layoutArchetype}
                    </span>
                  </div>
                </div>

                {active && (
                  <span className="w-5 h-5 rounded-full bg-primary text-primary-fg flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

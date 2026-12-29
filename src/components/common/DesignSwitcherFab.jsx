import { useEffect, useRef, useState } from 'react'
import {
  Check,
  Grid2x2,
  LayoutTemplate,
  Moon,
  Palette,
  RotateCcw,
  Sliders,
  Sun,
  X,
} from 'lucide-react'
import { useDemo } from '../../context/DemoContext'

export default function DesignSwitcherFab() {
  const {
    category,
    activeDesign,
    setDesign,
    openCategoryHub,
    colorPalettes,
    storePaletteId,
    selectColorPalette,
    customColors,
    updateCustomColors,
    resetStorePalette,
  } = useDemo()
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('designs') // 'designs' | 'colors' | 'custom'
  const containerRef = useRef(null)

  useEffect(() => {
    const onOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    if (open) document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [open])

  const lightPalettes = colorPalettes.filter((p) => !p.isDark)
  const darkPalettes = colorPalettes.filter((p) => p.isDark)

  return (
    <div ref={containerRef} className="fixed bottom-4 left-4 z-[60]">
      {open && (
        <div className="mb-3 w-[308px] max-w-[calc(100vw-2rem)] max-h-[75vh] bg-surface text-ink border border-line shadow-2xl rounded-2xl overflow-hidden flex flex-col animate-fade-in-scale">
          {/* Header */}
          <div className="px-4 py-3 border-b border-line flex items-center justify-between bg-surface-alt/50 shrink-0">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-accent">
                {category.shortLabel} Studio
              </div>
              <div className="text-xs font-bold text-ink">Customize Storefront</div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-surface-alt text-ink-muted hover:text-ink cursor-pointer"
              aria-label="Close studio panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 3 Tabs: Designs | Colors (12) | Custom */}
          <div className="grid grid-cols-3 gap-1 p-1.5 bg-bg/60 border-b border-line shrink-0">
            <button
              onClick={() => setTab('designs')}
              className={`py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
                tab === 'designs'
                  ? 'bg-primary text-primary-fg shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <LayoutTemplate className="w-3 h-3" />
              Layouts
            </button>
            <button
              onClick={() => setTab('colors')}
              className={`py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
                tab === 'colors'
                  ? 'bg-primary text-primary-fg shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Palette className="w-3 h-3" />
              Colors (12)
            </button>
            <button
              onClick={() => setTab('custom')}
              className={`py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
                tab === 'custom'
                  ? 'bg-primary text-primary-fg shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Sliders className="w-3 h-3" />
              Custom
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="overflow-y-auto flex-1">
            {tab === 'designs' && (
              <div className="p-2 space-y-1">
                {category.designs.map((design, idx) => {
                  const active = activeDesign.id === design.id
                  return (
                    <button
                      key={design.id}
                      onClick={() => setDesign(design.id)}
                      className={`w-full text-left p-2.5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-2.5 ${
                        active
                          ? 'border-primary bg-surface-alt'
                          : 'border-transparent hover:bg-surface-alt/60'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono text-ink-muted">
                            0{idx + 1}
                          </span>
                          <span className="text-xs font-bold text-ink truncate">
                            {design.name}
                          </span>
                        </div>
                        <div className="text-[10px] text-ink-muted mt-0.5 truncate">
                          {design.tag} · {design.layoutArchetype === 'modern' ? 'Classic Store' : design.layoutArchetype}
                        </div>
                        <div className="flex items-center gap-1 mt-1.5">
                          {design.swatches.map((hex) => (
                            <span
                              key={hex}
                              className="w-3 h-3 rounded-full border border-black/20"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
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
            )}

            {tab === 'colors' && (
              <div className="p-2.5 space-y-3">
                {/* Light Themes */}
                <div className="space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-ink-muted px-0.5 flex items-center gap-1">
                    <Sun className="w-3 h-3" /> Light Themes ({lightPalettes.length})
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {lightPalettes.map((pal) => {
                      const active = storePaletteId === pal.id
                      return (
                        <button
                          key={pal.id}
                          onClick={() => selectColorPalette(pal.id)}
                          className={`p-2 rounded-xl border text-left transition cursor-pointer space-y-1 ${
                            active
                              ? 'border-primary bg-surface-alt ring-1 ring-primary/30'
                              : 'border-line hover:border-ink/40'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex -space-x-1">
                              {pal.swatches.slice(0, 3).map((hex) => (
                                <span
                                  key={hex}
                                  className="w-3.5 h-3.5 rounded-full border border-black/15"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </div>
                            {active && <Check className="w-3 h-3 text-primary" />}
                          </div>
                          <div className="text-[10px] font-bold text-ink truncate">
                            {pal.name}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Dark Themes */}
                <div className="space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-ink-muted px-0.5 flex items-center gap-1">
                    <Moon className="w-3 h-3" /> Dark Themes ({darkPalettes.length})
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {darkPalettes.map((pal) => {
                      const active = storePaletteId === pal.id
                      return (
                        <button
                          key={pal.id}
                          onClick={() => selectColorPalette(pal.id)}
                          className={`p-2 rounded-xl border text-left transition cursor-pointer space-y-1 ${
                            active
                              ? 'border-primary bg-surface-alt ring-1 ring-primary/30'
                              : 'border-line hover:border-ink/40'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex -space-x-1">
                              {pal.swatches.slice(0, 3).map((hex) => (
                                <span
                                  key={hex}
                                  className="w-3.5 h-3.5 rounded-full border border-white/25"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </div>
                            {active && <Check className="w-3 h-3 text-primary" />}
                          </div>
                          <div className="text-[10px] font-bold text-ink truncate">
                            {pal.name}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {storePaletteId && (
                  <button
                    onClick={resetStorePalette}
                    className="w-full py-1.5 rounded-lg border border-line text-[10px] font-semibold text-ink-muted hover:text-ink flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset to Default Colors
                  </button>
                )}
              </div>
            )}

            {tab === 'custom' && (
              <div className="p-3 space-y-3">
                <p className="text-[11px] text-ink-muted leading-snug">
                  Pick your own brand colors — contrast and hover shades update automatically.
                </p>

                {/* Light / Dark Mode Switch */}
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-bg border border-line">
                  <button
                    onClick={() => updateCustomColors({ isDark: false })}
                    className={`py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition ${
                      !customColors.isDark
                        ? 'bg-surface text-ink shadow-xs border border-line'
                        : 'text-ink-muted'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    Light Mode
                  </button>
                  <button
                    onClick={() => updateCustomColors({ isDark: true })}
                    className={`py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition ${
                      customColors.isDark
                        ? 'bg-surface text-ink shadow-xs border border-line'
                        : 'text-ink-muted'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    Dark Mode
                  </button>
                </div>

                {/* Color Inputs */}
                <div className="space-y-2">
                  {[
                    { key: 'primary', label: 'Primary Button Color' },
                    { key: 'accent', label: 'Accent & Deal Badge' },
                    { key: 'bg', label: 'Page Background' },
                  ].map((item) => (
                    <label
                      key={item.key}
                      className="flex items-center justify-between gap-2 p-2 rounded-xl border border-line bg-bg cursor-pointer hover:border-primary/50 transition"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-ink">{item.label}</div>
                        <div className="text-[10px] font-mono text-ink-muted uppercase">
                          {customColors[item.key]}
                        </div>
                      </div>
                      <input
                        type="color"
                        value={customColors[item.key]}
                        onChange={(e) => updateCustomColors({ [item.key]: e.target.value })}
                        className="w-9 h-8 rounded-md border border-line bg-transparent cursor-pointer shrink-0 p-0"
                      />
                    </label>
                  ))}
                </div>

                {/* Quick Apply / Reset */}
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => selectColorPalette('custom')}
                    className="flex-1 py-2 rounded-lg bg-primary text-primary-fg text-[11px] font-bold cursor-pointer hover:opacity-90"
                  >
                    Apply Custom
                  </button>
                  <button
                    onClick={resetStorePalette}
                    className="px-3 py-2 rounded-lg border border-line text-[11px] font-semibold text-ink-muted hover:text-ink cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Switch Category Link */}
          <div className="px-3 py-2 border-t border-line bg-bg/60 shrink-0">
            <button
              onClick={() => {
                setOpen(false)
                openCategoryHub()
              }}
              className="w-full py-1.5 rounded-lg text-[11px] font-semibold text-ink-muted hover:text-ink hover:bg-surface-alt flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Grid2x2 className="w-3.5 h-3.5" />
              All 8 Categories
            </button>
          </div>
        </div>
      )}

      {/* Compact Floating Trigger Icon */}
      <button
        onClick={() => setOpen((v) => !v)}
        title="Switch design & color combination"
        aria-label="Switch design and color combination"
        className="h-11 px-3 rounded-full bg-surface text-ink border border-line shadow-xl hover:border-primary flex items-center gap-2 transition cursor-pointer"
      >
        <span className="w-6 h-6 rounded-full bg-primary text-primary-fg flex items-center justify-center shrink-0">
          <Palette className="w-3.5 h-3.5" />
        </span>
        <span className="hidden sm:inline text-[11px] font-bold">Theme</span>
        <span className="flex -space-x-1 pr-0.5">
          {activeDesign.swatches.slice(0, 3).map((hex) => (
            <span
              key={hex}
              className="w-2.5 h-2.5 rounded-full ring-1 ring-surface"
              style={{ backgroundColor: hex }}
            />
          ))}
        </span>
      </button>
    </div>
  )
}

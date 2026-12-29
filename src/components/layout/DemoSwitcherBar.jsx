import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  Check,
  LayoutDashboard,
  Monitor,
  Palette,
  Smartphone,
} from 'lucide-react'
import { useDemo } from '../../context/DemoContext'

export default function DemoSwitcherBar() {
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
    viewportMode,
    setViewportMode,
    setAdminOpen,
  } = useDemo()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const onOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    if (menuOpen) document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [menuOpen])

  return (
    <div className="sticky top-0 z-50 bg-[#0F172A] text-slate-100 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-11 flex items-center justify-between gap-2">
        {/* Left: Back to Category Hub */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            onClick={openCategoryHub}
            className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.12em] text-slate-300 hover:text-white transition cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Categories</span>
          </button>

          <span className="text-white/15 hidden sm:inline">|</span>
          <span className="hidden sm:inline text-xs font-semibold text-white truncate">
            {category.label}
          </span>
        </div>

        {/* Right: Design/Color Popover + Viewport Toggle + Admin */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div ref={menuRef} className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white border border-white/15 transition cursor-pointer"
              title="Switch design & color theme"
            >
              <Palette className="w-3.5 h-3.5 text-sky-300" />
              <span className="hidden sm:inline">{activeDesign.name}</span>
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-72 max-h-[75vh] overflow-y-auto bg-[#111827] text-slate-100 border border-white/15 shadow-2xl rounded-xl z-[75]">
                <div className="px-3 py-2 border-b border-white/10 text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">
                  {category.shortLabel} · 3 Store Layouts
                </div>
                <div className="p-1.5 space-y-0.5 border-b border-white/10">
                  {category.designs.map((d, idx) => {
                    const active = activeDesign.id === d.id
                    return (
                      <button
                        key={d.id}
                        onClick={() => {
                          setDesign(d.id)
                          setMenuOpen(false)
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-2 transition cursor-pointer ${
                          active ? 'bg-white/12' : 'hover:bg-white/5'
                        }`}
                      >
                        <div className="text-xs font-semibold truncate">
                          <span className="text-[10px] font-mono text-slate-400 mr-1.5">
                            0{idx + 1}
                          </span>
                          {d.name}
                        </div>
                        {active && <Check className="w-3.5 h-3.5 text-sky-400 shrink-0" />}
                      </button>
                    )
                  })}
                </div>

                <div className="px-3 py-2 border-b border-white/10 text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">
                  Color Themes (12)
                </div>
                <div className="p-2 grid grid-cols-4 gap-1.5 border-b border-white/10">
                  {colorPalettes.map((pal) => {
                    const active = storePaletteId === pal.id
                    return (
                      <button
                        key={pal.id}
                        onClick={() => selectColorPalette(pal.id)}
                        title={pal.name}
                        className={`p-1.5 rounded-lg border text-center transition cursor-pointer flex flex-col items-center gap-1 ${
                          active
                            ? 'border-sky-400 bg-white/15'
                            : 'border-white/10 hover:border-white/30'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-white/25"
                          style={{ backgroundColor: pal.swatches[1] }}
                        />
                        <span className="text-[9px] font-semibold truncate w-full">
                          {pal.name.split(' ')[0]}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* Inline Custom Colors */}
                <div className="p-2.5 space-y-2">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">
                    Custom Colors
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="flex-1 flex items-center justify-between px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px]">
                      <span>Primary</span>
                      <input
                        type="color"
                        value={customColors.primary}
                        onChange={(e) => updateCustomColors({ primary: e.target.value })}
                        className="w-5 h-5 bg-transparent border-0 cursor-pointer"
                      />
                    </label>
                    <label className="flex-1 flex items-center justify-between px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px]">
                      <span>Accent</span>
                      <input
                        type="color"
                        value={customColors.accent}
                        onChange={(e) => updateCustomColors({ accent: e.target.value })}
                        className="w-5 h-5 bg-transparent border-0 cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="hidden md:flex items-center bg-white/10 p-0.5 rounded-lg border border-white/10">
            <button
              onClick={() => setViewportMode('desktop')}
              title="Desktop View"
              className={`p-1 rounded-md transition cursor-pointer ${
                viewportMode === 'desktop'
                  ? 'bg-white/20 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewportMode('mobile')}
              title="Mobile Preview (412px)"
              className={`p-1 rounded-md transition cursor-pointer ${
                viewportMode === 'mobile'
                  ? 'bg-white/20 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={() => setAdminOpen(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white border border-white/15 transition cursor-pointer"
            title="Merchant Admin Preview"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Admin</span>
          </button>
        </div>
      </div>
    </div>
  )
}

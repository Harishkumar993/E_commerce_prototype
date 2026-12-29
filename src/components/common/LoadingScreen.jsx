import { useEffect, useState } from 'react'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import { CATEGORIES } from '../../data/categories'

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const start = Date.now()
    const totalMs = 1600

    const progressTimer = window.setInterval(() => {
      const elapsed = Date.now() - start
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100))
      setProgress(pct)
      if (pct >= 100) window.clearInterval(progressTimer)
    }, 30)

    const catTimer = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % CATEGORIES.length)
    }, 220)

    const doneTimer = window.setTimeout(() => {
      setExiting(true)
      window.setTimeout(onComplete, 320)
    }, totalMs + 100)

    return () => {
      window.clearInterval(progressTimer)
      window.clearInterval(catTimer)
      window.clearTimeout(doneTimer)
    }
  }, [onComplete])

  const handleSkip = () => {
    setExiting(true)
    window.setTimeout(onComplete, 200)
  }

  const activeCategory = CATEGORIES[activeIndex]

  return (
    <div
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#F8FAFC] text-[#0F172A] px-6 transition-opacity duration-300 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
    >
      <div className="w-full max-w-sm flex flex-col items-center text-center">
        {/* Clean Commercial Logo */}
        <div className="w-16 h-16 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center shadow-lg shadow-blue-600/25 mb-5">
          <ShoppingBag className="w-8 h-8" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
          StoreFront Demo
        </h1>
        <p className="text-sm text-[#64748B] mt-1.5 mb-7">
          Preparing {activeCategory.label}...
        </p>

        {/* Clean Progress Bar */}
        <div className="w-full space-y-2">
          <div className="w-full h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#2563EB] transition-all duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-[#64748B] font-medium">
            <span>Loading e-commerce templates</span>
            <span className="font-mono font-bold text-[#0F172A]">{progress}%</span>
          </div>
        </div>

        <button
          onClick={handleSkip}
          className="mt-8 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[#475569] hover:text-[#0F172A] hover:bg-[#E2E8F0]/70 transition cursor-pointer"
        >
          <span>Skip</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}

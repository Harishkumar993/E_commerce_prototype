import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { DemoProvider, useDemo } from './context/DemoContext'
import { CartProvider, useCart } from './context/CartContext'
import LoadingScreen from './components/common/LoadingScreen'
import CategoryHubPage from './pages/CategoryHubPage'
import DemoSwitcherBar from './components/layout/DemoSwitcherBar'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CartDrawer from './components/cart/CartDrawer'
import QuickViewModal from './components/catalog/QuickViewModal'
import AdminPreviewModal from './components/admin/AdminPreviewModal'
import CompareDrawer from './components/common/CompareDrawer'
import SizeChartModal from './components/common/SizeChartModal'
import BulkQuoteModal from './components/common/BulkQuoteModal'
import PrescriptionModal from './components/common/PrescriptionModal'
import DesignSwitcherFab from './components/common/DesignSwitcherFab'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import ProductDetail from './pages/ProductDetail'
import CheckoutPage from './pages/CheckoutPage'

function AppShell() {
  const { stage, setStage, viewportMode } = useDemo()
  const { toastMessage } = useCart()

  // Stage 1: Animated Loading Splash Screen
  if (stage === 'loading') {
    return <LoadingScreen onComplete={() => setStage('hub')} />
  }

  // Stage 2: Category Selection Hub & 3-Design Chooser
  if (stage === 'hub') {
    return <CategoryHubPage />
  }

  // Stage 3: Active Storefront (1 of 8 Categories × 1 of 3 Unique Designs)
  return (
    <div className="min-h-screen bg-bg text-ink theme-surface-transition flex flex-col">
      <DemoSwitcherBar />

      <div
        className={
          viewportMode === 'mobile'
            ? 'flex-1 bg-slate-950/85 py-3 px-3 flex justify-center items-start overflow-y-auto'
            : 'flex-1 flex flex-col overflow-x-clip'
        }
      >
        <div
          className={
            viewportMode === 'mobile'
              ? 'mobile-preview-shell flex flex-col'
              : 'flex-1 flex flex-col min-w-0'
          }
        >
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/catalog" element={<CatalogPage />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>

      {/* Overlays & Drawers */}
      <CartDrawer />
      <QuickViewModal />
      <AdminPreviewModal />
      <CompareDrawer />
      <SizeChartModal />
      <BulkQuoteModal />
      <PrescriptionModal />
      <DesignSwitcherFab />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-[95] flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-2xl border border-white/15 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <DemoProvider>
        <CartProvider>
          <AppShell />
        </CartProvider>
      </DemoProvider>
    </BrowserRouter>
  )
}

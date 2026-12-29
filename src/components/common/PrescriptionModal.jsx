import { useState } from 'react'
import { CheckCircle2, FileText, ShieldCheck, Upload, X } from 'lucide-react'
import { useDemo } from '../../context/DemoContext'
import { useCart } from '../../context/CartContext'

export default function PrescriptionModal() {
  const { rxModalOpen, setRxModalOpen, prescription, setPrescription } = useDemo()
  const { showToast } = useCart()
  const [doctorName, setDoctorName] = useState(prescription?.doctorName || '')
  const [fileName, setFileName] = useState(prescription?.fileName || '')
  const [patientName, setPatientName] = useState(prescription?.patientName || '')

  if (!rxModalOpen) return null

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setFileName(file.name)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const chosenFile = fileName || 'sample-prescription-rx.pdf'
    setPrescription({
      fileName: chosenFile,
      doctorName: doctorName.trim() || 'Dr. A. Sharma (MBBS, MD)',
      patientName: patientName.trim() || 'Verified Patient',
      verifiedAt: 'Ready for Pharmacist Check',
    })
    showToast?.('Prescription attached for pharmacist verification')
    setRxModalOpen(false)
  }

  return (
    <div
      className="fixed inset-0 z-[85] bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setRxModalOpen(false)}
    >
      <div
        className="bg-surface border border-line rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl animate-fade-in-scale"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-primary text-primary-fg flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5" />
            <div>
              <h2 className="font-display font-bold text-base leading-tight">
                Upload Doctor Prescription (Rx)
              </h2>
              <p className="text-[11px] opacity-85">
                Demo simulation · No file leaves your browser
              </p>
            </div>
          </div>
          <button
            onClick={() => setRxModalOpen(false)}
            className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <label className="block border-2 border-dashed border-line hover:border-primary rounded-xl p-6 text-center cursor-pointer transition bg-surface-alt/40">
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="w-12 h-12 rounded-full bg-badge text-badge-fg mx-auto flex items-center justify-center mb-2">
              {fileName ? <CheckCircle2 className="w-6 h-6" /> : <Upload className="w-6 h-6" />}
            </div>
            <div className="text-sm font-bold text-ink">
              {fileName ? fileName : 'Tap to select Rx photo or PDF'}
            </div>
            <div className="text-xs text-ink-muted mt-1">
              JPG, PNG, or PDF · Or submit directly to attach a sample Rx
            </div>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-1">
                Patient Name
              </label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="e.g., Priya Nair"
                className="w-full px-3 py-2 text-sm rounded-lg bg-bg border border-line text-ink focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-1">
                Prescribing Doctor
              </label>
              <input
                type="text"
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                placeholder="Dr. R. Mehta"
                className="w-full px-3 py-2 text-sm rounded-lg bg-bg border border-line text-ink focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-badge/50 border border-line text-xs text-ink">
            <ShieldCheck className="w-4 h-4 text-accent shrink-0 mt-0.5" />
            <span>
              Schedule H medicines are verified by a licensed pharmacist before dispatch.
              HIPAA-style encrypted storage in production.
            </span>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            {prescription && (
              <button
                type="button"
                onClick={() => {
                  setPrescription(null)
                  setRxModalOpen(false)
                }}
                className="px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-500/10 rounded-lg cursor-pointer"
              >
                Remove Rx
              </button>
            )}
            <button
              type="button"
              onClick={() => setRxModalOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-ink-muted hover:text-ink cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 theme-btn bg-primary text-primary-fg hover:bg-primary-hover text-xs font-bold cursor-pointer"
            >
              Attach Prescription
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

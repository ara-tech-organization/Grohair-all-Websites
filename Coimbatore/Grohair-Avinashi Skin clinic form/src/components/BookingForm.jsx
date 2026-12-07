import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CustomSelect from './CustomSelect'

const BRANCH_OPTIONS = ['RS Puram', 'Avinashi Road']
const TREATMENT_OPTIONS = ['Laser Skin Resurfacing', 'Microneedling', 'Chemical Peels', 'Hydrafacial', 'Other']

const LockIcon = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
)

export default function BookingForm({ popup = false }) {
  const navigate = useNavigate()
  const [status, setStatus] = useState('idle') // idle | sending | error
  const [form, setForm] = useState({ name: '', city: '', phone: '', branch: '', treatment: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSelect = (name, value) => setForm({ ...form, [name]: value })

  async function handleSubmit(e) {
    e.preventDefault()

    // Basic Validation
    if (!form.name || !form.city || !form.phone || !form.branch || !form.treatment) {
      alert('Please fill all required fields')
      return
    }

    if (form.phone.length !== 10) {
      alert('Please enter a valid 10-digit phone number')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://adgrocoimbatore.com/skin-clinic/api/email.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...form, source: 'skin-clinic' }),
      })

      const data = await res.json()

      if (data.success) {
        window.dataLayer = window.dataLayer || []
        window.dataLayer.push({ event: 'lead_form_submitted' })

        setForm({ name: '', city: '', phone: '', branch: '', treatment: '' })
        navigate('/thankyou')
      } else {
        setStatus('error')
      }
    } catch (error) {
      console.error('Submission error:', error)
      setStatus('error')
    }
  }

  return (
    <div
      id={popup ? undefined : 'book'}
      className={`w-full max-w-[360px] text-left ${popup ? '' : 'rounded-[24px] p-5 border border-gray-100 shadow-xl bg-white scroll-mt-20'}`}
    >
      {popup && (
        <h3 className="text-[18px] leading-[24px] font-extrabold text-gray-900 text-center mb-4 pr-8">
          Book a Consultation in <span className="text-red-700">Coimbatore</span>
        </h3>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 mt-1">

        {/* Name */}
        <input
          type="text" name="name" value={form.name} onChange={handleChange}
          placeholder="Enter your name" required
          className="w-full bg-white text-gray-900 placeholder-gray-400 text-[14px] px-4 py-3 rounded-[14px] outline-none border border-gray-200 focus:border-red-700 focus:ring-1 focus:ring-red-700 transition-all"
        />

        {/* City */}
        <input
          type="text" name="city" value={form.city} onChange={handleChange}
          placeholder="Enter your city" required
          className="w-full bg-white text-gray-900 placeholder-gray-400 text-[14px] px-4 py-3 rounded-[14px] outline-none border border-gray-200 focus:border-red-700 focus:ring-1 focus:ring-red-700 transition-all"
        />

        {/* Phone */}
        <input
          type="tel" name="phone" value={form.phone} onChange={handleChange}
          placeholder="Enter your 10-digit mobile number" required pattern="[0-9]{10}"
          className="w-full bg-white text-gray-900 placeholder-gray-400 text-[14px] px-4 py-3 rounded-[14px] outline-none border border-gray-200 focus:border-red-700 focus:ring-1 focus:ring-red-700 transition-all"
        />

        {/* Preferred Clinic Location */}
        <div className="mt-1">
          <p className="text-[11px] font-extrabold text-gray-900 uppercase tracking-wide mb-2">
            Preferred Clinic Location
          </p>
          <div className="grid grid-cols-2 gap-2">
            {BRANCH_OPTIONS.map((branch) => (
              <label
                key={branch}
                className={`flex items-start gap-2 rounded-[14px] border px-3 py-2.5 cursor-pointer transition-colors ${
                  form.branch === branch ? 'border-red-700 bg-red-50/50' : 'border-gray-200 bg-white'
                }`}
              >
                <input
                  type="radio" name="branch" value={branch}
                  checked={form.branch === branch}
                  onChange={() => handleSelect('branch', branch)}
                  className="mt-0.5 accent-red-700 w-4 h-4 shrink-0"
                />
                <span className="flex flex-col leading-tight">
                  <span className="text-[13px] font-bold text-gray-900">{branch}</span>
                  <span className="text-[11px] text-gray-400">Coimbatore</span>
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Select Your Treatment */}
        <CustomSelect
          name="treatment" value={form.treatment} onSelect={handleSelect}
          placeholder="Select Your Treatment" options={TREATMENT_OPTIONS}
        />

        {status === 'error' && (
          <p className="text-red-600 text-[12px] text-center mt-1">Something went wrong. Please try again.</p>
        )}

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 mt-1">
          <LockIcon className="w-3.5 h-3.5 text-red-700" />
          100% confidential — no spam calls, ever.
        </p>

        {/* Submit */}
        <button
          type="submit" disabled={status === 'sending'}
          className="btn-shimmer w-full text-white text-[15px] font-bold py-3.5 rounded-[12px] shadow-[0_4px_15px_rgba(139,0,0,0.3)] mt-2 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          {status === 'sending' ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Sending...</span>
            </>
          ) : 'Book Your Consultation'}
        </button>
      </form>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TreatmentSelect from './TreatmentSelect'

const trustPoints = [
  'Free skin analysis before any treatment is recommended',
  'Consultation with a certified dermatologist',
  'Your details are never shared or sold',
]

const treatmentOptions = [
  'Laser Skin Resurfacing',
  'Microneedling',
  'Chemical Peels',
  'PRP Skin Rejuvenation',
  'Other',
]

export default function BookSection() {
  const navigate = useNavigate()
  const [status, setStatus] = useState('idle') // idle | sending | error
  const [form, setForm] = useState({ name: '', city: '', phone: '', treatment: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()

    if (!form.name || !form.city || !form.phone || !form.treatment) {
      alert('Please fill all required fields')
      return
    }

    if (form.phone.length !== 10) {
      alert('Please enter a valid 10-digit phone number')
      return
    }

    setStatus('sending')
    try {
      const payload = {
        type: 'consultation',
        name: form.name,
        city: form.city,
        phone: form.phone,
        treatment: form.treatment,
        message: '',
        source: 'Website Form',
      }

      const res = await fetch('https://adgrohairgloskintiruppur.com/skin-clinic/api/email.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const data = await res.json()
      if (data.success) {
        window.dataLayer = window.dataLayer || []
        window.dataLayer.push({ event: 'lead_form_submitted' })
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
    <section id="book" className="bg-[#F9FAFB] px-5 py-12 scroll-mt-20">
      <div className="max-w-[400px] mx-auto text-center mb-6">
        <h2 className="text-[24px] font-extrabold text-[#1A1A1A] leading-[1.28] mb-2.5">
          Book a Consultation in <span className="text-primary">Tiruppur</span>
        </h2>

        <ul className="mt-5 text-left bg-primary/5 rounded-xl p-4 flex flex-col gap-3.5">
          {trustPoints.map((point) => (
            <li key={point} className="flex items-center gap-3 text-[13px] font-medium text-[#1A1A1A]">
              <span className="shrink-0 w-5 h-5 rounded-full bg-primary/15 text-primary flex items-center justify-center">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className="max-w-[400px] mx-auto">
        <form onSubmit={handleSubmit} className="bg-white border border-[#E5E7EB] shadow-[0_8px_24px_rgba(0,0,0,0.08)] p-6 rounded-2xl text-left">
          <h3 className="text-center text-[20px] font-extrabold text-[#1A1A1A] mb-5">Book Your Consultation</h3>

          <input
            type="text" name="name" value={form.name} onChange={handleChange}
            placeholder="Enter your name" required
            className="w-full mb-3.5 px-4 py-3 rounded-[14px] border border-[#E5E7EB] text-[14px] text-[#1A1A1A] placeholder:text-[#9CA3AF] outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
          />

          <input
            type="text" name="city" value={form.city} onChange={handleChange}
            placeholder="Enter your city" required
            className="w-full mb-3.5 px-4 py-3 rounded-[14px] border border-[#E5E7EB] text-[14px] text-[#1A1A1A] placeholder:text-[#9CA3AF] outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
          />

          <input
            type="tel" name="phone" value={form.phone} onChange={handleChange}
            placeholder="Enter your 10-digit mobile number" required pattern="[0-9]{10}" maxLength={10}
            className="w-full mb-3.5 px-4 py-3 rounded-[14px] border border-[#E5E7EB] text-[14px] text-[#1A1A1A] placeholder:text-[#9CA3AF] outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
          />

          <div className="mb-3.5">
            <TreatmentSelect
              name="treatment"
              placeholder="Select Your Treatment"
              options={treatmentOptions}
              value={form.treatment}
              onChange={handleChange}
              required
            />
          </div>

          <p className="flex items-center gap-2 text-[12px] text-[#1A1A1A] mt-3.5 mb-1">
            <span className="shrink-0 w-6 h-6 rounded-md bg-primary/10 text-primary flex items-center justify-center">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="4" y="10" width="16" height="10" rx="2" />
                <path d="M8 10V7a4 4 0 118 0v3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            100% confidential — no spam calls, ever.
          </p>

          {status === 'error' && (
            <p className="text-red-600 text-[12px] text-center mt-2">Something went wrong. Please try again.</p>
          )}

          <button
            type="submit" disabled={status === 'sending'}
            className="btn-shimmer w-full mt-3 text-white text-[16px] font-bold py-4 rounded-xl shadow-[0_4px_15px_rgba(139,0,0,0.3)] transition-transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {status === 'sending' ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Submitting...</span>
              </>
            ) : 'Book Your Consultation'}
          </button>
        </form>
      </div>
    </section>
  )
}

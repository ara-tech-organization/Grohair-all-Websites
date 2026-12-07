import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const PHONE_TEL = 'tel:+919787756789'
const PHONE_DISPLAY = '97877 56789'

export default function BookingPopup({ open, onClose }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', city: '', time: '' })
  const [status, setStatus] = useState('idle')

  if (!open) return null

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  async function submit(event) {
    event.preventDefault()
    if (form.phone.replace(/\D/g, '').length !== 10) {
      setStatus('invalid')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch('https://grohairgloskinthirumazhisai.com/api/email.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          city: form.city,
          time: form.time,
          treatment_type: 'Skin',
          message: 'Consultation booking from popup form',
        }),
      })
      const data = await response.json()
      if (!data.success) throw new Error('Booking request failed')

      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ event: 'lead_form_submitted', source: 'booking_popup' })
      onClose()
      navigate('/thankyou')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/65 px-5 py-5" role="dialog" aria-modal="true" aria-label="Book a consultation" onClick={onClose}>
      <div className="relative max-h-full w-full max-w-[360px] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-gray-500 transition-colors hover:bg-red-100 hover:text-red-700">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" className="h-5 w-5"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>

        <div className="mb-5 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-700 text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-6 w-6"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
          </div>
          <h2 className="text-[20px] font-extrabold text-gray-900">Book a Consultation</h2>
          <p className="mt-1 text-[13px] leading-relaxed text-gray-500">Leave your details and our team will call you back.</p>
        </div>

        <form onSubmit={submit} className="space-y-3">
          <label className="block text-[13px] font-bold text-gray-800">Name
            <input required name="name" value={form.name} onChange={change} placeholder="Enter your full name" className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-3 text-[14px] outline-none transition-colors focus:border-red-500 focus:ring-2 focus:ring-red-100" />
          </label>
          <label className="block text-[13px] font-bold text-gray-800">Phone Number
            <input required type="tel" name="phone" value={form.phone} onChange={change} placeholder="Enter your mobile number" inputMode="numeric" className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-3 text-[14px] outline-none transition-colors focus:border-red-500 focus:ring-2 focus:ring-red-100" />
          </label>
          <label className="block text-[13px] font-bold text-gray-800">City / Area
            <input required name="city" value={form.city} onChange={change} placeholder="Enter your city or area" className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-3 text-[14px] outline-none transition-colors focus:border-red-500 focus:ring-2 focus:ring-red-100" />
          </label>
          <label className="block text-[13px] font-bold text-gray-800">Preferred Time to Call
            <select required name="time" value={form.time} onChange={change} className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-[14px] text-gray-600 outline-none transition-colors focus:border-red-500 focus:ring-2 focus:ring-red-100">
              <option value="" disabled>Select a preferred time</option>
              <option>Morning (9 AM – 12 PM)</option><option>Afternoon (12 PM – 4 PM)</option><option>Evening (4 PM – 7 PM)</option>
            </select>
          </label>
          {status === 'invalid' && <p className="text-center text-[12px] text-red-600">Please enter a valid 10-digit phone number.</p>}
          {status === 'error' && <p className="text-center text-[12px] text-red-600">We could not submit your request. Please try again.</p>}
          <button type="submit" disabled={status === 'sending'} className="btn-shimmer mt-2 flex w-full items-center justify-center rounded-2xl py-3.5 text-[15px] font-bold text-white transition-all hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] disabled:opacity-70">
            {status === 'sending' ? 'Sending…' : 'Book Your Slot'}
          </button>
        </form>

        <a href={PHONE_TEL} className="mt-4 flex items-center justify-center gap-2 border-t border-gray-100 pt-4 text-[13px] font-bold text-red-700 hover:text-red-900">
          <span>Speak to a Specialist:</span><span>{PHONE_DISPLAY}</span>
        </a>
      </div>
    </div>
  )
}

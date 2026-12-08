
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import heroBg from '../assets/bg-hero.jpg'

// TODO: confirm the clinic code with Vasan (assumed "kovilpatti")
const WEBHOOK_URL =
  'https://kovilpatti.discovertechnologies.co/api/v1/integrations/webhooks/website'

// One id per page load, used by the backend to de-duplicate submissions
const submissionId = crypto.randomUUID()

export default function Hero() {
  const navigate = useNavigate()

  const [status, setStatus] = useState('idle')
  const [gotcha, setGotcha] = useState('')

  const [form, setForm] = useState({
    name: '',
    city: '',
    phone: '',
    date: '',
    time: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (status === 'sending') return

    const name = form.name.trim()
    const city = form.city.trim()
    const phone = form.phone.trim()
    const message = form.message.trim()

    // Required field validation
    if (!name || !city || !phone || !form.date || !form.time) {
      alert('Please fill all required fields.')
      return
    }

    // Validate a 10-digit Indian mobile number
    if (!/^[0-9]{10}$/.test(phone)) {
      alert('Please enter a valid 10-digit phone number.')
      return
    }

    // Prevent past appointment dates
    const today = new Date()
    const todayLocal = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    )
      .toISOString()
      .split('T')[0]

    if (form.date < todayLocal) {
      alert('Please select today or a future date.')
      return
    }

    setStatus('sending')

    try {
      // Format YYYY-MM-DD to DD-MM-YYYY
      const [year, month, day] = form.date.split('-')
      const formattedDate = `${day}-${month}-${year}`

      // Format 24-hour time to 12-hour AM/PM
      const [hours, minutes] = form.time.split(':')
      const hour = Number(hours)
      const ampm = hour >= 12 ? 'PM' : 'AM'
      const hour12 = hour % 12 || 12
      const formattedTime = `${hour12}:${minutes} ${ampm}`

      const payload = {
        name,
        phone,
        city,
        treatment: 'Skin Treatment',
        message: `Preferred appointment: ${formattedDate} ${formattedTime}${
          message ? ` | ${message}` : ''
        }`,
        submission_id: submissionId,
        form_id: window.location.pathname,
        _gotcha: gotcha,
      }

      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) throw new Error(String(response.status))

      // Track only successful submissions
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({
        event: 'lead_form_submitted',
      })

      // Navigate only after confirmed success
      navigate('/thankyou')
    } catch (error) {
      console.error('Consultation form submission error:', error)
      setStatus(error.message === '429' ? 'rate-limited' : 'error')
    }
  }

  return (
    <section
      id="hero"
      className="relative flex w-full flex-col overflow-hidden bg-[#0a0a0a]"
      style={{ minHeight: 'auto' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Hero content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-10 pb-6 text-center">
        {/* Hero heading */}
        <div className="mb-4 pt-4 text-center">
          <h1 className="mb-1 text-[26px] font-bold leading-[32px] text-white drop-shadow-md">
            Consult Expert Skin
            <br />
            Doctor in Kovilpatti
          </h1>

          <p className="pb-1 text-[14px] text-white/90 drop-shadow-md">
            Best Skin Clinic in Kovilpatti
          </p>
        </div>

        {/* Booking form card */}
        <div
          id="book"
          className="w-full max-w-[360px] rounded-[24px] border border-white/30 p-5 text-left shadow-2xl"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
          }}
        >
          <form
            onSubmit={handleSubmit}
            className="mt-1 flex flex-col gap-2"
          >
            {/* Name */}
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              autoComplete="name"
              required
              className="w-full rounded-[14px] border border-white/30 bg-black/20 px-4 py-3 text-[14px] text-white shadow-inner outline-none transition-all placeholder:text-white/60 focus:border-white focus:ring-1 focus:ring-white"
            />

            {/* City */}
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="City"
              autoComplete="address-level2"
              required
              className="w-full rounded-[14px] border border-white/30 bg-black/20 px-4 py-3 text-[14px] text-white shadow-inner outline-none transition-all placeholder:text-white/60 focus:border-white focus:ring-1 focus:ring-white"
            />

            {/* Phone */}
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              autoComplete="tel-national"
              inputMode="numeric"
              maxLength={10}
              pattern="[0-9]{10}"
              title="Enter a valid 10-digit mobile number"
              required
              className="w-full rounded-[14px] border border-white/30 bg-black/20 px-4 py-3 text-[14px] text-white shadow-inner outline-none transition-all placeholder:text-white/60 focus:border-white focus:ring-1 focus:ring-white"
            />

            {/* Appointment date and time */}
            <div className="flex gap-2">
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                min={
                  new Date(
                    Date.now() -
                      new Date().getTimezoneOffset() * 60000
                  )
                    .toISOString()
                    .split('T')[0]
                }
                required
                aria-label="Appointment date"
                className="min-w-0 flex-1 rounded-[14px] border border-white/30 bg-black/20 px-2 py-3 text-[13px] text-white/90 shadow-inner outline-none transition-all focus:border-white focus:ring-1 focus:ring-white sm:px-3 sm:text-[14px]"
                style={{ colorScheme: 'dark' }}
              />

              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                required
                aria-label="Appointment time"
                className="min-w-0 flex-1 rounded-[14px] border border-white/30 bg-black/20 px-2 py-3 text-[13px] text-white/90 shadow-inner outline-none transition-all focus:border-white focus:ring-1 focus:ring-white sm:px-3 sm:text-[14px]"
                style={{ colorScheme: 'dark' }}
              />
            </div>

            {/* Optional message */}
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Brief about your concern (optional)"
              rows={3}
              className="w-full resize-none rounded-[14px] border border-white/30 bg-black/20 px-4 py-3 text-[14px] text-white shadow-inner outline-none transition-all placeholder:text-white/60 focus:border-white focus:ring-1 focus:ring-white"
            />

            {/* Spam trap: hidden from users, bots fill it in */}
            <input
              type="text"
              name="_gotcha"
              value={gotcha}
              onChange={(e) => setGotcha(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
            />

            {/* Error message */}
            {status === 'rate-limited' && (
              <p role="alert" className="mt-1 text-center text-[12px] text-red-300">
                Too many tries, please wait a few minutes.
              </p>
            )}
            {status === 'error' && (
              <p
                role="alert"
                className="mt-1 text-center text-[12px] text-red-300"
              >
                Something went wrong. Please try again.
              </p>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-shimmer mt-2 flex w-full items-center justify-center gap-2 rounded-[12px] py-3.5 text-[15px] font-bold text-white shadow-lg transition-colors disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'sending' ? (
                <>
                  <svg
                    className="h-5 w-5 animate-spin text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />

                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>

                  <span>Sending...</span>
                </>
              ) : (
                'Book a Consultation'
              )}
            </button>
          </form>

          {/* Privacy policy */}
          <p className="mt-3 text-center text-[11px] text-white/60">
            Zero spam. Your information is protected under our{' '}
            <a
              href="https://adgrohairgloskinkovilpatti.com/privacy-policy.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline transition-colors hover:text-white"
            >
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}

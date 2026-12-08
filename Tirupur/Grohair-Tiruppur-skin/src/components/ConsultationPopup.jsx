import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Loader2, Send, Phone, MessageCircle } from 'lucide-react'
import CustomSelect from './ui/CustomSelect'
import { business, waLink, skinConcernOptions, pushLeadEvent } from '../data/clinic'

const MOBILE_RE = /^[6-9]\d{9}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ConsultationPopup() {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', mobile: '', concern: '', message: '', company: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | error

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 3000)
    return () => window.clearTimeout(timer)
  }, [])

  const close = () => setOpen(false)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Enter your full name.'
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!MOBILE_RE.test(form.mobile.trim())) next.mobile = 'Enter a valid 10-digit Indian mobile number.'
    if (!form.concern) next.concern = 'Select your main skin concern.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.company) return // honeypot: silently drop bot submissions
    if (!validate()) return
    setStatus('sending')
    try {
      const res = await fetch('https://adgrohairgloskintiruppur.com/api/email.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'popup',
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.mobile.trim(),
          treatment: form.concern,
          message: form.message.trim(),
          company: form.company,
        }),
      })
      if (!res.ok) throw new Error('Request failed')
      pushLeadEvent('consultation_popup', form.concern)
      window.location.assign(`${import.meta.env.BASE_URL}thank-you`)
    } catch {
      setStatus('error')
    }
  }

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="popup-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 z-[60] bg-black/50"
            aria-hidden="true"
          />
          <div className="pointer-events-none fixed inset-0 z-[61] flex items-center justify-center p-3 sm:p-4">
          <motion.div
            key="popup-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Book a skin consultation"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="scrollbar-hide pointer-events-auto relative max-h-[calc(100dvh-1.5rem)] w-full max-w-sm overflow-y-auto rounded-[1.75rem] border border-black/5 bg-white p-6 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-black/5 hover:text-ink"
            >
              <X className="size-5" strokeWidth={2.25} />
            </button>

            {status !== 'error' ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                <div>
                  <p className="pr-8 text-lg font-semibold text-ink">Book a skin consultation</p>
                </div>

                <input
                  type="text"
                  name="company"
                  value={form.company}
                  onChange={update('company')}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute left-[-9999px] h-0 w-0 opacity-0"
                />

                <div>
                  <label htmlFor="popup-name" className="mb-1.5 block text-sm font-medium text-ink">
                    Name
                  </label>
                  <input
                    id="popup-name"
                    type="text"
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Your full name"
                    className="h-12 w-full rounded-xl border border-black/10 px-4 text-[15px] outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                  {errors.name && <p className="mt-1 text-xs text-brand-700">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="popup-email" className="mb-1.5 block text-sm font-medium text-ink">
                    Email
                  </label>
                  <input
                    id="popup-email"
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@email.com"
                    className="h-12 w-full rounded-xl border border-black/10 px-4 text-[15px] outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                  {errors.email && <p className="mt-1 text-xs text-brand-700">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="popup-mobile" className="mb-1.5 block text-sm font-medium text-ink">
                    Mobile number
                  </label>
                  <input
                    id="popup-mobile"
                    type="tel"
                    inputMode="numeric"
                    value={form.mobile}
                    onChange={update('mobile')}
                    placeholder="98765 43210"
                    className="h-12 w-full rounded-xl border border-black/10 px-4 text-[15px] outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                  {errors.mobile && <p className="mt-1 text-xs text-brand-700">{errors.mobile}</p>}
                </div>

                <div>
                  <label htmlFor="popup-concern" className="mb-1.5 block text-sm font-medium text-ink">
                    Skin concern
                  </label>
                  <CustomSelect
                    id="popup-concern"
                    value={form.concern}
                    onChange={(v) => setForm((f) => ({ ...f, concern: v }))}
                    options={skinConcernOptions}
                    placeholder="Select your main concern"
                    openUp
                  />
                  {errors.concern && <p className="mt-1 text-xs text-brand-700">{errors.concern}</p>}
                </div>

                <div>
                  <label htmlFor="popup-message" className="mb-1.5 block text-sm font-medium text-ink">
                    Message
                  </label>
                  <textarea
                    id="popup-message"
                    rows={2}
                    value={form.message}
                    onChange={update('message')}
                    placeholder="Anything else you'd like us to know? (optional)"
                    className="w-full resize-none rounded-xl border border-black/10 px-4 py-3 text-[15px] outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-600 text-[15px] font-semibold text-white shadow-lift transition-colors hover:bg-brand-700 disabled:opacity-70"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="size-5 animate-spin" strokeWidth={2.5} />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="size-[18px]" strokeWidth={2.25} />
                      Request a Call Back
                    </>
                  )}
                </motion.button>
              </form>
            ) : (
              <div className="pt-2 text-center">
                <p className="text-lg font-semibold text-ink">Couldn't send that just now</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  Please call or WhatsApp us directly and we'll confirm your slot right away.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={`tel:${business.phoneTel}`}
                    className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-brand-600 px-5 text-sm font-semibold text-brand-600 hover:bg-brand-50"
                  >
                    <Phone className="size-4" strokeWidth={2.25} />
                    Call Now
                  </a>
                  <a
                    href={waLink('Hi, I would like to book a skin consultation.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-600 px-5 text-sm font-semibold text-white shadow-lift hover:bg-brand-700"
                  >
                    <MessageCircle className="size-4" strokeWidth={2.25} />
                    WhatsApp
                  </a>
                </div>
              </div>
            )}
          </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body
  )
}

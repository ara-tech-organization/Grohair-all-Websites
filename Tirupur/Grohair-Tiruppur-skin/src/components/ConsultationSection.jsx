import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CalendarCheck,
  Loader2,
  Phone,
  MessageCircle,
  Clock3,
  IndianRupee,
  ClipboardCheck,
  Send,
} from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import CustomSelect from './ui/CustomSelect'
import { business, consultationSteps, skinConcernOptions, pushLeadEvent } from '../data/clinic'

const MOBILE_RE = /^[6-9]\d{9}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function buildWhatsappMessage({ name, mobile, concern, message }) {
  return (
    `Hi, I'd like to book a skin consultation.\n\n` +
    `Name: ${name}\n` +
    `Mobile: ${mobile}\n` +
    `Skin concern: ${concern}` +
    (message.trim() ? `\nMessage: ${message.trim()}` : '')
  )
}

export default function ConsultationSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    concern: '',
    message: '',
    company: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | error

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const setField = (key) => (value) => setForm((f) => ({ ...f, [key]: value }))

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
          type: 'contact',
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.mobile.trim(),
          treatment: form.concern,
          message: form.message.trim(),
          company: form.company,
        }),
      })
      if (!res.ok) throw new Error('Request failed')
      pushLeadEvent('consultation_section', form.concern)
      window.location.assign(`${import.meta.env.BASE_URL}thank-you`)
    } catch {
      setStatus('error')
    }
  }

  const mailtoHref = `mailto:${business.email}?subject=${encodeURIComponent(
    'Skin consultation request'
  )}&body=${encodeURIComponent(buildWhatsappMessage(form))}`

  return (
    <section id="book" className="bg-mist py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skin Consultation"
          title={`Skin Consultation in ${business.city}`}
          description="Here's exactly what happens when you book — no surprises."
        />

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <ol className="space-y-0">
              {consultationSteps.map((s, i) => (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="relative flex gap-4 pb-8 last:pb-0"
                >
                  {i < consultationSteps.length - 1 && (
                    <span className="absolute left-[19px] top-10 h-[calc(100%-1.5rem)] w-px bg-brand-200" />
                  )}
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{s.title}</p>
                    <p className="mt-0.5 text-[14px] leading-relaxed text-muted">{s.detail}</p>
                  </div>
                </motion.li>
              ))}
            </ol>

            <div className="mt-8 divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/5 bg-white">
              <div className="grid grid-cols-2 divide-x divide-black/5">
                <div className="p-4">
                  <Clock3 className="size-5 text-brand-600" strokeWidth={2.25} />
                  <p className="mt-2 text-sm font-semibold text-ink">~20–30 minutes</p>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-muted">Typical first visit, confirmed at booking.</p>
                </div>
                <div className="p-4">
                  <IndianRupee className="size-5 text-brand-600" strokeWidth={2.25} />
                  <p className="mt-2 text-sm font-semibold text-ink">Fee on confirmation</p>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-muted">Shared when you call or WhatsApp.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-4">
                <ClipboardCheck className="mt-0.5 size-5 shrink-0 text-brand-600" strokeWidth={2.25} />
                <p className="text-[13.5px] leading-relaxed text-muted">
                  <span className="font-semibold text-ink">Good to bring: </span>
                  any previous prescriptions, dermatology reports, and the skincare products you're
                  currently using, so your specialist has the full picture.
                </p>
              </div>
            </div>
          </div>

          <div id="book-form" className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 p-6 shadow-lift lg:sticky lg:top-28 sm:p-8">
            <div className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-10 h-52 w-52 rounded-full bg-black/15 blur-3xl" />
            <AnimatePresence mode="wait">
              {status !== 'error' ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                >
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
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-white">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={update('name')}
                      placeholder="Your full name"
                      className="h-12 w-full rounded-xl border border-black/10 bg-white px-4 text-[15px] outline-none transition-colors focus:border-white focus:ring-2 focus:ring-white/50"
                    />
                    {errors.name && <p className="mt-1 text-xs font-medium text-amber-200">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-white">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={update('email')}
                      placeholder="you@email.com"
                      className="h-12 w-full rounded-xl border border-black/10 bg-white px-4 text-[15px] outline-none transition-colors focus:border-white focus:ring-2 focus:ring-white/50"
                    />
                    {errors.email && <p className="mt-1 text-xs font-medium text-amber-200">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="mobile" className="mb-1.5 block text-sm font-medium text-white">
                      Mobile number
                    </label>
                    <input
                      id="mobile"
                      type="tel"
                      inputMode="numeric"
                      value={form.mobile}
                      onChange={update('mobile')}
                      placeholder="98765 43210"
                      className="h-12 w-full rounded-xl border border-black/10 bg-white px-4 text-[15px] outline-none transition-colors focus:border-white focus:ring-2 focus:ring-white/50"
                    />
                    {errors.mobile && <p className="mt-1 text-xs font-medium text-amber-200">{errors.mobile}</p>}
                  </div>

                  <div>
                    <label htmlFor="concern" className="mb-1.5 block text-sm font-medium text-white">
                      Skin concern
                    </label>
                    <CustomSelect
                      id="concern"
                      value={form.concern}
                      onChange={setField('concern')}
                      options={skinConcernOptions}
                      placeholder="Select your main concern"
                    />
                    {errors.concern && <p className="mt-1 text-xs font-medium text-amber-200">{errors.concern}</p>}
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-white">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={form.message}
                      onChange={update('message')}
                      placeholder="Anything else you'd like us to know? (optional)"
                      className="w-full resize-none rounded-xl border border-black/10 bg-white px-4 py-3 text-[15px] outline-none transition-colors focus:border-white focus:ring-2 focus:ring-white/50"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-white text-[15px] font-semibold text-brand-700 shadow-lift transition-colors hover:bg-brand-50 disabled:opacity-70"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="size-5 animate-spin" strokeWidth={2.5} />
                        Sending request…
                      </>
                    ) : (
                      <>
                        <Send className="size-[18px]" strokeWidth={2.25} />
                        Send Booking Request
                      </>
                    )}
                  </motion.button>

                  <p className="text-center text-[12px] leading-relaxed text-white/75">
                    Sends your details to us on WhatsApp for the fastest response. Prefer email?{' '}
                    <a href={mailtoHref} className="font-semibold text-white hover:underline">
                      Use email instead
                    </a>
                    .
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-6 text-center"
                >
                  <span className="flex size-16 items-center justify-center rounded-full bg-white/15 text-white">
                    <CalendarCheck className="size-9" strokeWidth={2} />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-white">Couldn't send that just now</h3>
                  <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-white/75">
                    Please call or WhatsApp us directly and we'll confirm your slot right away.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={`tel:${business.phoneTel}`}
                      className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-white/70 px-5 text-sm font-semibold text-white hover:bg-white/10"
                    >
                      <Phone className="size-4" strokeWidth={2.25} />
                      Call Now
                    </a>
                    <a
                      href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
                        buildWhatsappMessage(form)
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-emerald-500 px-5 text-sm font-semibold text-white shadow-lift hover:bg-emerald-600"
                    >
                      <MessageCircle className="size-4" strokeWidth={2.25} />
                      WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
                    >
                      Try again
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          <p className="text-sm text-muted">Prefer to skip the form?</p>
          <div className="flex gap-3">
            <a
              href={`tel:${business.phoneTel}`}
              className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-brand-600 px-5 text-sm font-semibold text-brand-600 hover:bg-brand-50"
            >
              <Phone className="size-4" strokeWidth={2.25} /> Call Now
            </a>
            <a
              href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
                'Hi, I would like to book a skin consultation.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-600 px-5 text-sm font-semibold text-white shadow-lift hover:bg-brand-700"
            >
              <MessageCircle className="size-4" strokeWidth={2.25} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

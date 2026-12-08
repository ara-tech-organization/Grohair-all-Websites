import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Mail, Phone, MapPin, Clock, ArrowUpRight,
  User, MessageSquare, Instagram, Facebook,
  Sparkles, ChevronDown, Check,
} from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PageMeta from '../components/PageMeta'
import { clinicInfo } from '../data/siteData'
import { hairTreatments } from '../data/hairTreatments'
import { skinTreatments } from '../data/skinTreatments'
import { buildFormPayload, MAIL_ENDPOINT } from '../utils/formPayload'

const socialIconMap = { Instagram, Facebook }

const TREATMENT_GROUPS = [
  { label: 'Hair Treatments', items: hairTreatments.map((t) => t.title) },
  { label: 'Skin Treatments', items: skinTreatments.map((t) => t.title) },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', treatment: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (error) setError('')
  }

  const onTreatmentSelect = (title) => {
    setForm((f) => ({ ...f, treatment: title }))
    if (error) setError('')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.email || !form.treatment || !form.message) return

    setSubmitting(true)
    setError('')
    try {
      const res = await fetch(MAIL_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildFormPayload(form, { source: 'Contact Form' })),
      })
      const data = await res.json().catch(() => ({}))
      // The API answers 200 even on failure — the body carries the real result.
      if (!res.ok || data.success === false) {
        throw new Error(data.message || data.error || 'Could not send your message')
      }
      navigate('/thank-you', { state: { name: form.name, source: 'contact' } })
    } catch (err) {
      setError(
        err.message ||
          'Sorry, your message could not be sent. Please try again or call us directly.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageMeta
        title="Contact — Advanced GroHair & GloSkin"
        description="Reach out to Advanced GroHair & GloSkin — visit, call, write or follow our journey."
      />
      <PageHeader
        center
        breadcrumb="Contact"
        eyebrow="Get in Touch"
        title="We're here when you're ready."
        subtitle="Visit us, write to us, or reserve a private consultation. Our team will get back to you as soon as we can."
      />

      <section className="container-px pb-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: MapPin, title: 'Visit', text: clinicInfo.address },
            { icon: Phone, title: 'Call', text: clinicInfo.phone, href: `tel:${clinicInfo.phoneTel}` },
            { icon: Mail, title: 'Email', text: clinicInfo.email, href: `mailto:${clinicInfo.email}` },
            {
              icon: Clock,
              title: 'Hours',
              text: clinicInfo.hours.map((h) => `${h.day} · ${h.time}`).join('  ·  '),
            },
          ].map((c) => {
            const Wrapper = c.href ? 'a' : 'div'
            const wrapperProps = c.href ? { href: c.href } : {}
            return (
              <Wrapper
                key={c.title}
                {...wrapperProps}
                className="group block rounded-3xl border border-ink-100 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand-100 hover:shadow-card"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                  <c.icon size={17} />
                </span>
                <p className="mt-5 text-[12px] uppercase tracking-[0.18em] text-ink-400">{c.title}</p>
                <p className="mt-1 text-[14px] font-medium leading-relaxed text-ink-900">{c.text}</p>
              </Wrapper>
            )
          })}
        </div>
      </section>

      <section className="container-px pb-24">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col lg:col-span-7">
            <div className="flex-1 overflow-hidden rounded-3xl border border-ink-100 bg-ink-50 shadow-soft">
              {clinicInfo.mapsEmbedUrl ? (
                <iframe
                  title="Advanced GroHair & GloSkin — Location"
                  src={clinicInfo.mapsEmbedUrl}
                  className="h-full min-h-[200px] w-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <a
                  href={clinicInfo.mapsLinkUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-full min-h-[200px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-brand-50 to-rose-50 text-center transition-opacity hover:opacity-90"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-500 text-white shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-ink-900">View on Google Maps</p>
                    <p className="mt-1 max-w-xs text-[13px] text-ink-500">{clinicInfo.addressShort}</p>
                  </div>
                  <span className="mt-1 rounded-full bg-brand-500 px-5 py-2 text-[13px] font-medium text-white shadow">
                    Open Maps
                  </span>
                </a>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between rounded-3xl border border-ink-100 bg-white p-5">
              <div>
                <p className="text-[12px] uppercase tracking-[0.18em] text-ink-400">Follow our journey</p>
                <p className="mt-1 text-[14px] font-medium text-ink-900">Behind-the-scenes, results and stories</p>
              </div>
              <div className="flex items-center gap-2">
                {clinicInfo.socials.map((s) => {
                  const Icon = socialIconMap[s.icon]
                  return (
                    <a
                      key={s.name}
                      href={s.href}
                      aria-label={s.name}
                      target="_blank"
                      rel="noreferrer"
                      className="grid h-10 w-10 place-items-center rounded-full border border-ink-100 bg-white text-ink-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-500 hover:text-white"
                    >
                      {Icon ? <Icon size={15} /> : null}
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="flex flex-col lg:col-span-5">
            <form
              onSubmit={onSubmit}
              className="flex flex-1 flex-col rounded-3xl border border-ink-100 bg-white p-5 shadow-soft lg:p-6"
            >
              <h3 className="text-[20px] font-semibold tracking-tight text-ink-900">Send a message</h3>
              <p className="mt-2 text-[13.5px] text-ink-500">
                For general enquiries or partnerships. For appointments, please use our booking page.
              </p>

              <div className="mt-4 space-y-3">
                {/* Name */}
                <div>
                  <label className="block text-[12px] font-medium uppercase tracking-[0.18em] text-ink-500">Name</label>
                  <div className="relative mt-2">
                    <User size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
                    <input
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={onChange}
                      placeholder="Your name"
                      className="w-full rounded-full border border-ink-100 bg-ink-50/60 py-3.5 pl-11 pr-4 text-[14px] text-ink-900 placeholder:text-ink-400 outline-none transition-all focus:border-brand-200 focus:bg-white focus:ring-4 focus:ring-brand-100"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-[12px] font-medium uppercase tracking-[0.18em] text-ink-500">Phone Number</label>
                  <div className="relative mt-2">
                    <Phone size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
                    <input
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={onChange}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-full border border-ink-100 bg-ink-50/60 py-3.5 pl-11 pr-4 text-[14px] text-ink-900 placeholder:text-ink-400 outline-none transition-all focus:border-brand-200 focus:bg-white focus:ring-4 focus:ring-brand-100"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[12px] font-medium uppercase tracking-[0.18em] text-ink-500">Email</label>
                  <div className="relative mt-2">
                    <Mail size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
                    <input
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={onChange}
                      placeholder="you@example.com"
                      className="w-full rounded-full border border-ink-100 bg-ink-50/60 py-3.5 pl-11 pr-4 text-[14px] text-ink-900 placeholder:text-ink-400 outline-none transition-all focus:border-brand-200 focus:bg-white focus:ring-4 focus:ring-brand-100"
                    />
                  </div>
                </div>

                {/* Custom Treatment Dropdown */}
                <div>
                  <label className="block text-[12px] font-medium uppercase tracking-[0.18em] text-ink-500">
                    Treatment
                  </label>
                  <TreatmentDropdown
                    value={form.treatment}
                    onSelect={onTreatmentSelect}
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[12px] font-medium uppercase tracking-[0.18em] text-ink-500">Message</label>
                  <div className="relative mt-2">
                    <MessageSquare size={16} className="pointer-events-none absolute left-4 top-4 text-ink-400" />
                    <textarea
                      name="message"
                      required
                      rows={3}
                      value={form.message}
                      onChange={onChange}
                      placeholder="How can we help?"
                      className="w-full resize-none rounded-2xl border border-ink-100 bg-ink-50/60 py-3.5 pl-11 pr-4 text-[14px] text-ink-900 placeholder:text-ink-400 outline-none transition-all focus:border-brand-200 focus:bg-white focus:ring-4 focus:ring-brand-100"
                    />
                  </div>
                </div>
              </div>

              {/* Honeypot */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
                aria-hidden="true"
              />

              <button
                type="submit"
                disabled={submitting}
                className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 text-[13px] font-medium text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {submitting ? 'Sending…' : 'Send Message'}
                {!submitting && (
                  <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                )}
              </button>

              {error && (
                <p role="alert" className="mt-4 rounded-2xl border border-brand-200 bg-brand-50 px-4 py-3 text-[13px] text-brand-700">
                  {error}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

function TreatmentDropdown({ value, onSelect }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative mt-2">
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center gap-3 rounded-full border px-4 py-3.5 text-[14px] outline-none transition-all ${
          open
            ? 'border-brand-300 bg-white ring-4 ring-brand-100'
            : 'border-ink-100 bg-ink-50/60 hover:border-brand-200'
        }`}
      >
        <Sparkles size={16} className="shrink-0 text-ink-400" />
        <span className={`flex-1 text-left ${value ? 'text-ink-900' : 'text-ink-400'}`}>
          {value || 'Select a treatment'}
        </span>
        <ChevronDown
          size={15}
          className={`shrink-0 text-ink-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown panel */}
      {open && (
        <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 max-h-72 overflow-y-auto rounded-2xl border border-ink-100 bg-white shadow-card">
          {TREATMENT_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="sticky top-0 bg-ink-50/95 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-400 backdrop-blur">
                {group.label}
              </p>
              {group.items.map((title) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => {
                    onSelect(title)
                    setOpen(false)
                  }}
                  className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13.5px] transition-colors hover:bg-brand-50 hover:text-brand-700 ${
                    value === title ? 'bg-brand-50 font-semibold text-brand-700' : 'text-ink-700'
                  }`}
                >
                  <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    value === title ? 'border-brand-500 bg-brand-500' : 'border-ink-200'
                  }`}>
                    {value === title && <Check size={10} className="text-white" strokeWidth={3} />}
                  </span>
                  {title}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

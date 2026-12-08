import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  User, Phone, Mail, Calendar, Clock,
  Sparkles, MessageSquare, ArrowUpRight,
  CheckCircle2, ShieldCheck, ChevronDown as ChevronDownIcon, Check,
} from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PageMeta from '../components/PageMeta'
import { hairTreatments } from '../data/hairTreatments'
import { skinTreatments } from '../data/skinTreatments'
import { clinicInfo } from '../data/siteData'
import { buildFormPayload, MAIL_ENDPOINT } from '../utils/formPayload'

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM',
]

const today = new Date().toISOString().split('T')[0]

const initialState = {
  name: '',
  phone: '',
  email: '',
  treatment: '',
  date: today,
  time: '10:30 AM',
  message: '',
}

export default function Appointment() {
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const navigate = useNavigate()

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
    if (submitError) setSubmitError('')
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^[+\d][\d\s\-()]{6,}$/.test(form.phone))
      next.phone = 'Please enter a valid phone number.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Please enter a valid email address.'
    if (!form.treatment) next.treatment = 'Select a treatment.'
    if (!form.date) next.date = 'Choose a preferred date.'
    if (!form.time) next.time = 'Choose a preferred time.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    setSubmitError('')
    try {
      const res = await fetch(MAIL_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          buildFormPayload(form, {
            preferredDate: form.date,
            preferredTime: form.time,
            source: 'Appointment Form',
          })
        ),
      })
      const data = await res.json().catch(() => ({}))
      // The API answers 200 even on failure — the body carries the real result.
      if (!res.ok || data.success === false) {
        throw new Error(data.message || data.error || 'Could not send your request')
      }
      navigate('/thank-you', {
        state: { name: form.name, treatment: form.treatment },
      })
    } catch (err) {
      setSubmitError(
        err.message ||
          'Sorry, your request could not be sent. Please try again or call us directly.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageMeta
        title="Book Appointment — Advanced GroHair & GloSkin"
        description="Schedule a private consultation at Advanced GroHair & GloSkin, Namakkal."
      />
      <PageHeader
        center
        breadcrumb="Appointment"
        eyebrow="Book a Consultation"
        title="Reserve a private consultation."
        subtitle="Tell us a little about what you'd like to address and our team will get in touch to confirm your slot."
      />

      <section className="container-px pb-24 lg:pb-32">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left panel */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-ink-100 bg-ink-50/60 p-7 lg:p-8">
              <h3 className="text-[18px] font-semibold tracking-tight text-ink-900">
                What to expect
              </h3>
              <ul className="mt-6 space-y-5">
                {[
                  {
                    icon: ShieldCheck,
                    title: 'Doctor-led consultation',
                    text: 'A qualified specialist assesses your concern and prepares a personalised plan.',
                  },
                  {
                    icon: Clock,
                    title: 'Unhurried session',
                    text: 'A calm, private appointment with the time and space for your questions.',
                  },
                  {
                    icon: CheckCircle2,
                    title: 'Clear pricing',
                    text: 'You will receive a clear, written treatment quote before you commit.',
                  },
                ].map((b) => (
                  <li key={b.title} className="flex gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white text-brand-600 shadow-soft">
                      <b.icon size={16} />
                    </span>
                    <div>
                      <p className="text-[14.5px] font-semibold text-ink-900">{b.title}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink-500">{b.text}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-ink-100 bg-white p-5">
                <p className="text-[12px] uppercase tracking-[0.18em] text-ink-400">
                  Prefer to call?
                </p>
                <a
                  href={`tel:${clinicInfo.phoneTel}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-[16px] font-semibold text-ink-900 hover:text-brand-600"
                >
                  <Phone size={15} className="text-brand-500" />
                  {clinicInfo.phone}
                </a>
                <p className="mt-2 text-[12.5px] text-ink-500">Available during clinic hours</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={onSubmit}
              className="rounded-3xl border border-ink-100 bg-white p-7 shadow-soft lg:p-9"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <Field
                  label="Full Name"
                  icon={User}
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Aanya Sharma"
                  error={errors.name}
                />
                <Field
                  label="Phone Number"
                  icon={Phone}
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={onChange}
                  placeholder="+91 98765 43210"
                  error={errors.phone}
                />
                <div className="sm:col-span-2">
                  <Field
                    label="Email Address"
                    icon={Mail}
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="you@example.com"
                    error={errors.email}
                  />
                </div>

                {/* Treatment grouped dropdown */}
                <div className="sm:col-span-2">
                  <GroupedTreatmentSelect
                    value={form.treatment}
                    onSelect={(title) => {
                      setForm((f) => ({ ...f, treatment: title }))
                      if (errors.treatment) setErrors((prev) => ({ ...prev, treatment: undefined }))
                    }}
                    error={errors.treatment}
                  />
                </div>

                <Field
                  label="Preferred Date"
                  icon={Calendar}
                  name="date"
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={onChange}
                  error={errors.date}
                />

                <TimeSelect
                  value={form.time}
                  onSelect={(slot) => {
                    setForm((f) => ({ ...f, time: slot }))
                    if (errors.time) setErrors((prev) => ({ ...prev, time: undefined }))
                    if (submitError) setSubmitError('')
                  }}
                  error={errors.time}
                />

                <div className="sm:col-span-2">
                  <label className="block text-[12px] font-medium uppercase tracking-[0.18em] text-ink-500">
                    Message{' '}
                    <span className="font-normal normal-case text-ink-400">(optional)</span>
                  </label>
                  <div className="relative mt-2">
                    <MessageSquare
                      size={16}
                      className="pointer-events-none absolute left-4 top-4 text-ink-400"
                    />
                    <textarea
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={onChange}
                      placeholder="Tell us a little about your concern..."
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

              {submitError && (
                <p
                  role="alert"
                  className="mt-6 rounded-2xl border border-brand-200 bg-brand-50 px-4 py-3 text-[13px] text-brand-700"
                >
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-4 text-[14px] font-medium text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto"
              >
                {submitting ? 'Sending…' : 'Confirm Booking'}
                {!submitting && (
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                )}
              </button>

              <p className="mt-5 text-[12.5px] text-ink-400">
                By submitting, you agree to be contacted by our care team to confirm your booking.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

function Field({ label, icon: Icon, error, ...props }) {
  return (
    <div>
      <label className="block text-[12px] font-medium uppercase tracking-[0.18em] text-ink-500">
        {label}
      </label>
      <div className="relative mt-2">
        {Icon && (
          <Icon
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-400"
          />
        )}
        <input
          {...props}
          className={`w-full rounded-full border bg-ink-50/60 py-3.5 pl-11 pr-4 text-[14px] text-ink-900 placeholder:text-ink-400 outline-none transition-all focus:bg-white focus:ring-4 ${
            error
              ? 'border-brand-300 focus:border-brand-400 focus:ring-brand-100'
              : 'border-ink-100 focus:border-brand-200 focus:ring-brand-100'
          }`}
        />
      </div>
      {error && <p className="mt-1.5 text-[12px] text-brand-600">{error}</p>}
    </div>
  )
}

const TIME_GROUPS = [
  { label: 'Morning', items: TIME_SLOTS.filter((t) => t.endsWith('AM')) },
  { label: 'Afternoon & Evening', items: TIME_SLOTS.filter((t) => t.endsWith('PM')) },
]

function TimeSelect({ value, onSelect, error }) {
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
    <div>
      <label className="block text-[12px] font-medium uppercase tracking-[0.18em] text-ink-500">
        Preferred Time
      </label>
      <div ref={ref} className="relative mt-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className={`flex w-full items-center gap-3 rounded-full border px-4 py-3.5 text-[14px] outline-none transition-all ${
            open
              ? 'border-brand-300 bg-white ring-4 ring-brand-100'
              : error
              ? 'border-brand-300 bg-ink-50/60'
              : 'border-ink-100 bg-ink-50/60 hover:border-brand-200'
          }`}
        >
          <Clock size={16} className="shrink-0 text-ink-400" />
          <span className={`flex-1 text-left ${value ? 'text-ink-900' : 'text-ink-400'}`}>
            {value || 'Select a time'}
          </span>
          <ChevronDownIcon
            size={15}
            className={`shrink-0 text-ink-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </button>

        {open && (
          <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 max-h-64 overflow-y-auto rounded-2xl border border-ink-100 bg-white shadow-card">
            {TIME_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="sticky top-0 bg-ink-50/95 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-400 backdrop-blur">
                  {group.label}
                </p>
                {group.items.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => { onSelect(slot); setOpen(false) }}
                    className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13.5px] transition-colors hover:bg-brand-50 hover:text-brand-700 ${
                      value === slot ? 'bg-brand-50 font-semibold text-brand-700' : 'text-ink-700'
                    }`}
                  >
                    <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      value === slot ? 'border-brand-500 bg-brand-500' : 'border-ink-200'
                    }`}>
                      {value === slot && <Check size={10} className="text-white" strokeWidth={3} />}
                    </span>
                    {slot}
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
      {error && <p className="mt-1.5 text-[12px] text-brand-600">{error}</p>}
    </div>
  )
}

const TREATMENT_GROUPS = [
  { label: 'Hair Treatments', items: hairTreatments.map((t) => t.title) },
  { label: 'Skin Treatments', items: skinTreatments.map((t) => t.title) },
]

function GroupedTreatmentSelect({ value, onSelect, error }) {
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
    <div>
      <label className="block text-[12px] font-medium uppercase tracking-[0.18em] text-ink-500">
        Treatment
      </label>
      <div ref={ref} className="relative mt-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className={`flex w-full items-center gap-3 rounded-full border px-4 py-3.5 text-[14px] outline-none transition-all ${
            open
              ? 'border-brand-300 bg-white ring-4 ring-brand-100'
              : error
              ? 'border-brand-300 bg-ink-50/60'
              : 'border-ink-100 bg-ink-50/60 hover:border-brand-200'
          }`}
        >
          <Sparkles size={16} className="shrink-0 text-ink-400" />
          <span className={`flex-1 text-left ${value ? 'text-ink-900' : 'text-ink-400'}`}>
            {value || 'Select a treatment'}
          </span>
          <ChevronDownIcon
            size={15}
            className={`shrink-0 text-ink-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </button>

        {open && (
          <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 max-h-64 overflow-y-auto rounded-2xl border border-ink-100 bg-white shadow-card">
            {TREATMENT_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="sticky top-0 bg-ink-50/95 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-400 backdrop-blur">
                  {group.label}
                </p>
                {group.items.map((title) => (
                  <button
                    key={title}
                    type="button"
                    onClick={() => { onSelect(title); setOpen(false) }}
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
      {error && <p className="mt-1.5 text-[12px] text-brand-600">{error}</p>}
    </div>
  )
}

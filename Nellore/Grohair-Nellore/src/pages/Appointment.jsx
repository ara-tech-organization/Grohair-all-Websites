import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  User,
  Phone,
  Mail,
  Calendar,
  Sparkles,
  MessageSquare,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PageMeta from '../components/PageMeta'
import { treatments } from '../data/treatments'
import { clinicInfo } from '../data/siteData'

const initialState = {
  name: '',
  phone: '',
  email: '',
  treatment: '',
  date: '',
  time: '',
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
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
    if (submitError) setSubmitError('')
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^[+\d][\d\s\-()]{6,}$/.test(form.phone))
      next.phone = 'Please enter a valid phone number.'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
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
      const res = await fetch('/api/email.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website: '', source: 'Website Form' }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not send your request')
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

  const today = new Date().toISOString().split('T')[0]

  return (
    <>
      <PageMeta
        title="Book Appointment — Advanced GroHair & GloSkin"
        description="Schedule a private consultation at Advanced GroHair & GloSkin, Nellore."
      />
      <PageHeader
        breadcrumb="Appointment"
        eyebrow="Book a Consultation"
        title="Reserve a private consultation."
        subtitle="Tell us a little about what you'd like to address and our team will get in touch to confirm your slot."
      />

      <section className="container-px pb-24 lg:pb-32">
        <div className="grid gap-10 lg:grid-cols-12">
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
                      <p className="text-[14.5px] font-semibold text-ink-900">
                        {b.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink-500">
                        {b.text}
                      </p>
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
                <p className="mt-2 text-[12.5px] text-ink-500">
                  Available during clinic hours
                </p>
              </div>
            </div>
          </div>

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
                <Field
                  label={
                    <>
                      Email Address{' '}
                      <span className="font-normal normal-case text-ink-400">(optional)</span>
                    </>
                  }
                  icon={Mail}
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="you@example.com"
                  error={errors.email}
                />
                <Field
                  label="Preferred Time"
                  icon={Clock}
                  name="time"
                  type="time"
                  value={form.time}
                  onChange={onChange}
                  error={errors.time}
                />
                <SelectField
                  label="Treatment"
                  icon={Sparkles}
                  name="treatment"
                  value={form.treatment}
                  onChange={onChange}
                  error={errors.treatment}
                  options={treatments.map((t) => t.title)}
                />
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

                <div className="sm:col-span-2">
                  <label className="block text-[12px] font-medium uppercase tracking-[0.18em] text-ink-500">
                    Message <span className="font-normal normal-case text-ink-400">(optional)</span>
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

              {/* Honeypot — bots fill it, humans never see it. */}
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

function SelectField({ label, icon: Icon, options, error, ...props }) {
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
        <select
          {...props}
          className={`w-full appearance-none rounded-full border bg-ink-50/60 py-3.5 pl-11 pr-10 text-[14px] text-ink-900 outline-none transition-all focus:bg-white focus:ring-4 ${
            error
              ? 'border-brand-300 focus:border-brand-400 focus:ring-brand-100'
              : 'border-ink-100 focus:border-brand-200 focus:ring-brand-100'
          }`}
        >
          <option value="">Select a treatment</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-400">
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      {error && <p className="mt-1.5 text-[12px] text-brand-600">{error}</p>}
    </div>
  )
}

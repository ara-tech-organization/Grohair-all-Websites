import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  User,
  MessageSquare,
  Calendar,
  Sparkles,
  Instagram,
  Facebook,
} from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PageMeta from '../components/PageMeta'
import { clinicInfo } from '../data/siteData'
import { treatments } from '../data/treatments'

const socialIconMap = { Instagram, Facebook }

const initialState = {
  name: '',
  phone: '',
  email: '',
  treatment: '',
  date: '',
  time: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
    if (error) setError('')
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
    setError('')
    try {
      const res = await fetch('/api/email.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website: '', source: 'Website Contact Form' }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not send your message')
      }
      navigate('/thank-you', {
        state: { name: form.name, treatment: form.treatment },
      })
    } catch (err) {
      setError(
        err.message ||
          'Sorry, your message could not be sent. Please try again or call us directly.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <>
      <PageMeta
        title="Contact — Advanced GroHair & GloSkin"
        description="Reach out to Advanced GroHair & GloSkin — visit, call, write or follow our journey."
      />
      <PageHeader
        breadcrumb="Contact"
        eyebrow="Get in Touch"
        title="We're here when you're ready."
        subtitle="Visit us, write to us, or reserve a private consultation. Our team will get back to you as soon as we can."
      />

      <section className="container-px pb-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: MapPin,
              title: 'Visit',
              text: clinicInfo.address,
            },
            {
              icon: Phone,
              title: 'Call',
              text: clinicInfo.phone,
              href: `tel:${clinicInfo.phoneTel}`,
            },
            {
              icon: Mail,
              title: 'Email',
              text: clinicInfo.email,
              href: `mailto:${clinicInfo.email}`,
            },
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
                <p className="mt-5 text-[12px] uppercase tracking-[0.18em] text-ink-400">
                  {c.title}
                </p>
                <p className="mt-1 text-[14px] font-medium leading-relaxed text-ink-900">
                  {c.text}
                </p>
              </Wrapper>
            )
          })}
        </div>
      </section>

      <section className="container-px pb-24">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-ink-100 bg-ink-50 shadow-soft">
              <iframe
                title="Advanced GroHair & GloSkin — Location"
                src={clinicInfo.mapsEmbedUrl}
                className="h-[460px] w-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-6 flex items-center justify-between rounded-3xl border border-ink-100 bg-white p-5">
              <div>
                <p className="text-[12px] uppercase tracking-[0.18em] text-ink-400">
                  Follow our journey
                </p>
                <p className="mt-1 text-[14px] font-medium text-ink-900">
                  Behind-the-scenes, results and stories
                </p>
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

          <div className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-ink-100 bg-white p-7 shadow-soft lg:p-8"
            >
              <h3 className="text-[20px] font-semibold tracking-tight text-ink-900">
                Send a message
              </h3>
              <p className="mt-2 text-[13.5px] text-ink-500">
                For general enquiries, partnerships, or to request a consultation.
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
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
                      placeholder="How can we help?"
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

              <button
                type="submit"
                disabled={submitting}
                className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 text-[13px] font-medium text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {submitting ? 'Sending…' : 'Send Message'}
                {!submitting && (
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                )}
              </button>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-2xl border border-brand-200 bg-brand-50 px-4 py-3 text-[13px] text-brand-700"
                >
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

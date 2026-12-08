import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  BadgeCheck,
  Droplet,
  Dna,
  Scissors,
  FlaskConical,
  TestTube,
  Zap,
  Sparkles,
  Atom,
  UserCheck,
  ClipboardList,
  Clock,
  ShieldCheck,
  CalendarCheck,
} from 'lucide-react'
import PageMeta from '../components/PageMeta'
import { hairTreatments } from '../data/hairTreatments'

const iconMap = {
  Droplet, Dna, Scissors, FlaskConical, TestTube,
  Zap, Sparkles, Atom, UserCheck,
}

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function HairTreatmentDetail() {
  const { slug } = useParams()
  const treatment = hairTreatments.find((t) => t.slug === slug)

  if (!treatment) return <Navigate to="/Services" replace />

  const TreatmentIcon = iconMap[treatment.icon] || Sparkles

  return (
    <>
      <PageMeta
        title={`${treatment.title} — Advanced GroHair & GloSkin`}
        description={treatment.cardShort}
      />

      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 right-0 h-[32rem] w-[32rem] rounded-full bg-brand-500/8 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-96 rounded-full bg-rose-100/40 blur-3xl" />
        </div>

        <div className="container-px relative pb-16 pt-12 lg:pb-20 lg:pt-16">
          {/* Breadcrumb */}
          <nav className="mb-10 flex items-center gap-1.5 text-[12px] uppercase tracking-[0.2em] text-ink-400">
            <Link to="/" className="transition-colors hover:text-ink-900">Home</Link>
            <ChevronRight size={12} />
            <Link to="/Services" className="transition-colors hover:text-ink-900">Services</Link>
            <ChevronRight size={12} />
            <span className="text-brand-500">{treatment.title}</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
            {/* Left: content */}
            <div>
              <motion.span
                {...fade(0)}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.18em] text-brand-600"
              >
                <TreatmentIcon size={13} />
                Hair Treatment
              </motion.span>

              <motion.h1
                {...fade(0.06)}
                className="text-[36px] font-bold leading-[1.07] tracking-tight text-ink-900 sm:text-[50px] lg:text-[58px]"
              >
                {treatment.title}
              </motion.h1>

              <motion.p {...fade(0.12)} className="mt-3 text-[19px] font-semibold text-brand-500">
                {treatment.subtitle}
              </motion.p>

              <motion.p {...fade(0.17)} className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-ink-500">
                {treatment.cardShort}
              </motion.p>

              <motion.div {...fade(0.22)} className="mt-8 flex flex-wrap gap-3">
                <Link to="/appointment" className="btn-primary group">
                  Book Consultation
                  <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link to="/Services" className="btn-ghost">All Treatments</Link>
              </motion.div>

              {/* Quick stats */}
              <motion.div {...fade(0.28)} className="mt-10 flex flex-wrap gap-5 border-t border-ink-100 pt-8">
                {[
                  { icon: ClipboardList, label: 'Personalised Plan' },
                  { icon: Clock, label: '45 – 60 Min Session' },
                  { icon: ShieldCheck, label: 'No Downtime' },
                  { icon: CalendarCheck, label: 'Doctor Supervised' },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-2 text-[13px] text-ink-500">
                    <s.icon size={15} className="text-brand-500" />
                    {s.label}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: image or icon visual */}
            <motion.div
              {...fade(0.08)}
              className="hidden lg:block h-[340px] w-[340px] shrink-0 overflow-hidden rounded-3xl border border-brand-100 shadow-card"
            >
              {treatment.image ? (
                <img
                  src={treatment.image}
                  alt={treatment.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-50 to-rose-50">
                  <TreatmentIcon size={72} className="text-brand-500" strokeWidth={1.1} />
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Introduction ─────────────────────────────────── */}
      <section className="bg-ink-50/50 py-16 lg:py-20">
        <div className="container-px">
          <div className="mx-auto max-w-4xl">
            <motion.div {...fade(0)} className="flex gap-8 rounded-3xl border border-brand-100 bg-white p-8 shadow-sm lg:p-10">
              <div className="hidden shrink-0 lg:block">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500">
                  <TreatmentIcon size={22} className="text-white" />
                </span>
              </div>
              <div>
                <span className="chip mb-4 inline-flex">About This Treatment</span>
                <p className="text-[16.5px] leading-[1.9] text-ink-600">{treatment.intro}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────── */}
      <section className="py-16 lg:py-20">
        <div className="container-px">
          <div className="mx-auto max-w-4xl">
            <motion.div {...fade(0)} className="mb-10">
              <span className="chip mb-4 inline-flex">The Process</span>
              <h2 className="text-[28px] font-bold tracking-tight text-ink-900 sm:text-[34px]">
                {treatment.process.heading}
              </h2>
            </motion.div>

            <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
              <motion.p {...fade(0.06)} className="text-[16px] leading-[1.9] text-ink-600">
                {treatment.process.body}
              </motion.p>

              <motion.div {...fade(0.1)} className="flex flex-col gap-3">
                {[
                  { icon: ClipboardList, label: 'Initial Consultation' },
                  { icon: ShieldCheck, label: 'Professional Supervision' },
                  { icon: Clock, label: 'Quick & Comfortable' },
                  { icon: CalendarCheck, label: 'Minimal Downtime' },
                ].map((step, i) => (
                  <div key={step.label} className="flex items-center gap-3 rounded-2xl border border-ink-100 bg-ink-50/60 px-4 py-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-[12px] font-bold text-white">
                      {i + 1}
                    </span>
                    <div className="flex items-center gap-2 text-[13.5px] font-medium text-ink-700">
                      <step.icon size={14} className="text-brand-500" />
                      {step.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why (conditional) ────────────────────────────── */}
      {treatment.why && (
        <section className="bg-gradient-to-r from-brand-50 to-rose-50 py-16 lg:py-20">
          <div className="container-px">
            <div className="mx-auto max-w-3xl text-center">
              <motion.div {...fade(0)}>
                <h2 className="text-[28px] font-bold tracking-tight text-ink-900 sm:text-[34px]">
                  {treatment.why.heading}
                </h2>
                <p className="mx-auto mt-5 text-[16px] leading-relaxed text-ink-600">
                  {treatment.why.body}
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* ── Benefits ─────────────────────────────────────── */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-px">
          <motion.div {...fade(0)} className="mb-10 text-center">
            <span className="chip mb-4 inline-flex">Benefits</span>
            <h2 className="text-[28px] font-bold tracking-tight text-ink-900 sm:text-[34px]">
              What You Can Expect
            </h2>
          </motion.div>

          <div className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2">
            {treatment.benefits.map((benefit, i) => (
              <motion.div
                key={benefit}
                {...fade(i * 0.04)}
                className="flex items-center gap-4 rounded-2xl border border-brand-100 bg-brand-50/40 px-5 py-4 transition-all hover:border-brand-300 hover:bg-white hover:shadow-sm"
              >
                <CheckCircle2 size={18} className="shrink-0 text-brand-500" />
                <p className="text-[14.5px] font-medium text-ink-800">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────── */}
      <section className="bg-ink-50/50 py-16 lg:py-20">
        <div className="container-px">
          <div className="mx-auto max-w-4xl">
            <motion.div {...fade(0)} className="mb-10">
              <span className="chip mb-4 inline-flex">Why AdGro Clinic</span>
              <h2 className="text-[28px] font-bold tracking-tight text-ink-900 sm:text-[34px]">
                {treatment.whyUs.heading}
              </h2>
              <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-ink-500">
                {treatment.whyUs.body}
              </p>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {treatment.whyUs.points.map((point, i) => (
                <motion.div
                  key={point}
                  {...fade(i * 0.05)}
                  className="flex items-start gap-3 rounded-2xl border border-ink-100 bg-white p-5 shadow-sm transition-all hover:border-brand-200 hover:shadow-card"
                >
                  <BadgeCheck size={20} className="mt-0.5 shrink-0 text-brand-500" />
                  <p className="text-[14px] font-semibold leading-relaxed text-ink-800">{point}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="container-px">
          <motion.div
            {...fade(0)}
            className="relative overflow-hidden rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-rose-50 px-8 py-14 lg:px-16"
          >
            <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 rounded-full bg-rose-200/30 blur-3xl" />

            <div className="relative flex flex-col items-center text-center">
              <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500 shadow-lg">
                <TreatmentIcon size={30} className="text-white" strokeWidth={1.5} />
              </span>

              <h2 className="text-[28px] font-bold tracking-tight text-ink-900 sm:text-[36px]">
                {treatment.cta.heading}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-ink-500">
                {treatment.cta.body}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/appointment"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-3.5 text-[14px] font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-xl"
                >
                  {treatment.cta.btn}
                  <ArrowUpRight size={15} />
                </Link>
                <Link
                  to="/Contact"
                  className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-8 py-3.5 text-[14px] font-semibold text-ink-700 shadow-sm transition-all hover:border-brand-300 hover:text-brand-600"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

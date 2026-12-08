import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, ArrowLeft, Phone, Mail } from 'lucide-react'
import PageMeta from '../components/PageMeta'
import { clinicInfo } from '../data/siteData'

export default function ThankYou() {
  const { state } = useLocation()
  const name = state?.name
  const treatment = state?.treatment

  return (
    <>
      <PageMeta
        title="Thank You — Advanced GroHair & GloSkin"
        description="Your appointment request has been received."
      />

      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-brand-500/15 blur-3xl" />
          <div className="absolute -bottom-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-rose-100/60 blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="container-px relative max-w-2xl text-center"
        >
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
              type: 'spring',
              stiffness: 140,
              damping: 14,
            }}
            className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-500 text-white shadow-glow"
          >
            <Check size={32} strokeWidth={2.4} />
          </motion.div>

          <span className="chip mt-8 inline-flex">Booking Received</span>

          <h1 className="heading-display mt-6 text-[40px] leading-[1.05] sm:text-[52px]">
            Thank you{name ? `, ${name.split(' ')[0]}` : ''}.
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-[15.5px] leading-relaxed text-ink-500">
            Your appointment request{treatment ? ` for ${treatment}` : ''} has been received.
            Our care team will reach out to confirm your slot as soon as we can.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 text-[13px] font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-500 hover:shadow-glow"
            >
              <ArrowLeft size={15} />
              Back to Home
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-6 py-3.5 text-[13px] font-medium text-ink-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink-900 hover:shadow-soft"
            >
              Explore Treatments
            </Link>
          </div>

          <div className="mx-auto mt-12 grid max-w-md gap-3 rounded-3xl border border-ink-100 bg-white/70 p-5 text-left backdrop-blur-xl sm:grid-cols-2">
            <a
              href={`tel:${clinicInfo.phoneTel}`}
              className="flex items-center gap-3 rounded-2xl px-3 py-2 transition-colors hover:bg-ink-50"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Phone size={14} />
              </span>
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-ink-400">
                  Call us
                </p>
                <p className="text-[12.5px] font-medium text-ink-900">
                  {clinicInfo.phone}
                </p>
              </div>
            </a>
            <a
              href={`mailto:${clinicInfo.email}`}
              className="flex items-center gap-3 rounded-2xl px-3 py-2 transition-colors hover:bg-ink-50"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Mail size={14} />
              </span>
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-ink-400">
                  Email
                </p>
                <p className="text-[12.5px] font-medium text-ink-900">
                  {clinicInfo.email}
                </p>
              </div>
            </a>
          </div>
        </motion.div>
      </section>
    </>
  )
}

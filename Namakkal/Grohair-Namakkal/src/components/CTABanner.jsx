import { Link } from 'react-router-dom'
import { ArrowUpRight, Phone } from 'lucide-react'
import { clinicInfo } from '../data/siteData'

export default function CTABanner() {
  return (
    <section className="container-px py-20 lg:py-24">
      <div className="relative overflow-hidden rounded-[36px] bg-ink-900 px-8 py-14 text-white sm:px-14 lg:px-20 lg:py-20">
        <div className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-10 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.06),transparent_60%)]" />

        <div className="relative grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/70">
              Begin Your Journey
            </span>
            <h2 className="heading-display mt-6 text-[34px] leading-[1.05] text-white sm:text-[44px] lg:text-[54px]">
              Ready to feel beautifully{' '}
              <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
                yourself
              </span>{' '}
              again?
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/65">
              Book a private consultation and we'll put together a personalised
              plan around your skin, your hair and your goals.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <Link
              to="/appointment"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-4 text-[14px] font-medium text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-400 lg:w-auto"
            >
              Book Appointment
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <a
              href={`tel:${clinicInfo.phoneTel}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-[14px] font-medium text-white/85 backdrop-blur transition-all duration-300 hover:border-white/30 hover:text-white lg:w-auto"
            >
              <Phone size={15} /> {clinicInfo.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

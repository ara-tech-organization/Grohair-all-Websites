import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles, Stethoscope, ShieldCheck, Lock } from 'lucide-react'
import { heroLocalImage } from '../data/treatments'

const heroImage =
  heroLocalImage ||
  'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1800&q=85'

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      {/* Desktop / tablet: full-bleed image with a left-to-right white fade.
          Hidden on small screens to avoid the overlay/whitespace conflict. */}
      <div className="pointer-events-none absolute inset-0 -z-10 hidden sm:block">
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-white/0" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/85 via-white/0 to-white/0" />
        <div className="absolute -left-40 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand-500/15 blur-3xl" />
        <div className="absolute -right-32 top-40 h-[24rem] w-[24rem] rounded-full bg-rose-200/40 blur-3xl" />
      </div>

      {/* Mobile: subtle on-brand background only. The hero image lives below
          the content as its own block, never overlapping the headline. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60%] sm:hidden">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-500/15 blur-3xl" />
        <div className="absolute -right-20 top-10 h-60 w-60 rounded-full bg-rose-200/50 blur-3xl" />
      </div>

      <div className="container-px relative flex flex-col gap-10 pb-16 pt-12 sm:min-h-[82vh] sm:flex-row sm:items-center sm:gap-0 sm:pb-24 sm:pt-16 lg:min-h-[90vh] lg:pb-32 lg:pt-20">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="chip"
          >
            <Sparkles size={13} /> Advanced GroHair &amp; GloSkin · Nellore
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="heading-display mt-6 text-[36px] leading-[1.05] sm:text-[56px] sm:leading-[1.02] lg:text-[72px]"
          >
            Refined care for{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-brand-500 via-brand-600 to-brand-500 bg-clip-text text-transparent">
                radiant skin
              </span>
              <span className="absolute -bottom-2 left-0 h-[6px] w-full rounded-full bg-brand-100" />
            </span>{' '}
            &amp; fuller hair.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-ink-600 sm:text-[16px]"
          >
            Advanced GroHair &amp; GloSkin — where qualified specialists, modern
            technology and a deeply personal approach come together for considered care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4"
          >
            <Link to="/appointment" className="btn-primary group">
              Book Appointment
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <Link to="/services" className="btn-ghost">
              Explore Treatments
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-2 sm:mt-12 sm:gap-3"
          >
            {[
              { icon: Stethoscope, label: 'Doctor-led care' },
              { icon: ShieldCheck, label: 'Modern technology' },
              { icon: Lock, label: 'Private & considerate' },
            ].map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 rounded-full border border-ink-100 bg-white/85 px-3.5 py-2 text-[12px] font-medium text-ink-700 backdrop-blur sm:px-4 sm:text-[12.5px]"
              >
                <item.icon size={14} className="text-brand-500" />
                {item.label}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Mobile-only hero image as its own clean block under the content. */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mx-5 mt-2 overflow-hidden rounded-t-[36px] shadow-soft sm:hidden"
        >
          <img
            src={heroImage}
            alt="Premium hair and skin clinic"
            className="aspect-[5/4] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/30 via-transparent to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}

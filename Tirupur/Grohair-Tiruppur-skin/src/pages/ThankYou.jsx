import { motion } from 'framer-motion'
import { CheckCircle2, Phone, MessageCircle, Home } from 'lucide-react'
import { business, waLink } from '../data/clinic'
import logo from '../assets/Logo.png'

export default function ThankYou() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-mist px-4 py-16 text-center sm:px-6">
      <a href={import.meta.env.BASE_URL} className="mb-8 flex items-center">
        <img
          src={logo}
          alt={`${business.parentBrand} logo`}
          className="h-11 w-auto object-contain sm:h-12"
        />
      </a>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-md rounded-[1.75rem] border border-black/5 bg-white p-8 shadow-soft sm:p-10"
      >
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="size-9" strokeWidth={2} />
        </span>

        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
          Thank you — we've got your request
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">
          Our {business.city} team will reach out shortly to confirm your slot. Need us sooner?
          Call or WhatsApp us directly.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={`tel:${business.phoneTel}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-brand-600 px-5 text-sm font-semibold text-brand-600 transition-colors hover:bg-brand-50"
          >
            <Phone className="size-4" strokeWidth={2.25} />
            Call Now
          </a>
          <a
            href={waLink('Hi, I just submitted a consultation request on your website.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-600 px-5 text-sm font-semibold text-white shadow-lift transition-colors hover:bg-brand-700"
          >
            <MessageCircle className="size-4" strokeWidth={2.25} />
            WhatsApp
          </a>
        </div>

        <a
          href={import.meta.env.BASE_URL}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink/70 transition-colors hover:text-brand-600"
        >
          <Home className="size-4" strokeWidth={2.25} />
          Back to home
        </a>
      </motion.div>
    </main>
  )
}

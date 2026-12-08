import { motion } from 'framer-motion'
import { Phone, MessageCircle, CalendarCheck } from 'lucide-react'
import Button from './ui/Button'
import { business, waLink, scrollToSection, sectionPath } from '../data/clinic'

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-800 to-brand-900 py-16 sm:py-20">
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-black/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto max-w-3xl px-4 text-center sm:px-6"
      >
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Ready for clearer, healthier skin?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-white/80">
          Book a consultation with our {business.city} skin specialists today — by call,
          WhatsApp, or the form above.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href={sectionPath('book')} onClick={scrollToSection('book')} icon={CalendarCheck} variant="onBrandSolid" size="lg">
            Book Consultation
          </Button>
          <Button href={`tel:${business.phoneTel}`} icon={Phone} variant="onBrandOutline" size="lg">
            Call Now
          </Button>
          <Button
            href={waLink('Hi, I would like to book a skin consultation.')}
            target="_blank"
            rel="noopener noreferrer"
            icon={MessageCircle}
            variant="onBrandOutline"
            size="lg"
          >
            WhatsApp
          </Button>
        </div>
      </motion.div>
    </section>
  )
}

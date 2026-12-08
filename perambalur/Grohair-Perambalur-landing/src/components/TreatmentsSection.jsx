import { motion } from 'framer-motion'
import { ArrowRight, Phone, MessageCircle } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Button from './ui/Button'
import images from '../data/images'
import { treatments, moreTreatments, waLink, business, scrollToSection, sectionPath } from '../data/clinic'

const { phoneTel } = business

function TreatmentCard({ t, i }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: (i % 3) * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift"
    >
      <div className="relative overflow-hidden">
        <img
          src={images[t.image]}
          alt={`${t.name} at Advanced GloSkin Perambalur`}
          loading="lazy"
          width="600"
          height="440"
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-ink">{t.name}</h3>
        <p className="mt-1 text-[13px] font-medium text-brand-600">{t.concern}</p>
        <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">{t.how}</p>
        <p className="mt-2 text-[12.5px] italic leading-snug text-muted/80">{t.suitability}</p>

        <a
          href={sectionPath('book')}
          onClick={scrollToSection('book')}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-all group-hover:gap-2.5"
        >
          Book a consultation
          <ArrowRight className="size-4" strokeWidth={2.5} />
        </a>
      </div>
    </motion.article>
  )
}

export default function TreatmentsSection() {
  return (
    <section id="treatments" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skin Treatments"
          title="Skin concerns we treat in Perambalur"
          description="Every treatment starts with an in-person assessment — suitability, sessions and pricing are always confirmed at consultation, never assumed."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t, i) => (
            <TreatmentCard key={t.slug} t={t} i={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mt-10 rounded-2xl border border-dashed border-brand-200 bg-brand-50/50 p-6"
        >
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
            Also available at this clinic
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {moreTreatments.map((t) => (
              <span
                key={t.slug}
                className="rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink/80 transition-colors hover:border-brand-400 hover:text-brand-700"
              >
                {t.name}
              </span>
            ))}
          </div>
          <p className="mt-4 flex flex-wrap items-center gap-x-1.5 text-[13.5px] text-muted">
            Ask us if a specific treatment is right for your skin —
            <a
              href={waLink('Hi, I want to ask about a specific skin treatment.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline"
            >
              <MessageCircle className="size-3.5" strokeWidth={2.5} /> WhatsApp us
            </a>
            or
            <a
              href={`tel:${phoneTel}`}
              className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline"
            >
              <Phone className="size-3.5" strokeWidth={2.5} /> call us
            </a>
          </p>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <Button href={sectionPath('book')} onClick={scrollToSection('book')} variant="outline" size="md">
            Book Consultation
          </Button>
        </div>
      </div>
    </section>
  )
}

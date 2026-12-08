import { motion } from 'framer-motion'
import { MapPin, Navigation, Phone, MessageCircle, Clock3, Mail } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import { business, waLink } from '../data/clinic'

export default function LocationSection() {
  return (
    <section id="location" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Location"
          title={`Find us in ${business.city}`}
          description="Weavers Colony, just off Marudhachalapuram Main Road."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-2xl border border-black/5 shadow-soft"
          >
            <iframe
              title={`${business.brand} ${business.city} — Google Map`}
              src={business.mapsEmbedSrc}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 360 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col justify-between gap-6 rounded-2xl border border-black/5 bg-mist p-6 sm:p-8"
          >
            <div className="space-y-5">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand-600" strokeWidth={2.25} />
                <p className="text-[15px] leading-relaxed text-ink/85">{business.address.full}</p>
              </div>
              <div className="flex gap-3">
                <Clock3 className="mt-0.5 size-5 shrink-0 text-brand-600" strokeWidth={2.25} />
                <div className="space-y-0.5">
                  {business.hours.map((h) => (
                    <p key={h.day} className="text-[14px] text-ink/85">
                      <span className="font-medium">{h.day}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-brand-600" strokeWidth={2.25} />
                <a href={`tel:${business.phoneTel}`} className="text-[15px] font-medium text-ink/85 hover:text-brand-600">
                  {business.phoneDisplay}
                </a>
              </div>
              <div className="flex gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-brand-600" strokeWidth={2.25} />
                <a href={`mailto:${business.email}`} className="text-[15px] font-medium text-ink/85 hover:text-brand-600">
                  {business.email}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <a
                href={business.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-brand-600 px-4 text-sm font-semibold text-brand-600 transition-colors hover:bg-brand-50"
              >
                <Navigation className="size-4" strokeWidth={2.25} /> Directions
              </a>
              <a
                href={`tel:${business.phoneTel}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-white hover:bg-black"
              >
                <Phone className="size-4" strokeWidth={2.25} /> Call Now
              </a>
              <a
                href={waLink('Hi, I would like to book a skin consultation.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-600 px-4 text-sm font-semibold text-white shadow-lift hover:bg-brand-700"
              >
                <MessageCircle className="size-4" strokeWidth={2.25} /> WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

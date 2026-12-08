import { motion } from 'framer-motion'
import { Building2, MapPinned, Sparkle } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import images from '../data/images'
import { business } from '../data/clinic'

const gallery = ['hydrafacial', 'rf-facials', 'skin-peels']

export default function ClinicSection() {
  return (
    <section id="clinic" className="bg-mist py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Clinic"
          title={`Skin Clinic in ${business.city}`}
          description="A calm, modern, sterile space in Thuraimangalam — built for dermatology consultations and in-clinic procedures alike."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="grid grid-cols-2 gap-3">
            {gallery.map((slug, i) => (
              <motion.div
                key={slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.06, ease: 'easeOut' }}
                className={`group overflow-hidden rounded-2xl shadow-soft ${i === 0 ? 'col-span-2' : ''}`}
              >
                <img
                  src={images[slug]}
                  alt="Treatment in progress at Advanced GloSkin Perambalur"
                  loading="lazy"
                  width="900"
                  height="700"
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    i === 0 ? 'aspect-[16/9]' : 'aspect-square'
                  }`}
                />
              </motion.div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-2.5 text-brand-600">
                <Building2 className="size-5" strokeWidth={2.25} />
                <p className="text-sm font-semibold uppercase tracking-wide">What to expect</p>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                A warm reception, a short wait, then a one-on-one consultation where your
                specialist examines your skin, talks through what they see, and walks you
                through a treatment plan before anything is started.
              </p>
            </div>

            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-2.5 text-brand-600">
                <Sparkle className="size-5" strokeWidth={2.25} />
                <p className="text-sm font-semibold uppercase tracking-wide">In the clinic</p>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Dedicated consultation rooms and procedure rooms equipped for facials, peels,
                laser and injectable treatments — all part of Advanced GroHair & GloSkin's
                {' '}{business.city} branch.
              </p>
            </div>

            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-2.5 text-brand-600">
                <MapPinned className="size-5" strokeWidth={2.25} />
                <p className="text-sm font-semibold uppercase tracking-wide">Easy to find</p>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {business.areasServed} We're on the first floor above {business.landmarks[1]}, on {business.landmarks[0]}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

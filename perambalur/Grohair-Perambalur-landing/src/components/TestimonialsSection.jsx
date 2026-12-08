import { motion } from 'framer-motion'
import { Quote, CalendarCheck } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Button from './ui/Button'
import { testimonials, business, scrollToSection, sectionPath } from '../data/clinic'
import { InstagramIcon, FacebookIcon } from './icons/SocialIcons'

export default function TestimonialsSection() {
  return (
    <section id="reviews" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Patient Reviews"
          title="What our clients say"
          description="Genuine words from real GloSkin clients."
        />

        <div className="mt-10 grid items-stretch gap-6 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              whileHover={{ y: -4 }}
              className="flex h-full flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift sm:p-7"
            >
              <Quote className="size-7 text-brand-200" strokeWidth={2} fill="currentColor" />
              <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-ink/85">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-brand-50 text-sm font-semibold text-brand-700">
                  {t.name.charAt(0)}
                </span>
                <div className="leading-tight">
                  <p className="font-semibold text-ink">{t.name}</p>
                  <p className="text-[13px] text-muted">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl bg-brand-50/60 p-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-semibold text-ink">See more reviews from real clients</p>
            <p className="mt-1 text-[13.5px] text-muted">Follow us for real results and clinic updates.</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={business.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex size-11 items-center justify-center rounded-full border-2 border-brand-200 text-brand-600 transition-colors hover:bg-brand-600 hover:text-white"
              aria-label="Instagram"
            >
              <InstagramIcon className="size-5" strokeWidth={2} />
            </a>
            <a
              href={business.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex size-11 items-center justify-center rounded-full border-2 border-brand-200 text-brand-600 transition-colors hover:bg-brand-600 hover:text-white"
              aria-label="Facebook"
            >
              <FacebookIcon className="size-5" strokeWidth={2} />
            </a>
            <Button href={sectionPath('book')} onClick={scrollToSection('book')} icon={CalendarCheck} variant="primary" size="md">
              Book Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

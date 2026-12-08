import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Stethoscope, GraduationCap, ClipboardList, CalendarCheck, Phone, Users2, ShieldCheck, Tag } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Button from './ui/Button'
import { business, stats, skinConcernOptions, scrollToSection, sectionPath } from '../data/clinic'

const points = [
  {
    icon: GraduationCap,
    title: 'Certified specialists',
    text: 'Dermatologists and cosmetic specialists, part of a wider team across Advanced GroHair & GloSkin.',
  },
  {
    icon: ClipboardList,
    title: 'Assessment-first approach',
    text: 'Every plan starts with a one-on-one skin assessment — nothing is prescribed before your skin is actually examined.',
  },
  {
    icon: Stethoscope,
    title: 'Concern-matched specialist',
    text: 'Your consultation is booked with a specialist experienced in the specific concern you come in for.',
  },
]

export default function SpecialistSection() {
  const rowRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 0.8', 'end 0.4'],
  })
  const line1 = useTransform(scrollYProgress, [0.05, 0.55], [0, 1])
  const line2 = useTransform(scrollYProgress, [0.55, 1], [0, 1])
  const lineProgress = [line1, line2]

  return (
    <section id="specialist" className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-brand-50 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Your Skin Specialist"
          title="Meet the specialists behind your treatment plan"
          description="Your specialist's name and credentials are confirmed the moment your consultation is booked — so you always know exactly who is treating you."
          align="center"
        />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
            <ShieldCheck className="size-4" strokeWidth={2.5} />
            Certified team
          </span>
          <span className="hidden size-1 rounded-full bg-black/20 sm:inline-block" />
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted">
            <Users2 className="size-4" strokeWidth={2.25} />
            {stats[1].value}{stats[1].suffix} specialists across our team
          </span>
        </div>

        <div ref={rowRef} className="relative mt-16 grid gap-10 sm:grid-cols-3 sm:gap-6">
          {points.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.1, ease: 'easeOut' }}
              className="relative flex flex-col items-center px-4 text-center"
            >
              {i < points.length - 1 && (
                <div className="pointer-events-none absolute left-1/2 top-8 hidden h-6 w-[calc(100%+1.5rem)] -translate-y-1/2 sm:block">
                  <svg viewBox="0 0 100 24" preserveAspectRatio="none" className="h-full w-full overflow-visible">
                    <path
                      d="M0,12 C 25,-4 25,28 50,12 C 75,-4 75,28 100,12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="text-brand-100"
                    />
                    <motion.path
                      d="M0,12 C 25,-4 25,28 50,12 C 75,-4 75,28 100,12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="text-brand-500"
                      style={{ pathLength: lineProgress[i] }}
                    />
                  </svg>
                </div>
              )}
              <span className="relative z-10 flex size-16 items-center justify-center rounded-2xl bg-white text-brand-600 ring-1 ring-brand-100 shadow-soft">
                <Icon className="size-7" strokeWidth={2} />
                <span className="absolute -top-2.5 -right-2.5 flex size-6 items-center justify-center rounded-full bg-brand-600 text-[11px] font-bold text-white ring-4 ring-white">
                  {i + 1}
                </span>
              </span>
              <p className="mt-5 font-semibold text-ink">{title}</p>
              <p className="mt-1.5 max-w-[15rem] text-[14px] leading-relaxed text-muted">{text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mt-16 rounded-3xl border border-brand-100 bg-brand-50/60 p-6 text-center sm:p-8"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">
            <Tag className="size-3.5" strokeWidth={2.5} />
            Specialists matched by concern
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {skinConcernOptions
              .filter((c) => c !== 'Something else')
              .map((concern) => (
                <span
                  key={concern}
                  className="rounded-full border border-black/5 bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-ink/80 shadow-soft"
                >
                  {concern}
                </span>
              ))}
          </div>
        </motion.div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href={sectionPath('book')} onClick={scrollToSection('book')} icon={CalendarCheck} variant="primary" size="md">
            Book a Consultation
          </Button>
          <Button href={`tel:${business.phoneTel}`} icon={Phone} variant="outline" size="md">
            Call Now
          </Button>
        </div>
      </div>
    </section>
  )
}

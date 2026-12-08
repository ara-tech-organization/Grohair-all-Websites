import { motion } from 'framer-motion'
import { ShieldCheck, Camera, FileCheck2, Users2 } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import { stats } from '../data/clinic'

const credentials = [
  {
    icon: ShieldCheck,
    title: 'Certified specialists',
    text: 'Every consultation is led by a certified dermatologist or cosmetic specialist.',
  },
  {
    icon: Camera,
    title: 'Real clinic, real results',
    text: 'The photographs on this page are from our Perambalur clinic and treatments — not stock imagery.',
  },
  {
    icon: FileCheck2,
    title: 'Transparent by design',
    text: 'Results vary by individual, and suitability for any treatment is always confirmed at consultation.',
  },
  {
    icon: Users2,
    title: 'Genuine reviews',
    text: 'Reviews on this page are from real clients, linked to our public Google and social profiles.',
  },
]

export default function TrustSection() {
  return (
    <section id="trust" className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-800 to-brand-900 py-16 sm:py-24">
      <div className="text-white/[0.06] bg-dot-grid pointer-events-none absolute -top-4 right-0 h-56 w-56 opacity-70 [mask-image:radial-gradient(circle,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-black/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Trust built on specifics, not superlatives"
          description="We'd rather show you facts than tell you we're the best."
          align="center"
          light
        />

        <div className="mx-auto mt-6 h-px w-16 bg-white/30" />

        <div className="mt-10 grid grid-cols-2 gap-6 border-b border-white/15 pb-12 sm:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="text-center"
            >
              <p className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {s.value}
                <span className="text-brand-300">{s.suffix}</span>
              </p>
              <p className="mt-1 text-[13px] text-white/65">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm transition-colors duration-200 hover:border-brand-300/50 hover:bg-white/[0.1]"
            >
              <Icon className="size-6 text-brand-300" strokeWidth={2} />
              <p className="mt-3 font-semibold text-white">{title}</p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/65">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

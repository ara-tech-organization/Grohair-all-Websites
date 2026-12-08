import { motion } from 'framer-motion'
import { Phone, MessageCircle, CalendarCheck, Users, Sparkles, Clock3, ShieldCheck, MapPin } from 'lucide-react'
import Button from './ui/Button'
import { business, stats, waLink, scrollToSection, sectionPath } from '../data/clinic'
import heroImg from '../assets/skin/hero.webp'

const trustPoints = [
  { icon: Users, label: `${stats[1].value}${stats[1].suffix} certified specialists` },
  { icon: Sparkles, label: `${stats[0].value}${stats[0].suffix} happy clients` },
  { icon: Clock3, label: 'Open Mon–Sat, 10 AM–8 PM' },
  { icon: ShieldCheck, label: 'Sunday consultations by appointment' },
]

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[560px] items-center overflow-hidden bg-mist sm:min-h-[640px] lg:min-h-[720px]">
      <img
        src={heroImg}
        alt="Skin consultation at Advanced GloSkin, Perambalur"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[85%_25%] sm:object-[75%_35%]"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-mist via-mist/85 to-mist/40 sm:hidden" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-mist from-[42%] via-mist/80 via-[62%] to-transparent sm:block" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6"
      >
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-600" />
            Advanced GloSkin · {business.city}
          </span>

          <h1 className="mt-5 text-[2.35rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
            Skin Doctor &amp; <span className="text-brand-600">Skin Clinic</span> in {business.city}
          </h1>

          <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
            Certified dermatologists and cosmetic specialists treating acne, pigmentation,
            anti-ageing and more — at our Weavers Colony clinic in {business.city}.
          </p>

          <p className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink/70">
            <MapPin className="size-3.5 shrink-0 text-brand-600" strokeWidth={2.25} />
            Weavers Colony, {business.city} · Near 60 Feet Road
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <Button href={sectionPath('book')} onClick={scrollToSection('book')} icon={CalendarCheck} variant="primary" size="lg">
              Book Consultation
            </Button>
            <Button href={`tel:${business.phoneTel}`} icon={Phone} variant="outline" size="md">
              Call Now
            </Button>
            <Button
              href={waLink('Hi, I would like to book a skin consultation.')}
              target="_blank"
              rel="noopener noreferrer"
              icon={MessageCircle}
              variant="whatsapp"
              size="md"
            >
              WhatsApp
            </Button>
          </div>

          <div className="mt-11 grid grid-cols-2 gap-x-6 gap-y-3.5 border-t border-ink/10 pt-6">
            {trustPoints.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                className="flex items-center gap-2"
              >
                <Icon className="size-4 shrink-0 text-brand-600" strokeWidth={2.25} />
                <span className="text-[13px] font-medium leading-snug text-ink/75">{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

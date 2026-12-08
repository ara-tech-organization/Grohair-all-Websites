import {
  ShieldCheck,
  Microscope,
  Sparkles,
  HeartHandshake,
  Stethoscope,
} from 'lucide-react'
import { highlights } from '../data/siteData'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const iconMap = {
  ShieldCheck,
  Microscope,
  Sparkles,
  HeartHandshake,
  Stethoscope,
}

export default function ClinicHighlights() {
  return (
    <section className="container-px py-14 lg:py-16">
      <SectionHeading
        eyebrow="Clinic Highlights"
        title="What sets our care apart."
        subtitle="A few of the things that quietly shape every visit at Advanced GroHair & GloSkin."
      />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item, i) => {
          const Icon = iconMap[item.icon]
          return (
            <Reveal key={item.title} delay={i * 0.06}>
              <div className="group relative h-full rounded-3xl border border-ink-100 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-100 hover:shadow-card">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-50/0 via-white to-white opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-brand-500 group-hover:text-white">
                    {Icon && <Icon size={20} />}
                  </span>
                  <h3 className="mt-6 text-[17px] font-semibold tracking-tight text-ink-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink-500">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

import {
  Stethoscope,
  Sparkles,
  FlaskConical,
  Lock,
  Clock,
  Gem,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { whyChooseUs } from '../data/siteData'

const iconMap = { Stethoscope, Sparkles, FlaskConical, Lock, Clock, Gem }

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-ink-50/60">
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
      <div className="container-px relative py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why Advanced GroHair & GloSkin"
              title="Care that's modern, considered and personal."
              subtitle="From your first consultation to your final session, every detail is shaped around you — your concern, your comfort and the result you actually want."
            />

            <div className="mt-10 flex flex-wrap items-center gap-3">
              {['Hair', 'Skin', 'Aesthetic', 'Wellness'].map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-ink-100 bg-white px-4 py-2 text-[12.5px] font-medium text-ink-700"
                >
                  {c}
                </span>
              ))}
            </div>

            <Link
              to="/services"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 text-[13px] font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-500 hover:shadow-glow"
            >
              Explore treatments
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {whyChooseUs.map((w, i) => {
                const Icon = iconMap[w.icon]
                return (
                  <Reveal key={w.title} delay={(i % 2) * 0.08}>
                    <div className="group relative h-full rounded-3xl border border-ink-100 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand-100 hover:shadow-card">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-brand-500 group-hover:text-white">
                        {Icon && <Icon size={18} />}
                      </span>
                      <h3 className="mt-5 text-[16px] font-semibold tracking-tight text-ink-900">
                        {w.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-ink-500">
                        {w.description}
                      </p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

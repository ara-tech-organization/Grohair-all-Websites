import { Link } from 'react-router-dom'
import { ArrowUpRight, Scissors, Sun, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { specialties } from '../data/siteData'

const iconMap = { Scissors, Sun, Sparkles }

export default function Specialties() {
  return (
    <section className="container-px py-20 lg:py-28">
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Our Specialties"
          title="Three pillars of our practice."
          subtitle="Whether you're here for hair, skin or aesthetic care — every visit is led with the same considered, doctor-supervised approach."
        />
        <Link
          to="/services"
          className="group inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-5 py-3 text-[13px] font-medium text-ink-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink-900 hover:shadow-soft"
        >
          See all treatments
          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {specialties.map((s, i) => {
          const Icon = iconMap[s.icon]
          return (
            <Reveal key={s.title} delay={(i % 3) * 0.07}>
              <Link
                to="/services"
                aria-label={`Explore ${s.title} treatments`}
                className="group block h-full"
              >
                <article className="relative h-full overflow-hidden rounded-3xl border border-ink-100 bg-white p-8 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-brand-100 group-hover:shadow-card">
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-brand-500 group-hover:text-white">
                      {Icon && <Icon size={20} />}
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-ink-50 text-ink-700 transition-all duration-300 group-hover:bg-ink-900 group-hover:text-white">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                  <h3 className="mt-6 text-[18px] font-semibold tracking-tight text-ink-900">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink-500">
                    {s.description}
                  </p>
                </article>
              </Link>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

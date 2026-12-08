import {
  ClipboardList,
  BadgeCheck,
  ShieldCheck,
  HeartHandshake,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { ourPromise } from '../data/siteData'

const iconMap = { ClipboardList, BadgeCheck, ShieldCheck, HeartHandshake }

export default function OurPromise() {
  return (
    <section className="relative overflow-hidden bg-ink-50/60">
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
      <div className="container-px relative py-20 lg:py-28">
        <SectionHeading
          eyebrow="Our Promise"
          title="The principles we hold ourselves to."
          subtitle="The little things that shape how we look after every person who walks through our doors."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ourPromise.map((p, i) => {
            const Icon = iconMap[p.icon]
            return (
              <Reveal key={p.title} delay={(i % 4) * 0.07}>
                <div className="group relative h-full rounded-3xl border border-ink-100 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-100 hover:shadow-card">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-brand-500 group-hover:text-white">
                    {Icon && <Icon size={20} />}
                  </span>
                  <h3 className="mt-6 text-[17px] font-semibold tracking-tight text-ink-900">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink-500">
                    {p.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

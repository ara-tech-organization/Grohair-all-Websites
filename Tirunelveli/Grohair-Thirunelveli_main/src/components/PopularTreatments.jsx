import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { hairTreatments } from '../data/hairTreatments'
import { skinTreatments } from '../data/skinTreatments'
import SectionHeading from './SectionHeading'
import HairTreatmentCard from './HairTreatmentCard'
import SkinTreatmentCard from './SkinTreatmentCard'
import Reveal from './Reveal'

const featured = [
  ...hairTreatments.slice(0, 3).map((t) => ({ ...t, _type: 'hair' })),
  ...skinTreatments.slice(0, 3).map((t) => ({ ...t, _type: 'skin' })),
]

export default function PopularTreatments() {
  return (
    <section className="container-px py-20 lg:py-28">
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Signature Treatments"
          title="A curated menu of luxury hair & skin therapies."
          subtitle="Treatments delivered with doctor-led oversight and the unhurried attention you deserve."
        />
        <Link
          to="/Services"
          className="group inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-5 py-3 text-[13px] font-medium text-ink-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink-900 hover:shadow-soft"
        >
          View all treatments
          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((t, i) => (
          <Reveal key={`${t._type}-${t.slug}`} delay={(i % 3) * 0.08}>
            {t._type === 'hair' ? (
              <HairTreatmentCard treatment={t} />
            ) : (
              <SkinTreatmentCard treatment={t} />
            )}
          </Reveal>
        ))}
      </div>
    </section>
  )
}

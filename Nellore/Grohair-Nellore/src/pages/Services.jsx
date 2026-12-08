import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PageMeta from '../components/PageMeta'
import TreatmentCard from '../components/TreatmentCard'
import Reveal from '../components/Reveal'
import CTABanner from '../components/CTABanner'
import { treatments, treatmentCategories } from '../data/treatments'

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return treatments.filter((t) => {
      const matchesCategory =
        activeCategory === 'All' || t.category === activeCategory
      const matchesQuery =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.short.toLowerCase().includes(q) ||
        (t.benefits || []).some((b) => b.toLowerCase().includes(q))
      return matchesCategory && matchesQuery
    })
  }, [activeCategory, query])

  return (
    <>
      <PageMeta
        title="Treatments — Advanced GroHair & GloSkin"
        description="Explore our curated menu of premium hair, skin and aesthetic treatments."
      />
      <PageHeader
        breadcrumb="Services"
        eyebrow="Treatments"
        title="A complete menu of premium hair, skin & aesthetic care."
        subtitle="Each treatment is delivered with doctor-led oversight, modern technology and the unhurried attention you deserve."
      />

      <section className="container-px pb-10">
        <div className="flex flex-col items-stretch gap-5 rounded-3xl border border-ink-100 bg-white p-4 shadow-soft md:flex-row md:items-center md:justify-between md:p-5">
          <div className="relative w-full md:max-w-md">
            <Search
              size={16}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-400"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search treatments..."
              className="w-full rounded-full border border-ink-100 bg-ink-50/60 py-3 pl-11 pr-4 text-[14px] text-ink-900 placeholder:text-ink-400 outline-none transition-all focus:border-brand-200 focus:bg-white focus:ring-4 focus:ring-brand-100"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {treatmentCategories.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-[12.5px] font-medium tracking-wide transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-ink-900 text-white shadow-soft'
                    : 'border border-ink-100 bg-white text-ink-700 hover:border-ink-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container-px pb-20 lg:pb-28">
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-ink-100 bg-white p-16 text-center">
            <p className="text-[16px] font-medium text-ink-900">
              No treatments match your search.
            </p>
            <p className="mt-2 text-[13.5px] text-ink-500">
              Try a different keyword or category.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((t, i) => (
              <Reveal key={t.slug} delay={(i % 3) * 0.06}>
                <TreatmentCard treatment={t} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <CTABanner />
    </>
  )
}

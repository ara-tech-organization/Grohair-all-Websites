import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { treatmentSpotlight } from '../data/siteData'

export default function BeforeAfter() {
  return (
    <section className="container-px py-20 lg:py-28">
      <SectionHeading
        eyebrow="Treatment Spotlight"
        title="A glimpse at the care we offer."
        subtitle="A snapshot of the treatment categories our clinic specialises in."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {treatmentSpotlight.map((c, i) => (
          <Reveal key={c.title} delay={(i % 4) * 0.07}>
            <Link
              to="/services"
              aria-label={`Explore ${c.title} treatments`}
              className="group block h-full"
            >
              <article className="relative h-full overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-card">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/10 to-transparent" />

                  <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink-900 opacity-0 shadow-soft backdrop-blur transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight size={15} />
                  </span>

                  <div className="absolute inset-x-5 bottom-5 text-white">
                    <h3 className="text-[16px] font-semibold tracking-tight">
                      {c.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] text-white/80">{c.treatment}</p>
                  </div>
                </div>
              </article>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

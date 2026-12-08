import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { ArrowUpRight } from 'lucide-react'

export default function TreatmentCard({ treatment }) {
  const Icon = Icons[treatment.icon] || Icons.Sparkles

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-brand-100 hover:shadow-card">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={treatment.image}
          alt={treatment.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 via-ink-900/0 to-transparent" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-700 backdrop-blur">
          {treatment.category}
        </span>
        <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-2xl bg-white/95 text-brand-600 shadow-soft backdrop-blur transition-colors duration-500 group-hover:bg-brand-500 group-hover:text-white">
          <Icon size={17} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[18px] font-semibold tracking-tight text-ink-900">
          {treatment.title}
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-ink-500">
          {treatment.short}
        </p>

        {treatment.benefits && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {treatment.benefits.slice(0, 2).map((b) => (
              <li
                key={b}
                className="rounded-full border border-ink-100 bg-ink-50 px-2.5 py-1 text-[11.5px] text-ink-700"
              >
                {b}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex items-center justify-between border-t border-ink-100 pt-5">
          <span className="text-[12px] uppercase tracking-[0.18em] text-ink-400">
            Discussed at consultation
          </span>
          <Link
            to="/appointment"
            className="group/btn inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-900 transition-colors hover:text-brand-600"
          >
            Book
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </article>
  )
}

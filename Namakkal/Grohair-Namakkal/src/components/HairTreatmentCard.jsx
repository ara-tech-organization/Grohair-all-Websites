import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Droplet,
  Dna,
  Scissors,
  FlaskConical,
  TestTube,
  Zap,
  Sparkles,
  Atom,
  UserCheck,
} from 'lucide-react'

const iconMap = {
  Droplet,
  Dna,
  Scissors,
  FlaskConical,
  TestTube,
  Zap,
  Sparkles,
  Atom,
  UserCheck,
}

export default function HairTreatmentCard({ treatment }) {
  const Icon = iconMap[treatment.icon] || Sparkles

  return (
    <Link
      to={`/Services/hair-treatment/${treatment.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {treatment.image ? (
          <img
            src={treatment.image}
            alt={treatment.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-50 to-rose-50">
            <Icon size={48} className="text-brand-300" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-white/90 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-brand-600 backdrop-blur">
          Hair Treatment
        </span>
        <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-2xl bg-white/95 text-brand-500 shadow-sm backdrop-blur transition-all duration-500 group-hover:bg-brand-500 group-hover:text-white">
          <Icon size={17} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[18px] font-semibold tracking-tight text-ink-900 transition-colors group-hover:text-brand-600">
          {treatment.title}
        </h3>
        <p className="mt-2 text-[13.5px] leading-relaxed text-ink-500 line-clamp-3">
          {treatment.cardShort}
        </p>

        <ul className="mt-5 space-y-2">
          {treatment.benefits.slice(0, 3).map((b) => (
            <li key={b} className="flex items-center gap-2 text-[12.5px] text-ink-600">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between border-t border-ink-100 pt-5">
          <span className="text-[12px] uppercase tracking-[0.18em] text-ink-400">
            Learn more
          </span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-600 transition-transform duration-300 group-hover:translate-x-0.5">
            View Details
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  )
}

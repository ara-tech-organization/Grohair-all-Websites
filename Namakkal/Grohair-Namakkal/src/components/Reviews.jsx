import { Star, Quote, ArrowUpRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { reviews, reviewsSummary } from '../data/siteData'

function Stars({ value = 5 }) {
  return (
    <div className="flex items-center gap-0.5 text-amber-500">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          fill={i < Math.round(value) ? 'currentColor' : 'none'}
          strokeWidth={i < Math.round(value) ? 0 : 1.5}
          className={i < Math.round(value) ? 'text-amber-500' : 'text-amber-500/40'}
        />
      ))}
    </div>
  )
}

export default function Reviews() {
  if (!reviews?.length) return null

  return (
    <section className="container-px py-20 lg:py-28">
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Patient Reviews"
          title="Real words from people we have cared for."
          subtitle="A glimpse at what our patients are saying — every review below is a real Google review, unedited."
        />

        <a
          href={reviewsSummary.url}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-4 rounded-3xl border border-ink-100 bg-white px-5 py-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-100 hover:shadow-card"
        >
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-[28px] font-semibold leading-none tracking-tight text-ink-900">
                {reviewsSummary.rating.toFixed(1)}
              </span>
              <Stars value={reviewsSummary.rating} />
            </div>
            <p className="mt-1 text-[12px] uppercase tracking-[0.18em] text-ink-400">
              {reviewsSummary.count}+ reviews · {reviewsSummary.source}
            </p>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-ink-50 text-ink-700 transition-all duration-300 group-hover:bg-ink-900 group-hover:text-white">
            <ArrowUpRight size={15} />
          </span>
        </a>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reviews.map((r, i) => (
          <Reveal key={`${r.name}-${i}`} delay={(i % 4) * 0.07}>
            <figure className="relative flex h-full flex-col rounded-3xl border border-ink-100 bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-brand-100 hover:shadow-card lg:p-6">
              <Quote
                size={28}
                className="absolute -top-3 left-7 rounded-full bg-brand-500 p-1.5 text-white lg:left-6"
              />

              <div className="mt-2 flex items-center justify-between">
                <Stars value={r.rating} />
                {r.when && (
                  <span className="text-[11px] uppercase tracking-[0.18em] text-ink-400">
                    {r.when}
                  </span>
                )}
              </div>

              <blockquote className="mt-5 flex-1 text-[14.5px] leading-relaxed text-ink-700 lg:text-[13.5px]">
                &ldquo;{r.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-100 pt-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-50 text-[12px] font-semibold uppercase text-brand-600">
                  {r.name
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join('')}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-ink-900">
                    {r.name}
                  </p>
                  {r.role && (
                    <p className="truncate text-[12px] text-ink-500">{r.role}</p>
                  )}
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}

        {/* Placeholder card prompting the user to add more reviews. */}
        {reviews.length < 3 && (
          <a
            href={reviewsSummary.url}
            target="_blank"
            rel="noreferrer"
            className="group hidden h-full flex-col items-start justify-between rounded-3xl border border-dashed border-ink-200 bg-ink-50/40 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:bg-white sm:flex"
          >
            <Quote
              size={28}
              className="rounded-full bg-ink-100 p-1.5 text-ink-500"
            />
            <div>
              <p className="text-[15.5px] font-semibold tracking-tight text-ink-900">
                Read 262+ reviews on Google
              </p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-500">
                See what other patients have shared about their experience at our clinic.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-900 transition-colors group-hover:text-brand-600">
                Open Google Reviews
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </div>
          </a>
        )}
      </div>
    </section>
  )
}

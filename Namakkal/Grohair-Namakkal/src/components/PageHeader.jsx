import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function PageHeader({ eyebrow, title, subtitle, breadcrumb, center }) {
  const align = center ? 'text-center items-center' : ''
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/3 h-72 w-[40rem] rounded-full bg-brand-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-rose-100/50 blur-3xl" />
      </div>
      <div className={`container-px relative pt-16 pb-14 lg:pt-24 lg:pb-20 ${center ? 'flex flex-col items-center text-center' : ''}`}>
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex items-center gap-1.5 text-[12px] uppercase tracking-[0.2em] text-ink-400"
          >
            <Link to="/" className="hover:text-ink-900">Home</Link>
            <ChevronRight size={13} />
            <span className="text-ink-700">{breadcrumb}</span>
          </nav>
        )}
        {eyebrow && <span className="chip">{eyebrow}</span>}
        <h1 className={`heading-display mt-5 leading-[1.1] ${center ? 'max-w-2xl text-[28px] sm:text-[36px] lg:text-[42px]' : 'max-w-3xl text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.05]'}`}>
          {title}
        </h1>
        {subtitle && (
          <p className={`mt-5 text-[16px] leading-relaxed text-ink-500 ${center ? 'max-w-xl' : 'max-w-2xl'}`}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}

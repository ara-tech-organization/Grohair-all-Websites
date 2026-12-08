import { motion } from 'framer-motion'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] ${
            light ? 'text-brand-200' : 'text-brand-600'
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-brand-200' : 'bg-brand-600'}`} />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-3 text-3xl sm:text-[2.25rem] font-semibold leading-tight tracking-tight ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-3 text-[15px] leading-relaxed ${light ? 'text-white/75' : 'text-muted'}`}>
          {description}
        </p>
      )}
    </motion.div>
  )
}

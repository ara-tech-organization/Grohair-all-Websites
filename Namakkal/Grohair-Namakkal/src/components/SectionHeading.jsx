export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignment =
    align === 'center'
      ? 'items-center text-center mx-auto'
      : 'items-start text-left'

  return (
    <div className={`flex max-w-2xl flex-col gap-5 ${alignment} ${className}`}>
      {eyebrow && <span className="chip">{eyebrow}</span>}
      <h2 className="heading-display text-[34px] leading-[1.05] sm:text-[42px] lg:text-[48px]">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-xl text-[15px] leading-relaxed text-ink-500 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  )
}

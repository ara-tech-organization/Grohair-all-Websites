import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-brand-600 text-white shadow-lift hover:bg-brand-700 focus-visible:outline-brand-600',
  secondary:
    'bg-ink text-white hover:bg-black focus-visible:outline-ink',
  outline:
    'border-2 border-brand-600 text-brand-600 bg-white hover:bg-brand-50 focus-visible:outline-brand-600',
  ghost:
    'text-ink hover:bg-black/5 focus-visible:outline-ink',
  whatsapp:
    'border-2 border-emerald-500 text-emerald-600 bg-white hover:bg-emerald-50 focus-visible:outline-emerald-500',
  onBrandSolid:
    'bg-white text-brand-700 shadow-lift hover:bg-brand-50 focus-visible:outline-white',
  onBrandOutline:
    'border-2 border-white/70 bg-transparent text-white hover:bg-white/10 focus-visible:outline-white',
}

const sizes = {
  md: 'h-12 px-5 text-[15px] gap-2',
  lg: 'h-14 px-7 text-base gap-2.5',
}

export default function Button({
  as = 'a',
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  children,
  type,
  className = '',
  ...rest
}) {
  const Comp = motion[as === 'button' ? 'button' : 'a']
  const base =
    'inline-flex items-center justify-center rounded-full font-semibold tracking-tight whitespace-nowrap transition-colors duration-200 outline-offset-2 select-none'

  return (
    <Comp
      href={as === 'a' ? href : undefined}
      type={as === 'button' ? type || 'button' : undefined}
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {Icon && <Icon className="size-[1.15em] shrink-0" strokeWidth={2.25} />}
      {children}
    </Comp>
  )
}

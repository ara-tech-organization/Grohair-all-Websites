import { Link } from 'react-router-dom'
import logoImg from '../assets/Logo.png'

export default function Logo({ tone = 'dark', className = '' }) {
  const isLight = tone === 'light'

  return (
    <Link
      to="/"
      aria-label="Advanced GroHair & GloSkin — Namakkal — Home"
      className={`group inline-flex items-center transition-opacity duration-300 hover:opacity-90 ${className}`}
    >
      <span
        className={`inline-flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.03] ${
          isLight
            ? 'rounded-2xl bg-white px-5 py-3 shadow-soft ring-1 ring-white/10'
            : ''
        }`}
      >
        <img
          src={logoImg}
          alt="Advanced GroHair & GloSkin — Namakkal"
          className={isLight ? 'h-16 w-auto sm:h-[72px]' : 'h-14 w-auto sm:h-16'}
        />
      </span>
    </Link>
  )
}

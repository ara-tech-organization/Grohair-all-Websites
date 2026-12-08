import { Link } from 'react-router-dom'
import logoImg from '../assets/logo.png'

export default function Logo({ tone = 'dark', className = '' }) {
  const isLight = tone === 'light'

  return (
    <Link
      to="/"
      aria-label="Advanced GroHair & GloSkin — Nellore — Home"
      className={`group inline-flex items-center transition-opacity duration-300 hover:opacity-90 ${className}`}
    >
      <span
        className={`inline-flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.03] ${
          isLight
            ? 'rounded-2xl bg-white px-4 py-2.5 shadow-soft ring-1 ring-white/10'
            : ''
        }`}
      >
        <img
          src={logoImg}
          alt="Advanced GroHair & GloSkin — Nellore"
          className={isLight ? 'h-9 w-auto sm:h-10' : 'h-11 w-auto sm:h-12'}
        />
      </span>
    </Link>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import logoImg from '../assets/Logo.png'
import CallPopup from './CallPopup'

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'problems', label: 'Skin Problems' },
  { id: 'treatments', label: 'Treatments' },
  { id: 'why-us', label: 'Why Trust Us' },
  { id: 'reviews', label: 'Patient Say' },
  { id: 'book', label: 'Book Consultation' },
  { id: 'contact', label: 'Contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [callOpen, setCallOpen] = useState(false)

  const goTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="relative flex items-center justify-between px-4 py-0.5 bg-white border-b border-gray-200 sticky top-0 z-[110]">
      {/* Logo */}
      <Link to="/" className="active:scale-95 transition-transform">
        <img src={logoImg} alt="Advanced GroSkin & GloSkin" style={{ height: '85px', width: 'auto', minWidth: '80px', objectFit: 'contain' }} />
      </Link>

      <nav className="relative z-[101] flex items-center gap-1">
        {/* Phone icon — opens the call popup */}
        <button
          type="button"
          onClick={() => {
            window.dataLayer = window.dataLayer || []
            window.dataLayer.push({ event: 'contact_click', channel: 'phone' })
            setCallOpen(true)
          }}
          aria-label="Call us"
          className="w-9 h-9 rounded-full flex items-center justify-center text-red-700 active:bg-red-50 transition-colors"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.59 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </button>

        {/* Hamburger — toggles the nav dropdown */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className={`hamburger-btn ${menuOpen ? 'open' : ''} flex flex-col justify-center items-center gap-[5px] w-9 h-9 rounded-lg active:bg-gray-100 transition-colors`}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-[99] bg-black/35"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute top-full right-4 mt-1 z-[100] flex flex-col min-w-[200px] bg-white border border-gray-200 rounded-[10px] shadow-lg overflow-hidden">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => goTo(l.id)}
                className="w-full px-4 py-3 text-left text-[14px] font-semibold text-gray-900 border-b border-gray-100 last:border-b-0 active:bg-gray-50 transition-colors"
              >
                {l.label}
              </button>
            ))}
          </div>
        </>
      )}

      <CallPopup isOpen={callOpen} onClose={() => setCallOpen(false)} />
    </header>
  )
}

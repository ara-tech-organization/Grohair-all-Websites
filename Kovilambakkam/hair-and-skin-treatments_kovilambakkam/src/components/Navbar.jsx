import { useState } from 'react'
import headerLogo from '../assets/logo-header.webp'

function Navbar({ scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#" className="nav-logo">
            <img src={headerLogo} alt="GroHair" className="nav-logo-img" />
          </a>
          <div className="nav-links">
            <a href="#why-us">About Us</a>
            <a href="#treatments">Hair Treatments</a>
            <a href="#skin-treatments">Skin Treatments</a>
          </div>
          <a href="tel:+917599256789" className="nav-phone">
            <svg className="nav-phone-icon" viewBox="0 0 24 24" fill="white" width="18" height="18"><path d="M6.62 10.79a15.53 15.53 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.11-.27c1.12.45 2.33.69 3.48.69.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.24 2.45.69 3.48.14.34.08.74-.27 1.11l-2.2 2.2z"/></svg>
            <span>+91 75992 56789</span>
          </a>
          <button
            className="mobile-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <a href="#why-us" onClick={() => setMenuOpen(false)}>About Us</a>
        <a href="#treatments" onClick={() => setMenuOpen(false)}>Hair Treatments</a>
        <a href="#skin-treatments" onClick={() => setMenuOpen(false)}>Skin Treatments</a>
        <a href="tel:+917599256789" onClick={() => setMenuOpen(false)}>📞 +91 75992 56789</a>
      </div>
    </>
  )
}

export default Navbar

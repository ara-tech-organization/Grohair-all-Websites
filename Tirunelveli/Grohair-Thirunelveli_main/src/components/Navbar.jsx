import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/Services', label: 'Services' },
  { to: '/Contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? 'border-b border-ink-100 bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_-15px_rgba(20,20,30,0.18)]'
          : 'border-b border-transparent bg-white/40 backdrop-blur-md'
      }`}
    >
      <nav className="container-px relative flex h-20 items-center justify-between">
        <Logo />

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? 'text-brand-600'
                      : 'text-ink-700 hover:text-ink-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute -bottom-0.5 left-1/2 h-[3px] w-6 -translate-x-1/2 rounded-full bg-brand-500" />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/appointment"
            className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-[13px] font-bold text-white transition-all duration-300 hover:bg-brand-500 hover:shadow-glow"
          >
            Book Appointment
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-full border border-ink-200 bg-white text-ink-900 transition-colors hover:border-ink-900 md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <div
        className={`md:hidden grid overflow-hidden transition-all duration-500 ease-out ${
          open
            ? 'pointer-events-auto grid-rows-[1fr] opacity-100'
            : 'pointer-events-none grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0 container-px pb-6 pt-2">
          <div className="rounded-3xl border border-ink-100 bg-white/95 p-3 shadow-soft backdrop-blur-xl">
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-bold transition-colors ${
                        isActive
                          ? 'bg-brand-50 text-brand-600'
                          : 'text-ink-700 hover:bg-ink-50'
                      }`
                    }
                  >
                    {link.label}
                    <ArrowUpRight size={16} className="text-ink-400" />
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link
              to="/appointment"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-ink-900 px-5 py-3.5 text-sm font-bold text-white"
            >
              Book Appointment
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, MessageCircle, CalendarCheck, Menu, X } from 'lucide-react'
import { business, waLink, scrollToSection, sectionPath } from '../data/clinic'
import logo from '../assets/Logo.png'

const navLinks = [
  { id: 'top', label: 'Home' },
  { id: 'specialist', label: 'Skin Specialists' },
  { id: 'clinic', label: 'Our Clinic' },
  { id: 'treatments', label: 'Treatments' },
  { id: 'reviews', label: 'Patient Reviews' },
  { id: 'location', label: 'Location' },
  { id: 'faq', label: 'FAQ' },
].map((l) => ({ ...l, href: sectionPath(l.id) }))

export default function Header() {
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState('top')
  const clickLockRef = useRef(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (clickLockRef.current) return
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const close = () => setOpen(false)

  const selectLink = (id) => {
    setActiveId(id)
    clickLockRef.current = true
    window.setTimeout(() => {
      clickLockRef.current = false
    }, 900)
    close()
  }

  const handleNavClick = (id) => (e) => {
    // Unlock body scroll synchronously — the drawer's own effect cleanup only runs
    // after this handler returns, which is too late and silently no-ops the scroll below.
    document.body.style.overflow = ''
    selectLink(id)
    scrollToSection(id)(e)
  }

  return (
    <>
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur">
      <div className="border-b border-black/5">
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 px-4 py-3 sm:gap-4 sm:px-6 lg:px-10 xl:px-16">
          <a href={sectionPath('top')} onClick={handleNavClick('top')} className="flex shrink-0 items-center">
            <img
              src={logo}
              alt={`${business.parentBrand} logo`}
              className="h-10 w-auto object-contain xs:h-11 sm:h-12"
            />
          </a>

          <nav className="hidden items-center justify-center gap-6 lg:flex" aria-label="Primary">
            {navLinks.map((l) => {
              const isActive = activeId === l.id
              return (
                <a
                  key={l.id}
                  href={l.href}
                  onClick={handleNavClick(l.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`border-b-2 pb-0.5 text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? 'border-brand-600 text-brand-600'
                      : 'border-transparent text-ink/70 hover:text-brand-600'
                  }`}
                >
                  {l.label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center justify-end gap-1.5 xs:gap-2 sm:gap-3">
            <a
              href={sectionPath('book')}
              onClick={handleNavClick('book')}
              className="hidden h-11 items-center gap-1.5 rounded-full bg-brand-600 px-3 text-sm font-semibold text-white shadow-lift transition-colors hover:bg-brand-700 sm:px-4 lg:inline-flex"
            >
              <CalendarCheck className="size-4" strokeWidth={2.25} />
              <span className="hidden xs:inline">Book Consultation</span>
            </a>
            <a
              href={`tel:${business.phoneTel}`}
              aria-label="Call Now"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white shadow-lift transition-colors hover:bg-brand-700 lg:hidden"
            >
              <Phone className="size-[18px]" strokeWidth={2.25} />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-black/10 text-ink transition-colors hover:bg-black/5 lg:hidden"
            >
              {open ? <X className="size-5" strokeWidth={2.25} /> : <Menu className="size-5" strokeWidth={2.25} />}
            </button>
          </div>
        </div>
      </div>
    </header>

    {createPortal(
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              aria-hidden="true"
            />
            <motion.nav
              key="drawer"
              id="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed inset-y-0 right-0 z-50 flex w-[85%] max-w-sm flex-col overflow-y-auto bg-white shadow-2xl lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
                <img
                  src={logo}
                  alt={`${business.parentBrand} logo`}
                  className="h-9 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close menu"
                  className="flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-black/5"
                >
                  <X className="size-5" strokeWidth={2.25} />
                </button>
              </div>

              <ul className="flex-1 space-y-1 px-3 py-4">
                {navLinks.map((l) => {
                  const isActive = activeId === l.id
                  return (
                    <li key={l.id}>
                      <a
                        href={l.href}
                        onClick={handleNavClick(l.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`block rounded-xl px-3.5 py-3 text-[15px] font-medium transition-colors ${
                          isActive
                            ? 'bg-brand-50 text-brand-700'
                            : 'text-ink hover:bg-brand-50 hover:text-brand-700'
                        }`}
                      >
                        {l.label}
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="space-y-2.5 border-t border-black/5 px-4 py-5">
                <a
                  href={sectionPath('book')}
                  onClick={handleNavClick('book')}
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-brand-600 text-[15px] font-semibold text-white shadow-lift transition-colors hover:bg-brand-700"
                >
                  <CalendarCheck className="size-[18px]" strokeWidth={2.25} />
                  Book Consultation
                </a>
                <a
                  href={`tel:${business.phoneTel}`}
                  className="flex h-12 items-center justify-center gap-2 rounded-full border-2 border-brand-600 text-[15px] font-semibold text-brand-600 transition-colors hover:bg-brand-50"
                >
                  <Phone className="size-[18px]" strokeWidth={2.25} />
                  {business.phoneDisplay}
                </a>
                <a
                  href={waLink('Hi, I would like to book a skin consultation.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2 rounded-full border-2 border-ink text-[15px] font-semibold text-ink transition-colors hover:bg-black/5"
                >
                  <MessageCircle className="size-[18px]" strokeWidth={2.25} />
                  WhatsApp
                </a>
              </div>

            </motion.nav>
          </>
        )}
      </AnimatePresence>,
      document.body
    )}
    </>
  )
}

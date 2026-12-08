import { useEffect, useRef } from 'react'
import { Routes, Route, useParams, useLocation, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import BookSection from './components/BookSection'
import GuaranteeBanner from './components/GuaranteeBanner'
import TransformationSection from './components/TransformationSection'
import FacingSection from './components/FacingSection'
import TreatmentsSection from './components/TreatmentsSection'
import CtaBanner from './components/CtaBanner'
import Footer from './components/Footer'
import StickyBottomCta from './components/StickyBottomCta'
import ThankYou from './components/ThankYou'

// URL segment -> section element id. Keeps clean, shareable /treatments, /book, etc.
// URLs instead of #hash anchors, all rendered from this same page.
export const SECTION_IDS = {
  treatments: 'treatments',
  reviews: 'reviews',
  book: 'book',
  contact: 'footer',
}

// Reverse of SECTION_IDS, plus hero -> root ('') — used by scroll-spy to know
// which URL segment a given section on screen corresponds to.
const PATH_BY_ELEMENT_ID = { hero: '', ...Object.fromEntries(Object.entries(SECTION_IDS).map(([path, id]) => [id, path])) }
const SPY_ORDER = ['hero', 'book', 'treatments', 'reviews', 'footer']
const HEADER_OFFSET = 70
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

function Home() {
  const { section } = useParams()
  const { key } = useLocation()
  const suppressSpyRef = useRef(false)

  // Route -> scroll: navigating to /treatments etc. scrolls that section into view.
  useEffect(() => {
    suppressSpyRef.current = true
    const id = SECTION_IDS[section]
    if (id) {
      // /book scrolls to the form itself (centred), not the section heading above it.
      const isBook = id === 'book'
      const target = (isBook && document.getElementById('book-form')) || document.getElementById(id)
      target?.scrollIntoView({ behavior: 'smooth', block: isBook ? 'center' : 'start' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    const timer = setTimeout(() => { suppressSpyRef.current = false }, 900)
    return () => clearTimeout(timer)
  }, [section, key]) // key changes on every navigation, so re-clicking the same link still scrolls

  // Scroll -> route: as the user scrolls, keep the address bar in sync with
  // whichever section is currently at the top, without triggering a route
  // change (plain history.replaceState so the effect above never re-fires).
  useEffect(() => {
    let ticking = false

    function syncUrlToScroll() {
      ticking = false
      if (suppressSpyRef.current) return

      let current = SPY_ORDER[0]
      for (const id of SPY_ORDER) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top - HEADER_OFFSET <= 0) current = id
      }

      const seg = PATH_BY_ELEMENT_ID[current] ?? ''
      const newPath = seg ? `${BASE}/${seg}` : `${BASE}/`
      if (window.location.pathname !== newPath) {
        window.history.replaceState(null, '', newPath)
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(syncUrlToScroll)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="pb-16">
      <Header />
      <Hero />
      <BookSection />
      <GuaranteeBanner />
      <FacingSection />
      <TreatmentsSection />
      <TransformationSection />
      <CtaBanner />
      <Footer />
      <StickyBottomCta />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/thankyou" element={<ThankYou />} />
      <Route path="/:section?" element={<Home />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App

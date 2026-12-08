import { useEffect } from 'react'
import { Routes, Route, useParams, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import StatsBanner from './components/StatsBanner'
import TransformationSection from './components/TransformationSection'
// import BeforeAfterSection from './components/BeforeAfterSection'
import FacingSection from './components/FacingSection'
import TreatmentsSection from './components/TreatmentsSection'
import WhyTrustUs from './components/WhyTrustUs'
import CtaBanner from './components/CtaBanner'
import Footer from './components/Footer'
import StickyBottomCta from './components/StickyBottomCta'
import ThankYou from './components/ThankYou'

const BASE_PATH = '/skin-clinic'
const SECTION_IDS = ['hero', 'problems', 'treatments', 'why-us', 'reviews', 'book', 'contact']

const Home = () => {
  const { section } = useParams()

  useEffect(() => {
    if (!section) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
  }, [section])

  // Keep the URL in sync with whichever section is on screen while scrolling,
  // without pushing new history entries or fighting the click-triggered scroll above.
  useEffect(() => {
    const sections = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length === 0) return
        const topMost = visible.reduce((a, b) =>
          a.boundingClientRect.top < b.boundingClientRect.top ? a : b
        )
        const id = topMost.target.id
        const path = `${BASE_PATH}${id === 'hero' ? '/' : `/${id}`}`
        if (window.location.pathname !== path) {
          window.history.replaceState(null, '', path)
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Hero />
      <StatsBanner />
      <FacingSection />
      <TreatmentsSection />
      <WhyTrustUs />
      <TransformationSection />
      <CtaBanner />
    </>
  )
}

function App() {
  return (
    <div className="pb-16">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/thankyou" element={<ThankYou />} />
        <Route path="/:section" element={<Home />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <StickyBottomCta />
    </div>
  )
}

export default App

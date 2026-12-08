import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import SpecialistSection from './components/SpecialistSection'
import ClinicSection from './components/ClinicSection'
import TreatmentsSection from './components/TreatmentsSection'
import TrustSection from './components/TrustSection'
import TestimonialsSection from './components/TestimonialsSection'
import ConsultationSection from './components/ConsultationSection'
import LocationSection from './components/LocationSection'
import FAQSection from './components/FAQSection'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import StickyMobileBar from './components/StickyMobileBar'
import ConsultationPopup from './components/ConsultationPopup'
import { sectionIdFromPath } from './data/clinic'

function App() {
  useEffect(() => {
    const jumpToPath = () => {
      const id = sectionIdFromPath(window.location.pathname)
      document.getElementById(id)?.scrollIntoView({ block: 'start' })
    }
    jumpToPath()
    window.addEventListener('popstate', jumpToPath)
    return () => window.removeEventListener('popstate', jumpToPath)
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <ConsultationSection />
        <SpecialistSection />
        <ClinicSection />
        <TreatmentsSection />
        <TrustSection />
        <TestimonialsSection />
        <LocationSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <div className="h-[72px] md:hidden" aria-hidden="true" />
      <StickyMobileBar />
      <ConsultationPopup />
    </>
  )
}

export default App

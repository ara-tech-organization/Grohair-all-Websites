import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import GuaranteeBanner from './components/GuaranteeBanner'
import TransformationSection from './components/TransformationSection'
import FacingSection from './components/FacingSection'
import TreatmentsSection from './components/TreatmentsSection'
import CtaBanner from './components/CtaBanner'
import Footer from './components/Footer'
import StickyBottomCta from './components/StickyBottomCta'
import CallPopup from './components/CallPopup'
import ThankYou from './components/ThankYou'

function Home() {
  const [showCallPopup, setShowCallPopup] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowCallPopup(true), 5000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="pb-16">
      <Header />
      <Hero />
      <GuaranteeBanner />
      <FacingSection />
      <TreatmentsSection />
      <TransformationSection />
      <CtaBanner />
      <Footer />
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[425px] min-w-[320px] z-50 flex flex-col">
        <StickyBottomCta onCallClick={() => setShowCallPopup(true)} />
      </div>
      <CallPopup open={showCallPopup} onClose={() => setShowCallPopup(false)} />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/thankyou" element={<ThankYou />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App

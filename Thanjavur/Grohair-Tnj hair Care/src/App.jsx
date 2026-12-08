import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import GuaranteeBanner from './components/GuaranteeBanner'
import TransformationSection from './components/TransformationSection'
import BeforeAfterSection from './components/BeforeAfterSection'
import FacingSection from './components/FacingSection'
import TreatmentsSection from './components/TreatmentsSection'
import CtaBanner from './components/CtaBanner'
import Footer from './components/Footer'
import StickyBottomCta from './components/StickyBottomCta'
import CookieConsent from './components/CookieConsent'
import ThankYou from './components/ThankYou'

function Home() {
  const [consentGiven, setConsentGiven] = useState(() => {
    try {
      return Boolean(localStorage.getItem('cookieConsent'))
    } catch (e) {
      return true
    }
  })

  return (
    <div className="pb-16">
      <Header />
      <Hero />
      <GuaranteeBanner />
      <BeforeAfterSection />
      <FacingSection />
      <TreatmentsSection />
      <TransformationSection />
      <CtaBanner />
      <Footer />
      {consentGiven ? (
        <StickyBottomCta />
      ) : (
        <CookieConsent onDismiss={() => setConsentGiven(true)} />
      )}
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

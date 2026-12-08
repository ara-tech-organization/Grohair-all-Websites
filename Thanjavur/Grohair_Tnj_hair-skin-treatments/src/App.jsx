import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import HairTreatments from './components/HairTreatments'
import SkinTreatments from './components/SkinTreatments'
import Consultation from './components/Consultation'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import ThankYou from './components/ThankYou'
import CookieConsent from './components/CookieConsent'
import './App.css'

function HomePage({ scrolled }) {
  return (
    <>
      <Navbar scrolled={scrolled} />
      <Hero />
      {/* <Services /> */}
      <WhyUs />
      <HairTreatments />
      <SkinTreatments />
      <Consultation />
      {/* <Process /> */}
      {/* <Testimonials /> */}
      <Footer />
    </>
  )
}

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage scrolled={scrolled} />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <CookieConsent />
    </>
  )
}

export default App

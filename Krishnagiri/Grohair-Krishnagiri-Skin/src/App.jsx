import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import WhyChooseUs from './components/WhyChooseUs'
import Treatments from './components/Treatments'
import BeforeAfter from './components/BeforeAfter'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import MobileStickyBar from './components/MobileStickyBar'
import Footer from './components/Footer'
import FormPopup from './components/FormPopup'
import ThankYouPage from './components/ThankYouPage'
import { NAV_LINKS } from './data/site'

const FORM_POPUP_DELAY_MS = 3000
const isThankYouPage = window.location.pathname.replace(/\/+$/, '').endsWith('/thank-you')

function App() {
  if (isThankYouPage) {
    return <ThankYouPage />
  }

  return <Landing />
}

function Landing() {
  const [formPopupOpen, setFormPopupOpen] = useState(false)

  useEffect(() => {
    const path = window.location.pathname
    const link = NAV_LINKS.find((l) => l.path === path)
    if (!link || link.href === '#home') return

    let attempts = 0
    const tryScroll = () => {
      const target = document.querySelector(link.href)
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' })
      } else if (attempts < 20) {
        attempts += 1
        requestAnimationFrame(tryScroll)
      }
    }
    requestAnimationFrame(tryScroll)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setFormPopupOpen(true)
    }, FORM_POPUP_DELAY_MS)

    return () => clearTimeout(timer)
  }, [])

  const closeFormPopup = useCallback(() => setFormPopupOpen(false), [])

  const scrollToForm = useCallback(() => {
    document.querySelector('#booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <>
      <Header onBookClick={scrollToForm} />
      <main>
        <Hero />
        <WhyChooseUs />
        <Treatments onCtaClick={scrollToForm} />
        <BeforeAfter onCtaClick={scrollToForm} />
        <Reviews />
        <FAQ />
        <FinalCTA onBookClick={scrollToForm} />
      </main>
      <Footer />
      <MobileStickyBar onBookClick={scrollToForm} />
      <FormPopup open={formPopupOpen} onClose={closeFormPopup} />
    </>
  )
}

export default App

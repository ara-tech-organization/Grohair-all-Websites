import { useEffect, useRef, useState } from 'react'
import Header                from './components/Header'
import Hero                  from './components/Hero'
import GuaranteeBanner       from './components/GuaranteeBanner'
import TransformationSection from './components/TransformationSection'
// import BeforeAfterSection    from './components/BeforeAfterSection'
import FacingSection         from './components/FacingSection'
import TreatmentsSection     from './components/TreatmentsSection'
import CtaBanner             from './components/CtaBanner'
import Footer                from './components/Footer'
import StickyBottomCta       from './components/StickyBottomCta'
import CookieConsent         from './components/CookieConsent'

function App() {
  const bottomBarRef = useRef(null)
  const [bottomBarHeight, setBottomBarHeight] = useState(64)

  useEffect(() => {
    const el = bottomBarRef.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => setBottomBarHeight(entry.contentRect.height))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div style={{ paddingBottom: bottomBarHeight }}>
      <Header />
      <Hero />
      <GuaranteeBanner />
      {/* <BeforeAfterSection /> */}
      <FacingSection />
      <TreatmentsSection />
      <TransformationSection />
      <CtaBanner />
      <Footer />
      <div ref={bottomBarRef} className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[425px] min-w-[320px] z-50 flex flex-col">
        <CookieConsent />
        <StickyBottomCta />
      </div>
    </div>
  )
}

export default App

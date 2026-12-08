import Hero from '../components/Hero'
import ClinicHighlights from '../components/ClinicHighlights'
import PopularTreatments from '../components/PopularTreatments'
import WhyChooseUs from '../components/WhyChooseUs'
import TreatmentSpotlight from '../components/BeforeAfter'
import OurPromise from '../components/Testimonials'
import Specialties from '../components/DoctorsPreview'
import Reviews from '../components/Reviews'
import CTABanner from '../components/CTABanner'
import PageMeta from '../components/PageMeta'

export default function Home() {
  return (
    <>
      <PageMeta
        title="Advanced GroHair & GloSkin — Hair & Skin Clinic, Nellore"
        description="Advanced GroHair & GloSkin — a hair and skin clinic in Nellore offering doctor-led, personalised hair restoration, skin care and aesthetic treatments."
      />
      <Hero />
      <ClinicHighlights />
      <PopularTreatments />
      <WhyChooseUs />
      <Specialties />
      <TreatmentSpotlight />
      <OurPromise />
      <Reviews />
      <CTABanner />
    </>
  )
}

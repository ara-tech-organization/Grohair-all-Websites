
import { NewHeader } from "@/components/newheader"
import NewHairClinicHero from "@/components/newhero"
import NewTrustHighlights from "@/components/HairSolutionsSection"
import Newproblem from "@/components/newproblem"
import Newsolution from "@/components/newsolution"
import NewProcessTimeline from "@/components/newprocess"
import NewTestimonials from "@/components/newtestimonials"
import NewBeforeAfterGallery from "@/components/StorySection"
import Newcta from "@/components/newcta"
import NewCombinedSection from "@/components/newcombined"
import FaqSection from "@/components/newfaq"
import NewFooter from "@/components/newfooter"
import CombinedSection from "@/components/consultation-modal"
import HairProblemsSection from "@/components/HairProblemsSection"
import HeroSection from "@/components/newhero"
import StorySection from "@/components/StorySection"
import HairSolutionsSection from "@/components/HairSolutionsSection"
import HairBannerTailwind from "@/components/newproblem"
import HairBanner from "@/components/newproblem"
import VideoTestimonialsSection from "@/components/newprocess"
import WhyChooseAdgro from "@/components/newtestimonials"
import { Footer } from "react-day-picker"
import GetInTouchForm from "@/components/avinashipopup"
import NumbersSection from "@/components/StorySection"
import HairTransformCarousel from "@/components/HairProblemsSection"
import WhyGrohairSection from "@/components/HairSolutionsSection"
import HairHeroVideoSection from "@/components/newproblem"
import HairConcernsSection from "@/components/newsolution"
import UspStrip from "@/components/newprocess"
import { FAQSection } from "@/components/faq-section"
import GrohairFooter from "@/components/newfooter"
import TestimonialsSection from "@/components/newcta"
import ClinicLocationMap from "@/components/consultation-modal"




export default function HomePage() {
  return (
    <>
    <main className="min-h-screen">
      <NewHeader />
      
      <HeroSection />
   
            <section id="gallery">
       <NumbersSection />
       </section>
       <HairTransformCarousel />
          <WhyGrohairSection />
      <HairHeroVideoSection />
      <section id="services">
      <HairConcernsSection />
      </section>
      <UspStrip />
      <TestimonialsSection />


      <FaqSection />
      <GrohairFooter />    
    </main>
    </>
  )
}

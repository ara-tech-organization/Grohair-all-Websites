import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import HairTreatmentDetail from './pages/HairTreatmentDetail'
import SkinTreatmentDetail from './pages/SkinTreatmentDetail'
import Appointment from './pages/Appointment'
import Contact from './pages/Contact'
import ThankYou from './pages/ThankYou'
import PrivacyPolicy from './pages/PrivacyPolicy'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="Services" element={<Services />} />
          <Route path="Services/hair-treatment/:slug" element={<HairTreatmentDetail />} />
          <Route path="Skin-treatment/:slug" element={<SkinTreatmentDetail />} />
          <Route path="appointment" element={<Appointment />} />
          <Route path="Contact" element={<Contact />} />
          <Route path="thank-you" element={<ThankYou />} />
          <Route path="privacy-policy" element={<PrivacyPolicy key="privacy" defaultTab="privacy" />} />
          <Route path="terms" element={<PrivacyPolicy key="terms" defaultTab="terms" />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

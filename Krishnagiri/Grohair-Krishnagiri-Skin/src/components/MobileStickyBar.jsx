import { PhoneCall, CalendarCheck } from 'lucide-react'
import { CLINIC } from '../data/site'
import './MobileStickyBar.css'

function MobileStickyBar({ onBookClick }) {
  return (
    <div className="sticky-bar">
      <a href={CLINIC.phoneHref} className="sticky-bar__btn sticky-bar__btn--call">
        <PhoneCall size={18} />
        Call Now
      </a>
      <button type="button" className="sticky-bar__btn sticky-bar__btn--book" onClick={onBookClick}>
        <CalendarCheck size={18} />
        Book Consultation
      </button>
    </div>
  )
}

export default MobileStickyBar

import heroBg from '../assets/bg-hero.jpg'
import BookingForm from './BookingForm'
import AutoBookingPopup from './AutoBookingPopup'

const ClipboardCheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="8" y="2" width="8" height="4" rx="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="M9 14l2 2 4-4" />
  </svg>
)

const ClockCheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M9 12l2 2 4-4" />
  </svg>
)

const LockIcon = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
)

const trustChecklist = [
  { icon: ClipboardCheckIcon, text: 'Skin analysis before any treatment is recommended' },
  { icon: ClockCheckIcon, text: 'Consultation with a certified dermatologist' },
  { icon: LockIcon, text: 'Your details are never shared or sold' },
]

export default function Hero() {
  return (
    <>
      {/* Hero section */}
      <section
        id="hero"
        className="relative w-full flex flex-col bg-[#0a0a0a]"
      >
        {/* Background image layer */}
        {heroBg && (
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${heroBg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center top',
            }}
          />
        )}

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 flex flex-col items-center text-center px-6 pt-10 pb-8">
          <div className="w-full max-w-[360px]">
            <h1 className="text-[28px] leading-[34px] font-extrabold text-white mb-4 drop-shadow-md">
              Coimbatore Trusted Skin Treatment Clinic
            </h1>

            <div className="grid grid-cols-3 gap-2 mb-5">
              {['Expert Dermatologists', '20+ Years Experience', '4.8 Google Rated'].map((label) => (
                <div
                  key={label}
                  className="badge-shimmer flex items-center justify-center text-center border border-white/25 rounded-[10px] px-2 py-3"
                >
                  <span className="text-[11px] text-white font-bold leading-snug">{label}</span>
                </div>
              ))}
            </div>

            <p className="text-[14px] text-white/80 leading-relaxed drop-shadow-md mb-5">
              Skin problems or aging concerns? Get expert diagnosis and personalized treatment from Advanced skin specialists.
            </p>

            <a
              href="#book"
              className="btn-shimmer cta-pulse w-full text-white text-[15px] font-bold py-3.5 rounded-[12px] flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              Book a Consultation
            </a>
          </div>
        </div>
      </section>

      {/* Booking form section */}
      <section
        className="relative w-full flex flex-col bg-gray-50"
        style={{ minHeight: 'auto' }}
      >
        <div className="relative z-10 flex flex-col items-center text-center px-6 pt-10 pb-6 flex-1 justify-center">

          {/* Form heading */}
          <div className="mb-5 text-center w-full max-w-[360px]">
            <h2 className="text-[24px] leading-[30px] font-extrabold text-gray-900">
              Book a Consultation in<br /><span className="text-red-700">Coimbatore</span>
            </h2>
          </div>

          {/* Trust checklist */}
          <ul className="w-full max-w-[360px] flex flex-col gap-3 text-left bg-red-50 rounded-[14px] px-4 py-4 mb-4">
            {trustChecklist.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.text} className="flex items-center gap-3 text-[13px] text-gray-900 font-medium">
                  <span className="shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-red-700/10 text-red-700">
                    <Icon />
                  </span>
                  <span>{item.text}</span>
                </li>
              )
            })}
          </ul>

          {/* Booking form card */}
          <BookingForm />

        </div>
      </section>

      <AutoBookingPopup />
    </>
  )
}

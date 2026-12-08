import { motion } from 'framer-motion'
import { Phone, CalendarCheck, MessageCircle } from 'lucide-react'
import { business, waLink, sectionPath, scrollToSection } from '../data/clinic'

export default function StickyMobileBar() {
  return (
    <>
      {/* Phones: flush, full-width dock bar */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5, ease: 'easeOut' }}
        className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 backdrop-blur md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        aria-label="Quick contact"
      >
        <div className="flex items-center gap-2 px-3 py-3 xs:gap-3 xs:px-4">
          <a
            href={`tel:${business.phoneTel}`}
            className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-brand-600 px-2 text-[13.5px] font-semibold text-brand-600 transition-colors active:bg-brand-50 xs:gap-2 xs:px-4 xs:text-sm"
          >
            <Phone className="size-4 shrink-0 xs:size-[18px]" strokeWidth={2.25} />
            Call Now
          </a>
          <a
            href={sectionPath('book')}
            onClick={scrollToSection('book')}
            className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-full bg-brand-600 px-2 text-[13.5px] font-semibold text-white shadow-lift transition-colors active:bg-brand-700 xs:gap-2 xs:px-4 xs:text-sm"
          >
            <CalendarCheck className="size-4 shrink-0 xs:size-[18px]" strokeWidth={2.25} />
            <span className="xs:hidden">Book Now</span>
            <span className="hidden xs:inline">Book Consultation</span>
          </a>
        </div>
      </motion.div>

      {/* Tablets & desktop: floating round quick-contact buttons */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5, ease: 'easeOut' }}
        className="fixed right-6 bottom-6 z-50 hidden flex-col items-end gap-3 md:flex"
        aria-label="Quick contact"
      >
        <a
          href={waLink('Hi, I would like to book a skin consultation.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative flex size-14 items-center justify-center rounded-full bg-brand-200 text-brand-700 shadow-lift transition-transform hover:scale-105 active:scale-95"
        >
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-soft transition-opacity group-hover:opacity-100">
            WhatsApp
          </span>
          <MessageCircle className="size-6" strokeWidth={2.25} />
        </a>
        <a
          href={`tel:${business.phoneTel}`}
          aria-label="Call Now"
          className="group relative flex size-14 items-center justify-center rounded-full bg-brand-200 text-brand-700 shadow-lift transition-transform hover:scale-105 active:scale-95"
        >
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-soft transition-opacity group-hover:opacity-100">
            Call Now
          </span>
          <Phone className="size-6" strokeWidth={2.25} />
        </a>
      </motion.div>
    </>
  )
}

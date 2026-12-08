import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircleQuestion, ArrowRight, ChevronDown, Phone, MessageCircle } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import { faqs, business, waLink } from '../data/clinic'

export default function FAQSection() {
  const [active, setActive] = useState(0)
  const [openCard, setOpenCard] = useState(0)
  const current = faqs[active]
  const itemRefs = useRef([])
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    itemRefs.current[active]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })
  }, [active])

  const toggleCard = (i) => setOpenCard((prev) => (prev === i ? -1 : i))

  return (
    <section id="faq" className="relative bg-mist py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-brand-50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="FAQ"
          title="Common questions, answered plainly"
          description="Pick a question to see the answer — or reach us directly for anything else."
          align="center"
        />

        <div className="mt-10 space-y-3 lg:hidden">
          {faqs.map((item, i) => {
            const isOpen = openCard === i
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-soft"
              >
                <button
                  type="button"
                  onClick={() => toggleCard(i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-3 px-5 py-4 text-left"
                >
                  <span className={`text-xs font-bold tabular-nums ${isOpen ? 'text-brand-600' : 'text-brand-300'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 text-[14.5px] font-semibold leading-snug text-ink">{item.q}</span>
                  <ChevronDown
                    className={`size-4 shrink-0 text-brand-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2.25}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-[14px] leading-relaxed text-muted">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}

          <div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-black/5 bg-white px-5 py-5 text-center shadow-soft">
            <p className="text-[13px] text-muted">Still have a question?</p>
            <a
              href={`tel:${business.phoneTel}`}
              className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-brand-600 px-4 text-[13px] font-semibold text-brand-600 hover:bg-brand-50"
            >
              <Phone className="size-3.5" strokeWidth={2.25} /> Call Now
            </a>
            <a
              href={waLink('Hi, I have a question about a skin consultation.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-brand-600 px-4 text-[13px] font-semibold text-white shadow-lift hover:bg-brand-700"
            >
              <MessageCircle className="size-3.5" strokeWidth={2.25} /> WhatsApp
            </a>
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ staggerChildren: 0.05 }}
          className="mt-12 hidden items-start gap-8 lg:grid lg:grid-cols-[minmax(0,380px)_1fr]"
        >
          <div className="space-y-2.5">
            {faqs.map((item, i) => {
              const isActive = active === i
              return (
                <motion.button
                  key={item.q}
                  ref={(el) => (itemRefs.current[i] = el)}
                  type="button"
                  onClick={() => setActive(i)}
                  variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  aria-pressed={isActive}
                  className={`group flex w-full shrink-0 items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 ${
                    isActive
                      ? 'border-brand-300 bg-brand-100 shadow-soft'
                      : 'border-black/5 bg-white hover:border-brand-200 hover:bg-brand-50/50'
                  }`}
                >
                  <span className={`text-xs font-bold tabular-nums ${isActive ? 'text-brand-500' : 'text-brand-300'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`flex-1 text-[14.5px] font-semibold leading-snug ${isActive ? 'text-brand-800' : 'text-ink'}`}>
                    {item.q}
                  </span>
                  <ArrowRight
                    className={`size-4 shrink-0 transition-transform duration-200 ${
                      isActive ? 'text-brand-600' : 'text-brand-300 group-hover:translate-x-0.5'
                    }`}
                    strokeWidth={2.5}
                  />
                </motion.button>
              )
            })}
          </div>

          <div className="sticky top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="rounded-[1.75rem] border border-black/5 bg-white p-6 shadow-soft sm:p-8"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <MessageCircleQuestion className="size-6" strokeWidth={2.25} />
                </span>
                <h3 className="mt-5 text-xl font-semibold leading-snug text-ink sm:text-[1.375rem]">{current.q}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{current.a}</p>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-black/5 pt-6">
                  <p className="text-[13px] text-muted">Still have a question?</p>
                  <a
                    href={`tel:${business.phoneTel}`}
                    className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-brand-600 px-4 text-[13px] font-semibold text-brand-600 hover:bg-brand-50"
                  >
                    <Phone className="size-3.5" strokeWidth={2.25} /> Call Now
                  </a>
                  <a
                    href={waLink('Hi, I have a question about a skin consultation.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-brand-600 px-4 text-[13px] font-semibold text-white shadow-lift hover:bg-brand-700"
                  >
                    <MessageCircle className="size-3.5" strokeWidth={2.25} /> WhatsApp
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

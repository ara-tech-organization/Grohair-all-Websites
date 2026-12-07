import { useEffect, useRef, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const issues = [
  {
    emoji: '🔴',
    title: 'Acne Breakouts?',
    line: "Struggling with stubborn pimples or acne? Don't let it affect your confidence — get expert treatment to clear your skin and prevent scarring.",
  },
  {
    emoji: '🟠',
    title: 'Dark Spots & Hyperpigmentation?',
    line: 'Tired of uneven skin tone and dark spots? Sun damage or post-acne scars can worsen over time — consult a specialist to brighten and even out your skin.',
  },
  {
    emoji: '🟡',
    title: 'Fine Lines and Wrinkles?',
    line: 'Noticing wrinkles or sagging skin? It could be a sign of skin aging or sun damage — revitalize your skin with targeted anti-aging treatments.',
  },
  {
    emoji: '🟢',
    title: 'Dry, Dehydrated Skin?',
    line: 'Skin feeling tight, flaky, or rough? Environmental factors and lack of moisture can cause this — restore hydration and smoothness with nourishing skin care treatments.',
  },
]

export default function FacingSection() {
  const sectionRef = useScrollReveal()
  const [active, setActive] = useState(0)
  const timerRef = useRef(null)

  const startAuto = () => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % issues.length)
    }, 2000)
  }

  useEffect(() => {
    startAuto()
    return () => clearInterval(timerRef.current)
  }, [])

  const goTo = (i) => { setActive(i); startAuto() }
  const prev = () => goTo((active - 1 + issues.length) % issues.length)
  const next = () => goTo((active + 1) % issues.length)
  const item = issues[active]

  return (
    <section id="problems" ref={sectionRef} className="reveal px-4 py-8 bg-white text-center scroll-mt-20">
      {/* Heading */}
      <h2 className="text-[20px] font-extrabold text-gray-900 mb-1">
        Are you facing <span className="text-red-600">Skin Problems?</span>
      </h2>
      <p className="text-[12px] text-gray-400 mb-6">
        Identify your concern and get the right treatment
      </p>

      {/* Carousel */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous"
          className="shrink-0 w-[34px] h-[34px] rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-700 active:bg-gray-200 transition-colors"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex-1 min-h-[180px] bg-gray-50 border border-gray-200 rounded-2xl px-5 py-6 flex flex-col items-center justify-center shadow-sm">
          <span className="text-[32px] mb-2.5">{item.emoji}</span>
          <p className="text-[20px] font-extrabold text-gray-900 mb-3">{item.title}</p>
          <p className="text-[14px] leading-relaxed text-gray-600">{item.line}</p>
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next"
          className="shrink-0 w-[34px] h-[34px] rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-700 active:bg-gray-200 transition-colors"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {issues.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-red-600' : 'w-2 bg-gray-200'}`}
          />
        ))}
      </div>

      {/* CTA link */}
      <a
        href="tel:+919047466900"
        className="mt-6 flex items-center justify-center gap-2 text-red-700 text-[13px] font-semibold"
      >
        Talk to a doctor now
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>
    </section>
  )
}

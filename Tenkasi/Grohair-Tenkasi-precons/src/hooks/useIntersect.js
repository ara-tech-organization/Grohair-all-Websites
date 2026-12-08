import { useEffect, useRef } from 'react'

/**
 * Attach the returned ref to a section. When the section scrolls into view,
 * an `in-view` class is added to it, which triggers the CSS reveal animations
 * on any `.reveal*` descendants (including ones rendered/remounted later,
 * e.g. the mobile testimonials carousel).
 */
export function useIntersect(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reveal = () => el.classList.add('in-view')

    // Safety fallback: if the observer never fires, reveal after 1.5s —
    // but ONLY if the section is already in view. Below-the-fold sections
    // must keep waiting so they still fade up when scrolled into view.
    const fallback = setTimeout(() => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) reveal()
    }, 1500)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal()
            observer.disconnect()
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px', ...options }
    )

    observer.observe(el)

    return () => {
      clearTimeout(fallback)
      observer.disconnect()
    }
  }, [])

  return ref
}

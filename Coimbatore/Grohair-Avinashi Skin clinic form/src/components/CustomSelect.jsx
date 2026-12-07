import { useEffect, useRef, useState } from 'react'

const LIST_MAX_HEIGHT = 224 // px, rough estimate used only to decide flip direction

export default function CustomSelect({ name, value, onSelect, placeholder, options }) {
  const [open, setOpen] = useState(false)
  const [openUp, setOpenUp] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function toggleOpen() {
    if (!open && ref.current) {
      const rect = ref.current.getBoundingClientRect()
      const spaceBelow = window.innerHeight - rect.bottom
      const spaceAbove = rect.top
      setOpenUp(spaceBelow < LIST_MAX_HEIGHT && spaceAbove > spaceBelow)
    }
    setOpen((o) => !o)
  }

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        onClick={toggleOpen}
        className={`w-full flex items-center justify-between bg-white text-[14px] px-4 py-3 rounded-[14px] outline-none border border-gray-200 focus:border-red-700 focus:ring-1 focus:ring-red-700 transition-all [-webkit-tap-highlight-color:transparent] ${value ? 'text-gray-900' : 'text-gray-400'}`}
      >
        <span>{value || placeholder}</span>
        <svg
          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          className={`w-4 h-4 text-gray-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <ul className={`absolute z-20 w-full rounded-[14px] border border-gray-100 bg-white shadow-2xl ${openUp ? 'bottom-full mb-2' : 'top-full mt-2'}`}>
          {options.map((opt) => (
            <li key={opt}>
              <button
                type="button"
                onClick={() => { onSelect(name, opt); setOpen(false) }}
                className={`w-full text-left px-4 py-3 text-[14px] outline-none transition-colors hover:bg-gray-50 focus:bg-gray-50 active:bg-gray-50 [-webkit-tap-highlight-color:transparent] ${opt === value ? 'text-red-700 font-semibold' : 'text-gray-800'}`}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function CustomSelect({ id, value, onChange, options, placeholder = 'Select an option', openUp = false }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onClickOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    const onKeyDown = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        id={id}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-12 w-full items-center justify-between rounded-xl border border-black/10 bg-white px-4 text-[15px] outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
      >
        <span className={value ? 'text-ink' : 'text-muted'}>{value || placeholder}</span>
        <ChevronDown
          className={`size-4 shrink-0 text-muted transition-transform ${open ? 'rotate-180' : ''}`}
          strokeWidth={2.25}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className={`absolute z-20 max-h-64 w-full overflow-auto rounded-xl border border-black/10 bg-white p-1.5 shadow-soft ${
            openUp ? 'bottom-full mb-1.5' : 'mt-1.5'
          }`}
        >
          {options.map((opt) => (
            <li key={opt}>
              <button
                type="button"
                role="option"
                aria-selected={value === opt}
                onClick={() => {
                  onChange(opt)
                  setOpen(false)
                }}
                className={`block w-full rounded-lg px-3 py-2.5 text-left text-[14px] transition-colors ${
                  value === opt ? 'bg-brand-50 font-medium text-brand-700' : 'text-ink hover:bg-black/5'
                }`}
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

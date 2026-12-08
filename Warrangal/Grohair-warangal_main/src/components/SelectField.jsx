import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check, ChevronDown } from "lucide-react";

/**
 * Custom dropdown shared by the Appointment and Contact forms.
 * `onChange` receives an event-like `{ target: { value } }` so it works with
 * the same `update(key)` handlers used by native inputs.
 */
export default function SelectField({
  label,
  id,
  value,
  onChange,
  error,
  groups,
  options,
  placeholder = "Select",
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  const sections = groups ?? [{ label: null, options: options ?? [] }];

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pick = (option) => {
    onChange({ target: { value: option } });
    setOpen(false);
  };

  return (
    <div ref={rootRef} className="relative">
      <label htmlFor={id} className="label-base mb-2 block">
        {label}
      </label>

      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="input-base flex w-full cursor-pointer items-center justify-between gap-3 pr-4 text-left"
      >
        <span className={`truncate ${value ? "text-ink-900" : "text-ink-400"}`}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 flex-none text-ink-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 thin-scrollbar z-30 mt-2 max-h-72 overflow-y-auto rounded-2xl bg-white p-2 shadow-card ring-1 ring-ink-100"
          >
            {sections.map((section, i) => (
              <li key={section.label ?? i} role="presentation">
                {section.label && (
                  <div className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
                    {section.label}
                  </div>
                )}
                <ul role="presentation">
                  {section.options.map((o) => {
                    const active = o === value;
                    return (
                      <li key={o} role="presentation">
                        <button
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => pick(o)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                            active
                              ? "bg-brand-50 font-medium text-brand-700"
                              : "text-ink-700 hover:bg-ink-50"
                          }`}
                        >
                          <span>{o}</span>
                          {active && <Check className="h-4 w-4 flex-none" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      {error && (
        <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-brand-700">
          <AlertCircle className="h-3 w-3" />
          {error}
        </p>
      )}
    </div>
  );
}

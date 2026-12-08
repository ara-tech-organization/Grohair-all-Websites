import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export default function CustomSelect({
  id,
  value,
  onChange,
  options = [],
  groups,
  placeholder,
  disabled,
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef(null);

  const flat = groups ? groups.flatMap((g) => g.options) : options;

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const select = (v) => {
    onChange({ target: { value: v } });
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (disabled) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setActive(Math.max(flat.indexOf(value), 0));
        return;
      }
      const dir = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + dir + flat.length) % flat.length);
    } else if (e.key === "Enter" || e.key === " ") {
      if (open && active >= 0) {
        e.preventDefault();
        select(flat[active]);
      } else if (!open) {
        e.preventDefault();
        setOpen(true);
        setActive(Math.max(flat.indexOf(value), 0));
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const renderOption = (o) => {
    const selected = o === value;
    const isActive = flat[active] === o;
    return (
      <li
        key={o}
        role="option"
        aria-selected={selected}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => select(o)}
        onMouseEnter={() => setActive(flat.indexOf(o))}
        className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
          isActive ? "bg-brand-50 text-brand-700" : "text-ink-700"
        } ${selected ? "font-semibold" : "font-medium"}`}
      >
        {o}
        {selected && <Check className="h-4 w-4 text-brand-600" />}
      </li>
    );
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        id={id}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          if (disabled) return;
          setOpen((v) => !v);
          setActive(Math.max(flat.indexOf(value), 0));
        }}
        onKeyDown={onKeyDown}
        className={`input-base flex items-center justify-between text-left shadow-none focus:ring-0 focus:border-ink-200 ${
          disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
        } ${value ? "" : "text-ink-400"}`}
      >
        <span className="truncate">{value || placeholder}</span>
        <ChevronDown
          className={`h-4 w-4 flex-none text-ink-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="thin-scroll absolute left-0 right-0 z-30 mt-2 max-h-72 overflow-auto rounded-2xl border border-ink-100 bg-white p-1.5 shadow-card"
        >
          {groups
            ? groups.map((g) => (
                <li key={g.label}>
                  <div className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
                    {g.label}
                  </div>
                  <ul>{g.options.map(renderOption)}</ul>
                </li>
              ))
            : options.map(renderOption)}
        </ul>
      )}
    </div>
  );
}

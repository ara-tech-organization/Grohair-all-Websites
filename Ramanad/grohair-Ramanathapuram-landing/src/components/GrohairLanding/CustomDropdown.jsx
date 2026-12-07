import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown } from 'lucide-react';
import styles from './GrohairLanding.module.css';

const CustomDropdown = ({ name, value, onChange, placeholder, options, groups }) => {
  const [open, setOpen] = useState(false);
  const [panelStyle, setPanelStyle] = useState({});
  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);

  const updatePosition = () => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    setPanelStyle({
      position: 'fixed',
      top: rect.bottom + 8,
      left: rect.left,
      width: rect.width,
    });
  };

  useEffect(() => {
    if (!open) return;

    updatePosition();

    const handleClickOutside = (e) => {
      const inWrapper = wrapperRef.current && wrapperRef.current.contains(e.target);
      const inPanel = panelRef.current && panelRef.current.contains(e.target);
      if (!inWrapper && !inPanel) {
        setOpen(false);
      }
    };
    const handleReposition = () => updatePosition();

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', handleReposition, true);
    window.addEventListener('resize', handleReposition);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleReposition, true);
      window.removeEventListener('resize', handleReposition);
    };
  }, [open]);

  const selectValue = (val) => {
    onChange(name, val);
    setOpen(false);
  };

  return (
    <div className={styles.customDropdown} ref={wrapperRef}>
      <button
        type="button"
        ref={triggerRef}
        className={`${styles.formInput} ${styles.dropdownTrigger}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className={value ? styles.dropdownValue : styles.dropdownPlaceholder}>
          {value || placeholder}
        </span>
        <ChevronDown
          size={18}
          className={`${styles.dropdownIcon} ${open ? styles.dropdownIconOpen : ''}`}
        />
      </button>

      {open &&
        createPortal(
          <div ref={panelRef} className={styles.dropdownPanel} style={panelStyle} role="listbox">
            {options &&
              options.map((opt) => (
                <div
                  key={opt}
                  role="option"
                  aria-selected={value === opt}
                  className={`${styles.dropdownOption} ${value === opt ? styles.dropdownOptionActive : ''}`}
                  onClick={() => selectValue(opt)}
                >
                  {opt}
                </div>
              ))}

            {groups &&
              groups.map((group) => (
                <div key={group.label} className={styles.dropdownGroup}>
                  <div className={styles.dropdownGroupLabel}>{group.label}</div>
                  {group.options.map((opt) => (
                    <div
                      key={opt}
                      role="option"
                      aria-selected={value === opt}
                      className={`${styles.dropdownOption} ${value === opt ? styles.dropdownOptionActive : ''}`}
                      onClick={() => selectValue(opt)}
                    >
                      {opt}
                    </div>
                  ))}
                </div>
              ))}
          </div>,
          document.body
        )}
    </div>
  );
};

export default CustomDropdown;

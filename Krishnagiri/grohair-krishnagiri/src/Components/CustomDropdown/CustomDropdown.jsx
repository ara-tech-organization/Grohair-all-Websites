import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { ChevronDown } from "lucide-react";
import styles from "./CustomDropdown.module.css";

// groups: [{ label?: string, options: [{ value, label }] }]
const CustomDropdown = ({
  name,
  value,
  placeholder = "Select",
  groups,
  onChange,
  required,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState({});
  const triggerRef = useRef(null);
  const menuRef = useRef(null);

  const selectedLabel = groups
    .flatMap((g) => g.options)
    .find((opt) => opt.value === value)?.label;

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const spaceBelow = viewportHeight - rect.bottom;
    const maxMenuHeight = 260;
    const openUpward = spaceBelow < maxMenuHeight && rect.top > spaceBelow;

    setMenuStyle({
      position: "fixed",
      left: rect.left,
      width: rect.width,
      top: openUpward ? undefined : rect.bottom + 6,
      bottom: openUpward ? viewportHeight - rect.top + 6 : undefined,
      maxHeight: maxMenuHeight,
    });
  }, []);

  const openMenu = () => {
    updatePosition();
    setIsOpen(true);
  };

  const closeMenu = () => setIsOpen(false);

  const handleSelect = (optionValue) => {
    onChange({ target: { name, value: optionValue } });
    closeMenu();
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleOutsideClick = (e) => {
      if (
        triggerRef.current?.contains(e.target) ||
        menuRef.current?.contains(e.target)
      ) {
        return;
      }
      closeMenu();
    };

    const handleReposition = () => updatePosition();
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeMenu();
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleReposition, true);
    window.addEventListener("resize", handleReposition);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleReposition, true);
      window.removeEventListener("resize", handleReposition);
    };
  }, [isOpen, updatePosition]);

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        ref={triggerRef}
        className={`${styles.trigger} ${isOpen ? styles.triggerOpen : ""}`}
        onClick={() => (isOpen ? closeMenu() : openMenu())}
      >
        <span className={value ? styles.valueText : styles.placeholderText}>
          {selectedLabel || placeholder}
        </span>
        <ChevronDown
          size={18}
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
        />
      </button>

      {/* Hidden input keeps native form validation (`required`) working */}
      <input
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        className={styles.hiddenInput}
        value={value}
        onChange={() => {}}
        required={required}
      />

      {isOpen &&
        createPortal(
          <div
            ref={menuRef}
            className={styles.menu}
            style={menuStyle}
            role="listbox"
          >
            {groups.map((group, gIndex) => (
              <div key={group.label || gIndex} className={styles.group}>
                {group.label && (
                  <div className={styles.groupLabel}>{group.label}</div>
                )}
                {group.options.map((option) => (
                  <div
                    key={option.value}
                    role="option"
                    aria-selected={option.value === value}
                    className={`${styles.option} ${
                      option.value === value ? styles.optionSelected : ""
                    }`}
                    onClick={() => handleSelect(option.value)}
                  >
                    {option.label}
                  </div>
                ))}
              </div>
            ))}
          </div>,
          document.body,
        )}
    </div>
  );
};

export default CustomDropdown;

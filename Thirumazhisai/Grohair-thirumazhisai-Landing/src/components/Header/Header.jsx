import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, Phone, PhoneCall, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import styles from "../GrohairLanding/GrohairLanding.module.css";
import logo from "../../assets/logo.png";
import { NAV_SECTIONS } from "./navSections";

const SECTION_IDS = new Set(NAV_SECTIONS.map((s) => s.id));

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const onLandingPage =
    location.pathname === "/" || SECTION_IDS.has(location.pathname.slice(1));
  const displayedActiveSection = onLandingPage ? activeSection : null;

  // Highlight the nav link for whichever section is in view, and keep the
  // URL in sync (via replaceState so it doesn't spam browser history or
  // re-trigger the route-level scroll effect on every scroll tick).
  useEffect(() => {
    if (!onLandingPage) return;

    const sections = NAV_SECTIONS
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);
    if (!sections.length) return;

    // If we just landed here targeting a specific section (e.g. a nav link
    // clicked from another page), give the scroll-into-view time to finish
    // before letting the observer overwrite the URL with whatever is
    // centered mid-scroll.
    const suppressUntil = window.location.pathname !== "/" ? Date.now() + 900 : 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < suppressUntil) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.id;
          setActiveSection(id);
          if (window.location.pathname !== `/${id}`) {
            window.history.replaceState(null, "", `/${id}`);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onLandingPage]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    if (onLandingPage) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", `/${id}`);
      setActiveSection(id);
    } else {
      navigate(`/${id}`);
    }
  };

  return (
    <>
      {/* Fixed Contact Icons */}
      <div className={styles.fixedIcons}>
        <a href="tel:+919047656789" className={styles.fixedIconCall} aria-label="Call us">
          <Phone size={24} />
        </a>
        <a
          href="https://wa.me/919047656789"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.fixedIconWhatsapp}
          aria-label="WhatsApp"
        >
          <FaWhatsapp size={24} />
        </a>
      </div>

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Link to="/" className={styles.logo}>
            <img src={logo} alt="Grohair Bioskin Logo" className={styles.logoImage} />
          </Link>

          <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
            {NAV_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`/${section.id}`}
                className={`${styles.navLink} ${displayedActiveSection === section.id ? styles.navLinkActive : ""}`}
                onClick={(e) => handleNavClick(e, section.id)}
              >
                {section.label}
              </a>
            ))}
          </nav>

          <div className={styles.headerRight}>
            <a href="tel:+919047656789" className={styles.phone}>
              <span className={styles.phoneIcon}>
                <PhoneCall size={19}></PhoneCall>
              </span>
              +91 90476 56789
            </a>
            <button className={styles.menuToggle} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;

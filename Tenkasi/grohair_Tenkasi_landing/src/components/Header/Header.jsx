import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/img/grohairlogo.png";
import "./Header.css";

// Section links always point at the home route so they work from a legal page
// too; Layout scrolls to the hash once the home route has rendered.
const NAV = [
  { to: "/#home", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/treatments", label: "Treatments" },
  { to: "/faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    // Pinned to the top of the viewport: the whole header stays visible while
    // the page scrolls. Sticking the inner nav alone would not work — a
    // sticky element only sticks within its own parent's box.
    <header className={`gh-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="gh-topbar">
        <div className="gh-container gh-topbar-inner">
          <div className="gh-topbar-contact">
            <a href="tel:+918110956789">
              <i className="fa fa-phone-alt" aria-hidden="true"></i>
              (+91) 81109 56789
            </a>
            <span className="gh-topbar-divider" aria-hidden="true" />
            <a href="mailto:tenkasi@adgrohair.com">
              <i className="fa fa-envelope" aria-hidden="true"></i>
              tenkasi@adgrohair.com
            </a>
          </div>
          <div className="gh-topbar-social">
            <a
              href="https://www.facebook.com/adgrohairgloskintenkasi"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <i className="fab fa-facebook-f" aria-hidden="true"></i>
            </a>
            <a
              href="https://www.instagram.com/adgrohairgloskintenkasi?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <i className="fab fa-instagram" aria-hidden="true"></i>
            </a>
            <a
              href="https://api.whatsapp.com/send?phone=918110956789&text=Hi%20%3A)"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <i className="fab fa-whatsapp" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="gh-nav">
        <div className="gh-container gh-nav-inner">
          <Link to="/#home" className="gh-brand" onClick={closeMenu}>
            {/* The logo is the first thing on every page — never lazy. */}
          <img src={logo} alt="Advanced GroHair & GloSkin Clinic, Tenkasi" width="168" loading="eager" fetchPriority="high" />
          </Link>

          <button
            type="button"
            className={`gh-toggle${open ? " is-open" : ""}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`gh-menu${open ? " is-open" : ""}`}>
            <ul className="gh-links">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} onClick={closeMenu}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/#appointment" className="gh-cta" onClick={closeMenu}>
              <i>Book Now</i>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

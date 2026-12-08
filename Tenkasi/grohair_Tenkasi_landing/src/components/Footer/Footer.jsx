import { Link } from "react-router-dom";
import gLogo from "../../assets/img/g-logo.png";
import { CLINIC, LEGAL_NAV } from "../Legal/legalContent.js";
import "./Footer.css";

// Section links point at the home route so they work from a legal page too.
const QUICK_LINKS = [
  { to: "/#home", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/treatments", label: "Treatments" },
  { to: "/faq", label: "FAQ" },
];

export default function Footer() {
  return (
    <footer className="gf-footer">
      <div className="gf-main">
        <div className="gf-container gf-grid">
          <div className="gf-brand">
            <Link to="/#home" className="gf-logo">
              <img src={gLogo} alt="Advanced GroHair & GloSkin, Tenkasi" width="168" loading="lazy" />
            </Link>
            <p className="gf-blurb">
              Medically supervised hair and skin care in Tenkasi — consultation first, treatment options
              explained honestly.
            </p>

            <div className="gf-social">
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

          <div className="gf-col">
            <h5 className="gf-heading">Quick Links</h5>
            <ul className="gf-list">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="gf-col">
            <h5 className="gf-heading">Contact Us</h5>
            <ul className="gf-list">
              <li>
                <a href={CLINIC.phoneHref}>
                  <i className="fa fa-phone-alt" aria-hidden="true"></i>
                  {CLINIC.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${CLINIC.email}`}>
                  <i className="fa fa-envelope" aria-hidden="true"></i>
                  {CLINIC.email}
                </a>
              </li>
              <li className="gf-address">
                <i className="fa fa-map-marker-alt" aria-hidden="true"></i>
                {CLINIC.address}
              </li>
            </ul>
          </div>

          <div className="gf-col">
            <h5 className="gf-heading">Policies &amp; Disclaimers</h5>
            <ul className="gf-list">
              {LEGAL_NAV.map((item) => (
                <li key={item.slug}>
                  <Link to={`/${item.slug}`}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="gf-bottom">
        <div className="gf-container gf-bottom-inner">
          <p>
            &copy; <Link to="/#home">Advanced GroHair &amp; GloSkin</Link>. All Rights Reserved.
          </p>
          <p>
            Crafted with excellence by{" "}
            <a href="https://discovermarketing.co/" target="_blank" rel="noreferrer">
              Ara Discoveries Pvt. Ltd.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

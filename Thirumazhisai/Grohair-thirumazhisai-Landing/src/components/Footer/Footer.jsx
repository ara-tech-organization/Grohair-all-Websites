import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail, MapPin, Phone, PhoneCall } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import styles from "../GrohairLanding/GrohairLanding.module.css";
import footerLogo from "../../assets/footer.png";
import { NAV_SECTIONS } from "../Header/navSections";

const SECTION_IDS = new Set(NAV_SECTIONS.map((s) => s.id));

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const onLandingPage =
    location.pathname === "/" || SECTION_IDS.has(location.pathname.slice(1));

  const handleBookAppointment = (e) => {
    e.preventDefault();
    if (onLandingPage) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  return (
    <footer id="footer-contact" className={styles.footer}>
      <div className={styles.footerContent}>
        {/* Column 1: Logo & CTA */}
        <div className={styles.footerLeft}>
          <div className={styles.footerLogo}>
            <img src={footerLogo} alt="Grohair & Gloskin" className={styles.footerLogoImage} />
          </div>
          <h3 className={styles.footerCtaTitle}>
            Ready to Begin Your Hair & Skin Transformation?
          </h3>
          <div className={styles.footerCtaButtons}>
            <a href="/" onClick={handleBookAppointment} className={styles.footerCtaBtn}>
              Book an Appointment
            </a>
            <a href="tel:+919047656789" className={styles.footerCtaBtnOutline}>
              <PhoneCall size={16} /> Call Now
            </a>
          </div>

          {/* Contact Details */}
          <div className={styles.footerContact}>
            <p>
              <Phone size={16} />{" "}
              <a href="tel:9047656789"> +91 90476 56789</a>
            </p>
            <p>
              <Mail size={16} />
              <a href="mailto:thirumazhisai@adgrohair.com">
                thirumazhisai@adgrohair.com
              </a>
            </p>
            <p>
              <MapPin size={16} />
              <span>
                1st floor, No. 40 trunk road, Poonamallee, Chennai - 600056
                <br />
                Landmark: Near GRT Jewellers Poonamallee
              </span>
            </p>
          </div>

          {/* Social Media Links */}
          <div className={styles.footerSocial}>
            <a
              href="https://www.instagram.com/adgrogloclinic.thirumazhisai?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
              aria-label="Instagram"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61587509442494"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
              aria-label="Facebook"
            >
              <FaFacebookF size={20} />
            </a>
          </div>
        </div>

        {/* Column 2: Map */}
        <div className={styles.footerRight}>
          <div className={styles.footerMap}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.0!2d80.0952!3d13.0472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5261!2sPoonamallee%2C%20Chennai%2C%20Tamil%20Nadu%20600056!5e0!3m2!1sen!2sin"
              width="100%"
              height="100%"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className={styles.footerBottom}>
        <p>
          © <span className={styles.footerBottomHighlight}>Grohair</span> &{" "}
          <span className={styles.footerBottomHighlight}>GloSkin</span>
        </p>
        <div className={styles.footerBottomRight}>
          <p className={styles.footerLegalLinks}>
            <Link to="/privacy-policy" className={styles.footerBottomLink}>
              Privacy Policy
            </Link>
            <span className={styles.footerLinkDivider}>|</span>
            <Link to="/terms-and-conditions" className={styles.footerBottomLink}>
              Terms &amp; Conditions
            </Link>
            <span className={styles.footerLinkDivider}>|</span>
            <Link to="/refund-cancellation-policy" className={styles.footerBottomLink}>
              Refund &amp; Cancellation Policy
            </Link>
            <span className={styles.footerLinkDivider}>|</span>
            <Link to="/cookie-policy" className={styles.footerBottomLink}>
              Cookie Policy
            </Link>
          </p>
          <p>
            Crafted with Excellence by{" "}
            <a
              href="https://discovertechnologies.co/index.html"
              className={styles.footerBottomLink}
            >
              ARA Discoveries Pvt.Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

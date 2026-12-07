import footerLogo from '../assets/logo.jpg'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-left">
          <img src={footerLogo} alt="GroHair & GloSkin" className="footer-logo-img" />
          <div className="footer-thanjavur-badge">DINDIGUL</div>

          <h2 className="footer-cta-heading">
            Ready to Begin Your Hair & Skin Transformation?
          </h2>

          <div className="footer-cta-buttons">
            <a href="#hero-form" className="footer-btn-primary">
              Book an Appointment
            </a>
            <a href="tel:+918270156789" className="footer-btn-secondary">
              <span className="footer-btn-icon">📞</span> Call Now
            </a>
          </div>

          <div className="footer-contact-info">
            <div className="footer-contact-item">
              <span className="footer-ci-icon">📞</span>
              <span>+91 82701 56789</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-ci-icon">✉️</span>
              <span>adgrohairdgl@gmail.com</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-ci-icon">📍</span>
              <span>
                1st Floor, 2, UTHCHAV MALL, 6, Trichy - Dindigul Rd,<br />
                Near City Hospital, Gandhiji Nagar, Cooperative Nagar,<br />
                Dindigul, Tamil Nadu 624001
              </span>
            </div>
          </div>
        </div>

        <div className="footer-right">
          <div className="footer-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15698.421507075693!2d77.989569!3d10.373404!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00ab258e111d63%3A0x4fce19ca52a1fd24!2sAdvanced%20GroHair%20%26%20GloSkin%20%7C%20leading%20hair%20care%20specialists%20in%20Dindigul!5e0!3m2!1sen!2sin!4v1774441408717!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="GroHair Dindigul Location"
            />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          &copy; <span className="footer-highlight">Grohair</span> &amp;{' '}
          <span className="footer-highlight">GloSkin</span>
        </span>

        <nav className="footer-policy-links" aria-label="Policy links">
          <a
            href="https://adgrohairgloskindindigul.in/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Privacy Policy
          </a>
          <a
            href="https://adgrohairgloskindindigul.in/terms-and-conditions"
            target="_blank"
            rel="noopener noreferrer"
          >
            Terms &amp; Conditions
          </a>
          <a
            href="https://adgrohairgloskindindigul.in/refund-cancellation-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Refund &amp; Cancellation Policy
          </a>
          <a
            href="https://adgrohairgloskindindigul.in/cookie-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Cookie Policy
          </a>
        </nav>

        <span>
          Crafted with Excellence by{' '}
          <span className="footer-highlight">ARA Discoveries Pvt.Ltd</span>
        </span>
      </div>
    </footer>
  )
}

export default Footer

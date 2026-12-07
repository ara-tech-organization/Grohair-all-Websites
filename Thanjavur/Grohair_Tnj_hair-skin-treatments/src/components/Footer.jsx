import footerLogo from '../assets/logo-footer.webp'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-left">
          <img src={footerLogo} alt="GroHair & GloSkin" className="footer-logo-img" />
          <div className="footer-thanjavur-badge">THANJAVUR</div>

          <h2 className="footer-cta-heading">
            Ready to Begin Your Hair & Skin Transformation?
          </h2>

          <div className="footer-cta-buttons">
            <a href="tel:+918098756789" className="footer-btn-primary">
              Book an Appointment
            </a>
            <a href="tel:+918098756789" className="footer-btn-secondary">
              <span className="footer-btn-icon">📞</span> Call Now
            </a>
          </div>

          <div className="footer-contact-info">
            <div className="footer-contact-item">
              <span className="footer-ci-icon">📞</span>
              <span>+91 80987 56789</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-ci-icon">✉️</span>
              <span>grohairgloskintnj@gmail.com</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-ci-icon">📍</span>
              <span>
                3, 1st Floor, Philomena Hotel and Apartment,<br />
                Arulanandha Nagar Main Rd, Arulananda Nagar<br />
                West Extension, Thanjavur, Tamil Nadu 613007
              </span>
            </div>
          </div>
        </div>

        <div className="footer-right">
          <div className="footer-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4953727274083!2d79.13353727451717!3d10.77332015925208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baab962ed07ae27%3A0x301c1c67f63e3b6c!2sAdvanced%20GroHair%20%26%20GloSkin%20%7C%20Best%20hair%20transplant%20clinic%20in%20Thanjavur!5e0!3m2!1sen!2sin!4v1774334332781!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="GroHair Thanjavur Location"
            />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          &copy; <span className="footer-highlight">Grohair</span> &amp;{' '}
          <span className="footer-highlight">GloSkin</span>
        </span>

        <div className="footer-legal-links">
          <a
            href="http://adgrohairgloskinthanjavur.com/privacy-policy.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Privacy Policy
          </a>
          <a
            href="http://adgrohairgloskinthanjavur.com/terms-conditions.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Terms &amp; Conditions
          </a>
          <a
            href="https://adgrohairgloskinthanjavur.com/refund-cancellation-policy.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Refund &amp; Cancellation Policy
          </a>
          <a
            href="https://adgrohairgloskinthanjavur.com/cookie-policy.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Cookie Policy
          </a>
        </div>

        <span>
          Crafted with Excellence by{' '}
          <span className="footer-highlight">ARA Discoveries Pvt.Ltd</span>
        </span>
      </div>
    </footer>
  )
}

export default Footer

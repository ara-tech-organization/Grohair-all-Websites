import footerLogo from '../assets/logo-footer.webp'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-left">
          <img src={footerLogo} alt="GroHair & GloSkin" className="footer-logo-img" />
          <div className="footer-karaikudi-badge">KARAIKUDI</div>

          <h2 className="footer-cta-heading">
            Ready to Begin Your Hair & Skin Transformation?
          </h2>

          <div className="footer-cta-buttons">
            <a href="#hero-form" className="footer-btn-primary">
              Book an Appointment
            </a>
            <a href="tel:+919575156789" className="footer-btn-secondary">
              <span className="footer-btn-icon">📞</span> Call Now
            </a>
          </div>

          <div className="footer-contact-info">
            <div className="footer-contact-item">
              <span className="footer-ci-icon">📞</span>
              <span>+91 95751 56789</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-ci-icon">✉️</span>
              <span>adgrohairgloskinkaraikudi@gmail.com</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-ci-icon">📍</span>
              <span>
                KO City Tower, 18, 7th St,<br />
                TT Nagar, Sekkalai,<br />
                Karaikudi, Tamil Nadu 630001
              </span>
            </div>
          </div>
        </div>

        <div className="footer-right">
          <div className="footer-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.3048020805127!2d78.77599377450929!3d10.074092171756496!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00679fa500a599%3A0x879cac9abb79079c!2sAdvanced%20GroHair%20%26%20GloSkin%20%7C%20Best%20hair%20treatment%20clinic%20in%20Karaikudi!5e0!3m2!1sen!2sin!4v1774354410410!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="GroHair Karaikudi Location"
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
          <a href="https://adgrohairkaraikudi.in/privacy-policy.html" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
          <a href="https://adgrohairkaraikudi.in/terms-conditions.html" target="_blank" rel="noopener noreferrer">
            Terms &amp; Conditions
          </a>
          <a href="https://adgrohairkaraikudi.in/refund-cancellation-policy.html" target="_blank" rel="noopener noreferrer">
            Refund &amp; Cancellation Policy
          </a>
          <a href="https://adgrohairkaraikudi.in/cookie-policy.html" target="_blank" rel="noopener noreferrer">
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

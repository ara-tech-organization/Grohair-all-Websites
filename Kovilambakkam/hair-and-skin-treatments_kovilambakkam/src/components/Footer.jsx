import footerLogo from '../assets/logo-footer.webp'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-left">
          <img src={footerLogo} alt="GroHair & GloSkin" className="footer-logo-img" />
          <div className="footer-thanjavur-badge">KOVILAMBAKKAM</div>

          <h2 className="footer-cta-heading">
            Ready to Begin Your Hair & Skin Transformation?
          </h2>

          <div className="footer-cta-buttons">
            <a href="tel:+917599256789" className="footer-btn-primary">
              Book an Appointment
            </a>
            <a href="tel:+917599256789" className="footer-btn-secondary">
              <span className="footer-btn-icon">📞</span> Call Now
            </a>
          </div>

          <div className="footer-contact-info">
            <div className="footer-contact-item">
              <span className="footer-ci-icon">📞</span>
              <span>+91 75992 56789</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-ci-icon">✉️</span>
              <span>adgrohair.kovilambakkam@gmail.com</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-ci-icon">📍</span>
              <span>
                Door No.552, Sree Sristi, First floor,<br />
                Medavakkam Main Rd, opposite to Fika Gym, Rose Nagar,<br />
                Kovilambakkam, Chennai, Tamil Nadu 600117
              </span>
            </div>
          </div>
        </div>

        <div className="footer-right">
          <div className="footer-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.4661942235875!2d80.1804199745462!3d12.94199321552774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d59598a14fb%3A0x48df6be7cac92110!2sAdvanced%20GroHair%20%26%20GloSkin%20%7C%20Hair%20loss%20treatment%20in%20Kovilambakkam!5e0!3m2!1sen!2sin!4v1774948923618!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="GroHair Kovilambakkam Location"
            />
          </div>
        </div>
      </div>

      {/* <div className="footer-bottom">
        <span>
          &copy; <span className="footer-highlight">Grohair</span> &amp;{' '}
          <span className="footer-highlight">GloSkin</span>
        </span>
        <span>
          Crafted with Excellence by{' '}
          <span className="footer-highlight">ARA Discoveries Pvt.Ltd</span>
        </span>
      </div> */}
    </footer>
  )
}

export default Footer

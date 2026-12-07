function Location() {
  return (
    <section className="location" id="location">
      <div className="section-container">
        <div className="section-header">
          <h2>Visit Our Clinic</h2>
          <p>Conveniently located in the heart of Thanjavur.</p>
        </div>
        <div className="location-wrapper">
          <div className="location-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4953727274083!2d79.13353727451717!3d10.77332015925208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baab962ed07ae27%3A0x301c1c67f63e3b6c!2sAdvanced%20GroHair%20%26%20GloSkin%20%7C%20Best%20hair%20transplant%20clinic%20in%20Thanjavur!5e0!3m2!1sen!2sin!4v1774334332781!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="GroHair Thanjavur Location"
            />
          </div>
          <div className="location-details">
            <h2>GroHair Thanjavur</h2>
            <div className="location-item">
              <div className="location-icon">📍</div>
              <div>
                <h4>Address</h4>
                <p>
                  South Main Street, Near Big Temple,
                  <br />
                  Thanjavur - 613001, Tamil Nadu
                </p>
              </div>
            </div>
            <div className="location-item">
              <div className="location-icon">📞</div>
              <div>
                <h4>Phone</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>
            <div className="location-item">
              <div className="location-icon">✉️</div>
              <div>
                <h4>Email</h4>
                <p>info@grohair-thanjavur.com</p>
              </div>
            </div>
            <div className="location-item">
              <div className="location-icon">🕐</div>
              <div>
                <h4>Working Hours</h4>
                <p>
                  Mon - Sat: 9:00 AM - 8:00 PM
                  <br />
                  Sunday: 10:00 AM - 2:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Location

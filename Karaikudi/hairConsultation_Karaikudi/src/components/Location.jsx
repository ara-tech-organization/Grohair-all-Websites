function Location() {
  return (
    <section className="location" id="location">
      <div className="section-container">
        <div className="section-header">
          <h2>Visit Our Clinic</h2>
          <p>Conveniently located in the heart of Karaikudi.</p>
        </div>
        <div className="location-wrapper">
          <div className="location-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.3048020805127!2d78.77599377450929!3d10.074092171756496!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00679fa500a599%3A0x879cac9abb79079c!2sAdvanced%20GroHair%20%26%20GloSkin%20%7C%20Best%20hair%20treatment%20clinic%20in%20Karaikudi!5e0!3m2!1sen!2sin!4v1774354410410!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="GroHair Karaikudi Location"
            />
          </div>
          <div className="location-details">
            <h2>GroHair Karaikudi</h2>
            <div className="location-item">
              <div className="location-icon">📍</div>
              <div>
                <h4>Address</h4>
                <p>
                  KO City Tower, 18, 7th St, TT Nagar, Sekkalai,
                  <br />
                  Karaikudi - 630001, Tamil Nadu
                </p>
              </div>
            </div>
            <div className="location-item">
              <div className="location-icon">📞</div>
              <div>
                <h4>Phone</h4>
                <p>+91 95751 56789</p>
              </div>
            </div>
            <div className="location-item">
              <div className="location-icon">✉️</div>
              <div>
                <h4>Email</h4>
                <p>adgrohairgloskinkaraikudi@gmail.com</p>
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

function Location() {
  return (
    <section className="location" id="location">
      <div className="section-container">
        <div className="section-header">
          <h2>Visit Our Clinic</h2>
          <p>Conveniently located in the heart of Dindigul.</p>
        </div>
        <div className="location-wrapper">
          <div className="location-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15698.421507075693!2d77.989569!3d10.373404!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00ab258e111d63%3A0x4fce19ca52a1fd24!2sAdvanced%20GroHair%20%26%20GloSkin%20%7C%20leading%20hair%20care%20specialists%20in%20Dindigul!5e0!3m2!1sen!2sin!4v1774441408717!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="GroHair Dindigul Location"
            />
          </div>
          <div className="location-details">
            <h2>GroHair Dindigul</h2>
            <div className="location-item">
              <div className="location-icon">📍</div>
              <div>
                <h4>Address</h4>
                <p>
                  1st Floor, 2, UTHCHAV MALL, 6, Trichy - Dindigul Rd,
                  <br />
                  Near City Hospital, Gandhiji Nagar, Cooperative Nagar,
                  <br />
                  Dindigul, Tamil Nadu 624001
                </p>
              </div>
            </div>
            <div className="location-item">
              <div className="location-icon">📞</div>
              <div>
                <h4>Phone</h4>
                <p>+91 82701 56789</p>
              </div>
            </div>
            <div className="location-item">
              <div className="location-icon">✉️</div>
              <div>
                <h4>Email</h4>
                <p>adgrohairdgl@gmail.com</p>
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

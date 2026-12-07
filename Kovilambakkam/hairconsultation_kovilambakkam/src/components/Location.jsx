function Location() {
  return (
    <section className="location" id="location">
      <div className="section-container">
        <div className="section-header">
          <h2>Visit Our Clinic</h2>
          <p>Conveniently located in the heart of Kovilambakkam.</p>
        </div>
        <div className="location-wrapper">
          <div className="location-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.4661942235784!2d80.18041997454623!3d12.941993215527745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d59598a14fb%3A0x48df6be7cac92110!2sAdvanced%20GroHair%20%26%20GloSkin%20%7C%20Hair%20loss%20treatment%20in%20Kovilambakkam!5e0!3m2!1sen!2sin!4v1774352951033!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="GroHair Kovilambakkam Location"
            />
          </div>
          <div className="location-details">
            <h2>GroHair Kovilambakkam</h2>
            <div className="location-item">
              <div className="location-icon">📍</div>
              <div>
                <h4>Address</h4>
                <p>
                  Door No.552, Sree Sristi, First floor,
                  <br />
                  Medavakkam Main Rd, opposite to Fika Gym, Rose Nagar, Kovilambakkam
                  <br />
                  Chennai, Tamil Nadu 600117
                </p>
              </div>
            </div>
            <div className="location-item">
              <div className="location-icon">📞</div>
              <div>
                <h4>Phone</h4>
                <p>+91 75992 56789</p>
              </div>
            </div>
            <div className="location-item">
              <div className="location-icon">✉️</div>
              <div>
                <h4>Email</h4>
                <p>adgrohair.kovilambakkam@gmail.com</p>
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

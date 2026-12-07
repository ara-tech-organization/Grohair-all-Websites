import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './App.css'
import logoHeader from './assets/kovilambakkam-logo.png'
import logoFooter from './assets/kovilambakkam-footer.png'
import heroImg from './assets/hero.png'
import laserImg from './assets/laser.jpg'
import cfcImg from './assets/cfc.jpg'
import microneedlingImg from './assets/microneedling.jpg'
import cosmeticImg from './assets/cosmetic_hair_system.jpg'
import scalpImg from './assets/scalp_micropigmentation.jpg'

// Clinic Gallery Images
import receptionImg from './assets/clinic/WhatsApp Image 2026-03-13 at 12.52.33 PM.jpeg'
import loungeImg from './assets/clinic/WhatsApp Image 2026-03-13 at 12.52.32 PM.jpeg'
import consultationImg from './assets/clinic/WhatsApp Image 2026-03-13 at 12.52.31 PM.jpeg'
import corridorImg from './assets/clinic/WhatsApp Image 2026-03-13 at 12.52.27 PM.jpeg'
import lobbyImg from './assets/clinic/WhatsApp Image 2026-03-13 at 12.52.29 PM.jpeg'
import receptionDeskImg from './assets/clinic/WhatsApp Image 2026-03-13 at 12.52.35 PM (1).jpeg'

// Before & After Images
import before1Img from './assets/before-after/before1.png'
import after1Img from './assets/before-after/after1.png'
import laserHairRemoval2Img from './assets/laser-hair-removal2.jpg'
import bodyHairImg from './assets/bodyhair.jpg'

const PHONE = '+91 75992 56789'
const PHONE_LINK = 'tel:+917599256789'
const WHATSAPP_LINK = 'https://wa.me/917599256789'
const ADDRESS = 'Door No.552, Sree Sirati, First Floor, Medavakkam Main Rd, opposite to Fika Gym, Rose Nagar, Kovilambakkam, Chennai, Tamil Nadu 600117'
const EMAIL = 'adgrohair.kovilambakkam@gmail.com'
const MAP_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.388!2d80.2095!3d12.9388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU2JzIwLjAiTiA4MMKwMTInMzMuNiJF!5e0!3m2!1sen!2sin!4v1'
const WEBHOOK_URL = 'https://kovilambakkam.discovertechnologies.co/api/v1/integrations/webhooks/website'

function App() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    date: "",
    time: "",
    treatment: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: "", text: "" });
  const [captchaInput, setCaptchaInput] = useState("");
  const [gotcha, setGotcha] = useState("");
  const [submissionId] = useState(() => crypto.randomUUID());

  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const [captchaCode, setCaptchaCode] = useState(generateCaptcha);

  const refreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
    setCaptchaInput("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (captchaInput.toUpperCase() !== captchaCode) {
      setSubmitMessage({ type: "error", text: "Incorrect captcha. Please try again." });
      refreshCaptcha();
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage({ type: "", text: "" });

    const payload = {
      name: formData.name,
      phone: formData.mobile,
      email: formData.email,
      city: "Kovilambakkam",
      treatment: formData.treatment,
      message: `Preferred appointment: ${formData.date} ${formData.time}`,
      _gotcha: gotcha,
      submission_id: submissionId,
      form_id: window.location.pathname,
    };

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(String(res.status));

      setFormData({
        name: "",
        email: "",
        mobile: "",
        date: "",
        time: "",
        treatment: "",
      });
      refreshCaptcha();
      navigate("/thank-you");
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitMessage({
        type: "error",
        text:
          error.message === "429"
            ? "Too many tries, please wait a few minutes."
            : "Could not send, please try again.",
      });
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          <a href="#" className="navbar-logo">
            <img src={logoHeader} alt="Advanced GroHair" />
          </a>
          <ul className="navbar-links">
            <li><a href="#testimonials">Reviews</a></li>

            <li><a href="#contact">Contact Us</a></li>
          </ul>
          <a href={PHONE_LINK} className="navbar-phone">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z"/></svg>
            {PHONE}
          </a>
          <button className="mobile-menu-btn" aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-left">
            <img src={laserImg} alt="Laser Hair Treatment" className="hero-laser-img" />
          </div>

          <div className="hero-right">
            <div className="appointment-form">
              <h2 className="hero-form-title">Book An Appointment</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-row">
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Your Phone Number"
                    className="form-input"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                  />
                  <div className="form-date-wrapper">
                    <input
                      type="date"
                      name="date"
                      className="form-input"
                      value={formData.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split("T")[0]}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <select
                    name="time"
                    className="form-input"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Time</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                    <option value="06:00 PM">06:00 PM</option>
                    <option value="07:00 PM">07:00 PM</option>
                    <option value="08:00 PM">08:00 PM</option>
                  </select>
                  <select
                    name="treatment"
                    className="form-input"
                    value={formData.treatment}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Treatment</option>
                    <option value="Laser Hair Removal">Laser Hair Removal</option>
                    {/* <option value="Cosmetic Hair System">Cosmetic Hair System</option>
                    <option value="Scalp Micropigmentation">Scalp Micropigmentation</option>
                    <option value="GFC Hair Treatment">GFC Hair Treatment</option> */}
                  </select>
                </div>
                <div className="captcha-row">
                  <div className="captcha-display">
                    <span className="captcha-code">{captchaCode}</span>
                    <button
                      type="button"
                      className="captcha-refresh"
                      onClick={refreshCaptcha}
                      aria-label="Refresh captcha"
                    >
                      &#x21bb;
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Enter Captcha"
                    className="form-input"
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value.toUpperCase())}
                    required
                    autoComplete="off"
                  />
                </div>
                <input
                  type="text"
                  name="_gotcha"
                  value={gotcha}
                  onChange={(e) => setGotcha(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, width: 0 }}
                />
                {submitMessage.text && (
                  <div className={`submit-message ${submitMessage.type}`}>
                    {submitMessage.text}
                  </div>
                )}
                <button
                  type="submit"
                  className="btn btn-red btn-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Book An Appointment"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Gallery – Clinic Photos */}
      <section className="section clinic-gallery" id="gallery">
        <div className="container">
          <h2 className="section-title">Our Clinic Photos</h2>
          <div className="gallery-grid">
            <div className="gallery-item">
              <img src={receptionImg} alt="Clinic Reception" loading="lazy" />
              <div className="gallery-overlay"><span>Reception Area</span></div>
            </div>
            <div className="gallery-item">
              <img src={loungeImg} alt="Waiting Lounge" loading="lazy" />
              <div className="gallery-overlay"><span>Waiting Lounge</span></div>
            </div>
            <div className="gallery-item">
              <img src={consultationImg} alt="Consultation Room" loading="lazy" />
              <div className="gallery-overlay"><span>Consultation Room</span></div>
            </div>
            <div className="gallery-item">
              <img src={corridorImg} alt="Treatment Corridor" loading="lazy" />
              <div className="gallery-overlay"><span>Treatment Corridor</span></div>
            </div>
            <div className="gallery-item">
              <img src={lobbyImg} alt="Clinic Lobby" loading="lazy" />
              <div className="gallery-overlay"><span>Clinic Lobby</span></div>
            </div>
            <div className="gallery-item">
              <img src={receptionDeskImg} alt="Reception Desk" loading="lazy" />
              <div className="gallery-overlay"><span>Reception Desk</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="section testimonials" id="testimonials">
        <div className="container">
          <h2 className="section-title testimonials-title">Hear it from our customers</h2>
          <div className="testimonials-grid">
            {[
              {
                name: "Jagadheesh Waran",
                review: "I visited Gro hair clinic in Kovilambakkam for my hair loss problem. I was searching for best clinic for hair transplant and within my budget, I was suggested with transplant and maintenance sessions under doctor guidance. Now my treatment is completed and also my maintenance, good results. I suggest you guys this branch for a well equipped and safe transplant procedures by surgeons. Get your treatments safely.",
              },
              {
                name: "Mani Thala",
                review: "I came to this clinic by my friend reference, he already done gfc and prp treatment here and good results are noticed. I enrolled for gfc treatment and completed my sessions and visible results are noticed in my hair growth. Thanks to Grow hair clinic. Staffs and ambience is cool. Equipments used for our treatments are hygienically maintained. As i feared for injections it is not much painful but given me very good results. Thanks to doctors and staffs. Highly recommendable place, price is also affordable for treatments.",
              },
            ].map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="testimonial-top">
                  <h4 className="testimonial-name">{t.name}</h4>
                  <div className="testimonial-stars">
                    {"★★★★★".split("").map((s, j) => (
                      <span key={j}>{s}</span>
                    ))}
                  </div>
                </div>
                <p className="testimonial-text">{t.review}</p>
                <div className="testimonial-bar"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After */}
      <section className="section before-after" id="results">
        <div className="container">
          <div className="ba-header">
            <h2 className="ba-title">Laser Hair Removal Before &amp; After</h2>
          </div>

          <div className="ba-grid">

            {/* Card 1 – Real images */}
            <div className="ba-card">
              <div className="ba-images">
                <div className="ba-image-wrap">
                  <img src={before1Img} alt="Before – Arm hair" />
                </div>
                <div className="ba-thin-divider"></div>
                <div className="ba-image-wrap">
                  <img src={after1Img} alt="After – Arm smooth" />
                </div>
              </div>
              <p className="ba-label-text">Arms</p>
            </div>

            {/* Card 2 – User Image */}
            <div className="ba-card">
              <div className="ba-images">
                <div className="ba-image-wrap">
                  <img src={bodyHairImg} alt="Before & After Body Hair" />
                </div>
              </div>
              <p className="ba-label-text">Body Hair</p>
            </div>

            {/* Card 3 – User Image */}
            <div className="ba-card">
              <div className="ba-images">
                <div className="ba-image-wrap">
                  <img src={laserHairRemoval2Img} alt="Before & After Laser Hair Removal" />
                </div>
              </div>
              <p className="ba-label-text">Laser Hair Removal</p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-choose" id="why-choose">
        <div className="container">
          <div className="wc-grid">
            <div className="wc-item">
              <div className="wc-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              </div>
              <span className="wc-text">2+ Years Of Experience</span>
            </div>
            <div className="wc-item">
              <div className="wc-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <span className="wc-text">Well-Certified Skincare Experts</span>
            </div>
            <div className="wc-item">
              <div className="wc-icon wc-icon-text">EMI</div>
              <span className="wc-text">Easy EMI Options</span>
            </div>
            <div className="wc-item">
              <div className="wc-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <span className="wc-text">5000+ Happy Clients</span>
            </div>
            <div className="wc-item">
              <div className="wc-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
              </div>
              <span className="wc-text">100% Safest Non-Invasive Procedures</span>
            </div>
            <div className="wc-item">
              <div className="wc-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><polyline points="8 8 12 4 16 8"/><line x1="12" y1="4" x2="12" y2="20"/><polyline points="8 16 12 20 16 16"/></svg>
              </div>
              <span className="wc-text">FDA-Approved Equipments</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section lhr-content" id="lhr-benefits">
        <div className="container">
          <div className="lhr-box">
            <h2 className="lhr-title">Why Choose Laser Hair Removal?</h2>
            <ul className="lhr-list">
              <li>
                <span className="lhr-check">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </span>
                <p><strong>Permanent Reduction:</strong> Enjoy long-lasting smooth skin with a significant reduction in hair growth after just a few sessions.</p>
              </li>
              <li>
                <span className="lhr-check">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </span>
                <p><strong>Precision & Safety:</strong> Advanced laser technology targets dark, coarse hairs while leaving surrounding skin undamaged, ensuring a safe and FDA-approved experience.</p>
              </li>
              <li>
                <span className="lhr-check">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </span>
                <p><strong>Cost & Time Effective:</strong> Eliminate the endless cycle of waxing, shaving, and buying razors. Laser hair removal saves you both money and valuable time in the long run.</p>
              </li>
              <li>
                <span className="lhr-check">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </span>
                <p><strong>No More Ingrown Hairs:</strong> Avoid the painful bumps and irritation that come from razor burns and traditional hair removal methods.</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-left">
            <div className="footer-logo">
              <img src={logoFooter} alt="GroHair" />
            </div>
            <p className="footer-cta-text">Ready to Begin Your Hair & Skin Transformation?</p>
            <div className="footer-buttons">
              <a href="#" className="btn btn-red" onClick={(e) => { e.preventDefault(); document.querySelector('.hero-form input').focus(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Book an Appointment</a>
              <a href={PHONE_LINK} className="btn btn-outline-white">&#128222; Call Now</a>
            </div>
            <div className="footer-contact-info">
              <a href={PHONE_LINK}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z"/></svg>
                {PHONE}
              </a>
              <a href={`mailto:${EMAIL}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                {EMAIL}
              </a>
              <a href={`https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noopener noreferrer">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/></svg>
                {ADDRESS}
              </a>
            </div>
          </div>

          <div className="footer-right">
            <div className="footer-map-info">
              {/* <h4>Advanced GroHair & GloSkin | Hair loss treatment in Kovilambakkam</h4> */}
              {/* <p>{ADDRESS}</p> */}
            </div>
            <div className="footer-map">
              <iframe
                src={MAP_EMBED}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="GroHair Location"
              ></iframe>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; Grohair & GloSkin</p>
            <p><Link to="/privacy-policy">Privacy Policy</Link> | Crafted with Excellence by <a href="https://discovertechnologies.co/" target="_blank" rel="noopener noreferrer">ARA Discoveries Pvt Ltd</a></p>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="floating-buttons">
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="floating-btn whatsapp" aria-label="WhatsApp">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        </a>
        <a href={PHONE_LINK} className="floating-btn phone" aria-label="Call">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z"/></svg>
        </a>
      </div>
    </>
  )
}

export default App

import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
// Inline lucide SVG icons to reduce bundle size
const Phone = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
);
const Mail = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);
const MapPin = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
);
const PhoneCall = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/><path d="M14.05 2a9 9 0 0 1 8 7.94"/><path d="M14.05 6A5 5 0 0 1 18 10"/></svg>
);
const MenuIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
);
const XIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
);
// Inline SVG icons to avoid react-icons bundle overhead
const FaWhatsapp = ({ size = 24 }) => (
  <svg viewBox="0 0 448 512" width={size} height={size} fill="currentColor"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
);
const FaUserMd = () => (
  <svg viewBox="0 0 448 512" width="1em" height="1em" fill="currentColor"><path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z"/></svg>
);
const FaShieldAlt = () => (
  <svg viewBox="0 0 512 512" width="1em" height="1em" fill="currentColor"><path d="M466.5 83.7l-192-80a48.15 48.15 0 0 0-36.9 0l-192 80C27.7 91.1 16 108.6 16 128c0 198.5 114.5 335.7 221.5 380.3 11.8 4.9 25.1 4.9 36.9 0C360.1 472.6 496 349.3 496 128c0-19.4-11.7-36.9-29.5-44.3zM256.1 446.3l-.1-381 175.9 73.3c-3.3 151.4-82.1 261.1-175.8 307.7z"/></svg>
);
const FaHandHoldingHeart = () => (
  <svg viewBox="0 0 576 512" width="1em" height="1em" fill="currentColor"><path d="M275.3 250.5c7 7.4 18.4 7.4 25.5 0l108.9-114.2c31.6-33.2 29.8-88.2-5.6-118.8-30.8-26.7-76.7-21.9-104.9 7.7L288 36.9l-11.1-11.6C248.7-4.4 202.8-9.2 172 17.5c-35.3 30.6-37.2 85.6-5.6 118.8l108.9 114.2zm290 77.6c-11.8-10.7-30.2-10-42.6 0L430.3 399c-9.6 8.8-22.2 13.5-35.2 13.5H296c-8.8 0-16-7.2-16-16s7.2-16 16-16h78.3c15.9 0 30.7-10.9 33.3-26.6 3.3-20-12.1-37.4-31.6-37.4H208c-31.2 0-60.6 12.6-82.3 34.3L89.4 387H16c-8.8 0-16 7.2-16 16v96c0 8.8 7.2 16 16 16h356.8c14.5 0 28.6-4.9 40-14L564 377c12.2-10.1 12.4-28.7.3-38.9z"/></svg>
);
const FaClinicMedical = () => (
  <svg viewBox="0 0 576 512" width="1em" height="1em" fill="currentColor"><path d="M288 115.1L169.2 199h237.6L288 115.1zM288 0l288 192H0L288 0zM64 224h48v192H64V224zm416 0h48v192h-48V224zM144 224h288v192H144V224zm112 32h-48v48h48v-48zm64 0h-48v48h48v-48zm-64 80h-48v48h48v-48zm64 0h-48v48h48v-48zM0 448h576v64H0v-64z"/></svg>
);
import styles from "./GrohairLanding.module.css";

// Skin treatment images
import glutathioneImg from "../../assets/treatments/Glutothain_IV.jpg";
import skinPeelsImg from "../../assets/treatments/SkinPeels.jpg";
import qSwitchImg from "../../assets/treatments/Q-switch.jpg";
import hydraFacialImg from "../../assets/treatments/hydrafacial.jpg";

import logo from "../../assets/kovilambakkam-logo.png";
import footerLogo from "../../assets/kovilambakkam-footer.png";
import heroBg from "../../assets/skin form.jpg";

const WEBHOOK_URL =
  "https://kovilambakkam.discovertechnologies.co/api/v1/integrations/webhooks/website";

const GrohairLanding = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState({});
  // Form state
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [captchaInput, setCaptchaInput] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const submittingRef = useRef(false);
  // One random id per page load, reused on retries so the server can de-duplicate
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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }));
          }
        });
      },
      { threshold: 0.1 },
    );

    document.querySelectorAll("[data-animate]").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const hairTreatments = [
    {
      title: "Glutathione IV",
      description: "Brighten your skin from within with powerful antioxidant infusion. Achieve a radiant, even-toned complexion!",
      image: glutathioneImg,
    },
    {
      title: "Skin Peels",
      description: "Reveal fresh, glowing skin by removing dead cells and impurities—smooth & rejuvenated.",
      image: skinPeelsImg,
    },
    {
      title: "Q-Switched Laser",
      description: "Target pigmentation, dark spots & tattoo removal—safe, precise laser technology!",
      image: qSwitchImg,
    },
    {
      title: "Hydra Facial",
      description: "Deep cleanse, exfoliate & hydrate your skin for an instant healthy glow.",
      image: hydraFacialImg,
    },
  ];



  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const refreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
    setCaptchaInput("");
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (captchaInput.toUpperCase() !== captchaCode) {
      setSubmitMessage({ type: "error", text: "Incorrect captcha. Please try again." });
      refreshCaptcha();
      return;
    }

    // Block double submits (ref updates synchronously, state does not)
    if (submittingRef.current) return;
    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitMessage({ type: "", text: "" });

    const payload = {
      name: formData.name,
      phone: formData.mobile,
      email: formData.email,
      treatment: formData.treatment,
      message: `Preferred appointment: ${formData.date} ${formData.time}`,
      _gotcha: honeypot,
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

      navigate("/thank-you");
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitMessage({
        type: "error",
        text:
          error.message === "429"
            ? "Too many tries, please wait a few minutes."
            : error.message === "400" || error.message === "422"
              ? "Please check your name and phone number and try again."
              : "Could not send, please try again.",
      });
      // Allow retry only after a failure
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* Fixed Contact Icons */}
      <div className={styles.fixedIcons}>
        <a
          href="tel:+917599256789"
          className={styles.fixedIconCall}
          aria-label="Call us"
        >
          <Phone size={24} />
        </a>
        <a
          href="https://wa.me/917599256789"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.fixedIconWhatsapp}
          aria-label="WhatsApp"
        >
          <FaWhatsapp size={24} />
        </a>
      </div>

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <img
              src={logo}
              alt="Grohair Bioskin Logo"
              className={styles.logoImage}
              width="240"
              height="80"
              fetchpriority="high"
            />
          </div>

          <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
            <a
              href="#"
              className={styles.navLink}
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("hair-treatments")
                  ?.scrollIntoView({ behavior: "smooth" });
                setMenuOpen(false);
              }}
            >
              Skin Treatments
            </a>
            <a
              href="#"
              className={styles.navLink}
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("reviews")
                  ?.scrollIntoView({ behavior: "smooth" });
                setMenuOpen(false);
              }}
            >
              Reviews
            </a>
            <a
              href="#"
              className={styles.navLink}
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("footer-contact")
                  ?.scrollIntoView({ behavior: "smooth" });
                setMenuOpen(false);
              }}
            >
              Contact Us
            </a>
          </nav>

          <div className={styles.headerRight}>
            <a href="tel:+917599256789" className={styles.phone}>
              <span className={styles.phoneIcon}>
                <PhoneCall size={19}></PhoneCall>
              </span>
              +91 75992 56789
            </a>
            <button
              className={styles.menuToggle}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <XIcon size={26} /> : <MenuIcon size={26} />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section - Book Appointment */}
      <section className={styles.hero}>
        <img src={heroBg} alt="" className={styles.heroBgImg} fetchpriority="high" width="1200" height="800" />
        <div className={styles.heroContent}>
          <div className={styles.appointmentForm}>
            <h1 className={styles.heroTitle}>Book An Appointment</h1>
            <form onSubmit={handleSubmit}>
              {/* Spam trap: hidden from people, bots tend to fill it */}
              <input
                type="text"
                name="_gotcha"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "-9999px",
                  width: "1px",
                  height: "1px",
                  opacity: 0,
                }}
              />
              <div className={styles.formRow}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  className={styles.formInput}
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  className={styles.formInput}
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className={styles.formRow}>
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Your Phone Number"
                  className={styles.formInput}
                  value={formData.mobile}
                  onChange={handleInputChange}
                  required
                />
                <div className={styles.formDateWrapper}>
                  {!formData.date && (
                    <span className={styles.formDateLabel}>Select Date</span>
                  )}
                  <input
                    type="date"
                    name="date"
                    className={`${styles.formInput} ${!formData.date ? styles.formDateEmpty : ""}`}
                    value={formData.date}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split("T")[0]}
                    max="2099-12-31"
                    required
                  />
                </div>
              </div>
              <div className={styles.formRow}>
                <select
                  name="time"
                  className={styles.formInput}
                  value={formData.time}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Time</option>

                  <option value="10:00 AM">10:00 AM</option>
                  <option value="10:30 AM">10:30 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="11:30 AM">11:30 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="12:30 PM">12:30 PM</option>
                  <option value="1:00 PM">1:00 PM</option>
                  <option value="1:30 PM">1:30 PM</option>
                  <option value="2:00 PM">2:00 PM</option>
                  <option value="2:30 PM">2:30 PM</option>
                  <option value="3:00 PM">3:00 PM</option>
                  <option value="3:30 PM">3:30 PM</option>
                  <option value="4:00 PM">4:00 PM</option>
                  <option value="4:30 PM">4:30 PM</option>
                  <option value="5:00 PM">5:00 PM</option>
                  <option value="5:30 PM">5:30 PM</option>
                  <option value="6:00 PM">6:00 PM</option>
                  <option value="6:30 PM">6:30 PM</option>
                  <option value="7:00 PM">7:00 PM</option>
                  <option value="7:30 PM">7:30 PM</option>
                  <option value="8:00 PM">8:00 PM</option>
                </select>
                <select
                  name="treatment"
                  className={styles.formInput}
                  value={formData.treatment}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Treatment</option>
                  <option value="Glutathione IV">Glutathione IV</option>
                  <option value="Skin Peels">Skin Peels</option>
                  <option value="Q-Switched Laser">Q-Switched Laser</option>
                  <option value="Hydra Facial">Hydra Facial</option>
                </select>
              </div>
              <div className={styles.captchaRow}>
                <div className={styles.captchaDisplay}>
                  <span className={styles.captchaCode}>{captchaCode}</span>
                  <button
                    type="button"
                    className={styles.captchaRefresh}
                    onClick={refreshCaptcha}
                    aria-label="Refresh captcha"
                  >
                    &#x21bb;
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Enter Captcha"
                  className={styles.formInput}
                  value={captchaInput}
                  onChange={(e) =>
                    setCaptchaInput(e.target.value.toUpperCase())
                  }
                  required
                  autoComplete="off"
                />
              </div>
              {submitMessage.text && (
                <div
                  style={{
                    padding: "12px",
                    marginBottom: "10px",
                    borderRadius: "6px",
                    textAlign: "center",
                    backgroundColor:
                      submitMessage.type === "success" ? "#4caf50" : "#f44336",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  {submitMessage.text}
                </div>
              )}
              <button
                type="submit"
                className={styles.submitBtn}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Book An Appointment"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section
        id="reviews"
        data-animate
        className={`${styles.reviewsSection} ${isVisible["reviews"] ? styles.visible : ""}`}
      >
        <h2 className={styles.reviewsTitle}>
          What Our <span className={styles.highlight}>Patients</span> Say
        </h2>
        <div className={styles.reviewsGrid}>
          <div className={styles.reviewCard}>
            <div className={styles.reviewHeader}>
              <div className={styles.reviewAvatar}>
                <img
                  src="https://lh3.googleusercontent.com/a/default-user"
                  alt="mani thala"
                  width="40"
                  height="40"
                />
              </div>
              <div className={styles.reviewMeta}>
                <h4 className={styles.reviewName}>mani thala</h4>
                <span className={styles.reviewInfo}>2 reviews</span>
              </div>
            </div>
            <div className={styles.reviewStars}>
              {"★★★★★"}
              <span className={styles.reviewBadge}>NEW</span>
            </div>
            <p className={styles.reviewText}>
              I came to this clinic by my friend reference, he already done glutathione and skin peel treatment here and good results are noticed. I enrolled for hydra facial treatment and completed my sessions and visible results are noticed in my skin glow. Thanks to Glo Skin clinic. Staffs and ambience is cool. Equipments used for our treatments are hygienically maintained. The procedures are not much painful but given me very good results. Thanks to doctors and staffs. Highly recommedable place, price is also affordable for treatments
            </p>
          </div>
          <div className={styles.reviewCard}>
            <div className={styles.reviewHeader}>
              <div className={styles.reviewAvatar} style={{ background: '#d32f2f', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 700 }}>
                J
              </div>
              <div className={styles.reviewMeta}>
                <h4 className={styles.reviewName}>Jagadheesh Waran</h4>
                <span className={styles.reviewInfo}>4 reviews</span>
              </div>
            </div>
            <div className={styles.reviewStars}>
              {"★★★★★"}
              <span className={styles.reviewBadge}>NEW</span>
            </div>
            <p className={styles.reviewText}>
              I visited Glo Skin clinic in Kovilambakkam for my skin pigmentation problem. I was searching for best clinic for skin treatment and within my budget, I was suggested with Q-Switched laser and maintenance sessions under doctor guidance. Now my treatment is completed and also my maintenance, good results. I suggest you guys this branch for a well equipped and safe skin care procedures by dermatologists. Get your treatments safely.
            </p>
          </div>
        </div>
      </section>

      {/* Awards & Recognition Section */}
      <section className={styles.awardsSection}>
        <h2 className={styles.awardsTitle}>Trusted By Thousands</h2>
        <div className={styles.awardsLayout}>
          <div className={styles.awardsLeft}>
            <div className={styles.awardsNumber}>
              <span className={styles.awardsHash}>#</span>
              <span className={styles.awardsOne}>1</span>
            </div>
            <p className={styles.awardsTagline}>Clinic in Kovilambakkam</p>
          </div>
          <div className={styles.awardsRight}>
            <div className={styles.awardCard}>
              <div className={styles.awardIcon}>
                <FaUserMd />
              </div>
              <p className={styles.awardName}>Expert Dermatologists</p>
              <span className={styles.awardSource}>CERTIFIED SPECIALISTS</span>
            </div>
            <div className={styles.awardCard}>
              <div className={styles.awardIcon}>
                <FaShieldAlt />
              </div>
              <p className={styles.awardName}>95% Safe & Proven Procedures</p>
              <span className={styles.awardSource}>CLINICALLY TESTED</span>
            </div>
            <div className={styles.awardCard}>
              <div className={styles.awardIcon}>
                <FaHandHoldingHeart />
              </div>
              <p className={styles.awardName}>5,000+ Happy Patients</p>
              <span className={styles.awardSource}>TRUSTED RESULTS</span>
             </div> 
            <div className={styles.awardCard}>
              <div className={styles.awardIcon}>
                <FaClinicMedical />
              </div>
              <p className={styles.awardName}>Advanced Treatment Facility</p>
              <span className={styles.awardSource}>ADVANCED EQUIPMENT</span>
            </div>
          </div>
        </div>
      </section>

      {/* Hair Treatments Section */}
      <section id="hair-treatments" className={styles.hairTreatmentsSection}>
        <h2 className={styles.hairTreatmentsTitle}>
          Our <span className={styles.highlight}>Skin</span> Treatments
        </h2>
        <div className={styles.hairTreatmentsGrid}>
          {hairTreatments.map((treatment, index) => (
            <div key={index} className={styles.hairTreatmentCard}>
              <div className={styles.hairTreatmentImg}>
                <img src={treatment.image} alt={treatment.title} loading="lazy" decoding="async" width="400" height="250" />
              </div>
              <h3 className={styles.hairTreatmentName}>{treatment.title}</h3>
              <p className={styles.hairTreatmentDesc}>
                {treatment.description}
              </p>
            </div>
          ))}
        </div>
        <div className={styles.sectionCta}>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={styles.sectionCtaBtn}
          >
            Book an Appointment
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer-contact" className={styles.footer}>
        <div className={styles.footerContent}>
          {/* Column 1: Logo & CTA */}
          <div className={styles.footerLeft}>
            <div className={styles.footerLogo}>
              <img
                src={footerLogo}
                alt="Grohair & Gloskin"
                className={styles.footerLogoImage}
                width="240"
                height="80"
                loading="lazy"
              />
            </div>
            <h3 className={styles.footerCtaTitle}>
              Ready to Begin Your Hair & Skin Transformation?
            </h3>
            <div className={styles.footerCtaButtons}>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={styles.footerCtaBtn}
              >
                Book an Appointment
              </a>
              <a
                href="tel:+917599256789"
                className={styles.footerCtaBtnOutline}
              >
                <PhoneCall size={16} /> Call Now
              </a>
            </div>

            {/* Contact Details */}
            <div className={styles.footerContact}>
              <p>
                <Phone size={16} />{" "}
                 <a href="tel:7599256789"> +91 75992 56789</a>
              </p>
              <p>
                <Mail size={16} />
                <a href="mailto:adgrohair.kovilambakkam@gmail.com">
                  adgrohair.kovilambakkam@gmail.com
                </a>
              </p>
              <p>
                <MapPin size={16} />
                <span>
                  Door No.552, Sree Sristi, First floor,
                  <br />
                  Medavakkam Main Rd, opposite to Fika Gym,
                  <br />
                  Rose Nagar, Kovilambakkam, Chennai, Tamil Nadu 600117
                </span>
              </p>
            </div>
          </div>

          {/* Column 2: Map */}
          <div className={styles.footerRight}>
            <div className={styles.footerMap}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.4662757612346!2d80.18041997507594!3d12.941987987370648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d59598a14fb%3A0x48df6be7cac92110!2sAdvanced%20GroHair%20%26%20GloSkin%20%7C%20Hair%20loss%20treatment%20in%20Kovilambakkam!5e0!3m2!1sen!2sin!4v1773316669501!5m2!1sen!2sin"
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
          <p>
            <Link to="/privacy-policy" className={styles.footerBottomLink}>
              Privacy Policy
            </Link>
            {" | "}
            Crafted with Excellence by{" "}
            <a
              href="https://discovertechnologies.co/index.html"
              className={styles.footerBottomLink}
            >
              ARA Discoveries Pvt.Ltd
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default GrohairLanding;

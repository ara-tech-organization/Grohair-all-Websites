import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Phone, Mail, MapPin, PhoneCall, Menu, X, Zap, ShieldCheck, Syringe, Users, Eye, Monitor, Sparkles, ThumbsUp } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import styles from "./GrohairLanding.module.css";

import logo from "../../assets/logo.jpeg";
import footerLogo from "../../assets/footer.jpeg";

// Clinic images
import c1 from "../../assets/c1.jpeg";
import c3 from "../../assets/c3.jpeg";
import c4 from "../../assets/c4.jpeg";
import c5 from "../../assets/c5.jpeg";
import c6 from "../../assets/c6.jpeg";
import c7 from "../../assets/c7.jpeg";
import c8 from "../../assets/c8.jpeg";
import c9 from "../../assets/c9.jpeg";
import c10 from "../../assets/c10.jpeg";

// Clinic code "kovilambakkam" is assumed — confirm with Vasan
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
  // One random ID per page load, used by the backend to de-duplicate submissions
  const submissionId = useRef(crypto.randomUUID());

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

  const clinicImages = [c1, c3, c4, c5, c6, c7, c8, c9, c10];

  const googleReviews = [
    {
      name: "Jagadheesh Waran",
      initial: "J",
      color: "#C62828",
      reviews: 4,
      photos: 0,
      timeAgo: "2 weeks ago",
      rating: 5,
      text: '"I visited Gro hair clinic in Kovilambakkam for my hair loss problem. I was searching for best clinic for hair transplant and within my budget, I was suggested with transplant and maintenance sessions under doctor guidance. Now my treatment is completed and also my maintenance, good results. I suggest you guys this branch for a well equipped and safe transplant procedures by surgeons. Get your treatments safely."',
    },
    {
      name: "mani thala",
      initial: "M",
      color: "#C62828",
      reviews: 2,
      photos: 0,
      timeAgo: "4 weeks ago",
      rating: 5,
      text: '"I came to this clinic by my friend reference, he already done gfc and prp treatment here and good results are noticed. I enrolled for gfc treatment and completed my sessions and visible results are noticed in my hair growth. Thanks to Grow hair clinic. Staffs and ambience is cool. Equipments used for our treatments are hygienically maintained. As i feared for injections it is not much painful but given me very good results. Thanks to doctors and staffs. Highly recommendable place,price is also affordable for treatments"',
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
    if (isSubmitting) return;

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
      treatment: formData.treatment,
      message: `Preferred appointment: ${formData.date} at ${formData.time}`,
      _gotcha: honeypot,
      submission_id: submissionId.current,
      form_id: window.location.pathname,
    };

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setFormData({
          name: "",
          email: "",
          mobile: "",
          date: "",
          time: "",
          treatment: "",
        });
        refreshCaptcha();

        setTimeout(() => {
          navigate("/thank-you");
        }, 100);
      } else {
        setSubmitMessage({
          type: "error",
          text:
            res.status === 429
              ? "Too many tries, please wait a few minutes."
              : res.status === 400 || res.status === 422
                ? "Please check your name and phone number and try again."
                : "Could not send, please try again.",
        });
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitMessage({
        type: "error",
        text: "Could not send, please try again.",
      });
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <img
              src={logo}
              alt="Grohair Bioskin Logo"
              className={styles.logoImage}
            />
          </div>

          <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
            <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); document.getElementById("book-appointment")?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); }}>Book Appointment</a>
            <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); document.getElementById("testimonials")?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); }}>Testimonials</a>
            <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); document.getElementById("clinic-gallery")?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); }}>Our Clinic</a>
            <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); document.getElementById("why-choose")?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); }}>Why Choose Us</a>
            <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); document.getElementById("footer-contact")?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); }}>Contact Us</a>
          </nav>

          <div className={styles.headerRight}>
            <a href="tel:+917599256789" className={styles.phone}>
              <span className={styles.phoneIcon}>
                <PhoneCall size={19}></PhoneCall>
              </span>
              +91 75992 56789
            </a>
            <button className={styles.menuToggle} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section - Book Appointment */}
      <section id="book-appointment" className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.appointmentForm}>
            <h1 className={styles.heroTitle}>Book An Appointment</h1>
            <p className={styles.heroSubtitle}>In Kovilambakkam</p>
            <form onSubmit={handleSubmit}>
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
                  {!formData.date && <span className={styles.formDateLabel}>Select Date</span>}
                  <input
                    type="date"
                    name="date"
                    className={`${styles.formInput} ${!formData.date ? styles.formDateEmpty : ''}`}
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
                  <option value="Hair">Hair</option>
                  <option value="Skin">Skin</option>
                </select>
              </div>
              <div className={styles.captchaRow}>
                <div className={styles.captchaDisplay}>
                  <span className={styles.captchaCode}>{captchaCode}</span>
                  <button type="button" className={styles.captchaRefresh} onClick={refreshCaptcha} aria-label="Refresh captcha">&#x21bb;</button>
                </div>
                <input
                  type="text"
                  placeholder="Enter Captcha"
                  className={styles.formInput}
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value.toUpperCase())}
                  required
                  autoComplete="off"
                />
              </div>
              {/* Spam trap: hidden from humans, bots fill it in */}
              <input
                type="text"
                name="_gotcha"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
              />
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

      {/* What Our Clients Say - Google Reviews Section */}
      <section
        id="testimonials"
        data-animate
        className={`${styles.reviewsSection} ${isVisible["testimonials"] ? styles.visible : ""}`}
      >
        <h2 className={styles.reviewsSectionTitle}>What Our Clients Say</h2>
        <p className={styles.reviewsSectionSubtitle}>
          Real stories from real people who transformed their confidence with us.
        </p>
        <div className={styles.reviewsGrid}>
          {googleReviews.map((review, index) => (
            <div key={index} className={styles.reviewCard}>
              <div className={styles.reviewCardHeader}>
                <div className={styles.reviewerInfo}>
                  <div
                    className={styles.reviewerAvatar}
                    style={{ backgroundColor: review.color }}
                  >
                    {review.initial}
                  </div>
                  <div>
                    <h4 className={styles.reviewerName}>{review.name}</h4>
                    <span className={styles.reviewerMeta}>
                      {review.reviews} reviews &bull; {review.photos} photos
                    </span>
                  </div>
                </div>
                <span className={styles.googleIcon}>G</span>
              </div>
              <div className={styles.reviewRating}>
                <span className={styles.reviewStars}>
                  {"★".repeat(review.rating)}
                </span>
                <span className={styles.reviewTime}>{review.timeAgo}</span>
                <span className={styles.reviewNewBadge}>NEW</span>
              </div>
              <p className={styles.reviewText}>{review.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Clinic Gallery Section */}
      <section
        id="clinic-gallery"
        data-animate
        className={`${styles.clinicSection} ${isVisible["clinic-gallery"] ? styles.visible : ""}`}
      >
        <h2 className={styles.clinicSectionTitle}>Our Clinic</h2>
        <p className={styles.clinicSectionSubtitle}>
          A glimpse into our world-class facility designed for your comfort and care.
        </p>
        <div className={styles.clinicGrid}>
          {clinicImages.map((img, index) => (
            <div key={index} className={styles.clinicCard}>
              <img src={img} alt={`Clinic ${index + 1}`} />
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Section */}
      <section
        id="why-choose"
        data-animate
        className={`${styles.whyChooseSection} ${isVisible["why-choose"] ? styles.visible : ""}`}
      >
        <h2 className={styles.whyChooseTitle}>
          Why Choose Advanced GroHair Kovilambakkam for GFC Hair Treatment?
        </h2>
        <p className={styles.whyChooseSubtitle}>
          At Advanced GroHair, we provide world-class Growth Factor Concentrate (GFC) hair treatments using advanced techniques and medical-grade growth factors to restore your hair and boost your confidence.
        </p>
        <div className={styles.whyChooseGrid}>
          {[
            { icon: <Zap size={28} />, title: "Advanced GFC Techniques", desc: "Cutting-edge treatment using growth factors to promote natural hair regeneration and rejuvenation." },
            { icon: <ShieldCheck size={28} />, title: "Safe and Customized Treatment", desc: "Tailored to meet your unique hair needs, improving hair density and health." },
            { icon: <Syringe size={28} />, title: "Non-Invasive, Non-Surgical Solution", desc: "Ideal for hair thinning, hair loss, and pattern baldness without the need for surgery." },
            { icon: <Users size={28} />, title: "Expert GFC Specialists", desc: "Experienced professionals guiding you through every step of your hair restoration journey." },
            { icon: <Eye size={28} />, title: "Instant Visual Results", desc: "Noticeable improvement in hair thickness and vitality after the first session." },
            { icon: <Monitor size={28} />, title: "State-of-the-Art Equipment", desc: "Using only the best, medical-grade equipment for optimal results." },
            { icon: <Sparkles size={28} />, title: "Hygienic and Luxurious Clinic", desc: "Comfortable, sterile, and safe environment to ensure the best care." },
            { icon: <ThumbsUp size={28} />, title: "Thousands of Satisfied Clients", desc: "Proven track record with countless success stories of hair restoration." },
          ].map((item, index) => (
            <div key={index} className={styles.whyChooseCard}>
              <div className={styles.whyChooseIcon}>{item.icon}</div>
              <h3 className={styles.whyChooseCardTitle}>{item.title}</h3>
              <p className={styles.whyChooseCardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
        <div className={styles.whyChooseCta}>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("book-appointment")?.scrollIntoView({ behavior: "smooth" });
            }}
            className={styles.whyChooseCtaBtn}
          >
            Book Your Consultation Now!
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
                  document.getElementById("book-appointment")?.scrollIntoView({ behavior: "smooth" });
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
                <Phone size={16} />
                <a href="tel:+917599256789">+91 75992 56789</a>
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
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15715.884530405585!2d80.182995!3d12.941988000000002!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d59598a14fb%3A0x48df6be7cac92110!2sAdvanced%20GroHair%20%26%20GloSkin%20%7C%20Hair%20loss%20treatment%20in%20Kovilambakkam!5e1!3m2!1sen!2sin!4v1773743774542!5m2!1sen!2sin"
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
            &copy; <span className={styles.footerBottomHighlight}>Grohair</span> &{" "}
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

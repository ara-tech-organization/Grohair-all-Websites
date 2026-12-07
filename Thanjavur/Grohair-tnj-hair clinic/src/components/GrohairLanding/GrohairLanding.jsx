import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
import CookieConsent from "../CookieConsent/CookieConsent";

// Hair treatment images
import scalpImg from "../../assets/treatments/smp.webp";
import prpImg from "../../assets/treatments/prp.webp";
import fullLaceImg from "../../assets/treatments/full-lace.webp";
import hairExImg from "../../assets/treatments/hair-extension.webp";

import logo from "../../assets/logo.webp";
import footerLogo from "../../assets/footer.webp";
import heroBg from "../../assets/bg.webp";

const GrohairLanding = () => {
  const navigate = useNavigate();
  const [activeHairFaq, setActiveHairFaq] = useState(null);

  const [isVisible, setIsVisible] = useState({});
  const [selectedHairTreatment, setSelectedHairTreatment] = useState(0);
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
      title: "PRP Treatment",
      description: "Looking for the best PRP treatment near me in Thanjavur? Our plasma replacement therapy uses your body's growth factors to stimulate follicles and reduce thinning. A leading hair treatment for hair loss and hair treatment for men. Visit the best hair fall doctor near me at our hair clinic in Thanjavur.",
      image: prpImg,
      benefits: ["Stimulates Natural Hair Growth", "Reduces Hair Thinning", "Non-Surgical & Safe", "Minimal Downtime", "Uses Your Own Growth Factors"],
    },
    {
      title: "Hair Extension",
      description: "Get premium hair extensions near me at our hair clinic in Thanjavur. Made from 100% virgin human hair with intact cuticles for a natural look. The best hair treatment for damaged hair — adds instant volume and length, blending seamlessly for a flawless finish.",
      image: hairExImg,
      benefits: ["100% High-Quality Human Hair", "Soft, Smooth, And Natural Texture", "Adds Volume And Length Instantly", "Blends Seamlessly With Natural Hair"],
    },
    {
      title: "Full Lace",
      description: "Looking for the best full lace hair or full lace closure wig? Our Full Lace Hair System is a popular non-surgical solution at our hair clinic in Thanjavur. Lightweight, breathable, and the perfect hair treatment for hair loss — creating a seamless, natural hairline for an undetectable finish.",
      image: fullLaceImg,
      benefits: ["Highly Natural Hairline Appearance", "Lightweight And Breathable Design", "Comfortable For Daily Wear", "Seamless Blending With Existing Hair", "Flexible Styling Options"],
    },
    {
      title: "Scalp Micropigmentation (SMP)",
      description: "Visit the best micro scalp pigmentation clinic in Thanjavur for expert hair scalp pigmentation. SMP creates the illusion of fuller, denser hair using micro-precision technology. Recommended by the best doctor for hair treatment near me for thinning and alopecia at our hair treatment clinic in Thanjavur.",
      image: scalpImg,
      benefits: ["Creates A Natural, Fuller Look", "Immediate Visible Improvement", "Safe For Existing Hair", "Non-Surgical Procedure", "Effectively Camouflages Hair Loss"],
    },
  ];


  const faqs = [
    {
      question: "What treatments do you offer for hair loss?",
      answer:
        "We offer advanced hair restoration treatments including Hair Transplant (FUE), Mesotherapy, Scalp Micropigmentation, CHS (Comprehensive Hair Solutions), and Oxygen Laser Therapy (OLT).",
    },
    {
      question: "How does a hair transplant work?",
      answer:
        "Hair transplant involves relocating healthy hair follicles from the donor area to areas experiencing hair thinning or baldness. We use advanced FUE techniques to deliver precise, natural-looking results.",
    },
    {
      question: "Is hair transplantation a permanent solution?",
      answer:
        "Yes, hair transplantation provides permanent results as the transplanted hair follicles are resistant to balding.",
    },
    {
      question: "How long does it take to see results after a hair transplant?",
      answer:
        "Initial growth begins around 3-4 months, with full results visible after 12-18 months.",
    },
    {
      question: "Is the procedure safe?",
      answer:
        "Absolutely. Our treatments are designed with safety, precision, and patient comfort as top priorities. Performed by experienced professionals, the procedures are minimally invasive and tailored to ensure a smooth recovery experience.",
    },
    {
      question: "How much does a hair transplant cost at GroHair?",
      answer:
        "We know choosing a hair transplant is both a personal and financial decision. The cost depends on your specific hair condition and treatment plan. That\u2019s why we offer a detailed consultation to evaluate your needs and provide honest, customized pricing tailored just for you.",
    },
    {
      question: "How do I book an appointment?",
      answer:
        'Booking an appointment is quick and hassle-free. Simply click the "Book an Appointment" button on our website, call our clinic, or leave your details \u2014 and our team will promptly get in touch to confirm your preferred time.',
    },
    {
      question: "What skincare treatments do you offer?",
      answer:
        "We offer a comprehensive range of advanced skincare treatments for acne, pigmentation, anti-aging, and overall skin rejuvenation. Our services include Laser Hair Reduction, chemical peels, hydrafacials, microneedling, advanced laser resurfacing, skin tightening treatments, anti-aging injectables, and customized dermatology-led treatment programs tailored to individual skin concerns.",
    },
    {
      question: "How do I know which facial treatment is right for me?",
      answer:
        "Every individual\u2019s skin is unique. During your consultation, our specialists conduct a thorough evaluation of your skin health and concerns to determine the most suitable, medically guided treatment approach for optimal and lasting results.",
    },
    {
      question: "Is Laser Hair Reduction safe?",
      answer:
        "Yes, Laser Hair Reduction is a clinically proven and safe procedure when carried out by qualified professionals using advanced medical-grade technology. Safety and patient comfort are always our priority.",
    },
    {
      question: "How many sessions are required for laser hair removal?",
      answer:
        "Typically 6-8 sessions are needed for optimal results, spaced 4-6 weeks apart.",
    },
    {
      question: "Do skin treatments have side effects?",
      answer:
        "Most treatments have minimal side effects like temporary redness that resolves within hours to days.",
    },
    {
      question: "Do you provide anti-aging treatments?",
      answer:
        "Yes, we offer Botox, dermal fillers, RF treatments, and other advanced anti-aging procedures.",
    },
    {
      question: "What products do you recommend for daily skincare?",
      answer:
        "We recommend medical-grade skincare products tailored to your specific skin type and concerns.",
    },
    {
      question: "How do I book an appointment at GloSkin?",
      answer:
        "You can book through our website, call our clinic, or use our online booking system.",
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

    setIsSubmitting(true);
    setSubmitMessage({ type: "", text: "" });

    // Console log the data being sent
    console.log("📧 Sending appointment data:", {
      name: formData.name,
      email: formData.email,
      mobile: formData.mobile,
      date: formData.date,
      time: formData.time,
      treatment: formData.treatment,
    });

    try {
      const res = await fetch(
        "https://schoolcommunication-gmdtekepd3g3ffb9.canadacentral-01.azurewebsites.net/api/postMSMSForm/growAndGlowNewForm",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer 123",
          },
          body: JSON.stringify(formData),
        },
      );

      const result = await res.json();
      console.log("Server says:", result);

      if (!result.error) {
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
      } else {
        setSubmitMessage({
          type: "error",
          text: result.message || "Failed to send appointment request. Please try again.",
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitMessage({
        type: "error",
        text: "Network error. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* Fixed Contact Icons */}
      <div className={styles.fixedIcons}>
        <a
          href="tel:+918098756789"
          className={styles.fixedIconCall}
          aria-label="Call us"
        >
          <Phone size={24} />
        </a>
        <a
          href="https://wa.me/918098756789"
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
              width="80"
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
              Hair Treatments
            </a>
            <a
              href="#"
              className={styles.navLink}
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("pricing")
                  ?.scrollIntoView({ behavior: "smooth" });
                setMenuOpen(false);
              }}
            >
              Pricing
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
            <a href="tel:+918098756789" className={styles.phone}>
              <span className={styles.phoneIcon}>
                <PhoneCall size={19}></PhoneCall>
              </span>
              +91 80987 56789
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
            <p className={styles.heroSubtitle}>Thanjavur</p>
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
                  <option value="PRP Treatment">PRP Treatment</option>
                  <option value="Hair Extension">Hair Extension</option>
                  <option value="Full Lace">Full Lace</option>
                  <option value="Scalp Micropigmentation">Scalp Micropigmentation</option>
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

      {/* Pricing Plan Section */}
      <section
        id="pricing"
        data-animate
        className={`${styles.pricingSection} ${isVisible["pricing"] ? styles.visible : ""}`}
      >
        <div className={styles.pricingLayout}>
          <div className={styles.pricingInfo}>
            <span className={styles.pricingLabel}>
              PRICING PLAN <span className={styles.pricingLabelLine}></span>
            </span>
            <h2 className={styles.pricingTitle}>
              We Offer Fair Prices for Hair Treatment
            </h2>
            <h3 className={styles.priceDetailsHeading}>PRICE DETAILS</h3>
            <ul className={styles.priceList}>
              <li>1. PRP Treatment - Rs. 6,000/-</li>
              <li>2. Hair Extension - Rs. 50,000/-</li>
              <li>3. Full Lace - Rs. 40,000/-</li>
              <li>4. Scalp Micropigmentation - Rs. 60,000/-</li>
            </ul>
            <p className={styles.sessionNote}>* Based on per session cost</p>
            <h3 className={styles.callHeading}>CALL FOR APPOINTMENT</h3>
            <a href="tel:+918098756789" className={styles.pricingPhone}>
              80987 56789
            </a>
          </div>
          <div className={styles.pricingCards}>
            <div className={styles.pricingCard}>
              <div className={styles.pricingCardImage}>
                <img src={prpImg} alt="PRP Treatment" loading="lazy" width="400" height="180" />
                <span className={styles.pricingBadge}>6K</span>
              </div>
              <h4 className={styles.pricingCardTitle}>PRP Treatment</h4>
              <ul className={styles.pricingFeatures}>
                <li>
                  <span>Non-Surgical Procedure</span>
                  <span className={styles.checkMark}>&#10003;</span>
                </li>
                <li>
                  <span>Stimulates Hair Growth</span>
                  <span className={styles.checkMark}>&#10003;</span>
                </li>
                <li>
                  <span>Minimal Downtime</span>
                  <span className={styles.checkMark}>&#10003;</span>
                </li>
                <li>
                  <span>Natural Results</span>
                  <span className={styles.checkMark}>&#10003;</span>
                </li>
              </ul>
            </div>
            <div className={styles.pricingCard}>
              <div className={styles.pricingCardImage}>
                <img src={scalpImg} alt="Scalp Micropigmentation" loading="lazy" width="400" height="180" />
                <span className={styles.pricingBadge}>60K</span>
              </div>
              <h4 className={styles.pricingCardTitle}>
                Scalp Micropigmentation
              </h4>
              <ul className={styles.pricingFeatures}>
                <li>
                  <span>Natural Hairline Look</span>
                  <span className={styles.checkMark}>&#10003;</span>
                </li>
                <li>
                  <span>Long Lasting Results</span>
                  <span className={styles.checkMark}>&#10003;</span>
                </li>
                <li>
                  <span>Conceals Thinning Areas</span>
                  <span className={styles.checkMark}>&#10003;</span>
                </li>
                <li>
                  <span>Non-Invasive Procedure</span>
                  <span className={styles.checkMark}>&#10003;</span>
                </li>
              </ul>
            </div>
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
            <p className={styles.awardsTagline}>Clinic in Thanjavur</p>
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
              <p className={styles.awardName}>92% Safe & Proven Procedures</p>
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
          Our <span className={styles.highlight}>Hair</span> Treatments
        </h2>
        <div className={styles.hairTreatmentsGrid}>
          {hairTreatments.map((treatment, index) => (
            <div key={index} className={styles.hairTreatmentCard}>
              <div className={styles.hairTreatmentImg}>
                <img src={treatment.image} alt={treatment.title} loading="lazy" width="400" height="250" />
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
                width="200"
                height="60"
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
                href="tel:+918098756789"
                className={styles.footerCtaBtnOutline}
              >
                <PhoneCall size={16} /> Call Now
              </a>
            </div>

            {/* Contact Details */}
            <div className={styles.footerContact}>
              <p>
                <Phone size={16} />{" "}
                <a href="tel:8098756789"> +91 80987 56789</a>
              </p>
              <p>
                <Mail size={16} />
                <a href="mailto:grohairgloskintnj@gmail.com">
                  grohairgloskintnj@gmail.com
                </a>
              </p>
              <p>
                <MapPin size={16} />
                <span>
                  3, 1st Floor, Philomena Hotel and Apartment,
                  <br />
                  Arulanandha Nagar Main Rd, Arulananda Nagar
                  <br />
                  West Extension, Thanjavur, Tamil Nadu 613007
                </span>
              </p>
            </div>
          </div>

          {/* Column 2: Map */}
          <div className={styles.footerRight}>
            <div className={styles.footerMap}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7920.647034763489!2d79.136112!3d10.773315!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baab962ed07ae27%3A0x301c1c67f63e3b6c!2sAdvanced%20GroHair%20%26%20GloSkin%20%7C%20Best%20hair%20transplant%20clinic%20in%20Thanjavur!5e1!3m2!1sen!2sin!4v1772713466331!5m2!1sen!2sin"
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
          <p className={styles.footerBottomLinks}>
            <a
              href="https://adgrohairgloskinthanjavur.com/privacy-policy.html"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerBottomLink}
            >
              Privacy Policy
            </a>
            {" | "}
            <a
              href="https://adgrohairgloskinthanjavur.com/terms-conditions.html"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerBottomLink}
            >
              Terms &amp; Conditions
            </a>
            {" | "}
            <a
              href="https://adgrohairgloskinthanjavur.com/refund-cancellation-policy.html"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerBottomLink}
            >
              Refund &amp; Cancellation Policy
            </a>
            {" | "}
            <a
              href="https://adgrohairgloskinthanjavur.com/cookie-policy.html"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerBottomLink}
            >
              Cookie Policy
            </a>
          </p>
          <p>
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

      <CookieConsent />
    </div>
  );
};

export default GrohairLanding;

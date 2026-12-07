import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, Phone, Mail, MapPin, PhoneCall, Menu, X } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import styles from "./GrohairLanding.module.css";

// Hair treatment images
import mesoImg from "../../assets/treatments/mesotherapy.webp";
import oxyImg from "../../assets/treatments/olt.webp";
import mustacheImg from "../../assets/treatments/moustache-transplant.webp";
import scalpImg from "../../assets/treatments/smp.webp";
import prpImg from "../../assets/treatments/prp.webp";
import microbladingImg from "../../assets/treatments/microblading.webp";
import fullLaceImg from "../../assets/treatments/full-lace.webp";
import hairExImg from "../../assets/treatments/hair-extension.webp";
import menFullCapImg from "../../assets/treatments/men-full-cap.webp";

// Skin treatment images
import microdermabrasionImg from "../../assets/treatments/microdermabrasion.webp";
import ndyagLaserImg from "../../assets/treatments/nd-yag-laser.webp";
import hydrafacialImg from "../../assets/treatments/hydrafacial.webp";

// Clinic tour images
import clinicEntrance from "../../assets/location/grohair-thanjavur-clinic-entrance-signboard.webp";
import treatmentRoom from "../../assets/location/grohair-thanjavur-treatment-room-interior.webp";
import skinStation from "../../assets/location/grohair-thanjavur-skin-treatment-station.webp";
import hairTreatmentRoom from "../../assets/location/grohair-thanjavur-hair-treatment-room.webp";
import procedureRoom from "../../assets/location/grohair-thanjavur-hair-transplant-procedure-room.webp";
import laserEquipment from "../../assets/location/grohair-thanjavur-advanced-laser-equipment.webp";

import logo from "../../assets/logo.webp";
import footerLogo from "../../assets/footer.webp";

const TIME_SLOTS = [
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM",
];

const TREATMENT_OPTIONS = ["Hair", "Skin"];

// CRM lead-capture API key — DISABLED along with the rest of the CRM code.
// const CRM_API_KEY =
//   import.meta.env.VITE_CRM_API_KEY ||
//   "c8b148da9574c7de4f0aef024aadfa0948461314759ba0655f253671d9edc1d6";

// Lazily-loaded image with a shimmer placeholder that fades out once decoded.
// Renders a bare <img> (no wrapper) so existing descendant CSS selectors and
// layout rules keep applying unchanged.
const LazyImage = ({ className = "", ...props }) => {
  const [loaded, setLoaded] = useState(false);

  // A cached image can finish decoding before React attaches onLoad, which
  // would leave the shimmer stuck on. The ref callback catches that case.
  const handleRef = (node) => {
    if (node?.complete) setLoaded(true);
  };

  return (
    <img
      {...props}
      ref={handleRef}
      className={`${styles.lazyImg} ${loaded ? styles.lazyImgLoaded : ""} ${className}`.trim()}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
    />
  );
};

// Custom dropdown replacing the native <select>. Emits a synthetic
// { target: { name, value } } event so it stays a drop-in for handleInputChange.
const CustomSelect = ({ name, value, onChange, options, placeholder, required }) => {
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const wrapperRef = useRef(null);
  const listRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  // Keep the highlighted option scrolled into view
  useEffect(() => {
    if (!open || highlighted < 0 || !listRef.current) return;
    const node = listRef.current.children[highlighted];
    if (node) node.scrollIntoView({ block: "nearest" });
  }, [open, highlighted]);

  const selectOption = (option) => {
    onChange({ target: { name, value: option } });
    setOpen(false);
  };

  const openList = () => {
    setHighlighted(value ? options.indexOf(value) : 0);
    setOpen(true);
  };

  const handleKeyDown = (e) => {
    switch (e.key) {
      case "Enter":
      case " ":
        e.preventDefault();
        if (!open) openList();
        else if (highlighted >= 0) selectOption(options[highlighted]);
        break;
      case "ArrowDown":
        e.preventDefault();
        if (!open) openList();
        else setHighlighted((i) => Math.min(i + 1, options.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openList();
        else setHighlighted((i) => Math.max(i - 1, 0));
        break;
      case "Escape":
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        break;
    }
  };

  return (
    <div className={styles.selectWrapper} ref={wrapperRef}>
      <button
        type="button"
        className={`${styles.formInput} ${styles.selectTrigger} ${open ? styles.selectTriggerOpen : ""}`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className={value ? styles.selectValue : styles.selectPlaceholder}>
          {value || placeholder}
        </span>
        <ChevronDown
          size={18}
          className={`${styles.selectArrow} ${open ? styles.selectArrowOpen : ""}`}
        />
      </button>

      {open && (
        <ul className={styles.selectMenu} role="listbox" ref={listRef}>
          {options.map((option, index) => (
            <li
              key={option}
              role="option"
              aria-selected={value === option}
              className={`${styles.selectOption} ${value === option ? styles.selectOptionSelected : ""} ${highlighted === index ? styles.selectOptionHighlighted : ""}`}
              onMouseEnter={() => setHighlighted(index)}
              onClick={() => selectOption(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}

      {/* Keeps native HTML5 "required" validation working */}
      <input
        className={styles.selectHiddenInput}
        tabIndex={-1}
        value={value}
        onChange={() => {}}
        required={required}
        aria-hidden="true"
      />
    </div>
  );
};

const GrohairLanding = () => {
  const navigate = useNavigate();
  const [activeHairFaq, setActiveHairFaq] = useState(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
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
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  const COOKIE_POLICY_URL = "https://adgrohairgloskinthanjavur.com/cookie-policy.html";

  useEffect(() => {
    const cookieChoice = localStorage.getItem("cookieConsent");
    if (!cookieChoice) {
      setShowCookieBanner(true);
    }
  }, []);

  const handleCookieReject = () => {
    localStorage.setItem("cookieConsent", "rejected");
    setShowCookieBanner(false);
  };

  const handleCookieAcceptOrCustomize = (choice) => {
    localStorage.setItem("cookieConsent", choice);
    setShowCookieBanner(false);
    window.open(COOKIE_POLICY_URL, "_blank", "noopener,noreferrer");
  };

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

  const testimonials = [
    {
      name: "Ramanathan",
      rating: 4.5,
      text: "It's been a very fantastic and nice experience with advanced gro hair and glo skin Thanjavur team, I got the best result after my GFC treatment. The way they handle the customer is really nice, polite, and sweet. Thank you",
      image: mesoImg,
    },
    {
      name: "Paraveen C",
      rating: 4.5,
      text: "I visited Advanced Glosin and Gor Hair Clinic for Hair treatment GFC. The ambience is excellent, creating a comfortable and relaxing environment. The doctors are very friendly and professional. Excellent experience",
      image: prpImg,
    },
    {
      name: "Monica Maran",
      rating: 4.5,
      text: "Best place for whole body care internally and extremely\u2026 such a natural result in just two sessions\u2026 budget-friendly with high-end products and technicians\u2026 one stop for consultation and good procedures for skin, body, and hair growth\u2026",
      image: microdermabrasionImg,
    },
    {
      name: "Harish",
      rating: 4.5,
      text: "The skin treatments here are top-notch. After a few sessions, I noticed a significant improvement in my skin texture and tone. The team is professional and attentive to individual needs",
      image: hydrafacialImg,
    },
    {
      name: "Raghu",
      rating: 4.5,
      text: "Very transparent consultation and clear explanation of costs. No false promises \u2014 just honest guidance and good results.",
      image: scalpImg,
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

  // ===================== CRM API — FULLY DISABLED =====================
  // Everything CRM-related below is commented out for testing. To re-enable,
  // uncomment this whole block AND the sendToCrm(formData) call in
  // handleSubmit AND the CRM_API_KEY constant at the top of this file.
  //
  // // Convert "4:30 PM" -> "16:30" for the CRM slot format
  // const toSlot24 = (time12) => {
  //   if (!time12) return "";
  //   const match = time12.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  //   if (!match) return time12;
  //   let hours = parseInt(match[1], 10);
  //   const minutes = match[2];
  //   const meridiem = match[3].toUpperCase();
  //   if (meridiem === "PM" && hours !== 12) hours += 12;
  //   if (meridiem === "AM" && hours === 12) hours = 0;
  //   return `${String(hours).padStart(2, "0")}:${minutes}`;
  // };
  //
  // // Secondary CRM lead capture. Runs independently of the existing mail API —
  // // any failure here is swallowed so it can never affect the mail submission.
  // const sendToCrm = (data) =>
  //   fetch("https://crm.discovertechnologies.co/api/v1/website/form", {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json",
  //       "X-API-Key": CRM_API_KEY,
  //     },
  //     body: JSON.stringify({
  //       name: data.name,
  //       mobile: data.mobile,
  //       treatment: data.treatment,
  //       date: data.date,
  //       slot: toSlot24(data.time),
  //     }),
  //   })
  //     .then((res) => res.json())
  //     .then((result) => console.log("CRM says:", result))
  //     .catch((error) => console.error("CRM submission failed (ignored):", error));
  // ====================================================================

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

    // CRM lead capture — TEMPORARILY DISABLED for testing the mail API alone.
    // Uncomment the line below to re-enable. It is fire-and-forget and never
    // blocks or fails the existing mail submission.
    // sendToCrm(formData);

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
            {/* Above the fold — loaded eagerly on purpose, not lazily */}
            <img
              src={logo}
              alt="Grohair Bioskin Logo"
              className={styles.logoImage}
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
            <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); document.getElementById("hair-treatments")?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); }}>Hair Treatments</a>
            <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); document.getElementById("testimonials")?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); }}>Testimonials</a>
            <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); document.getElementById("footer-contact")?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); }}>Contact Us</a>
          </nav>

          <div className={styles.headerRight}>
            <a href="tel:+918098756789" className={styles.phone}>
              <span className={styles.phoneIcon}>
                <PhoneCall size={19}></PhoneCall>
              </span>
              +91 80987 56789
            </a>
            <button className={styles.menuToggle} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section - Book Appointment */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.appointmentForm}>
            <h1 className={styles.heroTitle}>Book An Appointment</h1>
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
                <CustomSelect
                  name="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  options={TIME_SLOTS}
                  placeholder="Select Time"
                  required
                />
                <CustomSelect
                  name="treatment"
                  value={formData.treatment}
                  onChange={handleInputChange}
                  options={TREATMENT_OPTIONS}
                  placeholder="Select Treatment"
                  required
                />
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

      {/* Testimonials Section */}
      <section
        id="testimonials"
        data-animate
        className={`${styles.testimonialsSection} ${isVisible["testimonials"] ? styles.visible : ""}`}
      >
        <div className={styles.testimonialsHeader}>
          <h2 className={styles.testimonialTitle}>What Our Patients Say</h2>
          <p className={styles.testimonialSubtitle}>
            We're proud to have transformed the lives and confidence of so many patients. Explore real stories and testimonials that reflect our commitment to excellence at Advanced GroHair & GloSkin.
          </p>
        </div>
        <div className={styles.testimonialsGrid}>
          {testimonials.slice(0, 2).map((testimonial, index) => (
            <div key={index} className={styles.testimonialCard}>
              <div className={styles.testimonialBubble}>
                <p className={styles.testimonialText}>{testimonial.text}</p>
              </div>
              <div className={styles.testimonialAuthor}>
                <img
                  src="https://www.google.com/images/branding/googleg/1x/googleg_standard_color_128dp.png"
                  alt="Google"
                  className={styles.googleIcon}
                  loading="lazy"
                  decoding="async"
                  width="20"
                  height="20"
                />
                <div>
                  <h4 className={styles.testimonialName}>{testimonial.name}</h4>
                  <div className={styles.stars}>
                    {"★".repeat(Math.floor(testimonial.rating))}
                    {testimonial.rating % 1 !== 0 && "☆"}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Clinic Tour Section */}
      <section className={styles.clinicTourSection}>
        <h2 className={styles.clinicTourTitle}>
          Advanced GroHair & GloSkin <span className={styles.highlight}>Thanjavur Clinic Tour</span>
        </h2>
        <div className={styles.clinicTourGrid}>
          <div className={styles.clinicTourCard}>
            <LazyImage src={clinicEntrance} alt="Advanced GroHair and GloSkin clinic entrance signboard in Thanjavur" />
          </div>
          <div className={styles.clinicTourCard}>
            <LazyImage src={treatmentRoom} alt="Hair treatment room interior at GroHair Thanjavur clinic" />
          </div>
          <div className={styles.clinicTourCard}>
            <LazyImage src={skinStation} alt="Skin treatment station at Advanced GloSkin Thanjavur" />
          </div>
          <div className={styles.clinicTourCard}>
            <LazyImage src={hairTreatmentRoom} alt="Hair treatment room with equipment at GroHair Thanjavur" />
          </div>
          <div className={styles.clinicTourCard}>
            <LazyImage src={procedureRoom} alt="Hair transplant procedure room at Advanced GroHair Thanjavur" />
          </div>
          <div className={styles.clinicTourCard}>
            <LazyImage src={laserEquipment} alt="Advanced laser equipment for skin treatments at GloSkin Thanjavur" />
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className={styles.whyChooseSection}>
        <h2 className={styles.whyChooseTitle}>
          Why Choose Advanced GroHair & GloSkin for Hair and Skin Treatments?
        </h2>
        <div className={styles.whyChooseGrid}>
          <div className={styles.whyChooseCard}>
            <span className={styles.whyChooseStat}>92%</span>
            <h4 className={styles.whyChooseLabel}>Successful Treatments</h4>
            <p className={styles.whyChooseDesc}>
              Consistently high success rates reported through post-treatment patient surveys across our clinics.
            </p>
          </div>
          <div className={styles.whyChooseCard}>
            <span className={styles.whyChooseStat}>5,000+</span>
            <h4 className={styles.whyChooseLabel}>Happy Patients</h4>
            <p className={styles.whyChooseDesc}>
              Trusted by thousands for hair restoration, PRP therapy, scalp micropigmentation, and advanced hair solutions.
            </p>
          </div>
          <div className={styles.whyChooseCard}>
            <span className={styles.whyChooseStat}>20+</span>
            <h4 className={styles.whyChooseLabel}>No. of Treatments</h4>
            <p className={styles.whyChooseDesc}>
              A wide range of advanced hair and skin treatments tailored to your unique needs under one roof.
            </p>
          </div>
          <div className={styles.whyChooseCard}>
            <span className={styles.whyChooseStat}>100%</span>
            <h4 className={styles.whyChooseLabel}>Safe & Certified</h4>
            <p className={styles.whyChooseDesc}>
              All procedures performed using certified equipment and internationally approved techniques for complete safety.
            </p>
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
                <LazyImage src={treatment.image} alt={treatment.title} />
              </div>
              <h3 className={styles.hairTreatmentName}>{treatment.title}</h3>
              <p className={styles.hairTreatmentDesc}>{treatment.description}</p>
            </div>
          ))}
        </div>
        <div className={styles.sectionCta}>
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={styles.sectionCtaBtn}>Book an Appointment</a>
        </div>
      </section>



      {/* Footer */}
      <footer id="footer-contact" className={styles.footer}>
        <div className={styles.footerContent}>
          {/* Column 1: Logo & CTA */}
          <div className={styles.footerLeft}>
            <div className={styles.footerLogo}>
              <LazyImage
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
          <p className={styles.footerBottomPolicies}>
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

      {/* Cookie Consent Banner */}
      {showCookieBanner && (
        <div className={styles.cookieBanner} role="dialog" aria-label="Cookie consent">
          <p className={styles.cookieBannerText}>
            We use cookies to run this website, understand how it is used, and show relevant offers. Read our{" "}
            <a
              href={COOKIE_POLICY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cookieBannerLink}
            >
              Cookie Policy
            </a>
            . You can accept, reject, or customize your choice.
          </p>
          <div className={styles.cookieBannerActions}>
            <button
              type="button"
              className={styles.cookieBtnReject}
              onClick={handleCookieReject}
            >
              Reject
            </button>
            <button
              type="button"
              className={styles.cookieBtnCustomize}
              onClick={() => handleCookieAcceptOrCustomize("customized")}
            >
              Customize
            </button>
            <button
              type="button"
              className={styles.cookieBtnAccept}
              onClick={() => handleCookieAcceptOrCustomize("accepted")}
            >
              Accept All
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GrohairLanding;

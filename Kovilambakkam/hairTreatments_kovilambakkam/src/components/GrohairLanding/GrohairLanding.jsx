import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Phone, Mail, MapPin, PhoneCall, Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import styles from "./GrohairLanding.module.css";

// Only import images used above the fold eagerly
import logo from "../../assets/logo1.png";

// Lazy-load below-fold images
const mesoImg = new URL("../../assets/treatments/mesotherapy.webp", import.meta.url).href;
const scalpImg = new URL(
  "../../assets/treatments/smp.jpg",
  import.meta.url
).href;
const prpImg = new URL("../../assets/treatments/prp.jpeg", import.meta.url).href;
const fullLaceImg = new URL(
  "../../assets/treatments/full-lace.jpg",
  import.meta.url
).href;const hairExImg = new URL(
  "../../assets/treatments/hair-extension.jpg",
  import.meta.url
).href;
const microdermabrasionImg = new URL("../../assets/treatments/microdermabrasion.webp", import.meta.url).href;
const hydrafacialImg = new URL("../../assets/treatments/hydrafacial.webp", import.meta.url).href;

// Clinic tour images
const clinicEntrance = "https://adgrohairkovilambakkam.com/scalp-micropigmentation/assets/WhatsApp%20Image%202026-03-13%20at%2012.52.33%20PM-CToyJWMW.jpeg";
const treatmentRoom = "https://adgrohairkovilambakkam.com/scalp-micropigmentation/assets/WhatsApp%20Image%202026-03-13%20at%2012.52.32%20PM-Db6ttF5S.jpeg"
const skinStation = "https://adgrohairkovilambakkam.com/scalp-micropigmentation/assets/WhatsApp%20Image%202026-03-13%20at%2012.52.31%20PM-sJqJRHnB.jpeg"
const hairTreatmentRoom = "https://adgrohairkovilambakkam.com/scalp-micropigmentation/assets/WhatsApp%20Image%202026-03-13%20at%2012.52.27%20PM-BGxUccd_.jpeg"
const procedureRoom = "https://adgrohairkovilambakkam.com/scalp-micropigmentation/assets/WhatsApp%20Image%202026-03-13%20at%2012.52.29%20PM-DEattK0D.jpeg"
const laserEquipment = "https://adgrohairkovilambakkam.com/scalp-micropigmentation/assets/WhatsApp%20Image%202026-03-13%20at%2012.52.35%20PM%20(1)-BHrGof6G.jpeg"

const footerLogo = new URL("../../assets/logo2.png", import.meta.url).href;

// Inline Google "G" icon as data URI to avoid external fetch
const googleIconDataUri = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Cpath fill='%234285F4' d='M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z'/%3E%3Cpath fill='%2334A853' d='M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z'/%3E%3Cpath fill='%23FBBC05' d='M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z'/%3E%3Cpath fill='%23EA4335' d='M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z'/%3E%3C/svg%3E";

const WEBHOOK_URL =
  "https://kovilambakkam.discovertechnologies.co/api/v1/integrations/webhooks/website";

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

  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const [captchaCode, setCaptchaCode] = useState(generateCaptcha);
  const submissionId = useRef(crypto.randomUUID());
  const [showMap, setShowMap] = useState(false);
  const mapRef = useRef(null);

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

  // Lazy-load Google Maps iframe when footer comes into view
  useEffect(() => {
    if (!mapRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(mapRef.current);
    return () => observer.disconnect();
  }, []);

  const hairTreatments = [
    {
      title: "Microneedling",
      description: "Natural-looking brows that last 1-2 years. Wake up flawless!",
      image: prpImg,
      benefits: ["Stimulates Natural Hair Growth", "Reduces Hair Thinning", "Non-Surgical & Safe", "Minimal Downtime", "Uses Your Own Growth Factors"],
    },
    {
      title: "Cosmetic Hair System",
      description: "Instant hair solution for thinning or baldness—undetectable & natural.",
      image: hairExImg,
      benefits: ["100% High-Quality Human Hair", "Soft, Smooth, And Natural Texture", "Adds Volume And Length Instantly", "Blends Seamlessly With Natural Hair"],
    },
    {
      title: "Scalp Micropigmentation",
      description: "Fake a buzz cut or thicker hair—no surgery, just dots!.",
      image: fullLaceImg,
      benefits: ["Highly Natural Hairline Appearance", "Lightweight And Breathable Design", "Comfortable For Daily Wear", "Seamless Blending With Existing Hair", "Flexible Styling Options"],
    },
    {
      title: "GFC Hair Treatment",
      description: "Stops hair fall fast! Strengthens roots for healthier growth..",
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
      name: "Mani Thala",
      rating: 4.5,
      text: "I came to this clinic by my friend reference, he already done gfc and prp treatment here and good results are noticed. I enrolled for gfc treatment and completed my sessions and visible results are noticed in my hair growth. Thanks to Grow hair clinic. Staffs and ambience is cool. Equipments used for our treatments are hygienically maintained. As i feared for injections it is not much painful but given me very good results. Thanks to doctors and staffs. Highly recommendable place, price is also affordable for treatments.",
      image: mesoImg,
    },
    {
      name: "Jagadheesh Waran",
      rating: 4.5,
      text: "I visited Gro hair clinic in Kovilambakkam for my hair loss problem. I was searching for best clinic for hair transplant and within my budget, I was suggested with transplant and maintenance sessions under doctor guidance. Now my treatment is completed and also my maintenance, good results. I suggest you guys this branch for a well equipped and safe transplant procedures by surgeons. Get your treatments safely.",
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
      const payload = {
        name: formData.name,
        phone: formData.mobile,
        email: formData.email,
        city: "Kovilambakkam",
        treatment: formData.treatment,
        message: `Appointment request: ${formData.date} at ${formData.time}`,
        _gotcha: e.target.elements._gotcha?.value || "",
        submission_id: submissionId.current,
        form_id: window.location.pathname,
      };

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
              width={160}
              height={80}
              fetchpriority="high"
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
              +91 75992 56789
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
            <h2 className={styles.heroSubtitle}>Kovilambakkam</h2>
            <form onSubmit={handleSubmit}>
              {/* Spam trap: hidden from humans, bots tend to fill it */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, width: 0 }}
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
                  <option value="Microneedling">Microneedling</option>
                  <option value="Cosmetic-Hair-System">Cosmetic Hair System</option>
                  <option value="Scalp-Micropigmentation">Scalp Micropigmentation</option>
                  <option value="GFC-Hair-Treatment">GFC Hair Treatment</option>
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
                  src={googleIconDataUri}
                  alt="Google"
                  className={styles.googleIcon}
                  width={40}
                  height={40}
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
          Advanced GroHair & GloSkin <span className={styles.highlight}>Kovilambakkam Clinic Tour</span>
        </h2>
        <div className={styles.clinicTourGrid}>
          <div className={styles.clinicTourCard}>
            <img src={clinicEntrance} alt="Advanced GroHair and GloSkin clinic entrance signboard in Kovilambakkam" loading="lazy" width={350} height={260} />
          </div>
          <div className={styles.clinicTourCard}>
            <img src={treatmentRoom} alt="Hair treatment room interior at GroHair  Kovilambakkam clinic" loading="lazy" width={350} height={260} />
          </div>
          <div className={styles.clinicTourCard}>
            <img src={skinStation} alt="Skin treatment station at Advanced GloSkin Kovilambakkam" loading="lazy" width={350} height={260} />
          </div>
          <div className={styles.clinicTourCard}>
            <img src={hairTreatmentRoom} alt="Hair treatment room with equipment at GroHair Kovilambakkam" loading="lazy" width={350} height={260} />
          </div>
          <div className={styles.clinicTourCard}>
            <img src={procedureRoom} alt="Hair transplant procedure room at Advanced GroHair Kovilambakkam" loading="lazy" width={350} height={260} />
          </div>
          <div className={styles.clinicTourCard}>
            <img src={laserEquipment} alt="Advanced laser equipment for skin treatments at GloSkin Kovilambakkam" loading="lazy" width={350} height={260} />
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className={styles.whyChooseSection}>
        <h2 className={styles.whyChooseTitle}>
          Why Choose Advanced GroHair in Kovilambakkam
        </h2>
        <div className={styles.whyChooseGrid}>
          <div className={styles.whyChooseCard}>
            <span className={styles.whyChooseStat}>95%</span>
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
                <img src={treatment.image} alt={treatment.title} loading="lazy" width={260} height={200} />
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
              <img
                src={footerLogo}
                alt="Grohair & Gloskin"
                className={styles.footerLogoImage}
                width={200}
                height={100}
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
                <a href="tel:8098756789"> +91 75992 56789</a>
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
                  Medavakkam Main Rd, opposite to Fika Gym, Rose Nagar, Kovilambakkam
                  <br />
                  Chennai, Tamil Nadu 600117
                </span>
              </p>
            </div>

          </div>

          {/* Column 2: Map */}
          <div className={styles.footerRight}>
            <div className={styles.footerMap} ref={mapRef}>
              {showMap ? (
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.4662757612346!2d80.18041997507594!3d12.941987987370648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d59598a14fb%3A0x48df6be7cac92110!2sAdvanced%20GroHair%20%26%20GloSkin%20%7C%20Hair%20loss%20treatment%20in%20Kovilambakkam!5e0!3m2!1sen!2sin!4v1773316669501!5m2!1sen!2sin"
                  width="600%"
                  height="450%"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="GroHair clinic location on Google Maps"
                ></iframe>
              ) : (
                <div style={{ width: "100%", height: "100%", minHeight: 300, background: "#1a1a1a", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#888" }}>
                  Loading map...
                </div>
              )}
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

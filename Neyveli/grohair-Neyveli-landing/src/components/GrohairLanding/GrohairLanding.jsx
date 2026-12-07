import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Phone, Mail, MapPin, PhoneCall } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
import styles from './GrohairLanding.module.css';

// Hair treatment images
import stemXPro from '../../assets/stem-x-pro.webp';
import mesotherapy from '../../assets/mesotheraphy.jpg';
import oxygenTherapy from '../../assets/oxgen-laser-therapy.webp';
import scalpMicropigmentation from '../../assets/ScalpMicropigmentation.jpg';
import eyebrowTransplant from '../../assets/eyebrow-transplant.webp';

// Skin treatment images
import wartRemoval from '../../assets/Wart Removal.jpg';
import laserReduction from '../../assets/LaserReduction.jpg';
import hydrafacial from '../../assets/Hydrafacial.jpg';
import qSwitch from '../../assets/Q-Switch.jpg';
import skinBrightening from '../../assets/Skin brightening.jpg';

// Before/After images
import ba1 from '../../assets/BeforeAfter/b-a-01.webp';
import ba2 from '../../assets/BeforeAfter/b-a-02.webp';
import ba3 from '../../assets/BeforeAfter/b-a-03.webp';
import ba4 from '../../assets/BeforeAfter/b-a-04.webp';
import testimonial from "../../assets/stem-x-pro.webp";
import logo from '../../assets/logo.png';
import footerLogo from '../../assets/footer.png';

const GrohairLanding = () => {
  const navigate = useNavigate();
  const [activeHairFaq, setActiveHairFaq] = useState(0);
  const [activeSkinFaq, setActiveSkinFaq] = useState(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState({});

  const treatmentOptions = [
    'Hair Transplant',
    'Stem X Pro',
    'Mesotherapy',
    'Scalp Micropigmentation',
    'HydraFacial',
    'Laser Hair Removal',
    'Skin Brightening',
  ];
  const [selectedTreatment, setSelectedTreatment] = useState(treatmentOptions[0]);
  const [isTreatmentOpen, setIsTreatmentOpen] = useState(false);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0, width: 0 });
  const treatmentTriggerRef = useRef(null);
  const treatmentMenuRef = useRef(null);
  const todayDate = new Date().toISOString().split('T')[0];

  const APPOINTMENT_API_URL = 'https://adgrohairgloskinneyveli.in/api/email.php';

  const [appointmentFields, setAppointmentFields] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setAppointmentFields((prev) => ({ ...prev, [name]: value }));
  };

  const toggleTreatmentDropdown = () => {
    if (!isTreatmentOpen && treatmentTriggerRef.current) {
      const rect = treatmentTriggerRef.current.getBoundingClientRect();
      setDropdownPos({ top: rect.bottom + 8, left: rect.left, width: rect.width });
    }
    setIsTreatmentOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        treatmentTriggerRef.current &&
        !treatmentTriggerRef.current.contains(e.target) &&
        treatmentMenuRef.current &&
        !treatmentMenuRef.current.contains(e.target)
      ) {
        setIsTreatmentOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAppointmentSubmit = async (e) => {
    e.preventDefault();

    if (
      !appointmentFields.name ||
      !appointmentFields.phone ||
      !appointmentFields.date ||
      !appointmentFields.time
    ) {
      setSubmitStatus({ ok: false, message: 'Please fill in all required fields.' });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(APPOINTMENT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: appointmentFields.name,
          email: appointmentFields.email,
          phone: appointmentFields.phone,
          date: appointmentFields.date,
          time: appointmentFields.time,
          treatment: selectedTreatment,
          source: 'Website Form',
        }),
      });

      const result = await response.json();

      if (result.success) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'lead_form_submitted',
        });
        setAppointmentFields({ name: '', email: '', phone: '', date: '', time: '' });
        setSelectedTreatment(treatmentOptions[0]);
        navigate('/thankyou');
      } else {
        setSubmitStatus({ ok: false, message: result.message || 'Something went wrong. Please try again.' });
      }
    } catch {
      setSubmitStatus({ ok: false, message: 'Unable to submit right now. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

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
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const hairTreatments = [
    {
      title: 'Stem X Pro',
      description: 'A cutting edge PRP treatment that uses advanced stem cell technology to promote hair growth.',
      image: stemXPro,
    },
    {
      title: 'Mesotherapy',
      description: 'A non-invasive procedure that delivers vitamins, minerals and amino acids directly to the scalp.',
      image: mesotherapy,
    },
    {
      title: 'Oxygeneo Therapy',
      description: 'A 3-in-1 super facial treatment that exfoliates, infuses and oxygenates the scalp.',
      image: oxygenTherapy,
    },
    {
      title: 'Scalp Micropigmentation',
      description: 'A non-invasive treatment that replicates natural hair follicles to create the illusion of thicker hair.',
      image: scalpMicropigmentation,
    },
    {
      title: 'Hair Transplant',
      description: 'A surgical procedure that moves hair follicles from one part of the body to the balding areas.',
      image: eyebrowTransplant,
    },
  ];

  const skinTreatments = [
    {
      title: 'Wart Removal',
      description: 'Safe and effective removal of warts using advanced techniques',
      image: wartRemoval,
      link: 'Read more',
    },
    {
      title: 'Laser Hair Removal',
      description: 'Permanent hair reduction using state-of-the-art laser technology',
      image: laserReduction,
      link: 'Read more',
    },
    {
      title: 'HydraFacial',
      description: 'A deep cleansing facial that hydrates and rejuvenates your skin',
      image: hydrafacial,
      link: 'Read more',
    },
    {
      title: 'Q-Switch',
      description: 'Laser treatment for pigmentation, tattoo removal and skin rejuvenation',
      image: qSwitch,
      link: 'Read more',
    },
    {
      title: 'Skin Brightening Treatment',
      description: 'Advanced treatment for achieving brighter, more radiant skin',
      image: skinBrightening,
      link: 'Read more',
    },
  ];

  const hairFaqs = [
    { question: 'What treatments do you offer for hair loss?', answer: 'We offer a range of advanced hair restoration treatments, including Hair Transplant (FUE & FUT), PRP (Platelet-Rich Plasma) Therapy, Mesotherapy, Scalp Micropigmentation, and Low-Level Laser Therapy (LLLT).' },
    { question: 'How does a hair transplant work?', answer: 'Hair transplant involves moving hair follicles from a donor area to the balding area. We use advanced FUE and FUT techniques for natural-looking results.' },
    { question: 'Is hair transplantation a permanent solution?', answer: 'Yes, hair transplantation provides permanent results as the transplanted hair follicles are resistant to balding.' },
    { question: 'How long does it take to see results after a hair transplant?', answer: 'Initial growth begins around 3-4 months, with full results visible after 12-18 months.' },
    { question: 'What is PRP therapy, and how does it help with hair growth?', answer: 'PRP therapy uses your own blood platelets to stimulate hair follicles, promoting natural hair growth and thickness.' },
    { question: 'Are there any side effects of hair treatments?', answer: 'Side effects are minimal and may include temporary redness or swelling that subsides within a few days.' },
    { question: 'How much does a hair transplant cost at GroHair?', answer: 'Cost varies based on the extent of treatment needed. We offer personalized consultations to provide accurate pricing.' },
    { question: 'How do I book a consultation at GroHair?', answer: 'You can book a consultation through our website, by calling us, or by visiting our clinic directly.' },
  ];

  const skinFaqs = [
    { question: 'What skincare treatments do you offer?', answer: 'We provide treatments for acne, pigmentation, anti-aging, skin rejuvenation, laser hair removal, chemical peels, hydrafacials, and microneedling.' },
    { question: 'How do I know which facial treatment is right for me?', answer: 'Our dermatologists will assess your skin type and concerns during a consultation to recommend the best treatment plan.' },
    { question: 'Is laser hair removal safe?', answer: 'Yes, laser hair removal is safe when performed by trained professionals using FDA-approved equipment.' },
    { question: 'How many sessions are required for laser hair removal?', answer: 'Typically 6-8 sessions are needed for optimal results, spaced 4-6 weeks apart.' },
    { question: 'Do skin treatments have side effects?', answer: 'Most treatments have minimal side effects like temporary redness that resolves within hours to days.' },
    { question: 'Do you provide anti-aging treatments?', answer: 'Yes, we offer Botox, dermal fillers, RF treatments, and other advanced anti-aging procedures.' },
    { question: 'What products do you recommend for daily skincare?', answer: 'We recommend medical-grade skincare products tailored to your specific skin type and concerns.' },
    { question: 'How do I book an appointment at GloSkin?', answer: 'You can book through our website, call our clinic, or use our online booking system.' },
  ];

  const testimonials = [
    {
      name: 'Shalini',
      rating: 5,
      text: 'I had an amazing experience at GroHair clinic. The staff was professional, the treatment was effective, and I saw visible results within weeks. Highly recommend!',
    },
    {
      name: 'Rahul',
      rating: 5,
      text: 'Excellent service and results. The team is very knowledgeable and made me feel comfortable throughout the treatment.',
    },
  ];

  const beforeAfterImages = [ba1, ba2, ba3, ba4];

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

          <a href="tel:+919537559769" className={styles.phone}>
            <span className={styles.phoneIcon}>
              <PhoneCall size={17}></PhoneCall>
            </span>
            96375 56789
          </a>
        </div>
      </header>

      {/* Hero Section - Book Appointment */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.appointmentForm}>
            <h1 className={styles.heroTitle}>Book Your Appointment</h1>
            <form onSubmit={handleAppointmentSubmit}>
              <div className={styles.formRow}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  className={styles.formInput}
                  value={appointmentFields.name}
                  onChange={handleFieldChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  className={styles.formInput}
                  value={appointmentFields.email}
                  onChange={handleFieldChange}
                />
              </div>
              <div className={styles.formRow}>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone Number"
                  className={styles.formInput}
                  value={appointmentFields.phone}
                  onChange={handleFieldChange}
                  required
                />
                <input
                  type="date"
                  name="date"
                  min={todayDate}
                  className={styles.formInput}
                  value={appointmentFields.date}
                  onChange={handleFieldChange}
                  required
                />
              </div>
              <div className={styles.formRow}>
                <input
                  type="time"
                  name="time"
                  placeholder="hh:mm"
                  aria-label="hh:mm"
                  className={styles.formInput}
                  value={appointmentFields.time}
                  onChange={handleFieldChange}
                  required
                />
                <div className={styles.customSelect}>
                  <button
                    type="button"
                    ref={treatmentTriggerRef}
                    className={styles.customSelectTrigger}
                    onClick={toggleTreatmentDropdown}
                  >
                    <span>{selectedTreatment}</span>
                    <ChevronDown
                      size={18}
                      className={`${styles.customSelectIcon} ${
                        isTreatmentOpen ? styles.customSelectIconOpen : ''
                      }`}
                    />
                  </button>
                  <input type="hidden" name="treatment" value={selectedTreatment} />
                  {isTreatmentOpen &&
                    createPortal(
                      <ul
                        ref={treatmentMenuRef}
                        className={styles.customSelectMenu}
                        style={{
                          top: dropdownPos.top,
                          left: dropdownPos.left,
                          width: dropdownPos.width,
                        }}
                      >
                        {treatmentOptions.map((option) => (
                          <li
                            key={option}
                            className={`${styles.customSelectOption} ${
                              option === selectedTreatment ? styles.customSelectOptionActive : ''
                            }`}
                            onClick={() => {
                              setSelectedTreatment(option);
                              setIsTreatmentOpen(false);
                            }}
                          >
                            {option}
                          </li>
                        ))}
                      </ul>,
                      document.body
                    )}
                </div>
              </div>
              <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                {isSubmitting ? 'Booking...' : 'Book Appointment'}
              </button>
              {submitStatus && (
                <p
                  className={
                    submitStatus.ok ? styles.submitSuccess : styles.submitError
                  }
                >
                  {submitStatus.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Hair Treatments Section */}
      <section
        id="hair-treatments"
        data-animate
        className={`${styles.treatmentsSection} ${isVisible["hair-treatments"] ? styles.visible : ""}`}
      >
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            Our <span className={styles.highlight}>Hair</span> Treatments
          </h2>
          <div className={styles.sectionNav}>
            <button className={styles.sectionNavBtn}>‹</button>
            <button className={styles.sectionNavBtn}>›</button>
          </div>
        </div>
        <div className={styles.treatmentsGrid}>
          {hairTreatments.map((treatment, index) => (
            <div
              key={index}
              className={styles.treatmentCard}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.treatmentImageWrapper}>
                <img
                  src={treatment.image}
                  alt={treatment.title}
                  className={styles.treatmentImage}
                />
                <span className={styles.treatmentImageTitle}>
                  {treatment.title}
                </span>
              </div>
              <div className={styles.treatmentTextContent}>
                <p className={styles.treatmentDescription}>
                  {treatment.description}
                </p>
                <a href="#" className={styles.treatmentReadMore}>
                  Read More
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skin Treatments Section */}
      <section
        id="skin-treatments"
        data-animate
        className={`${styles.treatmentsSection} ${styles.skinSection} ${isVisible["skin-treatments"] ? styles.visible : ""}`}
      >
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            Our <span className={styles.highlight}>Skin</span> Treatments
          </h2>
          <div className={styles.sectionNav}>
            <button className={styles.sectionNavBtn}>‹</button>
            <button className={styles.sectionNavBtn}>›</button>
          </div>
        </div>
        <div className={styles.skinTreatmentsGrid}>
          {skinTreatments.map((treatment, index) => (
            <div
              key={index}
              className={styles.skinTreatmentCard}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.skinTreatmentImageWrapper}>
                <img
                  src={treatment.image}
                  alt={treatment.title}
                  className={styles.skinTreatmentImage}
                />
                <span className={styles.skinTreatmentImageTitle}>
                  {treatment.title}
                </span>
              </div>
              <div className={styles.skinTreatmentInfo}>
                <p className={styles.skinTreatmentDescription}>
                  {treatment.description}
                </p>
                <a href="#" className={styles.readMoreLink}>
                  {treatment.link}
                </a>
              </div>
            </div>
          ))}
        </div>
        <button className={styles.viewAllBtn}>
          <a className={styles.underline} href="/">
            Book Appointment
          </a>
        </button>
      </section>

      {/* FAQs Section */}
      <section
        id="faqs"
        data-animate
        className={`${styles.faqsSection} ${isVisible["faqs"] ? styles.visible : ""}`}
      >
        <div className={styles.faqsContainer}>
          {/* Hair FAQs */}
          <div className={styles.faqColumn}>
            <h3 className={styles.faqTitle}>
              FAQs for <span className={styles.faqHighlightRed}>GroHair</span>
            </h3>
            <div className={styles.faqList}>
              {hairFaqs.map((faq, index) => (
                <div
                  key={index}
                  className={styles.faqItem}
                  onClick={() =>
                    setActiveHairFaq(activeHairFaq === index ? null : index)
                  }
                >
                  <div
                    className={`${styles.faqQuestion} ${activeHairFaq === index ? styles.faqQuestionActive : ""}`}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`${styles.faqIcon} ${activeHairFaq === index ? styles.faqIconActive : ""}`}
                      size={20}
                    />
                  </div>
                  {activeHairFaq === index && (
                    <div className={styles.faqAnswer}>{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Skin FAQs */}
          <div className={styles.faqColumn}>
            <h3 className={styles.faqTitle}>
              FAQs for <span className={styles.faqHighlightBlue}>GloSkin</span>
            </h3>
            <div className={styles.faqList}>
              {skinFaqs.map((faq, index) => (
                <div
                  key={index}
                  className={styles.faqItem}
                  onClick={() =>
                    setActiveSkinFaq(activeSkinFaq === index ? null : index)
                  }
                >
                  <div
                    className={`${styles.faqQuestion} ${activeSkinFaq === index ? styles.faqQuestionActive : ""}`}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`${styles.faqIcon} ${activeSkinFaq === index ? styles.faqIconActive : ""}`}
                      size={20}
                    />
                  </div>
                  {activeSkinFaq === index && (
                    <div className={styles.faqAnswer}>{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        data-animate
        className={`${styles.testimonialsSection} ${isVisible["testimonials"] ? styles.visible : ""}`}
      >
        <div className={styles.testimonialsContainer}>
          <div className={styles.testimonialImage}>
            <img src={testimonial} alt="Happy Customer" />
          </div>
          <div className={styles.testimonialContent}>
            <span className={styles.testimonialLabel}>Testimonials</span>
            <h2 className={styles.testimonialTitle}>What Our Customers Say!</h2>
            <div className={styles.testimonialCard}>
              <div className={styles.quoteIcon}>"</div>
              <div className={styles.testimonialInfo}>
                <h4 className={styles.testimonialName}>
                  {testimonials[currentTestimonial].name}
                </h4>
                <div className={styles.stars}>
                  {"★".repeat(testimonials[currentTestimonial].rating)}
                </div>
                <p className={styles.testimonialText}>
                  {testimonials[currentTestimonial].text}
                </p>
              </div>
            </div>
            <div className={styles.testimonialNav}>
              <button
                className={styles.navBtn}
                onClick={() =>
                  setCurrentTestimonial((prev) =>
                    prev === 0 ? testimonials.length - 1 : prev - 1,
                  )
                }
              >
                ←
              </button>
              <button
                className={styles.navBtn}
                onClick={() =>
                  setCurrentTestimonial((prev) =>
                    prev === testimonials.length - 1 ? 0 : prev + 1,
                  )
                }
              >
                →
              </button>
            </div>
            <a href="#" className={styles.moreTestimonials}>
              Share Your Experience – Leave a Review
            </a>
          </div>
        </div>
      </section>

      {/* Before & After Section */}
      <section
        id="before-after"
        data-animate
        className={`${styles.beforeAfterSection} ${isVisible["before-after"] ? styles.visible : ""}`}
      >
        <h2 className={styles.sectionTitle}>
          <span className={styles.highlight}>Before</span> &{" "}
          <span className={styles.highlight}>After</span> Results
        </h2>
        <div className={styles.beforeAfterGrid}>
          {beforeAfterImages.map((image, index) => (
            <div key={index} className={styles.beforeAfterCard}>
              <img src={image} alt={`Before After ${index + 1}`} />
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          {/* Column 1: Logo & Address */}
          <div className={styles.footerLeft}>
            <div className={styles.footerLogo}>
              <img
                src={footerLogo}
                alt="Grohair & Gloskin"
                className={styles.footerLogoImage}
              />
            </div>
            <div className={styles.footerAddress}>
              <MapPin size={18} className={styles.footerAddressIcon} />
              <p>
                1st floor, No. 15/4 A1, Chennai-Kumbakonam Main Rd, near Suzuki
                Motorcycle, Ashok Nagar, Vadakuthu, Neyveli T.S, Tamil Nadu
                607308
              </p>
            </div>
          </div>

          {/* Column 2: Map & Contact */}
          <div className={styles.footerRight}>
            {/* Sub-column A: Map */}
            <div className={styles.footerMapSection}>
              <div className={styles.footerMap}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14899.329220698632!2d79.549683!3d11.621869!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a54b1fa5f54e4c5%3A0x81b7ed99a77b9c06!2sAdvanced%20GroHair%20%26%20GloSkin%20-%20Neyveli!5e1!3m2!1sen!2sin!4v1769161526720!5m2!1sen!2sin"
                  width="100%"
                  height="250"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Sub-column B: Contact Details */}
            <div className={styles.footerContactSection}>
              <div className={styles.footerSocial}>
                <a href="#" className={styles.socialIcon}>
                  <FaFacebookF />
                </a>
                <a href="#" className={styles.socialIcon}>
                  <FaInstagram />
                </a>
                <a href="#" className={styles.socialIcon}>
                  <FaYoutube />
                </a>
              </div>

              <div className={styles.footerContact}>
                <p>
                  <Phone size={16} /> 96375 56789
                </p>
                <p>
                  <Mail size={16} /> grohairgloskintnj@gmail.com
                </p>
              </div>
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
            Crafted with Excellence by{" "}
            <a href="#" className={styles.footerBottomLink}>
              Ara Discoveries Pvt.Ltd
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default GrohairLanding;

import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ChevronDown, Phone, Mail, MapPin, PhoneCall, Menu, X } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import styles from "./GrohairLanding.module.css";
import beforeAfterMale from "../../images/image.jpg";
import beforeAfterFemale from "../../images/image.png";

// Hair treatment images
// import mesoImg from "../../assets/treatments/mesotherapy.png";
// import oxyImg from "../../assets/treatments/olt.png";
// import hairTransImg from "../../assets/treatments/basic-hair-transplant-fue.png";
const mesoImg = "";
const oxyImg = "";
const hairTransImg = "";
// import fueImg from "../../assets/fue.webp";
const fueImg = "";
// import eyebrowImg from "../../assets/treatments/eyebrow-transplant.png";
// import beardImg from "../../assets/treatments/beard-transplant.png";
// import mustacheImg from "../../assets/treatments/moustache-transplant.png";
// import scalpImg from "../../assets/treatments/smp.png";
// import microbladingImg from "../../assets/treatments/microblading.png";
// import eyelashImg from "../../assets/treatments/eyelash-extensions.png";
// import basicThinPolyImg from "../../assets/treatments/basic-thin-poly.png";
const eyebrowImg = "";
const beardImg = "";
const mustacheImg = "";
const scalpImg = "";
const microbladingImg = "";
const eyelashImg = "";
const basicThinPolyImg = "";
// import celebrityChoiceImg from "../../assets/treatments/celebrity-choice.png";
// import fullLaceImg from "../../assets/treatments/full-lace.png";
// import hairExImg from "../../assets/treatments/hair-extension.png";
// import menFullCapImg from "../../assets/treatments/men-full-cap.png";
// import womenFullCapImg from "../../assets/treatments/women-full-cap.png";
const fullLaceImg = "";
const hairExImg = "";
const menFullCapImg = "";
const womenFullCapImg = "";

// Skin treatment images
// import skinPeelsImg from "../../assets/treatments/skin-peels.png";
// import microdermabrasionImg from "../../assets/treatments/microdermabrasion.png";
// import qSwitchedLaserImg from "../../assets/treatments/q-switched-lasers.png";
// import ndyagLaserImg from "../../assets/treatments/nd-yag-laser.png";
// import diodeLaserImg from "../../assets/treatments/diode-laser.png";
// import rfFacialsImg from "../../assets/treatments/rf-facials.png";
// import dermaFillersImg from "../../assets/treatments/dermal-fillers.png";
// import hydrafacialImg from "../../assets/treatments/hydrafacial.png";
const skinPeelsImg = "";
const microdermabrasionImg = "";
const qSwitchedLaserImg = "";
const ndyagLaserImg = "";
const diodeLaserImg = "";
const rfFacialsImg = "";
const dermaFillersImg = "";
const hydrafacialImg = "";

// Before/After images
// import ba1 from "../../assets/BeforeAfter/b-a-01.webp";
// import ba2 from "../../assets/BeforeAfter/b-a-02.webp";
// import ba3 from "../../assets/BeforeAfter/b-a-03.webp";
// import ba4 from "../../assets/BeforeAfter/b-a-04.webp";
const ba1 = "";
const ba2 = "";
const ba3 = "";
const ba4 = "";

import logo from "../../images/logo.jpeg";
import footerLogo from "../../images/footer.jpeg";

// Clinic code is "kovilambakkam" (assumed; confirm with Vasan)
const WEBHOOK_URL =
  "https://kovilambakkam.discovertechnologies.co/api/v1/integrations/webhooks/website";

const GrohairLanding = () => {
  const navigate = useNavigate();
  const [activeHairFaq, setActiveHairFaq] = useState(null);
  const [isVisible, setIsVisible] = useState({});
  const [selectedHairTreatment, setSelectedHairTreatment] = useState(0);
  const [selectedSkinTreatment, setSelectedSkinTreatment] = useState(0);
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
  const submissionIdRef = useRef(crypto.randomUUID());
  const submittingRef = useRef(false);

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
      title: "Mesotherapy",
      description: "Hair Mesotherapy is a non-surgical, minimally invasive procedure designed to strengthen and revitalize hair follicles. A carefully customized cocktail of vitamins, amino acids, peptides, and hyaluronic acid is injected directly into the scalp using fine microinjections. This targeted nourishment helps improve blood circulation, reduce hair thinning, and encourage thicker, healthier hair growth. For best results, sessions are typically recommended once every 15 days, with a total of 10\u201312 sessions.",
      image: mesoImg,
      benefits: ["Reduces Hair Fall", "Improves Hair Thickness", "Supports Follicle Health", "No Downtime"],
    },
    {
      title: "Oxygen Laser Therapy (OLT)",
      description: "Oxygen Laser Therapy (OLT) is a gentle, non-invasive treatment that utilizes advanced light technology to enhance scalp circulation and boost oxygen supply to the hair follicles. By improving blood flow and cellular activity, it helps strengthen follicles and support healthier, stronger hair growth. The procedure is completely safe, painless, and suitable for both men and women. OLT is also highly recommended after hair transplantation, as it aids in faster healing, reduces inflammation, and promotes early and improved hair growth.",
      image: oxyImg,
      benefits: ["Reduces Hair Fall", "Strengthens Thin Hair", "Improves Scalp Oxygenation", "Balances Scalp Health", "Stimulates Dormant Follicles"],
    },
    {
      title: "Basic Hair Transplant FUE",
      description: "FUE (Follicular Unit Extraction) is an advanced, minimally invasive hair transplant technique that restores natural hair growth with precision and care. Healthy individual hair follicles are gently extracted from the donor area\u2014usually the back or sides of the scalp\u2014and meticulously implanted into thinning or bald regions. Performed under local anesthesia, FUE is typically completed within a single day, ensuring maximum comfort and minimal discomfort. The technique leaves no linear scars, offers a quicker recovery time, and requires minimal downtime.",
      image: hairTransImg,
      benefits: ["Natural, Permanent Hair Growth", "Minimally Invasive Procedure", "No Major Cuts Or Stitches", "Minimal Downtime", "Uses Your Own Hair Follicles", "One-Day Procedure"],
    },
    {
      title: "Percutaneous FUE",
      description: "Percutaneous FUE is a refined and advanced form of the traditional FUE hair transplant technique, performed using specialized micro-motor technology for enhanced precision. Ultra-fine punches measuring approximately 0.7\u20130.8 mm are used to gently extract and implant individual grafts. This technique allows the surgeon to maintain precise control over the depth, direction, and density of implantation, resulting in more natural hairline design and higher-density outcomes. Percutaneous FUE also minimizes scalp trauma, supports faster healing, and ensures aesthetically superior, natural-looking results.",
      image: fueImg,
      benefits: ["Precise Control Of Depth, Direction & Density", "High Graft Survival Rate", "Minimally Invasive", "No Major Cuts Or Stitches", "One-Day Procedure", "Faster Recovery", "High-Density Natural Results"],
    },
    {
      title: "Eyebrow Transplant",
      description: "Eyebrows frame your face \u2014 so why rely on daily pencils and liners? With an Eyebrow Transplant, carefully selected hair follicles from around the ear are implanted into your brow line to restore natural thickness and fullness. The result is long-lasting, fuller eyebrows that enhance your facial features naturally.",
      image: eyebrowImg,
      benefits: ["Achieve Thicker Brows", "Encourage Hair Regrowth", "No Visible Scars", "Attain Natural Look", "Safe And Effective"],
    },
    {
      title: "Beard Transplant",
      description: "Men experiencing patchy or thin facial hair can achieve a fuller, well-defined look with a Beard Transplant. Healthy hair follicles are carefully extracted from a donor area and precisely implanted into the beard region to enhance density and shape. Two advanced options are available: Basic Beard Transplant and Percutaneous Beard Transplant, each designed to deliver natural-looking, long-lasting results.",
      image: beardImg,
      benefits: ["Improves Density", "Fill In Bald Patches", "Natural Looking Facial Hair", "No Minor Linear Scarring", "Permanent Solution"],
    },
    {
      title: "Moustache Transplant",
      description: "Thanks to advanced hair transplant techniques, restoring a fuller moustache is now possible with a Moustache Transplant. Men who are unable to grow a moustache due to low density, genetics, or past injuries can achieve a thicker, well-defined moustache line. Healthy grafts are carefully extracted from the donor area and precisely implanted to create natural-looking, long-lasting results.",
      image: mustacheImg,
      benefits: ["Covers Moustache Patches", "Highlight Masculine Features", "Can Trim Or Shave The Transplanted Hair", "Get Natural Results", "No Visible Scars"],
    },
    {
      title: "Scalp Micropigmentation (SMP)",
      description: "Scalp Micropigmentation (SMP) is a non-invasive cosmetic procedure that creates the illusion of fuller, denser hair by depositing specialized pigments into the scalp using advanced micro-precision technology. It is an effective solution for hair thinning, alopecia, and male or female pattern baldness, helping to achieve a natural shaved-head or density-enhancing look. Each session typically lasts around 4\u20135 hours, depending on the area being treated.",
      image: scalpImg,
      benefits: ["Creates A Natural, Fuller Look", "Immediate Visible Improvement", "Safe For Existing Hair", "Non-Surgical Procedure", "Effectively Camouflages Hair Loss"],
    },
    {
      title: "Microblading",
      description: "Eyebrows play a key role in defining a woman\u2019s facial identity. Microblading enhances your brows by implanting fine, hair-like pigment strokes into the superficial layers of the skin, creating a natural and fuller appearance. The procedure takes approximately 3 hours and includes 1 main session followed by 2 follow-up sessions for perfect shape and long-lasting results.",
      image: microbladingImg,
      benefits: ["Reshape Your Brow Line", "Fuller & Denser Look", "Won\u2019t Stop Natural Growth", "Quick Procedure", "Get Your Dream Eyebrows"],
    },
    {
      title: "Eyelash Lift & Extensions",
      description: "Eyelash Lift and Extensions are aesthetic treatments that beautifully enhance your natural lashes. A lash lift gently curls and elevates your existing lashes, giving them a longer, more defined look. Lash extensions add extra length and volume using carefully applied, lightweight natural fibers for a fuller yet natural finish. The procedure is safe, comfortable, and typically completed within 1 hour.",
      image: eyelashImg,
      benefits: ["Enhances Eye Definition", "Fuller And More Refined Appearance", "Natural-Looking Results", "Non-Surgical Procedure", "Immediate Visible Improvement"],
    },
    {
      title: "Basic Thin Poly",
      description: "The Thin Poly Base system is the perfect choice if you\u2019re looking for a lightweight, natural-looking hair solution. AdGrohair offers premium-quality thin poly base hair systems designed to blend seamlessly with your scalp for a realistic appearance. These advanced systems are crafted for durability, long-lasting performance, and superior comfort. After the final cut and styling, they deliver excellent volume and density \u2014 giving you a confident, natural finish.",
      image: basicThinPolyImg,
      benefits: ["Lightweight And Comfortable", "Natural Scalp Appearance", "Good Volume And Density", "Long-Lasting Durability"],
    },
    
    {
      title: "Full Lace",
      description: "The Full Lace Hair System is one of the most popular non-surgical hair replacement solutions worldwide. Designed with a lightweight, breathable lace base, it allows optimal airflow to the scalp for all-day comfort. The fine lace construction creates a seamless, natural-looking hairline and ensures realistic hair movement for an undetectable finish.",
      image: fullLaceImg,
      benefits: ["Highly Natural Hairline Appearance", "Lightweight And Breathable Design", "Comfortable For Daily Wear", "Seamless Blending With Existing Hair", "Flexible Styling Options"],
    },
    {
      title: "Hair Extension",
      description: "Remy Hair Extensions are made from premium virgin human hair with intact, aligned cuticles to maintain a smooth, tangle-free, and natural appearance. They are an ideal solution for adding instant volume, length, or style enhancement, blending seamlessly with your natural hair for a flawless, long-lasting finish.",
      image: hairExImg,
      benefits: ["100% High-Quality Human Hair", "Soft, Smooth, And Natural Texture", "Adds Volume And Length Instantly", "Blends Seamlessly With Natural Hair"],
    },
    {
      title: "Men Full Cap",
      description: "The Men Full Cap Hair System is a complete coverage, non-surgical solution designed for individuals experiencing extensive hair loss \u2014 including conditions like alopecia totalis, alopecia universalis, or hair loss due to medical treatments such as chemotherapy. Fully customized to match your scalp size, head shape, and specific hair loss pattern, this system ensures a secure fit, natural appearance, and comfortable all-day wear \u2014 restoring both hair and confidence.",
      image: menFullCapImg,
      benefits: ["Full Scalp Coverage", "Designed For Advanced Hair Loss Conditions", "Customized Fit And Design", "Natural Appearance"],
    },
    {
      title: "Women Full Cap",
      description: "The Women Full Cap Hair System is a complete coverage, non-surgical solution designed for women experiencing extensive hair loss. Available in lengths ranging from 14 to 22 inches, it offers the flexibility to style your hair in multiple ways \u2014 including braids, ponytails, and other customized hairstyles \u2014 while maintaining a natural look and comfortable fit.",
      image: womenFullCapImg,
      benefits: ["Full Scalp Coverage", "Designed For Medical Hair Loss Conditions", "Custom Fit And Natural Appearance", "Available In Multiple Lengths", "Allows Flexible Styling Options", "Non-Surgical And Comfortable Solution"],
    },
  ];

  const skinTreatments = [
    {
      title: "Skin Peels",
      description: "We provide a comprehensive range of advanced, medically guided skin peels designed to enhance skin texture, reduce pigmentation, control acne, and restore your natural glow. Our specialized peel treatments include Glycolic Peel, ArgiPeel Exfoliating Peel, Ferulac Peel Booster System, Lacti Peel, Amelan Peel, Nomelan Peel, Yellow Peel, and Salicylic Acid Peel \u2014 each carefully selected to address specific skin concerns and deliver safe, visible results.",
      image: skinPeelsImg,
      benefits: ["Improves Skin Texture", "Reduces Pigmentation", "Controls Acne", "Restores Natural Radiance"],
    },
    {
      title: "Microdermabrasion",
      description: "Microdermabrasion is a gentle dermatological treatment that exfoliates and removes the outermost layer of dead skin cells. It helps even out skin tone, reduce the appearance of acne scars, and restore brightness to dull skin. The procedure typically takes around 30 minutes and can be safely combined with other treatments for enhanced results.",
      image: microdermabrasionImg,
      benefits: ["Evens Out Skin Tone", "Fades Acne Scars", "Brightens Complexion", "Quick 30-Minute Procedure"],
    },
    {
      title: "Q-Switched Lasers",
      description: "At GloSkin, advanced Q-Switched Laser technology is used to effectively treat pigmentation concerns such as melasma, sun damage, and various pigmented lesions including age spots, freckles, sunspots, and certain birthmarks. The laser works by precisely targeting excess melanin in the skin without damaging the surrounding tissue, ensuring safe and effective results. It can also be customized for safe and efficient tattoo removal, delivering clearer and more even-toned skin.",
      image: qSwitchedLaserImg,
      benefits: ["Targets Pigmentation & Melasma", "Stimulates Collagen Production", "Improves Acne Scars", "Refines Enlarged Pores"],
    },
    {
      title: "Nd-YAG Laser",
      description: "Nd:YAG Laser is an advanced and highly effective technique for long-term hair reduction. One of its greatest advantages is its suitability for all skin types \u2014 including tanned and darker skin tones \u2014 making it a safe and versatile option. For optimal and long-lasting results, 6\u20138 sessions are typically recommended, with a gap of about one month between each session.",
      image: ndyagLaserImg,
      benefits: ["Works On All Skin Types", "Safe For Tanned & Darker Skin", "Permanent Hair Reduction", "Clinically Proven Technology"],
    },
    {
      title: "Diode Laser",
      description: "Diode Laser hair removal uses a single, highly targeted wavelength of light that is strongly absorbed by melanin in the hair follicle. The system includes advanced skin-cooling technology to protect the surface of the skin while delivering effective energy to the root. As the melanin heats up, it safely damages the follicle and disrupts its blood supply, leading to long-term and permanent hair reduction.",
      image: diodeLaserImg,
      benefits: ["High Melanin Absorption", "Built-In Skin Cooling", "Permanent Hair Removal", "Safe For All Skin Types"],
    },
    {
      title: "RF Facials",
      description: "Radiofrequency (RF) technology uses controlled high-frequency radio waves to safely and precisely remove skin lesions such as moles, warts, skin tags, freckles, and DPNs. Unlike traditional scalpel excision, RF treatment delivers minimal thermal damage to surrounding tissues, ensuring greater precision, reduced bleeding, and faster healing with minimal discomfort.",
      image: rfFacialsImg,
      benefits: ["Precise Lesion Removal", "Minimal Bleeding", "Faster Healing", "Safe And Effective"],
    },
    {
      title: "Dermal Fillers",
      description: "Dermal fillers are injectable treatments designed to restore lost volume, smooth wrinkles, and soften facial lines. They are commonly administered around the eyes, nose, and mouth to enhance facial contours and rejuvenate your appearance. Results are visible immediately, with minimal downtime and quick recovery. We use premium, internationally trusted fillers such as Juvederm by Allergan and Restylane by Galderma to ensure safe, natural-looking, and long-lasting results.",
      image: dermaFillersImg,
      benefits: ["Instant Visible Results", "Restores Facial Volume", "Minimal Recovery Time", "Long-Lasting Effects"],
    },
    {
      title: "HydraFacial",
      description: "HydraFacial is an advanced, multi-step skin treatment that combines cleansing, exfoliation, gentle chemical peeling, extraction, and intense hydration in a single session using patented vortex technology. Suitable for all skin types, it helps minimize enlarged pores, reduce fine lines, control acne, and restore a brighter, healthier-looking complexion \u2014 all with no downtime and instant glow.",
      image: hydrafacialImg,
      benefits: ["Deep Cleansing & Exfoliation", "Suitable For All Skin Types", "Improves Pores & Fine Lines", "Instant Hydration & Glow"],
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
      name: "Jagadheesh Waran",
      rating: 5,
      reviews: "4 reviews • 0 photos",
      tag: "NEW",
      time: "2 weeks ago",
      text: "I visited Gro hair clinic in Kovilambakkam for my hair loss problem. I was searching for best clinic for hair transplant and within my budget, I was suggested with transplant and maintenance sessions under doctor guidance. Now my treatment is completed and also my maintenance, good results. I suggest you guys this branch for a well equipped and safe transplant procedures by surgeons. Get your treatments safely.",
    },
    {
      name: "mani thala",
      rating: 5,
      reviews: "2 reviews • 0 photos",
      tag: "NEW",
      time: "4 weeks ago",
      text: "I came to this clinic by my friend reference, he already done gfc and prp treatment here and good results are noticed. I enrolled for gfc treatment and completed my sessions and visible results are noticed in my hair growth. Thanks to Grow hair clinic. Staffs and ambience is cool. Equipments used for our treatments are hygienically maintained. As i feared for injections it is not much painful but given me very good results. Thanks to doctors and staffs. Highly recommendable place,price is also affordable for treatments",
    },
  ];

  const beforeAfterImages = [ba1, ba2, ba3, ba4];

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

    if (submittingRef.current) return;
    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitMessage({ type: "", text: "" });

    const gotcha = e.currentTarget.elements["_gotcha"]?.value || "";

    const payload = {
      name: formData.name,
      phone: formData.mobile,
      email: formData.email,
      treatment: formData.treatment,
      message: `Appointment request - Date: ${formData.date}, Time: ${formData.time}`,
      _gotcha: gotcha,
      submission_id: submissionIdRef.current,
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

        // Use a slight timeout to ensure state clears then navigate
        setTimeout(() => {
          navigate("/thank-you");
        }, 100);
      } else {
        submittingRef.current = false;
        setSubmitMessage({
          type: "error",
          text:
            res.status === 429
              ? "Too many tries, please wait a few minutes."
              : res.status === 400 || res.status === 422
                ? "Please enter your name and phone number."
                : "Could not send, please try again.",
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      submittingRef.current = false;
      setSubmitMessage({
        type: "error",
        text: "Could not send, please try again.",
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
            />
          </div>

          <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
            <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); setMenuOpen(false); }}>Home</a>
            <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); document.getElementById("testimonials")?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); }}>Testimonials</a>
            <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); document.getElementById("why-choose-gfc")?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); }}>Why GFC</a>
            <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); document.getElementById("before-after")?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); }}>Before & After</a>
            <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); document.getElementById("how-gfc-works")?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); }}>How It Works</a>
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
            <p className={styles.heroTagline}>Book An Appointment</p>
            <h1 className={styles.heroTitle}>In Kovilambakkam</h1>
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
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, width: 0 }}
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


      {/* Testimonials Section */}
      <section
        id="testimonials"
        data-animate
        className={`${styles.testimonialsSection} ${isVisible["testimonials"] ? styles.visible : ""}`}
      >
        <h2 className={styles.testimonialSectionTitle}>What Our Clients Say</h2>
        <p className={styles.testimonialSectionSubtitle}>Real stories from real people who transformed their confidence with us.</p>

        <div className={styles.testimonialCardsGrid}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className={styles.testimonialCard}>
              <div className={styles.testimonialCardHeader}>
                <div className={styles.testimonialAvatar}>
                  {testimonial.name.charAt(0)}
                </div>
                <div className={styles.testimonialCardHeaderInfo}>
                  <h4 className={styles.testimonialName}>{testimonial.name}</h4>
                  {testimonial.reviews && (
                    <p className={styles.testimonialMeta}>{testimonial.reviews}</p>
                  )}
                </div>
                <span className={styles.googleIcon}>G</span>
              </div>
              <div className={styles.testimonialSubHeader}>
                <div className={styles.stars}>
                  {"★".repeat(testimonial.rating)}
                </div>
                <div className={styles.testimonialTime}>
                  {testimonial.time}
                  {testimonial.tag && <span className={styles.newTag}>{testimonial.tag}</span>}
                </div>
              </div>
              <p className={styles.testimonialText}>
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

      </section>


      {/* Why Choose GFC Section */}
      <section
        id="why-choose-gfc"
        data-animate
        className={`${styles.whyChooseSection} ${isVisible["why-choose-gfc"] ? styles.visible : ""}`}
      >
        <h2 className={styles.whyChooseTitle}>Why Choose GFC Hair Treatment?</h2>
        <div className={styles.whyChooseGrid}>
          <div className={styles.whyChooseCard}>
            <div className={styles.whyChooseIcon}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d32f2f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h3 className={styles.whyChooseCardTitle}>Immediate Results</h3>
            <p className={styles.whyChooseCardText}>
              See noticeable hair improvement after just one session with minimal downtime.
            </p>
          </div>
          <div className={styles.whyChooseCard}>
            <div className={styles.whyChooseIcon}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d32f2f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <h3 className={styles.whyChooseCardTitle}>Non-Invasive Solution</h3>
            <p className={styles.whyChooseCardText}>
              A safe, non-surgical treatment using growth factors to restore and stimulate hair regeneration.
            </p>
          </div>
          <div className={styles.whyChooseCard}>
            <div className={styles.whyChooseIcon}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d32f2f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h3 className={styles.whyChooseCardTitle}>No Downtime</h3>
            <p className={styles.whyChooseCardText}>
              Return to your normal activities immediately after the treatment without any recovery time.
            </p>
          </div>
          <div className={styles.whyChooseCard}>
            <div className={styles.whyChooseIcon}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d32f2f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <h3 className={styles.whyChooseCardTitle}>Natural-Looking Results</h3>
            <p className={styles.whyChooseCardText}>
              Custom treatment targeting your unique hair needs, resulting in natural, fuller hair.
            </p>
          </div>
        </div>
      </section>

      {/* Before & After Section */}
      <section
        id="before-after"
        data-animate
        className={`${styles.beforeAfterSection} ${isVisible["before-after"] ? styles.visible : ""}`}
      >
        <h2 className={styles.beforeAfterTitle}>GFC Treatment: Before & After Results</h2>
        <p className={styles.beforeAfterSubtitle}>Real results from our patients — see the transformation for yourself.</p>
        <div className={styles.beforeAfterGrid}>
          <div className={styles.beforeAfterCard}>
            <img src={beforeAfterMale} alt="GFC Treatment Before and After - Male" className={styles.beforeAfterImage} />
          </div>
          <div className={styles.beforeAfterCard}>
            <img src={beforeAfterFemale} alt="GFC Treatment Before and After - Female" className={styles.beforeAfterImage} />
          </div>
        </div>
      </section>

      {/* How GFC Works Section */}
      <section
        id="how-gfc-works"
        data-animate
        className={`${styles.howWorksSection} ${isVisible["how-gfc-works"] ? styles.visible : ""}`}
      >
        <h2 className={styles.howWorksTitle}>How Our GFC Hair Treatment Works</h2>
        <p className={styles.howWorksSubtitle}>
          At Advanced GroHair, we guide you through each step of the process to achieve fuller, healthier hair.
        </p>
        <div className={styles.howWorksTimeline}>
          <div className={styles.timelineLine}></div>

          <div className={styles.howWorksStep}>
            <div className={styles.stepLeft}>
              <div className={styles.stepIconWrap}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <span className={styles.stepNum}>01</span>
            </div>
            <div className={styles.stepRight}>
              <h3 className={styles.howWorksStepTitle}>Book Appointment & Visit Clinic</h3>
              <p className={styles.howWorksStepText}>
                Schedule your appointment and visit our luxurious clinic. Start your journey to fuller hair with us.
              </p>
            </div>
          </div>

          <div className={styles.howWorksStep}>
            <div className={styles.stepLeft}>
              <div className={styles.stepIconWrap}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <span className={styles.stepNum}>02</span>
            </div>
            <div className={styles.stepRight}>
              <h3 className={styles.howWorksStepTitle}>Consultation with Expert Specialists</h3>
              <p className={styles.howWorksStepText}>
                Our expert hair restoration specialists assess your hair and scalp profile, discussing personalized GFC treatment options tailored to your needs.
              </p>
            </div>
          </div>

          <div className={styles.howWorksStep}>
            <div className={styles.stepLeft}>
              <div className={styles.stepIconWrap}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <span className={styles.stepNum}>03</span>
            </div>
            <div className={styles.stepRight}>
              <h3 className={styles.howWorksStepTitle}>Preparation for Comfort</h3>
              <p className={styles.howWorksStepText}>
                Your treatment area is prepped and sterilized, ensuring complete hygiene. We apply a soothing gel to enhance comfort during the treatment.
              </p>
            </div>
          </div>

          <div className={styles.howWorksStep}>
            <div className={styles.stepLeft}>
              <div className={styles.stepIconWrap}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <span className={styles.stepNum}>04</span>
            </div>
            <div className={styles.stepRight}>
              <h3 className={styles.howWorksStepTitle}>GFC Treatment & Aftercare</h3>
              <p className={styles.howWorksStepText}>
                We use advanced GFC techniques to restore hair density and combat hair loss. Our specialists provide expert aftercare guidance for optimal results.
              </p>
            </div>
          </div>
        </div>
        <div className={styles.sectionCta}>
          <a href="#book-appointment" onClick={(e) => { e.preventDefault(); document.getElementById("book-appointment")?.scrollIntoView({ behavior: "smooth" }); }} className={styles.sectionCtaBtn}>Book Your Consultation Now!</a>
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
                href="#book-appointment"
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
                <Phone size={16} />{" "}
                <a href="tel:+917599256789"> +91 75992 56789</a>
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
            <a
              href="https://maps.google.com/?q=Advanced+GroHair+GloSkin+Kovilambakkam+Chennai"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.openMapsLink}
            >
              Open in Maps &#x2197;
            </a>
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

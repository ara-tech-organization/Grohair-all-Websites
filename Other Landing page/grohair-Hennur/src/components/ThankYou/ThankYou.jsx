import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Phone, PhoneCall, Mail, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import logo from "../../assets/logo.png";
import footerLogo from "../../assets/footer.png";
import styles from "./ThankYou.module.css";

const ThankYou = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (window.gtag) {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-17773805096/-KHbCJ7rofIbEKj8mptC',
        'value': 500.0,
        'currency': 'INR'
      });
    }
  }, []);

  return (
    <div className={styles.container}>
      {/* Fixed Contact Icons */}
      <div className={styles.fixedIcons}>
        <a href="tel:+918489156789" className={styles.fixedIconCall} aria-label="Call us">
          <Phone size={24} />
        </a>
        <a href="https://wa.me/918489156789" target="_blank" rel="noopener noreferrer" className={styles.fixedIconWhatsapp} aria-label="WhatsApp">
          <FaWhatsapp size={24} />
        </a>
      </div>

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <img src={logo} alt="Grohair Bioskin Logo" className={styles.logoImage} />
          </div>
          <a href="tel:+918489156789" className={styles.phone}>
            <span className={styles.phoneIcon}>
              <PhoneCall size={17} />
            </span>
            8489156789
          </a>
        </div>
      </header>

      {/* Thank You Content */}
      <section className={styles.thankYouSection}>
        <div className={styles.thankYouCard}>
          <div className={styles.checkIcon}>&#10003;</div>
          <h1 className={styles.title}>Thank You!</h1>
          <p className={styles.subtitle}>Your appointment has been booked successfully.</p>
          <p className={styles.message}>
            Our team will contact you shortly to confirm your appointment details.
          </p>
          <button className={styles.homeButton} onClick={() => navigate("/")}>
            Back to Home
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerLeft}>
            <div className={styles.footerLogo}>
              <img src={footerLogo} alt="Grohair & Gloskin" className={styles.footerLogoImage} />
            </div>
            <div className={styles.footerAddress}>
              <MapPin size={18} className={styles.footerAddressIcon} />
              <p>
                1863/3,3rd Floor, Cresent Complex, Thanisandra Main Rd,<br /> Bharath Nagar, Manayata Tech Park, Sinthan Nagar, Bengaluru, Karnataka 560077
              </p>
            </div>
          </div>
          <div className={styles.footerRight}>
            <div className={styles.footerMapSection}>
              <div className={styles.footerMap}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.7935008173063!2d77.6293872!3d13.0488123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae17e74c4d854b%3A0xe7f5ff79b5d90a43!2sAdvanced%20GroHair%20%26%20GloSkin%20-%20Hennur!5e0!3m2!1sen!2sin!4v1770355970918!5m2!1sen!2sin"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
            <div className={styles.footerContactSection}>
              <div className={styles.footerContact}>
                <p>
                  <Phone size={16} /> <a href="tel: 8489156789"> 84891 56789</a>
                </p>
                <p>
                  <Mail size={16} />
                  <a href="mailto:hennur@adgrohair.com">hennur@adgrohair.com</a>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>
            &copy; <span className={styles.footerBottomHighlight}>Grohair</span> &{" "}
            <span className={styles.footerBottomHighlight}>GloSkin</span>
          </p>
          <p>
            Crafted with Excellence by{" "}
            <a href="https://discovertechnologies.co/index.html" className={styles.footerBottomLink}>
              Ara Discoveries Pvt.Ltd
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ThankYou;

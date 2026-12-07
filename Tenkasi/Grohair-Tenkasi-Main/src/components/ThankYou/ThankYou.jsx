import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ThankYou.module.css";

const ThankYou = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Track form submission conversion with Google Ads
    if (window.gtag) {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-17839945759',
        'event_category': 'form',
        'event_label': 'appointment_booking'
      });
    }
  }, []);

  return (
    <div className={styles.thankYouPage}>
      <div className={styles.card}>
        <h1 className={styles.title}>Thank You!</h1>
        <p className={styles.text}>Your submission has been received.</p>
        <button className={styles.button} onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ThankYou;

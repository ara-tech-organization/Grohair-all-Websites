import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import styles from "./ThankYou.module.css";

const ThankYou = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (window.gtag) {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-17773968064/9VdWCPnnzdsbEMD1pJtC',
        'value': 1.0,
        'currency': 'INR'
      });
    }
  }, []);

  return (
    <div className={styles.thankYouPage}>
      <div className={styles.thankYouCard}>
        <div className={styles.checkIcon}>
          <Check />
        </div>
        <h1 className={styles.title}>Thank You!</h1>
        <p className={styles.message}>
          Your appointment has been booked successfully.
        </p>
        <p className={styles.subMessage}>
          We will get in touch with you shortly to confirm your appointment.
        </p>
        <button className={styles.backButton} onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ThankYou;

import { useEffect } from "react";
import { Link } from "react-router-dom";
import { CircleCheckBig } from "lucide-react";
import styles from "./ThankYou.module.css";

const ThankYou = () => {
  useEffect(() => {
    if (window.gtag) {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-17773873557/lQkOCPKfotAbEJWTn5tC'
      });
    }
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.checkmark}>
        <CircleCheckBig size={48} color="#fff" />
      </div>
      <h1 className={styles.title}>Thank You!</h1>
      <p className={styles.subtitle}>Your appointment has been booked successfully.</p>
      <p className={styles.description}>
        Our team will reach out to you shortly to confirm your appointment. We look forward to seeing you!
      </p>
      <Link to="/" className={styles.backButton}>
        Back to Home
      </Link>
    </div>
  );
};

export default ThankYou;

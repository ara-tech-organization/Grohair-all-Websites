import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ThankYou.module.css";

const ThankYou = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (window.gtag) {
      window.gtag("event", "conversion", {
        send_to: "AW-17763403969/WwloCL_w5PEbEMGRoJZC",
        value: 500.0,
        currency: "INR",
      });
    }
  }, []);

  return (
    <div className={styles.thankYouPage}>
      <div className={styles.thankYouContent}>
        <h2 className={styles.thankYouTitle}>Thank You!</h2>
        <p className={styles.thankYouText}>
          Your submission has been received.
        </p>
        <button className={styles.backButton} onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ThankYou;

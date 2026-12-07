import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import styles from "./ThankYou.module.css";

const ThankYou = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.checkmark}>
          <Check size={40} />
        </div>
        <h1 className={styles.title}>Thank You!</h1>
        <p className={styles.text}>Your appointment has been booked successfully.</p>
        <p className={styles.subtext}>
          Our team will contact you shortly to confirm your appointment details.
        </p>
        <button className={styles.button} onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ThankYou;

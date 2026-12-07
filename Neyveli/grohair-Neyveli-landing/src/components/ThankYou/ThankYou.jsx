import { Link } from 'react-router-dom';
import { CheckCircle2, PhoneCall } from 'lucide-react';
import logo from '../../assets/logo.png';
import styles from './ThankYou.module.css';

const ThankYou = () => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <img src={logo} alt="Grohair Bioskin Logo" className={styles.logo} />
        <CheckCircle2 size={64} className={styles.icon} />
        <h1 className={styles.title}>Appointment Booked Successfully!</h1>
        <p className={styles.text}>
          Thank you for booking with us. Our team will contact you shortly to
          confirm your appointment details.
        </p>
        <div className={styles.actions}>
          <Link to="/" className={styles.homeBtn}>
            Back to Home
          </Link>
          <a href="tel:+919537559769" className={styles.callBtn}>
            <PhoneCall size={17} />
            Call Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;

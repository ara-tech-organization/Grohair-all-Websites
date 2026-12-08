import { useNavigate } from 'react-router-dom';
import styles from './ThankYouModal.module.css';

const ThankYouPage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.content}>
        <div className={styles.checkIcon}>&#10003;</div>
        <h1 className={styles.title}>Thank You!</h1>
        <p className={styles.message}>
          Your appointment has been booked successfully. We will get back to you shortly.
        </p>
        <button className={styles.backButton} onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ThankYouPage;

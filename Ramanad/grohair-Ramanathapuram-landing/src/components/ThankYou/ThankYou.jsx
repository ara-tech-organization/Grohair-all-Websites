import { useNavigate } from 'react-router-dom';
import styles from './ThankYou.module.css';

const ThankYou = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Thank You!</h1>
        <p className={styles.message}>Your submission has been received.</p>
        <button
          className={styles.backBtn}
          onClick={() => navigate('/')}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ThankYou;

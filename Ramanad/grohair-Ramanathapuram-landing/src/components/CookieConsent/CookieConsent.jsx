import { useState } from 'react';
import styles from './CookieConsent.module.css';

const CONSENT_KEY = 'grohairCookieConsent';

const CookieConsent = () => {
  // Shown on every page load/refresh, regardless of any previously saved choice.
  const [visible, setVisible] = useState(true);

  const saveConsent = (status, extra = {}) => {
    try {
      localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({
          status,
          necessary: true,
          functional: status === 'accepted',
          analytics: status === 'accepted',
          timestamp: new Date().toISOString(),
          ...extra,
        })
      );
    } catch (e) {
      // localStorage may be unavailable (private browsing) - fail silently
    }
  };

  const handleReject = () => {
    saveConsent('rejected', { functional: false, analytics: false });
    setVisible(false);
  };

  const handleAcceptAll = () => {
    saveConsent('accepted');
    window.location.href = '/cookie-policy.html';
  };

  const handleCustomize = () => {
    window.location.href = '/cookie-policy.html';
  };

  if (!visible) return null;

  return (
    <div className={styles.banner} role="dialog" aria-label="Cookie consent">
      <p className={styles.text}>
        We use cookies to run this website, understand how it is used, and show
        relevant offers. Read our{' '}
        <a href="/cookie-policy.html" className={styles.link}>
          Cookie Policy
        </a>
        . You can accept, reject, or customize your choice.
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.rejectBtn} onClick={handleReject}>
          Reject
        </button>
        <button type="button" className={styles.customizeBtn} onClick={handleCustomize}>
          Customize
        </button>
        <button type="button" className={styles.acceptBtn} onClick={handleAcceptAll}>
          Accept All
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;

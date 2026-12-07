import { useEffect, useState } from "react";
import styles from "./CookieConsent.module.css";

const STORAGE_KEY = "grohair_cookie_consent";

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle("cookie-banner-open", visible);
    return () => {
      document.body.classList.remove("cookie-banner-open");
    };
  }, [visible]);

  const handleRejectAll = () => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          necessary: true,
          analytics: false,
          marketing: false,
          updatedAt: new Date().toISOString(),
        }),
      );
    } catch {
      // Ignore storage failures (e.g. private browsing) - the choice still applies for this session.
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className={styles.cookieBanner} role="dialog" aria-live="polite" aria-label="Cookie consent">
      <div className={styles.cookieBannerInner}>
        <p className={styles.cookieText}>
          We use cookies to run this website, understand how it is used, and show relevant
          offers. Read our{" "}
          <a href="/cookie-policy.html" className={styles.cookieLink}>
            Cookie Policy
          </a>
          . You can accept, reject, or customize your choice.
        </p>
        <div className={styles.cookieActions}>
          <button
            type="button"
            className={styles.rejectBtn}
            onClick={handleRejectAll}
          >
            Reject
          </button>
          <a href="/cookie-policy.html" className={styles.customizeBtn}>
            Customize
          </a>
          <a href="/cookie-policy.html" className={styles.acceptBtn}>
            Accept All
          </a>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;

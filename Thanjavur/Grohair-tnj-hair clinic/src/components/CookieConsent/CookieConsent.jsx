import { useEffect, useState } from "react";
import styles from "./CookieConsent.module.css";

const COOKIE_POLICY_URL = "https://adgrohairgloskinthanjavur.com/cookie-policy.html";

const remember = (choice) => {
  try {
    localStorage.setItem("cookieConsent", choice);
  } catch (e) {
    /* localStorage unavailable — proceed without persisting */
  }
};

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let consent = null;
    try {
      consent = localStorage.getItem("cookieConsent");
    } catch (e) {
      /* localStorage unavailable */
    }
    if (!consent) setVisible(true);
  }, []);

  if (!visible) return null;

  const handleReject = () => {
    remember("rejected");
    setVisible(false);
  };

  const handleCustomize = () => {
    remember("customized");
    window.open(COOKIE_POLICY_URL, "_blank", "noopener,noreferrer");
    setVisible(false);
  };

  const handleAcceptAll = () => {
    remember("accepted");
    window.open(COOKIE_POLICY_URL, "_blank", "noopener,noreferrer");
    setVisible(false);
  };

  return (
    <div className={styles.cookieBanner} role="dialog" aria-label="Cookie consent">
      <p className={styles.cookieText}>
        We use cookies to run this website, understand how it is used, and show relevant
        offers. Read our{" "}
        <a
          href={COOKIE_POLICY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cookieLink}
        >
          Cookie Policy
        </a>
        . You can accept, reject, or customize your choice.
      </p>
      <div className={styles.cookieButtons}>
        <button type="button" onClick={handleReject} className={styles.rejectBtn}>
          Reject
        </button>
        <button type="button" onClick={handleCustomize} className={styles.customizeBtn}>
          Customize
        </button>
        <button type="button" onClick={handleAcceptAll} className={styles.acceptBtn}>
          Accept All
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;

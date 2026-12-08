import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./CookieConsent.module.css";
import { getCookieConsent, saveCookieConsent } from "./cookieConsentStorage";

const CookieConsent = () => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(() => !getCookieConsent());

  const handleAccept = () => {
    saveCookieConsent("accepted");
    setVisible(false);
    window.location.reload();
  };

  const handleReject = () => {
    saveCookieConsent("rejected");
    setVisible(false);
    window.location.reload();
  };

  const handleCustomize = () => {
    setVisible(false);
    navigate("/cookie-policy");
  };

  if (!visible) return null;

  return (
    <div className={styles.banner} role="dialog" aria-label="Cookie consent">
      <div className={styles.text}>
        We use cookies to enhance your browsing experience, analyze site traffic and personalize
        content. Read our{" "}
        <Link to="/cookie-policy" className={styles.link} onClick={() => setVisible(false)}>
          Cookie Policy
        </Link>{" "}
        to learn more about how we use cookies.
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.rejectBtn} onClick={handleReject}>
          Reject
        </button>
        <button type="button" className={styles.customizeBtn} onClick={handleCustomize}>
          Customize
        </button>
        <button type="button" className={styles.acceptBtn} onClick={handleAccept}>
          Accept
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;

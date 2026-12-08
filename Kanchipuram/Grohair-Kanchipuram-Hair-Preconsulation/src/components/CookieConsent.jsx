import { useEffect, useState } from "react";
import "./CookieConsent.css";

const COOKIE_POLICY_URL =
  "https://adgrohairgloskinKanchipuram.com/cookie-policy.html";
const STORAGE_KEY = "cookieConsentDismissed";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
  }, []);

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  };

  const goToPolicy = () => {
    dismiss();
    window.open(COOKIE_POLICY_URL, "_blank", "noopener,noreferrer");
  };

  if (!visible) return null;

  return (
    <div className="cookie-consent">
      <div className="cookie-consent-inner">
        <p className="cookie-consent-text">
          We use cookies to run this website, understand how it is used, and
          show relevant offers. Read our{" "}
          <a
            href={COOKIE_POLICY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cookie-consent-link"
          >
            Cookie Policy
          </a>
          . You can accept, reject, or customize your choice.
        </p>
        <div className="cookie-consent-actions">
          <button
            type="button"
            className="cookie-btn cookie-btn-reject"
            onClick={dismiss}
          >
            Reject
          </button>
          <button
            type="button"
            className="cookie-btn cookie-btn-customize"
            onClick={goToPolicy}
          >
            Customize
          </button>
          <button
            type="button"
            className="cookie-btn cookie-btn-accept"
            onClick={goToPolicy}
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}

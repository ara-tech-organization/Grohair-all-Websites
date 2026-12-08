export const COOKIE_CONSENT_KEY = "grohair_cookie_consent";

export const getCookieConsent = () => {
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const saveCookieConsent = (status) => {
  try {
    localStorage.setItem(
      COOKIE_CONSENT_KEY,
      JSON.stringify({ status, date: new Date().toISOString() })
    );
  } catch {
    // ignore storage errors (e.g. private browsing)
  }
};

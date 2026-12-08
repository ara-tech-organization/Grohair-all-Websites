import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "../legal/LegalPage.module.css";
import prefStyles from "./CookiePolicy.module.css";
import { getCookieConsent, saveCookieConsent } from "../CookieConsent/cookieConsentStorage";
import Header from "../Header";
import Footer from "../Footer";

const CookiePolicy = () => {
  const [savedConsent] = useState(() => getCookieConsent());

  const handleChoice = (status) => {
    saveCookieConsent(status);
    window.location.reload();
  };

  return (
    <>
    <Header />
    <div className={styles.page}>
      <div className={styles.container}>
        <Link to="/" className={styles.backLink}>&larr; Back to Home</Link>

        <h1 className={styles.title}>Cookie Policy</h1>
        <p className={styles.updated}>Last updated: August 28, 2026</p>

        <p className={styles.intro}>
          This Cookie Policy explains what cookies are, how Advanced GroHair &amp; GloSkin uses
          them on this website, and the choices You have.
        </p>

        <section className={styles.section}>
          <div className={prefStyles.prefBox}>
            <h2 style={{ margin: 0 }}>Manage Your Cookie Preferences</h2>
            <p>
              Your current preference:{" "}
              <strong>
                {savedConsent?.status === "accepted" && "All cookies accepted"}
                {savedConsent?.status === "rejected" && "Non-essential cookies rejected"}
                {!savedConsent && "Not set yet"}
              </strong>
            </p>
            <div className={prefStyles.prefButtons}>
              <button
                type="button"
                className={prefStyles.rejectBtn}
                onClick={() => handleChoice("rejected")}
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                className={prefStyles.acceptBtn}
                onClick={() => handleChoice("accepted")}
              >
                Accept All Cookies
              </button>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2>What Are Cookies?</h2>
          <p>
            Cookies are small text files placed on Your computer or mobile device by a website,
            containing details of Your browsing history on that website, among other uses. Cookies
            can be "Persistent" (remain on Your device after You close Your browser) or "Session"
            (deleted as soon as You close Your browser).
          </p>
        </section>

        <section className={styles.section}>
          <h2>How We Use Cookies</h2>
          <h3>Necessary / Essential Cookies</h3>
          <p>
            <strong>Type:</strong> Session &nbsp;|&nbsp; <strong>Administered by:</strong> Us
          </p>
          <p>
            These cookies are essential to provide You with the services available on the website
            and to enable some of its features. Without these cookies, the services You have asked
            for cannot be provided. These are always active and cannot be switched off.
          </p>

          <h3>Cookie Consent Cookies</h3>
          <p>
            <strong>Type:</strong> Persistent &nbsp;|&nbsp; <strong>Administered by:</strong> Us
          </p>
          <p>
            These cookies identify whether You have accepted or rejected the use of cookies on the
            website, so We can remember and honor Your choice on future visits and avoid showing
            the cookie banner again unnecessarily.
          </p>

          <h3>Functionality &amp; Analytics Cookies</h3>
          <p>
            <strong>Type:</strong> Persistent &nbsp;|&nbsp; <strong>Administered by:</strong> Us
            and third parties (Google Analytics, Meta Pixel)
          </p>
          <p>
            These cookies let Us remember choices You make and understand how visitors use the
            website — such as pages visited and time spent — so We can measure and improve
            website performance and advertising campaigns. These are only set if You choose
            "Accept All Cookies".
          </p>
        </section>

        <section className={styles.section}>
          <h2>Your Choices</h2>
          <p>
            When You first visit this website, You will see a cookie banner where You can{" "}
            <strong>Accept</strong> all cookies, <strong>Reject</strong> non-essential cookies, or{" "}
            <strong>Customize</strong> Your preference from this page. You can change Your choice
            at any time using the "Manage Your Cookie Preferences" section above, or through Your
            browser settings. Rejecting non-essential cookies may affect certain features of the
            website but will not prevent You from browsing it.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Contact Us</h2>
          <p>If You have any questions about this Cookie Policy, You can contact Us:</p>
          <ul>
            <li>Email: <a href="mailto:thirumazhisai@adgrohair.com">thirumazhisai@adgrohair.com</a></li>
            <li>Phone: <a href="tel:+919047656789">+91 90476 56789</a></li>
          </ul>
        </section>

        <div className={styles.backBottom}>
          <Link to="/" className={styles.backButton}>Back to Home</Link>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default CookiePolicy;

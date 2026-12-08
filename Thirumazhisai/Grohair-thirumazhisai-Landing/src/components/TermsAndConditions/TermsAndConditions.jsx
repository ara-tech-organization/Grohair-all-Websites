import { Link } from "react-router-dom";
import styles from "../legal/LegalPage.module.css";
import Header from "../Header";
import Footer from "../Footer";

const TermsAndConditions = () => {
  return (
    <>
    <Header />
    <div className={styles.page}>
      <div className={styles.container}>
        <Link to="/" className={styles.backLink}>&larr; Back to Home</Link>

        <h1 className={styles.title}>Terms and Conditions</h1>
        <p className={styles.updated}>Last updated: August 28, 2026</p>

        <p className={styles.intro}>
          Please read these Terms and Conditions carefully before using this Service.
        </p>

        <section className={styles.section}>
          <h2>Interpretation and Definitions</h2>
          <ul>
            <li><strong>Company</strong> (referred to as "the Company", "We", "Us" or "Our") refers to Advanced GroHair &amp; GloSkin, 1st Floor, No. 40 Trunk Road, Poonamallee, Chennai, Tamil Nadu 600056.</li>
            <li><strong>Country/State</strong> refers to: Tamil Nadu, India.</li>
            <li><strong>Service</strong> refers to the Website.</li>
            <li><strong>Terms and Conditions</strong> (also referred to as "Terms") means these Terms and Conditions that govern Your use of the Service and form the entire agreement between You and the Company regarding the Service.</li>
            <li><strong>Third-Party Social Media Service</strong> means any services or content provided by a third party that is displayed, included or linked to through the Service.</li>
            <li><strong>Website</strong> refers to Advanced GroHair &amp; GloSkin, accessible from <a href="https://grohairgloskinthirumazhisai.com/" target="_blank" rel="noopener noreferrer">grohairgloskinthirumazhisai.com</a>.</li>
            <li><strong>You</strong> means the individual accessing or using the Service.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>Acknowledgment</h2>
          <p>
            These are the Terms and Conditions governing the use of this Service and the agreement
            between You and the Company. Your access to and use of the Service is conditioned on
            Your acceptance of and compliance with these Terms. By accessing or using the Service
            You agree to be bound by these Terms. If You disagree with any part of these Terms
            then You may not access the Service.
          </p>
          <p>
            You represent that You are over the age of 18. The Company does not permit those under
            18 to use the Service.
          </p>
          <p>
            Your access to and use of the Service is also subject to Our{" "}
            <Link to="/privacy-policy">Privacy Policy</Link>, which describes how We collect, use
            and disclose personal information. Please read it carefully before using Our Service.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Links to Other Websites</h2>
          <p>
            Our Service may contain links to third-party websites or services that are not owned
            or controlled by the Company. The Company has no control over, and assumes no
            responsibility for, the content, privacy policies or practices of any third-party
            websites or services. You acknowledge and agree that the Company shall not be
            responsible or liable for any damage or loss caused by or in connection with the use of
            or reliance on any such content, goods or services available through such websites.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Links from a Third-Party Social Media Service</h2>
          <p>
            The Service may display, include or link to content or services provided by a
            Third-Party Social Media Service. Such services are not owned or controlled by the
            Company, and the Company does not endorse or assume responsibility for them. Your use
            of any Third-Party Social Media Service is governed by that service's own terms and
            privacy policies.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Termination</h2>
          <p>
            We may terminate or suspend Your access immediately, without prior notice or
            liability, for any reason whatsoever, including without limitation if You breach these
            Terms. Upon termination, Your right to use the Service will cease immediately.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by applicable law, in no event shall the Company or
            its suppliers be liable for any special, incidental, indirect or consequential damages
            whatsoever arising out of or in any way related to the use of or inability to use the
            Service. The entire liability of the Company under any provision of these Terms shall
            be limited to the amount actually paid by You through the Service, or INR 5,000 if You
            have not made any payment through the Service.
          </p>
        </section>

        <section className={styles.section}>
          <h2>"AS IS" and "AS AVAILABLE" Disclaimer</h2>
          <p>
            The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and
            defects without warranty of any kind. The Company makes no representation or warranty
            that the Service will be uninterrupted, error-free, or that the Service, its servers,
            content or emails are free of viruses or other harmful components.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Governing Law</h2>
          <p>
            The laws of Tamil Nadu, India, excluding its conflicts of law rules, shall govern
            these Terms and Your use of the Service.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Disputes Resolution</h2>
          <p>
            If You have any concern or dispute about the Service, You agree to first try to
            resolve the dispute informally by contacting the Company.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Severability and Waiver</h2>
          <p>
            <strong>Severability:</strong> If any provision of these Terms is held to be
            unenforceable or invalid, such provision will be changed and interpreted to accomplish
            the objectives of such provision to the greatest extent possible, and the remaining
            provisions will continue in full force and effect.
          </p>
          <p>
            <strong>Waiver:</strong> Except as provided herein, the failure to exercise a right or
            require performance of an obligation under these Terms shall not affect a party's
            ability to exercise such right or require such performance at any time thereafter, nor
            shall the waiver of a breach constitute a waiver of any subsequent breach.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Changes to These Terms and Conditions</h2>
          <p>
            We reserve the right, at Our sole discretion, to modify or replace these Terms at any
            time. If a revision is material, We will make reasonable efforts to provide at least
            30 days' notice prior to any new terms taking effect. By continuing to access or use
            Our Service after those revisions become effective, You agree to be bound by the
            revised terms.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Contact Us</h2>
          <p>If You have any questions about these Terms and Conditions, You can contact Us:</p>
          <ul>
            <li>Email: <a href="mailto:thirumazhisai@adgrohair.com">thirumazhisai@adgrohair.com</a></li>
            <li>Phone: <a href="tel:+919047656789">+91 90476 56789</a></li>
            <li>Address: 1st Floor, No. 40 Trunk Road, Poonamallee, Chennai - 600056</li>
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

export default TermsAndConditions;

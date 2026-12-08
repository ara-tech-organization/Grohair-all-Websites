import { Link } from "react-router-dom";
import styles from "../legal/LegalPage.module.css";
import Header from "../Header";
import Footer from "../Footer";

const RefundCancellationPolicy = () => {
  return (
    <>
    <Header />
    <div className={styles.page}>
      <div className={styles.container}>
        <Link to="/" className={styles.backLink}>&larr; Back to Home</Link>

        <h1 className={styles.title}>Refund &amp; Cancellation Policy</h1>
        <p className={styles.updated}>Last updated: August 28, 2026</p>

        <p className={styles.intro}>
          This Refund &amp; Cancellation Policy explains how Advanced GroHair &amp; GloSkin
          handles appointment cancellations, rescheduling and refunds for consultations and
          treatments booked through this website or over phone/WhatsApp.
        </p>

        <section className={styles.section}>
          <h2>1. Appointment Cancellations</h2>
          <p>
            You may cancel or reschedule a booked consultation or treatment appointment free of
            charge if You inform Us at least 24 hours before the scheduled appointment time, by
            calling or messaging Us on the contact details below.
          </p>
          <p>
            Cancellations made less than 24 hours before the appointment, or failure to show up
            without prior notice, may be treated as a missed appointment and any advance or
            booking fee paid for that slot may not be refunded.
          </p>
        </section>

        <section className={styles.section}>
          <h2>2. Rescheduling</h2>
          <p>
            We understand plans can change. You may reschedule Your appointment to a later date at
            no extra cost, subject to slot availability, provided You notify Us at least 24 hours
            in advance.
          </p>
        </section>

        <section className={styles.section}>
          <h2>3. Consultation Fees</h2>
          <p>
            Consultation fees, where applicable, are charged for the professional time of Our
            doctors/consultants and are generally non-refundable once the consultation has taken
            place. If a paid consultation is cancelled by Us or could not be conducted due to a
            reason attributable to the clinic, the consultation fee will be refunded in full or
            adjusted against a future visit, at Your choice.
          </p>
        </section>

        <section className={styles.section}>
          <h2>4. Treatment Packages &amp; Advance Payments</h2>
          <p>
            For treatment packages or procedures that require an advance payment or booking
            amount:
          </p>
          <ul>
            <li>The advance amount is fully refundable if the cancellation is made at least 48 hours before the scheduled procedure.</li>
            <li>Cancellations made within 48 hours of the scheduled procedure may attract a deduction to cover preparation costs already incurred, as communicated to You at the time of booking.</li>
            <li>Once a procedure or session has commenced, fees paid for that specific session are non-refundable.</li>
            <li>Unused sessions in a multi-session package may be rescheduled but are not eligible for a cash refund, except where required by applicable law.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>5. Refunds Initiated by Us</h2>
          <p>
            If We cancel or are unable to provide a booked service (for example, due to
            unavailability of a specialist or unforeseen circumstances), You will be offered the
            choice of a full refund of any amount already paid for that service or rescheduling to
            a mutually convenient date, at no additional cost.
          </p>
        </section>

        <section className={styles.section}>
          <h2>6. How Refunds Are Processed</h2>
          <p>
            Approved refunds will be processed to the original mode of payment within 7-10
            business days from the date of approval. Processing times may vary depending on Your
            bank or payment provider.
          </p>
        </section>

        <section className={styles.section}>
          <h2>7. Medical Discretion</h2>
          <p>
            Certain treatments may be postponed or declined based on the professional medical
            assessment of Our consultants for Your safety (for example, due to a pre-existing
            condition identified during consultation). In such cases, any amount paid specifically
            for the postponed/declined treatment will be refunded or adjusted, at Your choice.
          </p>
        </section>

        <section className={styles.section}>
          <h2>8. How to Request a Cancellation or Refund</h2>
          <p>
            To cancel an appointment or request a refund, please contact Us as soon as possible
            with Your booking details:
          </p>
          <ul>
            <li>Phone/WhatsApp: <a href="tel:+919047656789">+91 90476 56789</a></li>
            <li>Email: <a href="mailto:thirumazhisai@adgrohair.com">thirumazhisai@adgrohair.com</a></li>
            <li>Address: 1st Floor, No. 40 Trunk Road, Poonamallee, Chennai - 600056</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>9. Changes to This Policy</h2>
          <p>
            We may update this Refund &amp; Cancellation Policy from time to time. Any changes
            will be posted on this page with an updated "Last updated" date.
          </p>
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

export default RefundCancellationPolicy;

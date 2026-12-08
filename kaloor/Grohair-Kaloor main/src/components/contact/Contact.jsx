import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Contact.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhoneAlt,
  faEnvelope,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";

export default function ContactPage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setError("");

    const form = e.target;
    const timeValue = form.time.value;
    const [hh, mm] = timeValue.split(":");
    const hour = parseInt(hh, 10);
    const period = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    const formattedTime = `${hour12}:${mm} ${period}`;

    try {
      const res = await fetch("https://adgrohairgloskinkaloor.com/api/email.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.value,
          email: form.email.value,
          phone: form.phone.value,
          date: form.date.value,
          time: formattedTime,
          treatment: form.treatment.value === "hairtreatment" ? "Hair Treatment" : "Skin Treatment",
          message: "Booking via Contact Page",
          source: "Website Form",
        }),
      });
      const data = await res.json();
      if (data.success) {
        navigate("/thankyou");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Unable to connect. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className={styles.contactSection} id="contact">
      <div className={styles.container}>
        {/* Left: Form */}
        <div className={styles.formCard}>
          <h2 className={styles.heading}>Contact Us</h2>
          <p className={styles.subtext}>
            Book an appointment or ask us anything. We’ll get back to you soon.
          </p>

          <form className={styles.form} onSubmit={handleSubmit}>
            {/* Name */}
            <div className={styles.fieldGroup}>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>

            {/* Email & Phone in row */}
            <div className={styles.row}>
              <div className={styles.fieldGroup}>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Email Address"
                  required
                />
              </div>
              <div className={styles.fieldGroup}>
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Phone number"
                  required
                />
              </div>
            </div>

            {/* Date & Time in row */}
            <div className={styles.row}>
              <div className={styles.fieldGroup}>
                <label htmlFor="date">Preferred Date</label>
                <input id="date" type="date" required />
              </div>
              <div className={styles.fieldGroup}>
                <label htmlFor="time">Preferred Time</label>
                <input id="time" type="time" required />
              </div>
            </div>

            {/* Treatment dropdown */}
            <div className={styles.fieldGroup}>
              <label htmlFor="treatment">Treatment</label>
              <select id="treatment" required>
                <option value="">Select treatment</option>
                <option value="hairtreatment">Hair Treatment</option>
                <option value="skintreatment">Skin Treatment</option>
              </select>
            </div>

            {error && (
              <p style={{ color: "#e63232", textAlign: "center", fontSize: "0.9rem" }}>
                {error}
              </p>
            )}

            <button type="submit" className={styles.submitBtn} disabled={submitting}>
              {submitting ? "Submitting..." : "Submit"}
            </button>
          </form>
        </div>

        {/* Right: Map */}
        <div className={styles.mapCard}>
          <h3 className={styles.mapHeading}>Find Us</h3>
          <p className={styles.mapText}>We’re located here.</p>

          <div className={styles.mapWrapper}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d500!2d76.3019704!3d9.9914074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d6cd38ea79f%3A0x71538f60c00cfb37!2sAdvanced%20GroHair%20%26%20GloSkin%20Clinic%20kaloor%20-%20Kochi!5e0!3m2!1sen!2sin"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className={styles.mapIframe}
            />
          </div>
        </div>
        <div className={styles.contactInfoGrid}>
          <div className={styles.infoBox}>
            <span className={styles.iconWrap}>
              <FontAwesomeIcon icon={faPhoneAlt} />
            </span>
            <p className={styles.infoTitle}>Phone</p>
            <p className={styles.infoValue}>+91 82700 56789</p>
          </div>

          <div className={styles.infoBox}>
            <span className={styles.iconWrap}>
              <FontAwesomeIcon icon={faEnvelope} />
            </span>
            <p className={styles.infoTitle}>Email</p>
            <p className={styles.infoValue}>kaloorkochi@adgrohair.com</p>
          </div>

          <div className={styles.infoBox}>
            <span className={styles.iconWrap}>
              <FontAwesomeIcon icon={faMapMarkerAlt} />
            </span>
            <p className={styles.infoTitle}>Address</p>
            <p className={styles.infoValue}>
              1st Floor, PM Square, Stadium Link Rd, above HDFC Bank, Kathrikadavu, Kaloor, Kochi, Ernakulam, Kerala 682025
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

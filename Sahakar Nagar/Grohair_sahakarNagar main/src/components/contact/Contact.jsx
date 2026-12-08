import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Contact.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhoneAlt, faEnvelope, faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import CustomDropdown from "../common/CustomDropdown";

const API_URL = "https://adgrohairgloskinsahakarnagar.com/api/email.php";

function generateTimeSlots() {
  const slots = [];
  for (let h = 10; h <= 20; h++) {
    for (let m = 0; m < 60; m += 30) {
      if (h === 20 && m > 0) break;
      const hour12 = h % 12 || 12;
      const mm = String(m).padStart(2, "0");
      const period = h < 12 ? "AM" : "PM";
      const value = `${String(h).padStart(2, "0")}:${mm}`;
      const label = `${hour12}:${mm} ${period}`;
      slots.push({ value, label });
    }
  }
  return slots;
}

const TIME_SLOTS = generateTimeSlots();

export default function ContactPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    treatment: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!form.time || !form.treatment) {
      setStatus({ type: "error", message: "Please select a time and treatment." });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          date: form.date,
          time: form.time,
          treatment: form.treatment,
          message: "",
          source: "Website Form",
        }),
      });

      const data = await response.json();

      if (data.success) {
        const submittedName = form.name;
        setForm({ name: "", email: "", phone: "", date: "", time: "", treatment: "" });
        navigate("/thank-you", { state: { name: submittedName } });
      } else {
        setStatus({ type: "error", message: data.message || "Something went wrong. Please try again." });
      }
    } catch (err) {
      setStatus({ type: "error", message: "Network error. Please try again later." });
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
                value={form.name}
                onChange={handleChange}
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
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.fieldGroup}>
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Date & Time in row */}
            <div className={styles.row}>
              <div className={styles.fieldGroup}>
                <label htmlFor="date">Preferred Date</label>
                <input
                  id="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>
              <div className={styles.fieldGroup}>
                <label htmlFor="time">Preferred Time</label>
                <CustomDropdown
                  id="time"
                  options={TIME_SLOTS}
                  value={form.time}
                  onChange={(val) => setForm((prev) => ({ ...prev, time: val }))}
                  placeholder="Select time"
                />
              </div>
            </div>

            {/* Treatment dropdown */}
            <div className={styles.fieldGroup}>
              <label htmlFor="treatment">Treatment</label>
              <CustomDropdown
                id="treatment"
                options={["Hair Treatment", "Skin Treatment"]}
                value={form.treatment}
                onChange={(val) => setForm((prev) => ({ ...prev, treatment: val }))}
                placeholder="Select treatment"
              />
            </div>

            <button type="submit" className={styles.submitBtn} disabled={submitting}>
              {submitting ? "Submitting..." : "Submit"}
            </button>

            {status && status.type === "error" && (
              <p className={styles.errorMsg} role="status">
                {status.message}
              </p>
            )}
          </form>
        </div>

        {/* Right: Map */}
        <div className={styles.mapCard}>
          <h3 className={styles.mapHeading}>Find Us</h3>
          <p className={styles.mapText}>We’re located here.</p>

          <div className={styles.mapWrapper}>
            <iframe
              title="clinic-location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.566453180233!2d77.58448847454797!3d13.063245512863483!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae195adb038669%3A0x221c9a6e740b47e8!2sAdvanced%20GroHair%20%26%20GloSkin%20-%20Sahakar%20Nagar!5e0!3m2!1sen!2sin!4v1774849946160!5m2!1sen!2sin"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className={styles.mapIframe}
            ></iframe>
          </div>
        </div>

        {/* Contact info row below the form and map */}
        <div className={styles.contactInfoGrid}>
          <div className={styles.infoBox}>
            <span className={styles.iconWrap}>
              <FontAwesomeIcon icon={faPhoneAlt} />
            </span>
            <p className={styles.infoTitle}>Phone</p>
            <p className={styles.infoValue}>+918722156789</p>
          </div>

          <div className={styles.infoBox}>
            <span className={styles.iconWrap}>
              <FontAwesomeIcon icon={faEnvelope} />
            </span>
            <p className={styles.infoTitle}>Email</p>
            <p className={styles.infoValue}>adgrohairsahakarnagar@gmail.com</p>
          </div>

          <div className={styles.infoBox}>
            <span className={styles.iconWrap}>
              <FontAwesomeIcon icon={faMapMarkerAlt} />
            </span>
            <p className={styles.infoTitle}>Address</p>
            <p className={styles.infoValue}>3rd Floor, 556, Sahakarnagar Main Rd, next to IDFC Bank, F Block, Sahakar Nagar, Byatarayanapura, Bengaluru, Karnataka 560092</p>
          </div>
        </div>
      </div>
    </section>
  );
}

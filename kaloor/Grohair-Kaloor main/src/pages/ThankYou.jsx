import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./ThankYou.module.css";
import { FaCheckCircle } from "react-icons/fa";
import Header from "../components/Header";
import SecondaryHeader from "../components/SecondaryHeader";
import Footer from "../components/Footer";

export default function ThankYou() {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "appointment_submitted" });

    if (window.fbq) {
      window.fbq("track", "PageView");
    }
  }, []);

  return (
    <>
      <SecondaryHeader />
      <Header />
      <section className={styles.section}>
        <div className={styles.card}>
          <FaCheckCircle className={styles.icon} />
          <h1 className={styles.title}>Thank You!</h1>
          <p className={styles.message}>
            Your appointment has been submitted successfully. Our team will get
            back to you shortly to confirm your booking.
          </p>
          <Link to="/" className={styles.homeBtn}>
            Back to Home
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}

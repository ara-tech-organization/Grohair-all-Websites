import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SecondaryHeader from "../components/SecondaryHeader";
import styles from "./ThankYou.module.css";

export default function ThankYou() {
  const location = useLocation();
  const name = location.state?.name;

  return (
    <>
      <SecondaryHeader />
      <Header />
      <section className={styles.section}>
        <div className={styles.card}>
          <div className={styles.icon}>
            <FaCheckCircle />
          </div>
          <h1 className={styles.title}>Thank You{name ? `, ${name}` : ""}!</h1>
          <p className={styles.text}>
            Your appointment request has been submitted successfully. Our
            team will get in touch with you within 24 hours to confirm your
            booking.
          </p>
          <Link to="/" className={styles.btn}>
            Back to Home
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}

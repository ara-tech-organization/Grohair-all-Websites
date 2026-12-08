import React from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Footer.module.css";
import Footerlogo from "../assets/Kaloor-White.png";

const ScrollLink = ({ to, children }) => {
  const navigate = useNavigate();

  const handleClick = (e) => {
    e.preventDefault();
    const isHome = window.location.hash === "#/" || window.location.hash === "";
    if (isHome) {
      document.getElementById(to)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      setTimeout(() => {
        document.getElementById(to)?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  return <a href={`#${to}`} onClick={handleClick}>{children}</a>;
};

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Logo + small text */}
        <div className={styles.brandCol}>
          <img src={Footerlogo} alt="GroHair Logo" className={styles.logo} />
          <p className={styles.tagline}>
            Advanced hair & skin treatments with personalised care.
          </p>
        </div>

        {/* Quick Links */}
        <div className={styles.linksCol}>
          <h4 className={styles.heading}>Quick Links</h4>
          <ul className={styles.linkList}>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/services">Our Services</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
            <li>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </li>
          </ul>
        </div>

        {/* Useful Links */}
        <div className={styles.linksCol}>
          <h4 className={styles.heading}>Useful Links</h4>
          <ul className={styles.linkList}>
            <li>
              <ScrollLink to="testimonials">Testimonials</ScrollLink>
            </li>
            <li>
              <ScrollLink to="BookAppointment">Book Appointment</ScrollLink>
            </li>
            <li>
              <ScrollLink to="Skin-treatments">Skin Treatments</ScrollLink>
            </li>
            <li>
              <ScrollLink to="Hair-treatments">Hair Treatments</ScrollLink>
            </li>
          </ul>
        </div>

        {/* Map */}
        <div className={styles.mapCol}>
          <h4 className={styles.heading}>Find Us</h4>
          <div className={styles.mapWrap}>
            {/* Replace src with your real Google Maps embed */}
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
      </div>

      <div className={styles.bottomBar}>
        <p>© {new Date().getFullYear()} GroHair Clinic. All rights reserved.</p>

        <p className={styles.credit}>
          Crafted with Excellence by{" "}
          <a
            href="https://discovertechnologies.co/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ara Discoveries Pvt. Ltd.
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;

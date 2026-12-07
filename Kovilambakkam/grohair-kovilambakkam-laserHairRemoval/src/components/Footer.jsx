import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, PhoneCall } from 'lucide-react';
import footerLogo from '../assets/logo.jpeg';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="footer-contact" className="footer">
      <div className="footer-content">
        {/* Column 1: Logo & CTA */}
        <div className="footer-left">
          <div className="footer-logo">
            <img
              src={footerLogo}
              alt="Grohair & Gloskin"
              className="footer-logo-image"
              width="240"
              height="80"
              loading="lazy"
            />
          </div>
          <h3 className="footer-cta-title">
            Ready to Begin Your Hair & Skin Transformation?
          </h3>
          <div className="footer-cta-buttons">
            <Link
              to="/"
              onClick={(e) => {
                if (window.location.pathname === '/' || window.location.pathname === '/laserHairRemoval/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="footer-cta-btn"
            >
              Book an Appointment
            </Link>
            <a
              href="tel:+917599256789"
              className="footer-cta-btn-outline"
            >
              <PhoneCall size={16} /> Call Now
            </a>
          </div>
        </div>

        {/* Column 2: Map & Contact Details */}
        <div className="footer-right">
          <div className="footer-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.4662757612346!2d80.18041997507594!3d12.941987987370648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d59598a14fb%3A0x48df6be7cac92110!2sAdvanced%20GroHair%20%26%20GloSkin%20%7C%20Hair%20loss%20treatment%20in%20Kovilambakkam!5e0!3m2!1sen!2sin!4v1773316669501!5m2!1sen!2sin"
              width="100%"
              height="100%"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location"
            ></iframe>
          </div>

          <div className="footer-contact">
            <p>
              <Phone size={16} />{" "}
              <a href="tel:7599256789"> +91 75992 56789</a>
            </p>
            <p>
              <Mail size={16} />
              <a href="mailto:adgrohair.kovilambakkam@gmail.com">
                adgrohair.kovilambakkam@gmail.com
              </a>
            </p>
            <p>
              <MapPin size={16} />
              <span>
                Door No.552, Sree Sristi, First floor,
                <br />
                Medavakkam Main Rd, opposite to Fika Gym,
                <br />
                Rose Nagar, Kovilambakkam, Chennai, Tamil Nadu 600117
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          © <span className="footer-bottom-highlight">Grohair</span> &{" "}
          <span className="footer-bottom-highlight">GloSkin</span>
        </p>
        <p>
          <Link to="/privacy-policy" className="footer-bottom-link">
            Privacy Policy
          </Link>
          {" | "}
          Crafted with Excellence by{" "}
          <a
            href="https://discovertechnologies.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-bottom-link"
          >
            ARA Discoveries Pvt.Ltd
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;

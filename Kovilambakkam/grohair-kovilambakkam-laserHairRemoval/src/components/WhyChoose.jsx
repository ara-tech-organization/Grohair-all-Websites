import React from 'react';
import './WhyChoose.css';
import rightImg from '../assets/right-img.jpeg';

const WhyChoose = () => {
  const benefits = [
    "Advanced treatments for glowing skin, acne, pigmentation, and anti-aging",
    "Safe and customized skincare solutions for all skin types, addressing your unique needs",
    "Non-invasive treatments with minimal discomfort and no downtime",
    "Expert dermatologists guiding every step of your skin care journey",
    "Luxurious and hygienic clinic environment, designed to relax and rejuvenate",
    "Proven track record with thousands of satisfied clients and successful skin treatments",
    "Performed using advanced diode laser technology for fast, long-lasting results",
    "Safe for Indian skin — customized settings for each skin tone",
    "Suitable for all areas: face, underarms, bikini line, full body, arms & legs",
    "Dermatologist-supervised protocols for maximum safety",
    "Hygienic, luxury clinical environment in Kovilambakkam",
    "Thousands of successful Laser Hair Reduction treatments",
    "Minimal discomfort, no downtime, and no ingrown hair"
  ];

  return (
    <section className="why-choose-section" id="about">
      <div className="container">
        <div className="why-choose-header">
          <h2 className="primary-heading">Why Advanced GloSkin Kovilambakkam is the Best for Skin Care Treatments</h2>
          <p className="subtext">
            At Advanced GloSkin Kovilambakkam, we offer expert dermatological solutions, combining advanced technology with personalized care to enhance your skin's natural beauty.
          </p>
        </div>

        <div className="why-choose-content">
          <div className="benefits-list-container">
            <ul className="benefits-list">
              {benefits.map((benefit, index) => (
                <li key={index} className="benefit-item">
                  <span className="bullet">•</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="image-container">
            <img src={rightImg} alt="Laser Hair Removal Technology" className="side-image" />
          </div>
        </div>

        <div className="cta-container">
          <button
            className="primary-cta"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Book Your Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;

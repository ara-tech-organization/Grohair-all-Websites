import React from 'react';
import './WhyChoose.css';
import rightImg from '../assets/right-img.jpeg';

const WhyChoose = () => {
  const benefits = [
    "Advanced Scalp Micro Pigmentation techniques for natural-looking hair density",
    "Safe and customized hairline design tailored to your facial structure and preferences",
    "Non-invasive, non-surgical solution for hair thinning, receding hairlines, and baldness",
    "Expert SMP artists guiding every step of your hair restoration journey",
    "Perfectly color-matched pigments to seamlessly blend with your natural hair",
    "Effective coverage for transplant scars, alopecia cut marks, and diffuse thinning",
    "Immediate visual results with minimal discomfort and zero downtime",
    "State-of-the-art sterile equipment and 100% safe, medical-grade pigments",
    "Hygienic, luxury clinical environment in Kovilambakkam",
    "Thousands of successful Scalp Micro Pigmentation treatments restoring confidence"
  ];

  return (
    <section className="why-choose-section">
      <div className="container">
        <div className="why-choose-header">
          <h2 className="primary-heading">Why Choose Advanced GroHair Kovilambakkam for Scalp Micro Pigmentation (SMP)</h2>
          <p className="subtext">
            At Advanced GroHair Kovilambakkam, we provide world-class Scalp Micro Pigmentation treatments using medical-grade pigments and advanced precision techniques to restore your hairline and confidence.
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
            <img src={rightImg} alt="Scalp Micro Pigmentation Technology" className="side-image" />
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

import React from 'react';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Book Appointment & Visit Clinic",
      description: "Schedule your appointment and visit our luxurious clinic in Kovilambakkam. Start your journey to glowing skin with us."
    },
    {
      number: "02",
      title: "Dermatological Consultation",
      description: "Our expert dermatologist assesses your skin profile and discusses personalized treatments tailored to your needs. Get a customized treatment plan designed just for you."
    },
    {
      number: "03",
      title: "Preparation for Comfort",
      description: "Your treatment area is cleansed, and we apply soothing gel to enhance comfort during the procedure. We ensure your treatment is as comfortable as possible."
    },
    {
      number: "04",
      title: "Skin Treatment & Aftercare",
      description: "We use advanced techniques to address your skin concerns. After the treatment, our dermatologist provides guidance for optimal aftercare. Achieve the skin you’ve always dreamed of, with expert care and advice."
    }
  ];

  return (
    <section className="how-it-works-section" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <h2 className="primary-heading">How Our Skin Care Treatments Work</h2>
          <p className="section-subtext">
            At Advanced GloSkin Kovilambakkam, we guide you through each step of the process to achieve radiant, healthy skin. Here's how our treatments work:
          </p>
        </div>
        
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
        
        <div className="section-footer">
          <button 
            className="book-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Book Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

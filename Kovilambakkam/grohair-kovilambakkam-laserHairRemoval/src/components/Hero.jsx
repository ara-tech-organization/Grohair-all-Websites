import React from 'react';
import LeadForm from './LeadForm';
import './Hero.css';

const Hero = ({ image }) => {
  return (
    <section className="hero-section">
      <div className="container hero-container">

        <div className="hero-left">
          <div className="hero-image-wrapper">
            <img src={image} alt="Laser Hair Reduction Removal" className="hero-image" />
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-content">


            <LeadForm />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;

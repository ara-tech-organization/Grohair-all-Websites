import React from 'react';
import LeadForm from './LeadForm';
import './Hero.css';

const Hero = ({ image }) => {
  return (
    <section className="hero-section" style={{ backgroundImage: `url(${image})` }}>
      <div className="hero-overlay"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <LeadForm />
        </div>
      </div>
    </section>
  );
};

export default Hero;

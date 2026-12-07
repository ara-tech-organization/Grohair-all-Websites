import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Calendar, Phone, ArrowLeft } from 'lucide-react';
import './ThankYou.css';

const ThankYou = () => {
  const navigate = useNavigate();

  return (
    <div className="thank-you-wrapper">
      <div className="thank-you-container">
        <div className="success-icon-wrapper">
          <CheckCircle className="success-icon" size={80} />
        </div>
        
        <h1 className="thank-you-title">Appointment Confirmed!</h1>
        <p className="thank-you-subtitle">
          Thank you for choosing Grohair & Gloskin Kovilambakkam. Your request has been received.
        </p>

        <div className="next-steps-card">
          <h3 className="card-title">What's Next?</h3>
          <div className="step-item">
            <div className="step-icon">
              <Calendar size={24} />
            </div>
            <div className="step-text">
              <p>Our team will contact you within 24 hours to confirm your scheduled slot.</p>
            </div>
          </div>
          <div className="step-item">
            <div className="step-icon">
              <Phone size={24} />
            </div>
            <div className="step-text">
              <p>For immediate assistance, please call us at <a href="tel:+918939011111">+91 89390 11111</a>.</p>
            </div>
          </div>
        </div>

        <button 
          className="back-home-btn"
          onClick={() => navigate('/')}
        >
          <ArrowLeft size={20} />
          Back to Homepage
        </button>
      </div>
    </div>
  );
};

export default ThankYou;

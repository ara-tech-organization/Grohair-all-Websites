import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Home, Mail, Phone, Calendar } from 'lucide-react';
import './ThankYou.css';

const ThankYou = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="thank-you-page">
      <div className="thank-you-content">
        <div className="success-icon-wrapper">
          <CheckCircle className="success-icon" size={80} />
        </div>
        
        <h1 className="thank-you-title">Thank You!</h1>
        <p className="thank-you-message">
          Your appointment request has been successfully submitted. We appreciate you choosing us for your SMP treatment.
        </p>

        <div className="next-steps-card">
          <h3>What's Next?</h3>
          <ul className="steps-list">
            <li>
              <div className="step-icon"><Phone size={20} /></div>
              <span>Our team will call you within <strong>24 hours</strong> to confirm your slot.</span>
            </li>
            <li>
              <div className="step-icon"><Mail size={20} /></div>
              <span>You'll receive a confirmation email with all the details shortly.</span>
            </li>
            <li>
              <div className="step-icon"><Calendar size={20} /></div>
              <span>Please keep your medical history ready for the initial consultation.</span>
            </li>
          </ul>
        </div>

        <div className="thank-you-actions">
          <Link to="/" className="back-home-btn">
            <Home size={20} />
            Back to Home
          </Link>
        </div>

        <div className="contact-support">
          <p>Need urgent assistance? Call us at <a href="tel:+919876543210">+91 98765 43210</a></p>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;

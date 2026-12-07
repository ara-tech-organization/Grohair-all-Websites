import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LeadForm.css';

// Clinic code for this site (https://CLIENT.discovertechnologies.co)
const CLIENT = "kovilambakkam";
const WEBHOOK_URL = `https://${CLIENT}.discovertechnologies.co/api/v1/integrations/webhooks/website`;

// One random id per page load
const submissionId = crypto.randomUUID();

const LeadForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    date: "",
    time: "",
    treatment: "",
    _gotcha: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: "", text: "" });
  const [captchaInput, setCaptchaInput] = useState("");

  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const [captchaCode, setCaptchaCode] = useState(generateCaptcha);

  const refreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
    setCaptchaInput("");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (captchaInput.toUpperCase() !== captchaCode) {
      setSubmitMessage({ type: "error", text: "Incorrect captcha. Please try again." });
      refreshCaptcha();
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage({ type: "", text: "" });

    try {
      const payload = {
        name: formData.name,
        phone: formData.mobile,
        email: formData.email,
        treatment: formData.treatment,
        message: `Preferred appointment: ${formData.date} ${formData.time}`,
        _gotcha: formData._gotcha,
        submission_id: submissionId,
        form_id: window.location.pathname,
      };

      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.status === 429) {
        setSubmitMessage({
          type: "error",
          text: "Too many tries, please wait a few minutes.",
        });
      } else if (res.ok) {
        setFormData({
          name: "",
          email: "",
          mobile: "",
          date: "",
          time: "",
          treatment: "",
          _gotcha: "",
        });
        refreshCaptcha();
        // Button stays disabled after a successful send
        navigate("/thank-you");
        return;
      } else {
        setSubmitMessage({
          type: "error",
          text: "Could not send, please try again.",
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitMessage({
        type: "error",
        text: "Network error. Please check your connection and try again.",
      });
    }
    // Reached only on failure: re-enable so the visitor can retry
    setIsSubmitting(false);
  };

  return (
    <div className="lead-form-wrapper">
      <div className="lead-form-container">
        <h2 className="form-title">Book An Appointment</h2>
        <form onSubmit={handleSubmit} className="appointment-form">
          <div className="form-row">
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="form-input"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="form-input"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <input
                type="tel"
                name="mobile"
                placeholder="Your Phone Number"
                className="form-input"
                value={formData.mobile}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group date-wrapper">
              {!formData.date && <span className="date-label">Select Date</span>}
              <input
                type="date"
                name="date"
                className={`form-input ${!formData.date ? 'date-empty' : ''}`}
                value={formData.date}
                onChange={handleInputChange}
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <select
                name="time"
                className="form-input"
                value={formData.time}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Time</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="1:00 PM">1:00 PM</option>
                <option value="2:00 PM">2:00 PM</option>
                <option value="3:00 PM">3:00 PM</option>
                <option value="4:00 PM">4:00 PM</option>
                <option value="5:00 PM">5:00 PM</option>
                <option value="6:00 PM">6:00 PM</option>
                <option value="7:00 PM">7:00 PM</option>
                <option value="8:00 PM">8:00 PM</option>
              </select>
            </div>
            <div className="form-group">
              <select
                name="treatment"
                className="form-input"
                value={formData.treatment}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Treatment</option>
            
                <option value="LaserHairRemoval">Laser HairRemoval</option>
              </select>
            </div>
          </div>

          {/* Spam trap: hidden from users via CSS, must stay empty */}
          <input
            type="text"
            name="_gotcha"
            className="gotcha-field"
            value={formData._gotcha}
            onChange={handleInputChange}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="captcha-row">
            <div className="captcha-display">
              <span className="captcha-code">{captchaCode}</span>
              <button
                type="button"
                className="captcha-refresh"
                onClick={refreshCaptcha}
                aria-label="Refresh captcha"
              >
                &#x21bb;
              </button>
            </div>
            <input
              type="text"
              placeholder="Enter Captcha"
              className="form-input"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value.toUpperCase())}
              required
              autoComplete="off"
            />
          </div>

          {submitMessage.text && (
            <div className={`submit-message ${submitMessage.type}`}>
              {submitMessage.text}
            </div>
          )}

          <button
            type="submit"
            className="submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Book An Appointment"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeadForm;

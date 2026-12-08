import { Link } from "react-router-dom";
import { CLINIC } from "../Legal/legalContent.js";
import { HOURS } from "../About/aboutContent.js";
import "./ThankYou.css";

// Shown after a successful booking submission (Appointment.jsx redirects here).
export default function ThankYou() {
  return (
    <section className="ty-page">
      <span className="ty-wash" aria-hidden="true" />

      <div className="ty-container">
        <div className="ty-card">
          <span className="ty-check" aria-hidden="true">
            &#10003;
          </span>

          <span className="ty-slab">
            <i>Request Received</i>
          </span>

          <h1>Thank you for booking with us</h1>

          <p className="ty-lead">
            Your appointment request has reached our clinic. Our team will call you shortly to
            confirm the date and time — please keep your phone nearby.
          </p>

          <div className="ty-actions">
            <Link to="/" className="ty-btn ty-btn-solid">
              <i>Back to Home</i>
            </Link>
            <a href={CLINIC.phoneHref} className="ty-btn ty-btn-ghost">
              <i>Call the Clinic</i>
            </a>
          </div>

          <div className="ty-info">
            <div className="ty-info-row">
              <i className="fa fa-clock" aria-hidden="true"></i>
              <div>
                <b>Clinic Hours</b>
                {HOURS.map((row) => (
                  <span key={row.days}>
                    {row.days}: {row.time}
                  </span>
                ))}
              </div>
            </div>
            <div className="ty-info-row">
              <i className="fa fa-map-marker-alt" aria-hidden="true"></i>
              <div>
                <b>Visit Us</b>
                <span>{CLINIC.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

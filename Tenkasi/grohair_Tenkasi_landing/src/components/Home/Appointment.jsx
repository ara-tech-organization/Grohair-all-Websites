import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Toastify from "toastify-js";
import { CLINIC } from "../Legal/legalContent.js";
import "./Appointment.css";

const HOURS = Array.from({ length: 12 }, (_, i) => {
  const v = String(i + 1).padStart(2, "0");
  return { val: v, label: v };
});
const MINUTES = ["00", "15", "30", "45"].map((v) => ({ val: v, label: v }));
const AMPM = [
  { val: "AM", label: "AM" },
  { val: "PM", label: "PM" },
];
const TREATMENTS = [
  { group: true, label: "Hair" },
  { val: "Hair Transplant", label: "Hair Transplant" },
  { val: "GFC Treatment", label: "GFC Treatment" },
  { val: "PRP Treatment", label: "PRP Treatment" },
  { val: "Cosmetic Hair System", label: "Cosmetic Hair System" },
  { val: "Oxygen Laser Therapy", label: "Oxygen Laser Therapy" },
  { val: "Other Hair Care Service", label: "Other Hair Care Service" },
  { group: true, label: "Skin" },
  { val: "Hydra Facial", label: "Hydra Facial" },
  { val: "Carbon Laser", label: "Carbon Laser" },
  { val: "Laser Hair Removal", label: "Laser Hair Removal" },
  { val: "Face PRP", label: "Face PRP" },
  { val: "Skin Brightening", label: "Skin Brightening" },
  { val: "Other Skin Care Service", label: "Other Skin Care Service" },
];

const HERO_META = ["Medically supervised", "Consultation first", "Tenkasi, Tamil Nadu"];

function Select({ placeholder, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("click", handleOutside);
    return () => document.removeEventListener("click", handleOutside);
  }, []);

  const selectedLabel =
    options.find((o) => o.val === value && !o.group)?.label || placeholder;

  return (
    <div className="cdd-wrap" ref={wrapRef}>
      <div
        className="cdd-selected"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        {selectedLabel}
      </div>
      <ul className={`cdd-list${open ? " open" : ""}`}>
        {options.map((o, i) =>
          o.group ? (
            <li key={`g-${i}`} className="cdd-group">
              {o.label}
            </li>
          ) : (
            <li
              key={o.val}
              className={o.val === value ? "active" : ""}
              onClick={() => {
                onChange(o.val);
                setOpen(false);
              }}
            >
              {o.label}
            </li>
          )
        )}
      </ul>
    </div>
  );
}

export default function Appointment() {
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: today,
    hour: "",
    minute: "",
    ampm: "AM",
    service: "",
  });
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const setField = (name) => (val) => setForm((f) => ({ ...f, [name]: val }));

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.hour || !form.minute || !form.service) {
      Toastify({
        text: "⚠️ Please select time and treatment.",
        duration: 4000,
        gravity: "top",
        position: "center",
        backgroundColor: "#dc3545",
        stopOnFocus: true,
      }).showToast();
      return;
    }

    if (!consent) {
      Toastify({
        text: "⚠️ Please accept the Privacy Policy & Terms & Conditions.",
        duration: 4000,
        gravity: "top",
        position: "center",
        backgroundColor: "#dc3545",
        stopOnFocus: true,
      }).showToast();
      return;
    }

    setSubmitting(true);

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      date: form.date.trim(),
      time: `${form.hour}:${form.minute} ${form.ampm}`,
      treatment: form.service,
      message: "",
      source: "Website Form",
      // Recorded so the clinic has proof the patient accepted both policies.
      consent: true,
    };

    try {
      const res = await fetch("https://adgrohairgloskintenkasi.in/api/email.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (result.success) {
        // Router navigation, not a raw URL: this keeps working under the
        // GitHub Pages subpath, where "/thankyou/" would 404.
        navigate("/thankyou");
      } else {
        Toastify({
          text: `⚠️ ${result.message || "Something went wrong. Please try again."}`,
          duration: 4000,
          gravity: "top",
          position: "center",
          backgroundColor: "#dc3545",
          stopOnFocus: true,
        }).showToast();
      }
    } catch (error) {
      Toastify({
        text: "Network error. Try again later.",
        duration: 4000,
        gravity: "top",
        position: "center",
        backgroundColor: "#dc3545",
        stopOnFocus: true,
      }).showToast();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="hm-appointment" id="home">
      <span className="hm-wash" aria-hidden="true" />

      <div className="hm-container">
        <div className="hm-grid" id="appointment">
          <div className="hm-info">
            <span className="hm-slab">
              <i>Appointment</i>
            </span>

            <h1>Book your consultation</h1>

            <p className="hm-lead">
              Every visit starts with an assessment, not a sales pitch. Tell us what brings you
              in, pick a time that works, and we&rsquo;ll take it from there.
            </p>

            <ul className="hm-meta">
              {HERO_META.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="hm-quick">
              <a href="tel:+918110956789" className="hm-quick-link">
                <i className="fa fa-phone-alt" aria-hidden="true"></i>
                (+91) 81109 56789
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=918110956789&text=Hi%20%3A)"
                target="_blank"
                rel="noreferrer"
                className="hm-quick-link"
              >
                <i className="fab fa-whatsapp" aria-hidden="true"></i>
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="hm-card">
            <span className="hm-badge">
              <b>7</b>
              <span>
                days a week
                <em>10 AM &ndash; 8 PM</em>
              </span>
            </span>

            <span className="hm-free">
              <i>Free Consultation</i>
            </span>

            <h2>Book Your Appointment</h2>

            <form onSubmit={handleSubmit} className="hm-form">
              <div className="hm-row">
                <input
                  type="text"
                  className="hm-input"
                  placeholder="Your Name"
                  required
                  value={form.name}
                  onChange={(e) => setField("name")(e.target.value)}
                />
                <input
                  type="email"
                  className="hm-input"
                  placeholder="Your Email"
                  required
                  value={form.email}
                  onChange={(e) => setField("email")(e.target.value)}
                />
              </div>

              <div className="hm-row">
                <input
                  type="text"
                  className="hm-input"
                  placeholder="Your Phone Number"
                  required
                  value={form.phone}
                  onChange={(e) => setField("phone")(e.target.value)}
                />
                <input
                  type="date"
                  className="hm-input"
                  required
                  value={form.date}
                  onChange={(e) => setField("date")(e.target.value)}
                />
              </div>

              <div className="hm-row">
                <div className="hm-time">
                  <Select placeholder="HH" options={HOURS} value={form.hour} onChange={setField("hour")} />
                  <Select placeholder="MM" options={MINUTES} value={form.minute} onChange={setField("minute")} />
                  <Select placeholder="AM" options={AMPM} value={form.ampm} onChange={setField("ampm")} />
                </div>
                <Select
                  placeholder="Select Treatment"
                  options={TREATMENTS}
                  value={form.service}
                  onChange={setField("service")}
                />
              </div>

              <label className="hm-consent">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span className="hm-consent-box" aria-hidden="true" />
                <span className="hm-consent-text">
                  I agree to the <Link to="/privacy-policy">Privacy Policy</Link> &amp;{" "}
                  <Link to="/terms-conditions">Terms &amp; Conditions</Link>.
                </span>
              </label>

              <button className="hm-submit" type="submit" disabled={submitting}>
                <i>{submitting ? "Please wait..." : "Book Appointment"}</i>
              </button>
            </form>
          </div>
        </div>

        <div className="hm-map-block">
          <span className="hm-slab">
            <i>Find Us</i>
          </span>
          <p className="hm-map-address">
            <i className="fa fa-map-marker-alt" aria-hidden="true"></i>
            {CLINIC.address}
          </p>
          <iframe
            title="clinic-location"
            className="hm-map"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d63711.934783633485!2d77.300392!3d8.977262!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0683fe15ce0f75%3A0x2f1d9cbaf71728fb!2sAdvanced%20GroHair%20%26%20GloSkin%20-%20Tenkasi!5e1!3m2!1sen!2sin!4v1782453914237!5m2!1sen!2sin"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

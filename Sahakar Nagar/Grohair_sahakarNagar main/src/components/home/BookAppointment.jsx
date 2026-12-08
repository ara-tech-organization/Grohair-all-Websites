import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./BookAppointment.module.css";
import { FaCalendarAlt, FaClock } from "react-icons/fa";
import CustomDropdown from "../common/CustomDropdown";

const API_URL = "https://adgrohairgloskinsahakarnagar.com/api/email.php";

function to24Hour(slot) {
  // converts "10:30 AM" -> "10:30", "1:00 PM" -> "13:00"
  const [time, period] = slot.split(" ");
  let [hh, mm] = time.split(":").map(Number);
  if (period === "PM" && hh !== 12) hh += 12;
  if (period === "AM" && hh === 12) hh = 0;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

import hero from "../../assets/hair treatment1.jpg"; // single large image
import iconHair from "../../assets/hair.png";
import iconSkin from "../../assets/skin.png";

const SERVICES = [
  { id: "hair", label: "Hair Service", icon: iconHair },
  { id: "skin", label: "Skin Service", icon: iconSkin },
];

// NEW: detailed services
const HAIR_LIST = [
  "Hair Transplant",
  "GFC Treatment",
  "PRP Treatment",
  "Cosmetic Hair System",
  "Oxygen Laser Therapy",
  "Other Hair Care Service",
];

const SKIN_LIST = [
  "Hydra Facial",
  "Carbon Laser",
  "Laser Hair Removal",
  "Face PRP",
  "Skin Brightening",
  "Other Skin Care Service",
];

// helper to generate time slots (09:00 - 17:00 every 30 min)
function generateSlots(open = 9, close = 18, stepMinutes = 30) {
  const slots = [];

  for (let h = open; h <= close; h++) {
    for (let m = 0; m < 60; m += stepMinutes) {
      if (h === close && m > 0) break; // include close hour :00 only
      const hour24 = h;
      const hour12 = hour24 % 12 || 12;
      const mm = String(m).padStart(2, "0");
      const period = hour24 < 12 ? "AM" : "PM";

      slots.push(`${hour12}:${mm} ${period}`);
    }
  }
  return slots;
}



// simple phone validation (loose)
function validPhone(phone) {
  const cleaned = phone.replace(/\D/g, "");
  return cleaned.length >= 10 && cleaned.length <= 15;
}

// simple email validation
function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function BookAppointment() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(""); // nothing selected initially
  const [specificService, setSpecificService] = useState(""); // NEW
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  // const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // generate all slots once
  const allSlots = useMemo(() => generateSlots(10, 20, 30), []);

  // available slots: if date is today, remove past time slots (simple)
 const availableSlots = useMemo(() => {
  if (!date) return allSlots;

  const selected = new Date(date + "T00:00:00");
  const now = new Date();

  const isToday =
    selected.getFullYear() === now.getFullYear() &&
    selected.getMonth() === now.getMonth() &&
    selected.getDate() === now.getDate();

  // If NOT today → show all slots
  if (!isToday) return allSlots;

  // If TODAY → hide past slots
  return allSlots.filter((slot) => {
    let [time, period] = slot.split(" ");
    let [hh, mm] = time.split(":").map(Number);

    // Convert to 24-hour
    if (period === "PM" && hh !== 12) hh += 12;
    if (period === "AM" && hh === 12) hh = 0;

    const slotTime = new Date(
      selected.getFullYear(),
      selected.getMonth(),
      selected.getDate(),
      hh,
      mm
    );

    return slotTime.getTime() >= now.getTime() + 30 * 60000;
  });
}, [date, allSlots]);


  useEffect(() => {
    // clear slot if it's no longer available after date change
    if (slot && !availableSlots.includes(slot)) setSlot("");
  }, [date, availableSlots, slot]);

  function validate() {
    const errs = {};
    if (!name.trim()) errs.name = "Please enter your name";
    if (!email.trim() || !validEmail(email)) errs.email = "Enter a valid email";
    if (!phone.trim() || !validPhone(phone)) errs.phone = "Enter a valid phone";
    if (!date) errs.date = "Choose a date";
    if (!slot) errs.slot = "Choose a time slot";
    if (!service) errs.service = "Choose a service";
    if (!specificService)
      errs.specificService =
        service === "hair"
          ? "Please select a hair service"
          : "Please select a skin service";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  const [submitError, setSubmitError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          date,
          time: to24Hour(slot),
          treatment: specificService,
          message: "",
          source: "Website Form",
        }),
      });

      const data = await response.json();

      if (data.success) {
        navigate("/thank-you", { state: { name } });
      } else {
        setSubmitError(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setSubmitError("Network error. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setName("");
    setEmail("");
    setPhone("");
    setService(SERVICES[0].id);
    setSpecificService(""); // NEW
    setDate("");
    setSlot("");
    // setNotes("");
    setErrors({});
  }

  const currentList =
    service === "hair" ? HAIR_LIST : SKIN_LIST;

  return (
    <section
      className={styles.section}
      aria-label="Book your appointment"
      id="BookAppointment"
    >
      <h2 className={styles.heading}>Book your Appointment</h2>
      <div className={styles.inner}>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.row}>
            <label className={styles.label}>
              Name
              <input
                className={styles.input}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "err-name" : undefined}
              />
              {errors.name && (
                <div id="err-name" className={styles.error}>
                  {errors.name}
                </div>
              )}
            </label>

            <label className={styles.label}>
              Email
              <input
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                type="email"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "err-email" : undefined}
              />
              {errors.email && (
                <div id="err-email" className={styles.error}>
                  {errors.email}
                </div>
              )}
            </label>
          </div>

          <div className={styles.row}>
            <label className={styles.label}>
              Phone
              <input
                className={styles.input}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                inputMode="tel"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "err-phone" : undefined}
              />
              {errors.phone && (
                <div id="err-phone" className={styles.error}>
                  {errors.phone}
                </div>
              )}
            </label>

            <label className={styles.label}>
              Service
              <CustomDropdown
                options={["Hair Treatment", "Skin Treatment"]}
                value={specificService}
                onChange={(val) => {
                  setSpecificService(val);
                  setService(val === "Hair Treatment" ? "hair" : val === "Skin Treatment" ? "skin" : "");
                }}
                placeholder="Select a service"
                hasError={!!errors.specificService}
              />

              {errors.specificService && (
                <div id="err-specificService" className={styles.error}>
                  {errors.specificService}
                </div>
              )}
            </label>
          </div>

          <div className={styles.row}>
            <label className={styles.label}>
              Date
              <input
                className={styles.input}
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                aria-invalid={!!errors.date}
                aria-describedby={errors.date ? "err-date" : undefined}
                min={new Date().toISOString().split("T")[0]}
              />
              {errors.date && (
                <div id="err-date" className={styles.error}>
                  {errors.date}
                </div>
              )}
            </label>

            <label className={styles.label}>
              Time slot
              <CustomDropdown
                options={availableSlots}
                value={slot}
                onChange={(val) => setSlot(val)}
                placeholder="Choose a time"
                hasError={!!errors.slot}
              />
              {errors.slot && (
                <div id="err-slot" className={styles.error}>
                  {errors.slot}
                </div>
              )}
            </label>
          </div>

          <div className={styles.actions}>
            <button
              type="submit"
              className={styles.book}
              disabled={submitting}
            >
              {submitting ? "Booking..." : "Book an Appointment"}
            </button>

            <button
              type="button"
              className={styles.reset}
              onClick={resetForm}
            >
              Reset
            </button>
          </div>

          {/* live summary */}
          <div className={styles.summary}>
            <strong>Summary</strong>
            <div>
              <span>{name || "—"}</span> •{" "}
              <span>
                {service === "hair" ? "Hair" : "Skin"}
                {specificService ? ` — ${specificService}` : ""}
              </span>
            </div>
            <div>
              <span>{date || "—"}</span> • <span>{slot || "—"}</span>
            </div>
          </div>

          {submitError && (
            <div className={styles.errorMsg} role="status">
              {submitError}
            </div>
          )}
        </form>

        <div className={styles.left}>
          <div className={styles.heroWrap}>
            <img src={hero} alt="Clinic hero" className={styles.hero} />
          </div>

          <div className={styles.trust}>
            <h2 className={styles.heroTitle}>Book Your Appointment</h2>
            <p className={styles.heroLead}>
              Quick, secure booking — choose date & time, pick a service, and
              we’ll confirm.
            </p>
            <div className={styles.badge}>Trusted Clinic</div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Clock,
  Send,
  Sparkles,
} from "lucide-react";

import PageHero from "../components/PageHero";
import Button from "../components/Button";
import SocialIcon from "../components/SocialIcon";
import { clinic } from "../data/site";
import { services } from "../data/services";
import { submitForm } from "../lib/submitForm";
import useGtmPageview from "../hooks/useGtmPageview";
export default function Contact() {
  useGtmPageview("Contact");
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    treatment: "",
    message: "",
    _gotcha: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const update = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const setTreatment = (value) => {
    setForm((prev) => ({ ...prev, treatment: value }));
    if (errors.treatment) setErrors((prev) => ({ ...prev, treatment: undefined }));
  };

  const validateField = (key, values = form) => {
    switch (key) {
      case "name":
        if (!values.name.trim()) return "Please enter your name.";
        if (values.name.trim().length < 2) return "Name is too short.";
        return undefined;
      case "email":
        if (!values.email.trim()) return "Please enter your email.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
          return "Please enter a valid email.";
        return undefined;
      case "phone": {
        const digits = values.phone.replace(/\D/g, "");
        if (!values.phone.trim()) return "Please enter your phone number.";
        if (digits.length < 10 || digits.length > 13)
          return "Please enter a valid phone number.";
        return undefined;
      }
      case "message":
        if (!values.message.trim() || values.message.trim().length < 10)
          return "Tell us a little more (at least 10 characters).";
        return undefined;
      default:
        return undefined;
    }
  };

  const onBlur = (key) => () => {
    const error = validateField(key);
    setErrors((prev) => ({ ...prev, [key]: error }));
  };

  const validate = () => {
    const keys = ["name", "email", "phone", "message"];
    const next = {};
    keys.forEach((key) => {
      const error = validateField(key);
      if (error) next[key] = error;
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!validate()) return;
    setSubmitError("");
    setSubmitting(true);

    const selectedTreatment = services.find((s) => s.slug === form.treatment);

    try {
      await submitForm({
        name: form.name,
        email: form.email,
        phone: form.phone,
        treatment: selectedTreatment ? selectedTreatment.title : "",
        message: form.message,
        _gotcha: form._gotcha,
      });
      navigate("/thank-you", { state: { type: "contact" } });
    } catch (err) {
      setSubmitError(
        err.status === 429
          ? "Too many tries, please wait a few minutes."
          : "Something went wrong sending your message. Please try again."
      );
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            We'd love to{" "}
            <span className="bg-brand-gradient bg-clip-text text-transparent">
              hear from you
            </span>
          </>
        }
        description="Questions about a treatment, pricing, or your first visit? Send us a note — our team responds within one business day."
      />

      <section id="contact" className="section">
        <div className="container-px mx-auto max-w-7xl">
          {/* DETAILS BAND */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-ink-100"
            >
              <InfoLine icon={MapPin} label="Address" value={clinic.address} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-ink-100"
            >
              <InfoLine icon={Phone} label="Phone" value={clinic.phone} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-ink-100"
            >
              <InfoLine icon={Mail} label="Email" value={clinic.email} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-ink-100"
            >
              <InfoLine
                icon={Clock}
                label="Working hours"
                value={
                  <div className="space-y-2">
                    {clinic.hours.map((h) => (
                      <div key={h.day}>
                        <div className="whitespace-nowrap">{h.day}</div>
                        <div className="text-ink-500">{h.time}</div>
                      </div>
                    ))}
                  </div>
                }
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-6 grid overflow-hidden rounded-[2rem] shadow-card-lift ring-1 ring-ink-100 lg:grid-cols-12"
          >
            {/* INFO PANEL */}
            <div className="relative overflow-hidden bg-gradient-to-br from-brand-100 via-brand-100 to-brand-200 p-6 text-ink-900 sm:p-8 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(199,6,21,0.18)_1.5px,transparent_1.5px)] [background-size:18px_18px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/40 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-brand-300/30 blur-3xl"
              />
              <span
                aria-hidden="true"
                className="absolute right-6 top-6 flex h-12 w-12 animate-floaty items-center justify-center rounded-2xl bg-white text-brand-500 shadow-glow sm:right-8 sm:top-8"
              >
                <Sparkles className="h-5 w-5" />
              </span>

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700 ring-1 ring-black/5">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                  Get in touch
                </span>
                <h2 className="mt-4 max-w-[85%] text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                  Let's talk about your{" "}
                  <span className="bg-brand-gradient bg-clip-text text-transparent">
                    hair &amp; skin goals
                  </span>
                </h2>
                <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-ink-700">
                  Reach us directly, or send a message and our team will get
                  back to you within one business day.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-2.5">
                  <a
                    href={`tel:${clinic.phone.replace(/\s/g, "")}`}
                    className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/70 px-2 py-3.5 text-center ring-1 ring-black/5 backdrop-blur-sm transition-colors hover:bg-white"
                  >
                    <Phone className="h-4 w-4" />
                    <span className="text-[11px] font-semibold">Call</span>
                  </a>
                  <a
                    href="https://wa.me/917378656789"
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/70 px-2 py-3.5 text-center ring-1 ring-black/5 backdrop-blur-sm transition-colors hover:bg-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span className="text-[11px] font-semibold">
                      WhatsApp
                    </span>
                  </a>
                  <a
                    href={`mailto:${clinic.email}`}
                    className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/70 px-2 py-3.5 text-center ring-1 ring-black/5 backdrop-blur-sm transition-colors hover:bg-white"
                  >
                    <Mail className="h-4 w-4" />
                    <span className="text-[11px] font-semibold">Email</span>
                  </a>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-black/10 pt-6">
                  {clinic.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-ink-900 ring-1 ring-black/5 transition-colors hover:bg-brand-gradient hover:text-white"
                    >
                      <SocialIcon name={s.label} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* FORM */}
            <div className="bg-white p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight text-ink-900">
                    Send us a message
                  </h2>
                  <p className="mt-1 text-sm text-ink-500">
                    We typically reply within a few hours during clinic hours.
                  </p>
                </div>
                <span className="hidden h-10 w-10 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow sm:inline-flex">
                  <Send className="h-4 w-4" />
                </span>
              </div>

              <form
                noValidate
                onSubmit={onSubmit}
                className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                <Field
                  label="Full name"
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={update("name")}
                  onBlur={onBlur("name")}
                  error={errors.name}
                />
                <Field
                  label="Email"
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="jane@example.com"
                  value={form.email}
                  onChange={update("email")}
                  onBlur={onBlur("email")}
                  error={errors.email}
                />
                <Field
                  label="Phone"
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 9XXXXXXXXX"
                  value={form.phone}
                  onChange={update("phone")}
                  onBlur={onBlur("phone")}
                  error={errors.phone}
                />
                <TreatmentDropdown
                  value={form.treatment}
                  onChange={setTreatment}
                />
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="label-base mb-2 block"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={6}
                    placeholder="Tell us about your goals or the treatment you're curious about…"
                    value={form.message}
                    onChange={update("message")}
                    onBlur={onBlur("message")}
                    className="input-base resize-none"
                  />
                  {errors.message && <FieldError text={errors.message} />}
                </div>
                {/* Honeypot — bots fill it, humans don't see it */}
                <div
                  className="hidden"
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px" }}
                >
                  <label htmlFor="contact-gotcha">Leave this empty</label>
                  <input
                    id="contact-gotcha"
                    name="_gotcha"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form._gotcha}
                    onChange={update("_gotcha")}
                  />
                </div>


                {submitError && (
                  <div className="sm:col-span-2">
                    <FieldError text={submitError} />
                  </div>
                )}

                <div className="sm:col-span-2 flex items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-ink-400">
                    By sending this form, you agree to our privacy practices.
                  </p>
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={submitting}
                    aria-busy={submitting}
                    className={submitting ? "cursor-wait opacity-70" : ""}
                  >
                    {submitting ? "Sending…" : "Send Message"}
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>

          {/* MAP */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative mt-6 overflow-hidden rounded-3xl bg-white p-2 shadow-card ring-1 ring-ink-100"
          >
            <div className="relative aspect-[21/9] overflow-hidden rounded-2xl bg-ink-50 sm:aspect-[3/1]">
              <iframe
                title={`${clinic.shortName} ${clinic.city} — location map`}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.0!2d78.1674!3d11.2189!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDEzJzA4LjAiTiA3OMKwMTAnMDIuNiJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <div className="flex flex-col items-start justify-between gap-3 px-3 pb-2 pt-3 sm:flex-row sm:items-center">
              <div className="flex items-start gap-2.5 text-xs text-ink-600">
                <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <div className="leading-snug">
                  <div className="font-semibold text-ink-900">
                    {clinic.shortName} — {clinic.city}
                  </div>
                  <div className="text-ink-500">{clinic.address}</div>
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                  `${clinic.shortName} ${clinic.city}, ${clinic.address}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-none items-center gap-1 rounded-full bg-ink-50 px-3 py-1.5 text-xs font-semibold text-brand-700 ring-1 ring-ink-100 transition-colors hover:bg-brand-50 hover:ring-brand-100"
              >
                Get directions
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

function Field({ label, id, error, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="label-base mb-2 block">
        {label}
      </label>
      <input id={id} {...props} className="input-base" />
      {error && <FieldError text={error} />}
    </div>
  );
}

function TreatmentDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onClickAway = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClickAway);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickAway);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const selected = services.find((s) => s.slug === value);

  return (
    <div ref={rootRef} className="relative">
      <label htmlFor="contact-treatment" className="label-base mb-2 block">
        Treatment you're interested in
      </label>
      <button
        type="button"
        id="contact-treatment"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="input-base flex w-full items-center justify-between gap-2 text-left"
      >
        <span className={selected ? "text-ink-800" : "text-ink-400"}>
          {selected ? selected.title : "Select a treatment"}
        </span>
        <ChevronDown
          className={`h-4 w-4 flex-none text-ink-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute z-20 mt-2 max-h-64 w-full overflow-auto rounded-2xl bg-white p-1.5 shadow-card ring-1 ring-ink-100"
        >
          <li>
            <button
              type="button"
              role="option"
              aria-selected={value === ""}
              onClick={() => {
                onChange("");
                setOpen(false);
              }}
              className={`block w-full rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                value === ""
                  ? "bg-brand-50 text-brand-700"
                  : "text-ink-500 hover:bg-ink-50"
              }`}
            >
              Not sure yet
            </button>
          </li>
          {services.map((s) => (
            <li key={s.slug}>
              <button
                type="button"
                role="option"
                aria-selected={value === s.slug}
                onClick={() => {
                  onChange(s.slug);
                  setOpen(false);
                }}
                className={`block w-full rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  value === s.slug
                    ? "bg-brand-50 text-brand-700"
                    : "text-ink-700 hover:bg-ink-50"
                }`}
              >
                {s.title}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FieldError({ text }) {
  return (
    <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-brand-700">
      <AlertCircle className="h-3 w-3" />
      {text}
    </p>
  );
}

function InfoLine({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-400">
          {label}
        </div>
        <div className="mt-1 break-words text-sm text-ink-700">{value}</div>
      </div>
    </div>
  );
}

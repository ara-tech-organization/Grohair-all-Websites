import { useState } from "react";
import { Link } from "react-router-dom";
import { FAQS, FAQ_CATEGORIES, FAQ_CONTACT, FAQ_DISCLAIMER } from "./faqContent.js";
import "./Faq.css";

export default function Faq() {
  const [cat, setCat] = useState("All");
  const [openQ, setOpenQ] = useState(null);

  const visible = cat === "All" ? FAQS : FAQS.filter((f) => f.cat === cat);

  // Toggling a filter closes whatever was open so the list never jumps.
  const pickCat = (next) => {
    setCat(next);
    setOpenQ(null);
  };

  return (
    <div className="faq-page" id="faq">
      <div className="faq-hero">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <span className="faq-eyebrow">FAQ</span>
              <h1 className="faq-title">Questions, answered</h1>
              <p className="faq-sub">
                Everything patients usually ask us before their first visit — booking, treatments,
                timelines, costs and privacy.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container faq-body">
        <div className="faq-note">
          <i className="fa fa-info-circle"></i>
          <span>{FAQ_DISCLAIMER}</span>
        </div>

        <div className="faq-filters">
          {FAQ_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`faq-pill${c === cat ? " active" : ""}`}
              onClick={() => pickCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="faq-list">
              {visible.map((item, i) => {
                const isOpen = openQ === item.q;
                return (
                  <div key={item.q} className={`faq-item${isOpen ? " open" : ""}`}>
                    <button
                      type="button"
                      className="faq-q"
                      aria-expanded={isOpen}
                      onClick={() => setOpenQ(isOpen ? null : item.q)}
                    >
                      <span className="faq-index">{String(i + 1).padStart(2, "0")}</span>
                      <span className="faq-q-text">{item.q}</span>
                      <span className="faq-toggle" aria-hidden="true"></span>
                    </button>
                    <div className="faq-a-wrap">
                      <div className="faq-a">
                        <p>{item.a}</p>
                        {item.link && (
                          <Link className="faq-a-link" to={item.link.to}>
                            {item.link.label}
                            <i className="fa fa-angle-right ml-2"></i>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="faq-cta">
              <div className="faq-cta-main">
                <h3>Still have a question?</h3>
                <p>
                  Talk to our team — we will help you pick the right time slot and tell you what to
                  bring for your first consultation.
                </p>
                <div className="faq-cta-actions">
                  <a className="faq-btn faq-btn-solid" href={FAQ_CONTACT.phoneHref}>
                    <i className="fa fa-phone-alt mr-2"></i>Call the clinic
                  </a>
                  <a
                    className="faq-btn faq-btn-ghost"
                    href={FAQ_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="fa fa-comment-dots mr-2"></i>WhatsApp us
                  </a>
                </div>
              </div>

              <div className="faq-cta-info">
                <div className="faq-info-row">
                  <i className="fa fa-map-marker-alt"></i>
                  <span>{FAQ_CONTACT.address}</span>
                </div>
                <div className="faq-info-row">
                  <i className="fa fa-phone-alt"></i>
                  <a href={FAQ_CONTACT.phoneHref}>{FAQ_CONTACT.phone}</a>
                </div>
                <div className="faq-info-row">
                  <i className="fa fa-envelope"></i>
                  <a href={`mailto:${FAQ_CONTACT.email}`}>{FAQ_CONTACT.email}</a>
                </div>
                <div className="faq-info-row">
                  <i className="fa fa-clock"></i>
                  <span>
                    {FAQ_CONTACT.hours.map((h) => (
                      <span key={h} className="faq-hours-line">
                        {h}
                      </span>
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import clinicShot from "../../assets/img/opening.jpg";
import {
  APPROACH,
  CLINIC,
  DOCTORS,
  ETHICS,
  HOURS,
  INTRO,
  SERVICES,
  SERVICES_NOTE,
  TEAM_INTRO,
  TEAM_PILLARS,
  TECHNOLOGY,
} from "./aboutContent.js";
import "./About.css";

// Tracks which row of a split section is in view so the pinned left column can
// show progress dots against it.
function useActiveRow(count) {
  const [active, setActive] = useState(0);
  const rowsRef = useRef([]);

  useEffect(() => {
    const rows = rowsRef.current.filter(Boolean);
    if (!rows.length || !("IntersectionObserver" in window)) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const i = rows.indexOf(entry.target);
          if (i !== -1) setActive(i);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, [count]);

  return [active, rowsRef];
}

// The logo's skewed red tag — the motif every section label is built from.
function Slab({ children, className = "" }) {
  return (
    <span className={`ab-slab ${className}`}>
      <i>{children}</i>
    </span>
  );
}

// The pinned left column of every split section.
function StickyAside({ label, title, lead, count, active, footer }) {
  return (
    <aside className="ab-aside">
      <div className="ab-aside-inner">
        <Slab className="ab-slab-label">{label}</Slab>
        <h2>{title}</h2>
        {lead && <p className="ab-aside-lead">{lead}</p>}
        {count > 0 && (
          <div className="ab-progress" aria-hidden="true">
            {Array.from({ length: count }, (_, i) => (
              <span key={i} className={i === active ? "is-on" : ""} />
            ))}
            <b>
              {String(active + 1).padStart(2, "0")}
              <em>/{String(count).padStart(2, "0")}</em>
            </b>
          </div>
        )}
        {footer}
      </div>
    </aside>
  );
}

const HERO_META = ["Medically supervised", "Consultation first", "Tenkasi, Tamil Nadu"];

// "Advanced GroHair & GloSkin Clinic, Tenkasi" -> headline + the place name,
// which is set in the logo's slab.
function splitTitle(title) {
  const cut = title.lastIndexOf(",");
  if (cut === -1) return [title, ""];
  return [title.slice(0, cut), title.slice(cut + 1).trim()];
}

const pad = (n) => String(n).padStart(2, "0");

export default function AboutPage() {
  const [titleHead, titlePlace] = splitTitle(INTRO.title);

  const [approachActive, approachRows] = useActiveRow(APPROACH.length);

  return (
    <div className="about-page">
      {/* ============ HERO ============ */}
      <section className="ab-hero">
        <span className="ab-hero-wash" aria-hidden="true" />

        <div className="container">
          <div className="ab-hero-grid">
            <div className="ab-hero-main">
              <Slab className="ab-slab-label">{INTRO.eyebrow}</Slab>

              <h1 className="ab-display">
                {titleHead.split(" ").map((word, i) => (
                  <span className="ab-word" key={`${word}-${i}`}>
                    {word}
                  </span>
                ))}
                {titlePlace && (
                  <span className="ab-word ab-word-tag">
                    <Slab className="ab-slab-title">{titlePlace}</Slab>
                  </span>
                )}
              </h1>

              <p className="ab-hero-lead">{INTRO.lead}</p>
              <p className="ab-hero-sub">{INTRO.body}</p>

              <div className="ab-actions">
                <Link to="/#appointment" className="ab-btn ab-btn-solid">
                  <i>Book a consultation</i>
                </Link>
                <a href={CLINIC.phoneHref} className="ab-btn ab-btn-ghost">
                  <i>{CLINIC.phone}</i>
                </a>
              </div>

              <ul className="ab-meta">
                {HERO_META.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="ab-hero-visual">
              <span className="ab-hero-frame" aria-hidden="true" />
              <figure className="ab-hero-shot">
                {/* Above the fold and the page's largest paint — lazy would
                    delay it, so load it eagerly at high priority. */}
                <img
                  src={clinicShot}
                  alt="Inside Advanced GroHair &amp; GloSkin Clinic, Tenkasi"
                  loading="eager"
                  fetchPriority="high"
                />
              </figure>
              <div className="ab-hero-badge">
                <span className="ab-badge-num">7</span>
                <span className="ab-badge-text">
                  days a week
                  <strong>10 AM &ndash; 8 PM</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ APPROACH — pinned title, scrolling rows ============ */}
      <section className="ab-split">
        <div className="container">
          <div className="ab-split-grid">
            <StickyAside
              label="Our Approach to Care"
              title="Four things we hold to, every visit"
              lead="However you come to us, the sequence never changes — assess, explain, then treat."
              count={APPROACH.length}
              active={approachActive}
            />

            <div className="ab-track">
              {APPROACH.map((item, i) => (
                <article
                  className={`ab-step${i === approachActive ? " is-active" : ""}`}
                  key={item.title}
                  ref={(el) => {
                    approachRows.current[i] = el;
                  }}
                >
                  <span className="ab-step-num">{pad(i + 1)}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ TEAM — dark inset band, claim split into pillars ============ */}
      <section className="ab-team">
        <div className="container">
          <div className="ab-team-inner">
            <div className="ab-team-grid">
              <div className="ab-team-copy">
                <Slab className="ab-slab-label">Our Team</Slab>
                <h2>Care under qualified supervision</h2>
                <p className="ab-statement">{TEAM_INTRO}</p>
              </div>

              <ul className="ab-pillars">
                {TEAM_PILLARS.map((pillar, i) => (
                  <li key={pillar.title}>
                    <span className="ab-pillar-num">{pad(i + 1)}</span>
                    <div>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {DOCTORS.length > 0 && (
              <ul className="ab-people">
                {DOCTORS.map((doc) => (
                  <li key={doc.name}>
                    <h4>{doc.name}</h4>
                    <p className="ab-person-qual">{doc.qualification}</p>
                    <p className="ab-person-role">{doc.role}</p>
                    {doc.reg && <p className="ab-person-reg">{doc.reg}</p>}
                    {doc.bio && <p className="ab-person-bio">{doc.bio}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* ============ SERVICES — centred header, full-width card grid ============ */}
      <section className="ab-services">
        <div className="container">
          <div className="ab-head ab-head-center">
            <Slab className="ab-slab-label">Our Services</Slab>
            <h2>What we treat</h2>
            <p className="ab-services-lead">
              Hair and skin, assessed and managed under medical supervision.
            </p>
          </div>

          <div className="ab-service-grid">
            {SERVICES.map((service, i) => (
              <div className="ab-service-card" key={service}>
                <span className="ab-service-num">{pad(i + 1)}</span>
                <span className="ab-service-name">{service}</span>
              </div>
            ))}
          </div>

          <div className="ab-services-foot">
            <p className="ab-note">{SERVICES_NOTE}</p>
            <Link className="ab-aside-link" to="/treatments">
              See all treatments
            </Link>
          </div>
        </div>
      </section>

      {/* ============ ETHICS — centred header, checklist grid ============ */}
      <section className="ab-ethics">
        <div className="container">
          <div className="ab-head ab-head-center">
            <Slab className="ab-slab-label">Safety and Ethics</Slab>
            <h2>The promises we can keep</h2>
            <p className="ab-services-lead">Written plainly, so you can hold us to them.</p>
          </div>

          <div className="ab-ethics-grid">
            {ETHICS.map((item) => (
              <div className="ab-ethics-card" key={item}>
                <span className="ab-ethics-check" aria-hidden="true">
                  &#10003;
                </span>
                <p>
                  {item.includes("Privacy Policy") ? (
                    <>
                      {item.replace(" in line with our Privacy Policy.", " in line with our ")}
                      <Link to="/privacy-policy">Privacy Policy</Link>.
                    </>
                  ) : (
                    item
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TECHNOLOGY — centred pull statement ============ */}
      <section className="ab-tech">
        <div className="container">
          <span className="ab-tech-tag">
            <Slab className="ab-slab-label">Technology and Facilities</Slab>
          </span>
          <p className="ab-pull">{TECHNOLOGY}</p>
        </div>
      </section>

      {/* ============ VISIT — single centred card ============ */}
      <section className="ab-visit">
        <div className="container">
          <div className="ab-visit-grid">
            <div className="ab-visit-info">
              <Slab className="ab-slab-label">Visit Us</Slab>
              <h2>Come in for a consultation</h2>

              <dl className="ab-spec-plain">
                <div>
                  <dt>Address</dt>
                  <dd>{CLINIC.address}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a className="ab-link" href={CLINIC.phoneHref}>
                      {CLINIC.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a className="ab-link" href={`mailto:${CLINIC.email}`}>
                      {CLINIC.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="ab-panel">
              <h3>Clinic Hours</h3>
              {HOURS.map((row) => (
                <div className="ab-hrow" key={row.days}>
                  <span>{row.days}</span>
                  <b>{row.time}</b>
                </div>
              ))}
              <Link to="/#appointment" className="ab-btn ab-btn-solid ab-btn-block">
                <i>Book a consultation</i>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

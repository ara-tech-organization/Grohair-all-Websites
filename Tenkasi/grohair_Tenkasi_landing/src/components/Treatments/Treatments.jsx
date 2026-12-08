import { useState } from "react";
import { Link } from "react-router-dom";
import {
  TREATMENTS,
  TREATMENT_DISCLOSURE,
  TREATMENT_FILTERS,
  TREATMENT_INTRO,
} from "./treatmentsContent.js";
import "./Treatments.css";

// Drop a photo into src/assets/img/treatments/ named after the treatment and it
// shows up on that card automatically. The filename is slugified the same way
// the title is, so "Hair Transplant.png", "hair-transplant.jpg" and
// "Hair_Transplant.webp" all match the "Hair Transplant" card equally.
// Cards with no matching file render without an image.
const PHOTOS = import.meta.glob("../../assets/img/treatments/*.{png,jpg,jpeg,webp,avif}", {
  eager: true,
  import: "default",
});

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Strip the directory and the extension, then slugify what is left.
const slugOfFile = (path) => slugify(path.split("/").pop().replace(/\.[^.]+$/, ""));

const PHOTO_BY_SLUG = Object.fromEntries(
  Object.entries(PHOTOS).map(([path, src]) => [slugOfFile(path), src])
);

const photoFor = (title) => PHOTO_BY_SLUG[slugify(title)] || null;

export default function Treatments() {
  const [cat, setCat] = useState("All");

  const visible = cat === "All" ? TREATMENTS : TREATMENTS.filter((t) => t.cat === cat);

  return (
    <div className="trt-page" id="treatments">
      <div className="trt-hero">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <span className="trt-eyebrow">Treatments</span>
              <h1 className="trt-title">Our Treatments</h1>
              <p className="trt-intro">{TREATMENT_INTRO}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container trt-body">
        <div className="trt-filters">
          {TREATMENT_FILTERS.map((c) => (
            <button
              key={c}
              type="button"
              className={`trt-pill${c === cat ? " active" : ""}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="trt-grid">
          {visible.map((item) => {
            const photo = photoFor(item.title);
            return (
            <article className="trt-card" key={item.title}>
              {/* Photo when one exists, otherwise a tinted panel carrying the
                  same icon so every card keeps the identical silhouette. */}
              <div className={`trt-media${photo ? "" : " is-blank"}`}>
                {photo ? (
                  <img src={photo} alt={item.title} loading="lazy" />
                ) : (
                  <i className={`fa ${item.icon} trt-media-icon`} aria-hidden="true"></i>
                )}
                <span className="trt-scrim" aria-hidden="true"></span>
                <span className="trt-tag">{item.cat}</span>
              </div>

              <span className="trt-icon">
                <i className={`fa ${item.icon}`}></i>
              </span>

              <h2 className="trt-card-title">{item.title}</h2>

              <p className="trt-card-body">{item.body}</p>

              {/* Mandatory on every card — see TREATMENT_DISCLOSURE. */}
              <p className="trt-disclosure">
                <i className="fa fa-info-circle"></i>
                <span>{TREATMENT_DISCLOSURE}</span>
              </p>
            </article>
            );
          })}
        </div>

        <div className="trt-cta">
          <div className="trt-cta-text">
            <h3>Not sure which treatment is right for you?</h3>
            <p>
              Start with a consultation. Our doctor will assess your condition and tell you honestly
              what is — and is not — needed.
            </p>
          </div>
          <div className="trt-cta-actions">
            <Link className="trt-btn trt-btn-solid" to="/#appointment">
              Book a consultation
            </Link>
            <a className="trt-btn trt-btn-ghost" href="tel:+918110956789">
              <i className="fa fa-phone-alt mr-2"></i>(+91) 81109 56789
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

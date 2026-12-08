import { useState } from "react";
import {
  Sparkles,
  Droplets,
  Zap,
  Eye,
  Layers,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { useIntersect } from "../hooks/useIntersect";

import Skin1 from "../assets/skin1.jpeg";
import Skin2 from "../assets/skin2.jpeg";
import Skin3 from "../assets/skin3.jpeg";
import Skin4 from "../assets/skin4.jpeg";
import Skin5 from "../assets/skin5.jpeg";

import "./Treatments.css";

const TABS = ["Glow & Rejuvenation", "Laser & Brows"];

const TREATMENTS = {
  "Glow & Rejuvenation": [
    {
      Icon: Sparkles,
      title: "Skin Brightening Treatment",
      desc: "Targets uneven skin tone and pigmentation using safe serums and light-based technologies for visibly brighter, radiant skin.",
      highlight: "Even Tone · Radiant Glow",
      sessions: "4–6 Sessions",
      color: "#7C3AED",
      image: Skin2,
    },
    {
      Icon: Droplets,
      title: "HydraFacial",
      desc: "A multi-step facial that cleanses, exfoliates, and deeply hydrates the skin. Ideal for improving texture, tone, and overall clarity.",
      highlight: "Deep Cleanse · Instant Glow",
      sessions: "1–3 Sessions",
      color: "#0891B2",
      image: Skin4,
    },
    {
      Icon: Zap,
      title: "Q-Switch Laser",
      desc: "Advanced laser treatment that targets deep pigmentation, melasma, and stubborn dark spots. Safe for all skin types with minimal downtime.",
      highlight: "Pigmentation · Melasma · Dark Spots",
      sessions: "4–6 Sessions",
      color: "#D97706",
      image: Skin3,
    },
  ],
  "Laser & Brows": [
    {
      Icon: Layers,
      title: "Laser Hair Removal",
      desc: "A permanent hair reduction solution using FDA-approved laser technology. Safe for all body areas and suitable for both men and women.",
      highlight: "Painless · Permanent Reduction",
      sessions: "6–8 Sessions",
      color: "#C81C2E",
      image: Skin5,
    },
    {
      Icon: Eye,
      title: "Microblading",
      desc: "A semi-permanent eyebrow enhancement technique that creates natural-looking brows through precise pigment strokes.",
      highlight: "Natural Brows · Semi-Permanent",
      sessions: "Single Procedure",
      color: "#7C3AED",
      image: Skin1,
    },
  ],
};

function TreatmentCard({ item, index, onBookClick }) {
  const { Icon, title, desc, highlight, sessions, color, image } = item;
  return (
    <div
      className="treatment-card reveal"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      {/* Image / placeholder */}
      <div className="treatment-img-wrap">
        {image ? (
          <img src={image} alt={title} />
        ) : (
          <div
            className="treatment-img-placeholder"
            style={{
              background: `linear-gradient(135deg, ${color}dd, ${color}88)`,
            }}
          >
            <Icon size={52} color="rgba(255,255,255,0.7)" />
          </div>
        )}
        <span className="treatment-sessions-overlay">{sessions}</span>
      </div>

      {/* Body */}
      <div className="treatment-body">
        <div
          className="treatment-highlight"
          style={{ background: `${color}12`, color }}
        >
          <span className="treatment-highlight-dot" />
          {highlight}
        </div>

        <h3 className="treatment-title">{title}</h3>
        <p className="treatment-desc">{desc}</p>

        <button className="treatment-cta" onClick={onBookClick}>
          Book Free Consultation <ChevronRight size={13} />
        </button>
      </div>
    </div>
  );
}

export default function Treatments({ onBookClick }) {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const sectionRef = useIntersect();
  const cards = TREATMENTS[activeTab];
  const gridClass = `treatments-grid ${cards.length === 2 ? "treatments-grid-2" : cards.length === 3 ? "treatments-grid-3" : "treatments-grid-4"}`;

  return (
    <section id="treatments" ref={sectionRef} className="treatments-section">
      <div className="treatments-inner">
        {/* Header */}
        <div className="treatments-header reveal">
          <div className="treatments-badge">Our Treatments</div>
          <h2 className="treatments-title">
            Our Skin Treatments <span>in Kanchipuram</span>
          </h2>
          <p className="treatments-subtitle">
            From non-surgical regrowth to advanced transplants — every treatment
            is tailored to your specific skin concern.
          </p>
        </div>

        {/* Tabs */}
        <div className="treatments-tabs reveal">
          <div className="treatments-tab-track">
            {TABS.map((tab) => (
              <button
                key={tab}
                className={`treatments-tab-btn${activeTab === tab ? " active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === "Glow & Rejuvenation" ? (
                  <Sparkles size={14} />
                ) : (
                  <Zap size={14} />
                )}
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div key={activeTab} className={gridClass}>
          {cards.map((item, i) => (
            <TreatmentCard
              key={item.title}
              item={item}
              index={i}
              onBookClick={onBookClick}
            />
          ))}
        </div>

        {/* Footer CTA */}
        <div className="treatments-footer reveal">
          <p className="treatments-footer-note">
            Not sure which treatment suits you? Our specialist will guide you —
            free of charge.
          </p>
          <button className="treatments-footer-btn" onClick={onBookClick}>
            Get My Free Consultation <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

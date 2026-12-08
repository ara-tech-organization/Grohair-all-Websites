import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const SITE_URL = "https://form.adgrohairgloskintenkasi.in";

// One entry per route. Layout applies these on every navigation, so the title,
// description and canonical always match the URL the visitor is actually on.
export const PAGE_META = {
  "/": {
    title: "Book an Appointment - Best Hair & Skin Clinic in Tenkasi",
    description:
      "Schedule your appointment with GroHair & GloSkin for expert hair and skin care treatments, including PRP therapy, hair transplant, and acne treatment in Tenkasi.",
  },
  "/about-us": {
    title: "About Us | Hair & Skin Clinic in Tenkasi | Advanced Grohair & GloSkin",
    description:
      "Advanced Grohair & GloSkin Clinic, Tenkasi offers medically supervised hair and skin treatments with consultation-first, evidence-based, patient-focused care.",
  },
  "/treatments": {
    title: "Hair & Skin Treatments in Tenkasi | Advanced Grohair & GloSkin Clinic",
    description:
      "Explore our medically supervised hair and skin treatments in Tenkasi, including PRP therapy, hair transplant, acne care and pigmentation treatment.",
  },
  "/faq": {
    title: "Frequently Asked Questions | Advanced Grohair & GloSkin Clinic, Tenkasi",
    description:
      "Answers to common questions about consultations, treatment timelines, pricing, appointments and aftercare at Advanced Grohair & GloSkin Clinic, Tenkasi.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Advanced Grohair & GloSkin Clinic, Tenkasi",
    description:
      "Read how Advanced Grohair & GloSkin Clinic, Tenkasi collects, uses, and protects your personal information, including cookies, analytics, and ad tracking details.",
  },
  "/medical-disclaimer": {
    title: "Medical Disclaimer | Advanced Grohair & GloSkin Clinic, Tenkasi",
    description:
      "Important medical disclaimer: website content is for education only, not medical advice. Treatment suitability requires consultation. Individual results may vary.",
  },
  "/results-may-vary": {
    title: "Results May Vary Disclaimer | Advanced Grohair & GloSkin Clinic",
    description:
      "Treatment outcomes differ for every patient based on age, health, genetics, and adherence to medical advice. No specific results are guaranteed.",
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions | Advanced Grohair & GloSkin Clinic, Tenkasi",
    description:
      "Terms of use for our website, including appointment booking, consultation requirements, pricing, cancellations, and governing law under Indian jurisdiction.",
  },
  "/refund-policy": {
    title: "Refund Policy | Advanced Grohair & GloSkin Clinic, Tenkasi",
    description:
      "Our refund policy for consultation fees and treatment packages, including eligibility, cancellation terms, processing timelines, and how to raise a request.",
  },
  "/thankyou": {
    title: "Thank You | Advanced Grohair & GloSkin Clinic, Tenkasi",
    description: "Your appointment request has been received. Our team will call you shortly to confirm.",
  },
};

// Creates the tag on first use, then reuses it on later navigations.
function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setMeta(name, content) {
  setTag(`meta[name="${name}"]`, () => {
    const el = document.createElement("meta");
    el.setAttribute("name", name);
    return el;
  }, "content", content);
}

function setProperty(property, content) {
  setTag(`meta[property="${property}"]`, () => {
    const el = document.createElement("meta");
    el.setAttribute("property", property);
    return el;
  }, "content", content);
}

// Keeps the document head in sync with the current route. Unknown paths fall
// back to the home page meta, matching the catch-all route in App.jsx.
export function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
    const meta = PAGE_META[path] || PAGE_META["/"];
    const canonical = `${SITE_URL}${PAGE_META[path] ? path : "/"}`;

    document.title = meta.title;
    setMeta("description", meta.description);

    setTag('link[rel="canonical"]', () => {
      const el = document.createElement("link");
      el.setAttribute("rel", "canonical");
      return el;
    }, "href", canonical);

    setProperty("og:title", meta.title);
    setProperty("og:description", meta.description);
    setProperty("og:url", canonical);
    setProperty("og:type", "website");
  }, [pathname]);
}

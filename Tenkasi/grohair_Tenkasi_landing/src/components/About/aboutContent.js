// All About-page copy lives here so it can be edited without touching markup.
import { CLINIC } from "../Legal/legalContent.js";

export { CLINIC };

export const INTRO = {
  eyebrow: "About Us",
  title: "Advanced GroHair & GloSkin Clinic, Tenkasi",
  lead: "Advanced GroHair & GloSkin Clinic is a hair and skin care clinic in Tenkasi, Tamil Nadu, offering medically supervised treatments for hair loss, scalp conditions, and a range of skin concerns.",
  body: "Our goal is simple: to help you understand your condition clearly and to offer treatment options that are appropriate, safe, and honestly explained.",
};

export const APPROACH = [
  {
    title: "Consultation comes first",
    text: "Every patient journey at our clinic begins with a consultation and clinical assessment. We examine your condition, understand your medical history, and only then discuss which treatments may be suitable for you. If a treatment is not right for you, we will tell you so.",
  },
  {
    title: "Evidence-based treatments",
    text: "Our treatment protocols are based on established medical and dermatological practice. We explain what each treatment involves, what it can realistically achieve, and what its limitations and possible side effects are.",
  },
  {
    title: "Personalised treatment plans",
    text: "No two patients are the same. Your treatment plan is designed around your specific condition, its severity, your health profile, and your goals — not around a fixed package.",
  },
  {
    title: "Transparent communication",
    text: "We believe informed patients make better decisions. We discuss expected timelines, number of sessions, costs, and aftercare openly before you commit to anything.",
  },
];

// The three claims the team statement actually makes, split out so the section
// has structure. Wording restates TEAM_INTRO — no new credentials are implied.
export const TEAM_PILLARS = [
  {
    title: "Qualified medical professionals",
    text: "Every treatment is performed by, or under the supervision of, qualified medical professionals.",
  },
  {
    title: "Hair and skin experience",
    text: "Experience across hair restoration and dermatological care.",
  },
  {
    title: "Trained clinical staff",
    text: "Supported throughout by trained clinical support staff.",
  },
];

export const TEAM_INTRO =
  "Our treatments are performed by, or under the supervision of, qualified medical professionals with experience in hair restoration and dermatological care, supported by trained clinical staff.";

// Add each doctor here once the real name, qualification, role and medical
// council registration number are confirmed. The roster stays hidden while
// this list is empty — placeholder credentials must never go live.
// Example:
// { name: "Dr. A. Kumar", qualification: "MBBS, MD (Dermatology)",
//   role: "Consultant Dermatologist", reg: "TNMC Reg. No. 00000",
//   bio: "One or two lines of profile." },
export const DOCTORS = [];

export const SERVICES = [
  "Hair loss consultation and management",
  "GFC (Growth Factor Concentrate) therapy",
  "Hair transplant procedures",
  "Scalp treatments",
  "Skin care consultations",
  "Acne treatment",
  "Pigmentation treatment",
  "Laser-based treatments",
  "Other dermatology and aesthetic services",
];

export const SERVICES_NOTE =
  "Treatment suitability is determined only after medical consultation. Individual results may vary.";

export const ETHICS = [
  "We follow hygiene and sterilisation protocols appropriate to each procedure.",
  "We obtain informed consent before treatments, after explaining risks and benefits.",
  "We do not promise guaranteed results, and we encourage patients to ask questions at every stage.",
  "Patient information is handled confidentially in line with our Privacy Policy.",
];

export const TECHNOLOGY =
  "Our clinic uses modern, well-maintained equipment for diagnosis and treatment, operated by trained personnel. Equipment and techniques are selected based on clinical suitability for each patient.";

export const HOURS = [
  { days: "Monday - Saturday", time: "10.00 AM - 8.00 PM" },
  { days: "Sunday", time: "10.00 AM - 8.00 PM" },
];

# Master Prompt — Advanced GloSkin Tiruppur Landing Page

Use this as the reusable brief for regenerating, extending, or briefing another
builder/AI on this page. It reflects what was actually implemented.

## Objective

Build **one** dedicated, conversion-focused skin landing page for the Tiruppur
branch of Advanced GroHair & GloSkin — serving "skin doctor," "skin clinic,"
"skin specialist," "skin treatment" and "skin consultation" intent on a single
well-structured page (no near-duplicate pages per keyword).

Primary goal: convert visitors into booked consultations via call, WhatsApp or
a short form. Secondary goal: present specialists, treatments and clinic
clearly enough to decide within a minute.

## Tech stack

- Vite + React 19
- Tailwind CSS v4 (`@tailwindcss/vite`, tokens via `@theme` in `src/index.css`)
- `lucide-react` for all icons — **no emojis anywhere**
- `framer-motion` for scroll-reveal and hover/tap micro-animations
- Poppins (Google Fonts, weights 300–800) as the sole UI typeface

## Design system

- **Palette:** white/paper base (`--color-paper`), near-black ink text
  (`--color-ink`), a red brand ramp `--color-brand-50…900` (≈ `#D42536` at
  600) sampled from the clinic's real logo. Background stays predominantly
  white; red is reserved for accents, primary CTAs and one dark (`ink`) and
  one full-red (`brand-600`) section for contrast.
- **Type:** Poppins throughout, bold geometric headings, 15–16px body.
- **Icons:** lucide-react only. Note: lucide dropped brand/social icons
  (Instagram, Facebook, etc.) — use neutral equivalents (`AtSign`, `Users`,
  `ExternalLink`) rather than fake logo marks.
- **Motion:** `whileInView` fade/slide-up on section content (once, with a
  negative viewport margin so it fires before fully in view); `whileHover`
  lift (`y: -4/-6`) + shadow on cards; spring-based button hover/tap;
  image `scale-110` on card hover; a subtle floating badge (`animate-float-slow`)
  and a pulsing WhatsApp dot on the sticky mobile bar.
- **Buttons:** one `Button` component with variants — `primary` (filled red),
  `secondary` (filled ink), `outline` (red border on white), `ghost` (text),
  plus `onBrandSolid`/`onBrandOutline` for use on red or dark section
  backgrounds (never reuse the white-bg `outline` variant on a colored
  section — its background isn't transparent).
- **Header:** two-tier — a slim dark utility bar (address · hours · email,
  desktop only) over a white row (logo left, Call/WhatsApp/Book right).
- **Footer:** white, 4-column (`brand | on this page | more from us |
  contact`), red top border, bottom legal bar.

## Content sources (real, not invented)

All business facts were pulled from the clinic's own live site
(`adgrohairgloskintiruppur.com`) — its Vite bundle exposes a config object
with contact details, and its `/assets/*.webp` paths are genuine treatment
photography, which this page downloads into `src/assets/skin/` and imports
locally (never hotlinked).

- **Phone / WhatsApp:** +91 96260 56789 · **Email:** tiruppur@adgrohair.com
- **Address:** 1st Floor, 172/2, Marudhachalapuram Main Road, near 60 Feet
  Road, near Bishop Ubagaraswamy Higher Secondary School, M G R Nagar,
  Weavers Colony, Tiruppur, Tamil Nadu 641602
- **Hours:** Mon–Sat 10 AM–8 PM, Sunday by appointment
- **Socials:** Instagram `@adgloskinclinictirupur`, Facebook page (skin)
- **Stats:** 283+ happy clients · 25+ specialists · 30+ technologies · 99%
  satisfaction (site-wide figures, reused for the skin brand)
- **Treatments:** curated from the real service list — HydraFacial, Cosmelan
  Peel, Chemical & Skin Peels, Dermal Fillers, Face PRP, Glutathione IV,
  Laser Hair Reduction, Q-Switched Laser, Wart Removal in the main grid;
  Mesotherapy, Regen Pro 9, RF Facials, OLT, Microblading, Lip
  Micropigmentation, Eyelash Extensions as a secondary chip list.
- **Testimonials:** two genuine, skin-relevant quotes reused verbatim
  (Sneha Raji, Meera Laxmi) from the live site's testimonial set.

## Hard rules (carried over from the requirements brief)

- **No named doctor was published on the source site** — do not invent one.
  The specialist section speaks honestly about "certified dermatologists and
  cosmetic specialists" and states that the named specialist and credentials
  are confirmed at booking. Swap in real name/qualifications/registration
  the moment the clinic supplies them (`DOC-01…08` in the original brief).
- **No invented numbers.** Consultation fee and exact session counts are
  phrased as "confirmed at consultation" rather than guessed. The ~20–30 min
  duration is a stated estimate, flagged as approximate.
- **No prohibited claims:** no "best/No.1/guaranteed/permanent cure" language
  anywhere in copy.
- **Booking form (`#book`):** exactly 4 fields (Name, Mobile, Skin concern,
  Preferred date/time), Indian-mobile regex validation, loading state, and
  — since no CRM/email API was provided — submission opens a pre-filled
  WhatsApp deep link to the clinic's real number (with a `mailto:` fallback)
  so leads actually deliver. **Replace with a real form backend before
  relying on this at scale.**
- **GTM container ID is a placeholder** (`GTM-XXXXXXX` in `index.html`) —
  IT must swap in the real container before go-live.
- Structured data: `MedicalClinic` + `FAQPage` JSON-LD in `index.html`,
  kept in sync with the on-page FAQ content in `src/data/clinic.js`.

## Page structure

Header → Hero (H1/locality/trust strip/3 CTAs) → Skin Specialists →
Skin Clinic (facilities/gallery/what to expect) → Skin Treatments (grid +
"also available" chips) → Why Choose Us (stats + credibility, dark section)
→ Patient Reviews → Skin Consultation (process + booking form, sticky on
desktop) → Location (map/address/hours) → FAQ → Final CTA (red band) →
Footer → sticky mobile CTA bar (Call · WhatsApp · Book, mobile only).

## Content/data files

- `src/data/clinic.js` — all business facts, treatments, testimonials, FAQs
- `src/data/images.js` — eager-globs every `src/assets/skin/*.webp`
- `src/components/*` — one component per section, `ui/Button.jsx` and
  `ui/SectionHeading.jsx` shared

## Still needs the clinic before go-live

1. Named specialist(s): full name, qualifications, registration number, photo
2. Confirmed consultation fee and typical session duration
3. Real GTM container ID
4. A real form backend/CRM if WhatsApp-only lead capture isn't sufficient
5. Privacy Policy / Terms links currently point to the parent site's real
   `/privacy` page — confirm this is acceptable for the skin sub-brand

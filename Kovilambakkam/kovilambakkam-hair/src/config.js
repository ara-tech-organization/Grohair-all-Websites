/**
 * SINGLE PLACE TO EDIT BUSINESS DETAILS AND THE FORM API.
 * Empty values are hidden in the UI rather than invented.
 */
export const CLINIC = {
  name: 'Advanced GroHair & GloSkin',
  shortName: 'AdGro Hair & GloSkin',
  area: 'Kovilambakkam, Chennai',
  address: 'Medavakkam Main Rd, Kovilambakkam, Chennai', // from reference page metadata; confirm full address / PIN
  phone: '+917599256789',
  phoneDisplay: '+91 75992 56789',
  email: 'adgrohair.kovilambakkam@gmail.com',
  mapUrl: '',       // TODO Google Maps link (hidden while empty)
  privacyUrl: '',   // TODO existing privacy policy URL (hidden while empty)
  siteUrl: 'https://adgrohairkovilambakkam.com',
};

export const FORM = {
  apiUrl: 'https://kovilambakkam.discovertechnologies.co/api/v1/integrations/webhooks/website',
  format: 'json',
  thankYouPath: '', // e.g. '/thank-you'
  treatment: 'Hair',
  buildPayload: (v) => ({
    name: v.name,
    phone: v.phone,
    email: '',
    city: v.city,
    treatment: FORM.treatment,
    message: [v.concern, v.date && `Preferred date: ${v.date}`].filter(Boolean).join(' | '),
  }),
  // Existing GTM event name, if the old site pushes one.
  gtmEvent: 'lead_form_submitted',
  legacyApiUrl: 'https://adgrohairkovilambakkam.com/api/email.php',
  legacyFormat: 'json', // 'json' | 'form' | 'urlencoded' - match what email.php reads
  // Matches the leads sheet columns: Name, Email, Phone, Date, Time, Treatment, Source (message text), Created At.
  buildLegacyPayload: (v) => {
    const na = (x) => (x && String(x).trim() ? String(x).trim() : 'N/A');
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    return {
      name: na(v.name),
      email: 'N/A',
      phone: na(v.phone),
      date: v.date || today,   // preferred date if chosen, else enquiry date
      time,                    // enquiry time, e.g. "12:59 AM"
      treatment: `${FORM.treatment} Treatment`,
      city: na(v.city),
      message: [`City: ${na(v.city)}`, v.concern, v.date && `Preferred date: ${v.date}`, 'Lead from Kovilambakkam hair landing page'].filter(Boolean).join(' | '),
      source: 'Website Landing Page',
    };
  },
};

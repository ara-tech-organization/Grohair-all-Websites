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
  treatment: 'Skin',
  buildPayload: (v) => {
    const t = (x) => (x ? String(x).trim() : '');
    return {
      name: t(v.name),
      phone: t(v.phone),
      city: t(v.city),
      treatment: t(v.concern) || FORM.treatment,
      message: t(v.date) ? `Preferred appointment date: ${t(v.date)}` : '',
    };
  },
  legacy: {
    apiUrl: 'https://adgrohairkovilambakkam.com/api/email.php',
    format: 'json',
    // Matches the endpoint's $sheetPayload. Fields the form does not collect are sent as 'N/A'.
    buildPayload: (v) => {
      const na = (x) => (x && String(x).trim() ? String(x).trim() : 'N/A');
      return {
        name: na(v.name),
        email: 'N/A',
        phone: na(v.phone),
        date: na(v.date),
        time: 'N/A',
        treatment: na(v.concern) !== 'N/A' ? v.concern.trim() : FORM.treatment,
        message: v.city && v.city.trim() ? `City: ${v.city.trim()}` : 'N/A',
        source: 'skin-landing-kovilambakkam',
      };
    },
  },
  // GTM event pushed to dataLayer after a successful submit.
  gtmEvent: 'lead_form_submitted',
};

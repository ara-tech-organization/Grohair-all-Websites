export const CLINIC = {
  name: "Advanced GroHair & GloSkin - Tenkasi",
  address:
    "1B Si, No.5/1A, Madurai - Tenkasi Main Rd, near by Ishana Honda, Sakthi Nagar, Tenkasi, Tamil Nadu 627811",
  phone: "(+91) 81109 56789",
  phoneHref: "tel:+918110956789",
  email: "tenkasi@adgrohair.com",
};

export const LEGAL_NAV = [
  { slug: "privacy-policy", label: "Privacy Policy" },
  { slug: "medical-disclaimer", label: "Medical Disclaimer" },
  { slug: "results-may-vary", label: "Results May Vary — Disclaimer" },
  { slug: "terms-and-conditions", label: "Terms & Conditions" },
  { slug: "refund-policy", label: "Refund Policy" },
];

const UPDATED = "21 July 2026";

export const LEGAL_PAGES = {
  "privacy-policy": {
    title: "Privacy Policy",
    updated: UPDATED,
    intro: `${CLINIC.name} ("we", "our", "the Clinic") respects your privacy. This Privacy Policy explains what information we collect through this website, how we use it, and the choices you have. By using this website, you agree to the practices described below.`,
    sections: [
      {
        h: "Information We Collect",
        p: ["We may collect the following information when you use this website:"],
        ul: [
          "Contact details you submit voluntarily, such as your name, phone number, email address, city, and preferred appointment time.",
          "Enquiry details, such as the service you are interested in (for example, hair or skin consultation).",
          "Technical information collected automatically, such as your IP address, browser type, device type, pages visited, and time spent on the website.",
        ],
        note: "We do not ask you to submit detailed medical records through this website. Please share medical history only during your consultation at the clinic.",
      },
      {
        h: "Lead Forms",
        p: ["When you fill out an enquiry or appointment form on this website:"],
        ul: [
          "The information is used only to contact you about your enquiry, confirm appointments, and share relevant information about our services.",
          "Our team may contact you by phone call, SMS, WhatsApp, or email using the details you provide.",
          "Submitting a form does not create a doctor–patient relationship. That relationship begins only after an in-person or authorised consultation.",
        ],
      },
      {
        h: "Cookies",
        p: ["This website uses cookies and similar technologies to:"],
        ul: [
          "Keep the website working properly.",
          "Understand how visitors use the website.",
          "Measure the performance of our advertising.",
        ],
        pAfter: [
          "You can control or delete cookies through your browser settings. Disabling cookies may affect some website features.",
        ],
      },
      {
        h: "Analytics",
        p: [
          "We use analytics tools (such as Google Analytics) to understand website traffic and improve user experience. These tools collect aggregated, non-identifying information such as page views, session duration, and approximate location (city level). We do not use analytics data to personally identify you.",
        ],
      },
      {
        h: "Google Ads and Meta Pixel Tracking",
        p: ["We use advertising and measurement tools, including:"],
        ul: [
          "Google Ads conversion tracking and remarketing tags",
          "Meta (Facebook) Pixel",
        ],
        pAfter: [
          "These tools help us measure whether our advertisements are useful and may show you relevant ads on other platforms. They may use cookies or similar identifiers. You can manage ad preferences here:",
        ],
        ulAfter: [
          { label: "Google Ads Settings", href: "https://adssettings.google.com" },
          {
            label:
              "Meta Ad Preferences — available within your Facebook/Instagram account settings",
          },
        ],
      },
      {
        h: "How We Use Your Data",
        p: ["We use the information we collect to:"],
        ul: [
          "Respond to your enquiries and schedule appointments.",
          "Send appointment confirmations, reminders, and follow-up communication.",
          "Improve our website, services, and patient experience.",
          "Measure and improve our marketing campaigns.",
          "Comply with applicable legal and regulatory requirements in India.",
        ],
      },
      {
        h: "Data Sharing",
        p: [
          "We do not sell your personal information. We may share limited information only with:",
        ],
        ul: [
          "Service providers who help us operate this website, manage enquiries (for example, CRM software), or run advertising campaigns, under confidentiality obligations.",
          "Legal authorities, if required by law, court order, or government direction.",
        ],
        pAfter: [
          "Our clinical team accesses your contact details only for legitimate patient-care and appointment purposes.",
        ],
      },
      {
        h: "Data Protection",
        p: [
          "We take reasonable technical and organisational measures to protect your information, including secure form submission, restricted access to enquiry data, and periodic review of our systems. However, no method of internet transmission is completely secure, and we cannot guarantee absolute security.",
        ],
      },
      {
        h: "Your Rights",
        p: [
          "Subject to applicable Indian law, including the Digital Personal Data Protection Act, 2023, you may:",
        ],
        ul: [
          "Request access to the personal information we hold about you.",
          "Request correction of inaccurate information.",
          "Request deletion of your information, where legally permissible.",
          "Withdraw consent for marketing communication at any time.",
        ],
        pAfter: ["To exercise these rights, contact us using the details below."],
      },
      {
        h: "Third-Party Services and Links",
        p: [
          "This website may contain links to third-party websites or use third-party tools (such as maps, payment gateways, or social media platforms). We are not responsible for the privacy practices of those third parties. Please review their privacy policies separately.",
        ],
      },
      {
        h: "Children's Privacy",
        p: [
          "This website is intended for use by adults. We do not knowingly collect information from children. Consultations for minors must be arranged by a parent or legal guardian.",
        ],
      },
      {
        h: "Changes to This Policy",
        p: [
          "We may update this Privacy Policy from time to time. The revised version will be posted on this page with an updated date.",
        ],
      },
    ],
  },

  "medical-disclaimer": {
    title: "Medical Disclaimer",
    updated: UPDATED,
    intro: `Please read this disclaimer carefully before using this website or booking any service with ${CLINIC.name}.`,
    sections: [
      {
        h: "Educational Purpose Only",
        p: [
          "The content on this website — including text, images, videos, and FAQs — is provided for general information and educational purposes only. It describes the types of services available at our clinic and general information about hair and skin conditions.",
        ],
      },
      {
        h: "Not Medical Advice",
        p: [
          "Nothing on this website is a substitute for professional medical advice, diagnosis, or treatment. Do not use the information on this website to self-diagnose or self-treat any condition. Always seek the advice of a qualified medical professional regarding any health concern.",
        ],
      },
      {
        h: "Consultation Required",
        ul: [
          "Every treatment offered at our clinic requires a prior medical consultation and clinical assessment.",
          "Treatment suitability depends on your individual condition, medical history, ongoing medications, allergies, and examination findings.",
          "Our doctors will recommend a treatment only if it is medically appropriate for you. Not every treatment is suitable for every patient.",
        ],
      },
      {
        h: "Individual Results May Vary",
        p: [
          "Treatment outcomes differ from person to person. Results depend on factors such as the underlying condition, age, health status, lifestyle, and adherence to the treatment plan. We do not guarantee any specific outcome for any treatment.",
        ],
      },
      {
        h: "Risks and Benefits",
        p: [
          "Like all medical and aesthetic procedures, the treatments we offer carry potential risks, side effects, and limitations along with potential benefits. These will be explained to you in detail during your consultation, before you decide to proceed. You are encouraged to ask questions and take time to make an informed decision.",
        ],
      },
      {
        h: "Images and Illustrations",
        p: [
          "Images used on this website are for illustrative purposes only, unless clearly stated otherwise. They do not represent a promise or prediction of the results you may experience.",
        ],
      },
      {
        h: "Medical Emergencies",
        p: [
          "This website is not intended for medical emergencies. If you are experiencing a medical emergency, call your local emergency number or visit the nearest hospital emergency department immediately.",
        ],
        note: "Do not rely on website forms or email for urgent medical needs.",
      },
      {
        h: "Limitation of Liability",
        p: [
          `To the maximum extent permitted by law, ${CLINIC.name} shall not be liable for any loss or damage arising from your use of, or reliance on, the information published on this website. Your use of this website is at your own discretion and risk.`,
        ],
      },
      {
        h: "Questions About This Disclaimer",
        p: [
          `For any questions about this disclaimer, contact us at ${CLINIC.email} or ${CLINIC.phone}.`,
        ],
      },
    ],
  },

  "results-may-vary": {
    title: "Results May Vary — Disclaimer",
    updated: UPDATED,
    intro:
      "Every patient is unique. The outcome of any hair, skin, or aesthetic treatment depends on several individual factors.",
    sections: [
      {
        h: "Individual Results May Vary",
        p: ["The outcome of a treatment depends on factors including:"],
        ul: [
          "Age and overall health",
          "Medical history and existing conditions",
          "Lifestyle, nutrition, and stress levels",
          "Genetic factors",
          "The stage and severity of the condition",
          "The treatment plan recommended by the doctor",
          "Adherence to medical advice, medication, and follow-up schedules",
        ],
        pAfter: [
          `Because of these factors, results seen by one patient cannot be treated as a promise of identical results for another patient. ${CLINIC.name} does not guarantee any specific result from any treatment. Your doctor will discuss realistic expectations with you during your consultation.`,
        ],
      },
      {
        h: "Scope of This Disclaimer",
        p: [
          "This disclaimer applies to all pages, images, and testimonials (if any) on this website.",
        ],
      },
    ],
  },

  "terms-and-conditions": {
    title: "Terms & Conditions",
    updated: UPDATED,
    intro: `These Terms & Conditions ("Terms") govern your use of this website operated by ${CLINIC.name} ("we", "our", "the Clinic").`,
    sections: [
      {
        h: "Acceptance of Terms",
        p: [
          "By accessing or using this website, you confirm that you have read, understood, and agree to these Terms, along with our Privacy Policy and Medical Disclaimer. If you do not agree, please do not use this website.",
        ],
      },
      {
        h: "Website Usage",
        ul: [
          "This website is intended to provide information about our clinic and to help you request appointments.",
          "You agree to use this website only for lawful purposes and to provide accurate information in any form you submit.",
          "You must not misuse the website, attempt unauthorised access, or submit false, misleading, or abusive content.",
        ],
      },
      {
        h: "Appointment Booking",
        ul: [
          "Submitting an enquiry or appointment form is a request, not a confirmed booking. Our team will contact you to confirm the date and time.",
          "Appointment slots are subject to availability and may be rescheduled by the clinic in unavoidable circumstances, with prior intimation where possible.",
          "Please carry a valid ID and any relevant medical records to your appointment.",
        ],
      },
      {
        h: "Medical Consultation",
        ul: [
          "All treatments are provided only after a consultation and assessment by a qualified medical professional.",
          "The doctor's recommendation is based on your individual condition. The clinic reserves the right to decline a treatment if it is not medically suitable for you.",
          "Information on this website does not replace the consultation and is not medical advice.",
        ],
      },
      {
        h: "Pricing",
        ul: [
          "Prices for consultations and treatments will be communicated to you at the clinic or during your consultation.",
          "Pricing may vary based on the treatment plan, number of sessions, and individual requirements, and may be revised from time to time.",
          "Any prices, offers, or packages mentioned on the website (if any) are indicative and subject to confirmation at the clinic. Applicable taxes (GST) will be charged as per law.",
        ],
      },
      {
        h: "Intellectual Property",
        p: [
          `All content on this website — including text, logos, graphics, images, and layout — is the property of ${CLINIC.name} or its licensors. You may not copy, reproduce, or use this content for commercial purposes without our written permission.`,
        ],
      },
      {
        h: "Limitation of Liability",
        ul: [
          'The website and its content are provided on an "as is" basis without warranties of any kind.',
          "To the maximum extent permitted by law, the Clinic shall not be liable for any indirect, incidental, or consequential loss arising from the use of this website.",
          "Nothing in these Terms limits any liability that cannot be limited under applicable Indian law.",
        ],
      },
      {
        h: "Third-Party Links",
        p: [
          "This website may include links to third-party websites for your convenience. We do not control and are not responsible for the content, policies, or practices of third-party websites.",
        ],
      },
      {
        h: "Cancellation and Rescheduling",
        ul: [
          `If you wish to cancel or reschedule an appointment, please inform us at least 24 hours in advance by phone at ${CLINIC.phone}.`,
          "Cancellations and refunds for paid services are governed by our Refund Policy.",
        ],
      },
      {
        h: "Changes to These Terms",
        p: [
          "We may update these Terms from time to time. Continued use of the website after changes are posted constitutes acceptance of the revised Terms.",
        ],
      },
      {
        h: "Governing Law and Jurisdiction",
        p: [
          "These Terms are governed by the laws of India. Any disputes arising out of or relating to these Terms or the use of this website shall be subject to the exclusive jurisdiction of the courts at Tenkasi, Tamil Nadu, India.",
        ],
      },
    ],
  },

  "refund-policy": {
    title: "Refund Policy",
    updated: UPDATED,
    intro: `This Refund Policy applies to payments made to ${CLINIC.name} for consultations and treatment services.`,
    sections: [
      {
        h: "Consultation Fees",
        ul: [
          "Consultation fees are payable at the time of the consultation.",
          "Once a consultation has been completed, the consultation fee is non-refundable.",
          "If you cancel a pre-paid consultation at least 24 hours in advance, you may request a refund or a free rescheduling.",
        ],
      },
      {
        h: "Treatment Packages",
        ul: [
          "Treatment packages are recommended after a medical consultation and are customised to each patient.",
          "If you choose to discontinue a package midway, refunds (if any) will be calculated after deducting charges for sessions already availed, consumables used, and applicable administrative charges, as communicated at the time of purchase.",
          "Package validity periods, if any, will be informed at the time of purchase.",
        ],
      },
      {
        h: "Refund Eligibility",
        p: ["A refund request may be considered in situations such as:"],
        ul: [
          "The clinic cancels a paid appointment or session and rescheduling is not possible.",
          "A treatment cannot be started because the doctor determines during assessment that it is not medically suitable for you.",
          "Duplicate or erroneous payment.",
        ],
      },
      {
        h: "Cancellation by the Patient",
        ul: [
          "Requests to cancel a paid service must be made in writing (email or WhatsApp) or in person at the clinic.",
          "Cancellation requests made less than 24 hours before a scheduled session may attract a cancellation charge or forfeiture of that session, as informed at the time of booking.",
        ],
      },
      {
        h: "Refund Processing Time",
        ul: [
          "Approved refunds will be processed within 7–14 working days from the date of approval.",
          "Refunds are made to the original payment method wherever possible. Timelines may vary depending on your bank or payment provider.",
        ],
      },
      {
        h: "Non-Refundable Circumstances",
        p: ["Refunds will generally not be provided for:"],
        ul: [
          "Services already rendered, including completed consultations and completed treatment sessions.",
          "Dissatisfaction based solely on treatment outcome, since medical and aesthetic results vary between individuals and no specific outcome is guaranteed.",
          'Missed appointments without prior intimation ("no-shows"), as per the terms informed at booking.',
          "Consumables, medications, or products that have been opened or used, unless they are defective.",
        ],
      },
      {
        h: "How to Request a Refund",
        p: ["To request a refund, contact us with your payment details and reason for the request:"],
        ul: [
          `Phone: ${CLINIC.phone}`,
          `Email: ${CLINIC.email}`,
          `In person: ${CLINIC.address}`,
        ],
        pAfter: [
          "Each request is reviewed individually, and our decision will be communicated to you in writing.",
        ],
      },
    ],
  },
};

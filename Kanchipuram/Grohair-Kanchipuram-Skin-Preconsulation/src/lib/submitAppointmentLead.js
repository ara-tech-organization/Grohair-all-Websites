const APPOINTMENT_API_URL = 'https://adgrohairgloskinkanchipuram.in/hair-freeconsultation/api/email.php'
const CLINIC_EMAIL = 'Kanchipuram@adgrohair.com'

// CRM lead capture — disabled. Uncomment this block and the call inside
// submitAppointmentLead() below to re-enable it.
// const CRM_API_URL = 'https://crm.discovertechnologies.co/api/v1/website/form'
// const CRM_API_KEY = 'c8b148da9574c7de4f0aef024aadfa0948461314759ba0655f253671d9edc1d6'

function getAppointmentTimestamp() {
  const now = new Date()

  return {
    date: now.toISOString().slice(0, 10),
    time: new Intl.DateTimeFormat('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(now),
    // For the CRM block below, also add:
    // slot: new Intl.DateTimeFormat('en-GB', {
    //   hour: '2-digit', minute: '2-digit', hour12: false,
    // }).format(now),
  }
}

// Secondary lead capture. Runs alongside the mail API and never affects it —
// any failure here is swallowed so the existing flow keeps working as before.
// function submitCrmLead({ name, mobile, treatment, date, slot }) {
//   return fetch(CRM_API_URL, {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//       'X-API-Key': CRM_API_KEY,
//     },
//     body: JSON.stringify({ name, mobile, treatment, date, slot }),
//   }).catch(() => undefined)
// }

export async function submitAppointmentLead({ name, phone, city, concern, source = 'Website' }) {
  const { date, time } = getAppointmentTimestamp()
  const treatment = concern || 'Skin Treatment'
  const payload = {
    name: name.trim(),
    email: CLINIC_EMAIL,
    recipientEmail: CLINIC_EMAIL,
    phone: phone.replace(/\D/g, ''),
    city: (city || '').trim(),
    date,
    time,
    treatment,
    message: `Need consultation for ${treatment.toLowerCase()}`,
    source,
  }

  // Fired in parallel with the mail API; its result is intentionally ignored.
  // To re-enable, also destructure `slot` from getAppointmentTimestamp() above.
  // submitCrmLead({
  //   name: payload.name, mobile: payload.phone, treatment, date, slot,
  // })

  const response = await fetch(APPOINTMENT_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  let result

  try {
    result = await response.json()
  } catch {
    result = undefined
  }

  if (!response.ok || !result?.success) {
    throw new Error(result?.message || 'Appointment submission failed')
  }

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: 'lead_form_submitted',
  })

  return result
}

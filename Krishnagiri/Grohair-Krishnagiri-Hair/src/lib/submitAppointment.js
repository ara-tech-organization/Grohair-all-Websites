import { APPOINTMENT_API_URL, LEAD_SOURCE } from '../data/site'

const REQUEST_TIMEOUT_MS = 10000

export async function submitAppointment({ name, mobile, city, time }) {
  const payload = {
    name,
    email: '',
    phone: mobile,
    date: new Date().toISOString().slice(0, 10),
    time,
    treatment: '',
    message: city ? `City/Area: ${city}` : '',
    source: LEAD_SOURCE,
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(APPOINTMENT_API_URL, {
      method: 'POST',
      // text/plain keeps this a CORS "simple request" (no preflight OPTIONS call),
      // while the body is still JSON text that PHP's json_decode(php://input) can parse.
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    if (!response.ok) {
      throw new Error(`Appointment API responded with ${response.status}`)
    }

    return response
  } finally {
    clearTimeout(timeout)
  }
}

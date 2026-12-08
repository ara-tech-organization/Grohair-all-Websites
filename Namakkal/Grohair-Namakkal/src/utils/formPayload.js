// Payload for the clinic mail handler at /api/email.php, which forwards the
// submission to email and appends a row to the Google Sheet. Keys must match
// the sheet columns exactly: name, email, phone, date, time, treatment,
// message, source.

export const MAIL_ENDPOINT = 'https://adgrohairnamakkal.com/api/email.php'

export function buildFormPayload(form, { preferredDate, preferredTime, source } = {}) {
  const now = new Date()
  const preferred = preferredDate
    ? `Preferred: ${preferredDate}${preferredTime ? ` at ${preferredTime}` : ''}`
    : ''
  const message = [preferred, form.message].filter(Boolean).join('\n\n')

  return {
    name: form.name || '-',
    email: form.email || '-',
    phone: form.phone || '-',
    date: preferredDate || now.toISOString().slice(0, 10),
    time:
      preferredTime ||
      now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
    treatment: form.treatment || '-',
    message: message || '-',
    source: source || 'Website Form',
  }
}

export function buildFormPayload(form, { preferredDate, preferredTime } = {}) {
  const now = new Date()
  const preferred = preferredDate
    ? `Preferred: ${preferredDate}${preferredTime ? ` at ${preferredTime}` : ''}`
    : ''
  const message = [preferred, form.message].filter(Boolean).join('\n\n')

  return {
    name: form.name || '-',
    email: form.email || '-',
    phone: form.phone || '-',
    date: now.toISOString().slice(0, 10),
    time: now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
    treatment: form.treatment || '-',
    message: message || '-',
    source: 'Website Form',
  }
}

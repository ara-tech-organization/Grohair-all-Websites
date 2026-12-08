// Posts a lead to the clinic's Telecaller-Admin-ERP website webhook.
// No API key needed: the backend only accepts posts from the clinic's own website.
const WEBHOOK_URL = 'https://perambalur.discovertechnologies.co/api/v1/integrations/webhooks/website'

// One random id per page load, so the backend can de-duplicate double submits.
const submissionId = crypto.randomUUID()

export async function submitLead({ name, phone, email, city, treatment, message, gotcha }) {
  const res = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name,
      phone,
      email,
      city,
      treatment,
      message,
      _gotcha: gotcha || '',
      submission_id: submissionId,
      form_id: window.location.pathname,
    }),
  })
  // 200 received · 403 website not allowed · 429 too many tries · 400/422 missing name/phone
  if (!res.ok) throw new Error(String(res.status))
}

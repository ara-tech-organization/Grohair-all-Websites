// Posts a lead to the clinic's CRM webhook (Telecaller-Admin-ERP).
// No API key needed: the server only accepts posts from the clinic's own website.
// CLIENT code is assumed to be "madurai" — confirm with Vasan if you get a 403.
const CLIENT = 'madurai'
const WEBHOOK_URL = `https://${CLIENT}.discovertechnologies.co/api/v1/integrations/webhooks/website`

// One id per page load, so retries/double-sends can be de-duplicated server side.
const submissionId =
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`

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
  if (!res.ok) {
    const err = new Error(String(res.status))
    err.status = res.status
    throw err
  }
}

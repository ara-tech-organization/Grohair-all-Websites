const WEBHOOK_URL =
  'https://kovilambakkam.discovertechnologies.co/api/v1/integrations/webhooks/website'

// One id per page load, so double-submits dedupe server-side.
const submissionId = crypto.randomUUID()

// Throws an Error whose message is the HTTP status (or 'network') on failure.
export async function submitLead(fields) {
  const res = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...fields,
      submission_id: submissionId,
      form_id: location.pathname,
    }),
  })
  if (!res.ok) throw new Error(String(res.status))
}

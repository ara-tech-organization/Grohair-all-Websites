import { clinic } from "../data/site";

const WEBHOOK_URL =
  "https://perambalur.discovertechnologies.co/api/v1/integrations/webhooks/website";

// One random id per page load; the server uses it to drop duplicate submits.
const submissionId = crypto.randomUUID();

/**
 * Posts a lead to the clinic's CRM webhook.
 * `_gotcha` is the hidden spam-trap field — it must be empty for real users.
 * Throws an Error with `.status` set when the server rejects the request.
 */
export async function submitForm({
  name,
  email,
  phone,
  treatment = "",
  message = "",
  _gotcha = "",
}) {
  const payload = {
    name,
    phone,
    email,
    city: clinic.city,
    treatment,
    message,
    _gotcha,
    submission_id: submissionId,
    form_id: location.pathname,
  };

  const res = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = new Error(`Submission failed with status ${res.status}`);
    err.status = res.status;
    throw err;
  }

  return res.json().catch(() => ({ ok: true }));
}

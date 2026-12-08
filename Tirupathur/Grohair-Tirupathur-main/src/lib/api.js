const ENDPOINT =
  import.meta.env.VITE_LEAD_ENDPOINT ||
  "https://tirupathur.discovertechnologies.co/api/v1/integrations/webhooks/website";

// One id per page load, so a retry of the same submission isn't counted twice.
const submissionId = crypto.randomUUID();

const CITY = "Tirupattur";

export async function submitForm(payload) {
  const { type, date, time, notes, message, _gotcha, ...rest } = payload;

  // The webhook has no date/time fields, so fold them into the message.
  const details = [
    type === "appointment" && date && `Preferred date: ${date}`,
    type === "appointment" && time && `Preferred time: ${time}`,
    notes,
    message,
  ]
    .filter(Boolean)
    .join("\n");

  const body = {
    name: rest.name?.trim(),
    phone: rest.phone?.trim(),
    email: rest.email?.trim(),
    city: CITY,
    treatment: rest.treatment,
    message: details,
    submission_id: submissionId,
    form_id: location.pathname,
    _gotcha: _gotcha || "",
  };

  let res;
  try {
    res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    return { ok: false, error: "network" };
  }

  if (!res.ok) {
    return {
      ok: false,
      error: res.status === 429 ? "rate_limited" : "send_failed",
    };
  }
  return { ok: true };
}

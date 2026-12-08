const API_URL = "https://adgrohairgloskinwarangal.com/api/email.php";

export async function submitLead({ name, email, phone, treatment, message, source }) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, phone, treatment, message, source }),
  });

  let result;
  try {
    result = await res.json();
  } catch {
    throw new Error("Unexpected response from server.");
  }
  if (!res.ok || !result.success) {
    throw new Error(result.message || "Something went wrong.");
  }
  return result;
}

type ContactPayload = Record<string, string | string[]>;

type SubmitInput = {
  form: { reset(): void };
  formData: FormData;
  formId: string;
  fallbackEmail?: string;
  send?: typeof fetch;
};

export function buildContactPayload(
  formData: FormData,
  formId: string,
  fallbackEmail?: string,
): ContactPayload {
  const payload: ContactPayload = { form: formId };

  formData.forEach((value, key) => {
    if (typeof value !== "string") return;

    const normalized = value.trim();
    if (!normalized) return;

    const current = payload[key];
    if (Array.isArray(current)) {
      payload[key] = [...current, normalized];
    } else if (typeof current === "string") {
      payload[key] = [current, normalized];
    } else {
      payload[key] = normalized;
    }
  });

  if (!payload.email && fallbackEmail) payload.email = fallbackEmail;
  if (!payload.name && typeof payload["full-name"] === "string") {
    payload.name = payload["full-name"];
  }
  if (!payload.name && typeof payload.fullName === "string") {
    payload.name = payload.fullName;
  }
  if (!payload.email && typeof payload.calendarEmail === "string") {
    payload.email = payload.calendarEmail;
  }

  return payload;
}

export async function submitContactForm({
  form,
  formData,
  formId,
  fallbackEmail,
  send = fetch,
}: SubmitInput): Promise<"success" | "error" | "rate_limited"> {
  const payload = buildContactPayload(formData, formId, fallbackEmail);

  try {
    const response = await send("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.status === 429) return "rate_limited";
    if (!response.ok) return "error";

    form.reset();
    return "success";
  } catch {
    return "error";
  }
}

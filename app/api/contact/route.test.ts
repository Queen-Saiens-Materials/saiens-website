import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../../../lib/email/resend", () => ({ sendEmail: vi.fn() }));

import { sendEmail } from "../../../lib/email/resend";
import { CONTACT_HONEYPOT_FIELD } from "../../../lib/contact/honeypot";
import { POST } from "./route";

const mockedSendEmail = vi.mocked(sendEmail);
const validPayload = { form: "mobius-contact", name: "林小姐", email: "lin@example.com" };

function request(payload: Record<string, unknown>) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("POST /api/contact", () => {
  it("returns 502 email_failed when sending fails", async () => {
    mockedSendEmail.mockResolvedValue({ ok: false, status: 503, error: "network_error" });
    const log = vi.spyOn(console, "error").mockImplementation(() => {});

    try {
      const response = await POST(request(validPayload));
      expect(response.status).toBe(502);
      expect(await response.json()).toEqual({ error: "email_failed" });
      expect(log).toHaveBeenCalledWith("contact_email_failed", {
        form: "mobius-contact",
        status: 503,
        error: "network_error",
      });
    } finally {
      log.mockRestore();
    }
  });

  it("returns 200 status ok when sending succeeds", async () => {
    mockedSendEmail.mockResolvedValue({ ok: true, status: 200 });
    const response = await POST(request(validPayload));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "ok" });
  });

  it("keeps the missing required fields response", async () => {
    const response = await POST(request({ form: "mobius-contact", email: "lin@example.com" }));
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "missing_required_fields" });
    expect(mockedSendEmail).not.toHaveBeenCalled();
  });

  it("keeps the invalid email response", async () => {
    const response = await POST(request({ ...validPayload, email: "invalid" }));
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "invalid_email" });
    expect(mockedSendEmail).not.toHaveBeenCalled();
  });

  it("accepts a filled honeypot without sending", async () => {
    const log = vi.spyOn(console, "info").mockImplementation(() => {});
    try {
      const response = await POST(request({ ...validPayload, [CONTACT_HONEYPOT_FIELD]: "spam" }));
      expect(response.status).toBe(200);
      expect(mockedSendEmail).not.toHaveBeenCalled();
      expect(log).toHaveBeenCalledWith("contact_honeypot_triggered");
    } finally {
      log.mockRestore();
    }
  });

  it("rejects an unknown form", async () => {
    const response = await POST(request({ ...validPayload, form: "unknown" }));
    expect(response.status).toBe(400);
    expect(mockedSendEmail).not.toHaveBeenCalled();
  });

  it.each([
    "taipeibex",
    "saiens-salon",
    "mobius",
    "mobius-2",
    "mobius-contact02",
    "fluid-living-registration",
  ])("rejects the closed %s form", async (form) => {
    const response = await POST(request({ ...validPayload, form }));
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "invalid_form" });
    expect(mockedSendEmail).not.toHaveBeenCalled();
  });

  it("returns 429 with Retry-After after 30 submissions from one IP", async () => {
    mockedSendEmail.mockResolvedValue({ ok: true, status: 200 });
    const send = () => POST(new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "x-forwarded-for": "203.0.113.42" },
      body: JSON.stringify(validPayload),
    }));
    for (let i = 0; i < 30; i++) expect((await send()).status).toBe(200);
    const response = await send();
    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBeTruthy();
    expect(await response.json()).toEqual({ error: "rate_limited" });
    expect(mockedSendEmail).toHaveBeenCalledTimes(30);
  });
});

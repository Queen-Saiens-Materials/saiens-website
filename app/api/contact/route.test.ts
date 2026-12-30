import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../../../lib/email/resend", () => ({ sendEmail: vi.fn() }));

import { sendEmail } from "../../../lib/email/resend";
import { POST } from "./route";

const mockedSendEmail = vi.mocked(sendEmail);
const validPayload = { form: "mobius", name: "林小姐", email: "lin@example.com" };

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
        form: "mobius",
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
    const response = await POST(request({ form: "mobius", email: "lin@example.com" }));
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
});

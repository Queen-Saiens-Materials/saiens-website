import { describe, expect, it, vi } from "vitest";
import { buildContactPayload, submitContactForm } from "./submit";

function formData(entries: [string, string][]) {
  const data = new FormData();
  for (const [key, value] of entries) data.append(key, value);
  return data;
}

describe("buildContactPayload", () => {
  it("trims values, omits empty strings, and groups repeated fields", () => {
    expect(buildContactPayload(formData([
      ["name", "  林小姐  "],
      ["email", " lin@example.com "],
      ["interest", " 石材 "],
      ["interest", "  "],
      ["interest", " 設計 "],
    ]), "mobius")).toEqual({
      form: "mobius",
      name: "林小姐",
      email: "lin@example.com",
      interest: ["石材", "設計"],
    });
  });

  it.each(["full-name", "fullName"])("uses %s as name", (key) => {
    expect(buildContactPayload(formData([[key, "王先生"]]), "salon").name).toBe("王先生");
  });

  it("uses fallbackEmail before calendarEmail and does not overwrite entered email", () => {
    const data = formData([["calendarEmail", "calendar@example.com"]]);
    expect(buildContactPayload(data, "salon").email).toBe("calendar@example.com");
    expect(buildContactPayload(data, "salon", "service@saiens.tw").email).toBe("service@saiens.tw");
    expect(buildContactPayload(formData([["email", "visitor@example.com"]]), "salon", "service@saiens.tw").email).toBe("visitor@example.com");
  });
});

describe("submitContactForm", () => {
  it("sends the payload and resets the captured form after currentTarget is cleared", async () => {
    const reset = vi.fn();
    const event: { currentTarget: { reset(): void } | null } = { currentTarget: { reset } };
    const form = event.currentTarget;
    if (!form) throw new Error("expected a form during synchronous submit handling");
    const send = vi.fn<typeof fetch>(async () => new Response(null, { status: 200 }));

    event.currentTarget = null;
    await Promise.resolve();

    const pending = submitContactForm({
      form,
      formData: formData([["name", "林小姐"]]),
      formId: "mobius",
      send,
    });

    expect(await pending).toBe("success");
    expect(reset).toHaveBeenCalledOnce();
    expect(send).toHaveBeenCalledOnce();
    const [url, init] = send.mock.calls[0];
    expect(url).toBe("/api/contact");
    expect(init?.method).toBe("POST");
    expect(init?.headers).toEqual({ "Content-Type": "application/json" });
    expect(JSON.parse(String(init?.body))).toEqual({ form: "mobius", name: "林小姐" });
  });

  it("keeps the form and reports an error for non-2xx responses", async () => {
    const reset = vi.fn();
    const result = await submitContactForm({
      form: { reset },
      formData: formData([["name", "林小姐"]]),
      formId: "mobius",
      send: async () => new Response(null, { status: 502 }),
    });
    expect(result).toBe("error");
    expect(reset).not.toHaveBeenCalled();
  });

  it("reports rate limiting separately", async () => {
    const result = await submitContactForm({
      form: { reset: vi.fn() },
      formData: formData([["name", "林小姐"]]),
      formId: "mobius",
      send: async () => new Response(null, { status: 429 }),
    });
    expect(result).toBe("rate_limited");
  });

  it("keeps the form and reports an error when the network fails", async () => {
    const reset = vi.fn();
    const result = await submitContactForm({
      form: { reset },
      formData: formData([["name", "林小姐"]]),
      formId: "mobius",
      send: async () => { throw new Error("network error"); },
    });
    expect(result).toBe("error");
    expect(reset).not.toHaveBeenCalled();
  });
});

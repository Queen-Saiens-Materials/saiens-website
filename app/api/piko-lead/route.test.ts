import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

afterEach(() => vi.unstubAllEnvs());

describe("POST /api/piko-lead", () => {
  it("rejects bodies larger than 32 KB before storage", async () => {
    vi.stubEnv("PIKO_SUPABASE_URL", "https://example.test");
    vi.stubEnv("PIKO_SUPABASE_KEY", "test-key");
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    try {
      const response = await POST(new Request("http://localhost/api/piko-lead", {
        method: "POST",
        body: `message=${"a".repeat(32 * 1024)}`,
      }));
      expect(response.status).toBe(400);
      expect(await response.json()).toEqual({ ok: false, error: "payload_too_large" });
      expect(fetchSpy).not.toHaveBeenCalled();
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it("accepts long Japanese text near 32 KB and stores up to 2000 characters", async () => {
    vi.stubEnv("PIKO_SUPABASE_URL", "https://example.test");
    vi.stubEnv("PIKO_SUPABASE_KEY", "test-key");
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 201 }));
    try {
      const message = "あ".repeat(3580);
      const body = new URLSearchParams({ name: "田中", email: "tanaka@example.com", role: "architect", message }).toString();
      expect(new TextEncoder().encode(body).byteLength).toBeGreaterThan(31 * 1024);
      expect(new TextEncoder().encode(body).byteLength).toBeLessThan(32 * 1024);
      const response = await POST(new Request("http://localhost/api/piko-lead", { method: "POST", body }));
      expect(response.status).toBe(200);
      expect(fetchSpy).toHaveBeenCalledOnce();
      expect(JSON.parse(String(fetchSpy.mock.calls[0][1]?.body)).message).toBe("あ".repeat(2000));
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it("returns 429 with Retry-After after the shared limit", async () => {
    vi.stubEnv("PIKO_SUPABASE_URL", "https://example.test");
    vi.stubEnv("PIKO_SUPABASE_KEY", "test-key");
    const send = () => POST(new Request("http://localhost/api/piko-lead", {
      method: "POST",
      headers: { "x-forwarded-for": "203.0.113.43" },
      body: "ref_code=bot",
    }));
    for (let i = 0; i < 30; i++) expect((await send()).status).toBe(200);
    const response = await send();
    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBeTruthy();
    expect(await response.json()).toEqual({ error: "rate_limited" });
  });
});

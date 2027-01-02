import { describe, expect, it } from "vitest";
import { securityHeaders } from "./headers";

describe("securityHeaders", () => {
  it("limits every rule to the public host and keeps keys unique per route", () => {
    for (const rule of securityHeaders) {
      expect(rule.has).toEqual([{ type: "host", value: "saiens.tw" }]);
      const keys = rule.headers.map(({ key }) => key.toLowerCase());
      expect(new Set(keys).size).toBe(keys.length);
    }
  });

  it("uses only frame-ancestors in CSP and no HSTS", () => {
    const all = securityHeaders.flatMap(({ headers }) => headers);
    expect(all.filter(({ key }) => key === "Content-Security-Policy")).toEqual([
      { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
    ]);
    expect(all.some(({ key }) => key === "Strict-Transport-Security")).toBe(false);
  });

  it("adds noindex only for admin and API routes", () => {
    expect(securityHeaders.filter(({ headers }) => headers.some(({ key }) => key === "X-Robots-Tag"))
      .map(({ source }) => source)).toEqual(["/admin/:path*", "/api/:path*"]);
  });
});

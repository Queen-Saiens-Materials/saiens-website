import { describe, expect, it } from "vitest";
import { createRateLimiter, getClientIp } from "./rate-limit";

describe("rate limiter", () => {
  it("allows 30 requests per ten minutes and returns retry seconds", () => {
    let now = 0;
    const limiter = createRateLimiter({ now: () => now });
    for (let i = 0; i < 30; i++) expect(limiter.check("192.0.2.1")).toEqual({ allowed: true });
    expect(limiter.check("192.0.2.1")).toEqual({ allowed: false, retryAfter: 600 });
    expect(limiter.check("192.0.2.2")).toEqual({ allowed: true });
    now = 600_000;
    expect(limiter.check("192.0.2.1")).toEqual({ allowed: true });
    expect(limiter.size()).toBe(1);
  });

  it("passes through when platform IP is unavailable", () => {
    expect(getClientIp(new Headers())).toBeNull();
    expect(getClientIp(new Headers({ "x-forwarded-for": "192.0.2.1, 10.0.0.1" }))).toBe("192.0.2.1");
  });

  it("shares an IPv6 /64 window while keeping IPv4 addresses separate", () => {
    const limiter = createRateLimiter({ now: () => 0 });
    for (let i = 0; i < 30; i++) {
      const host = i % 2 === 0 ? "2001:db8:abcd:1234::1" : "2001:0db8:abcd:1234::2";
      expect(limiter.check(host)).toEqual({ allowed: true });
    }
    expect(limiter.check("2001:db8:abcd:1234::3")).toEqual({ allowed: false, retryAfter: 600 });
    expect(limiter.check("2001:db8:abcd:1235::1")).toEqual({ allowed: true });
    expect(limiter.check("192.0.2.1")).toEqual({ allowed: true });
    expect(limiter.check("192.0.2.2")).toEqual({ allowed: true });
    expect(limiter.size()).toBe(4);
  });

  it("shares mapped IPv6 windows with their IPv4 address, but separates different addresses", () => {
    const limiter = createRateLimiter({ now: () => 0 });
    for (let i = 0; i < 30; i++) {
      const host = i % 2 === 0 ? "::ffff:1.2.3.4" : "::FfFf:0102:0304";
      expect(limiter.check(host)).toEqual({ allowed: true });
    }
    expect(limiter.check("1.2.3.4")).toEqual({ allowed: false, retryAfter: 600 });
    expect(limiter.check("::ffff:1.2.3.5")).toEqual({ allowed: true });
    expect(limiter.check("1.2.3.5")).toEqual({ allowed: true });
    expect(limiter.size()).toBe(2);
  });

  it("handles zone IDs, brackets, and malformed addresses without throwing", () => {
    const limiter = createRateLimiter({ now: () => 0 });
    for (const host of ["fe80::1%eth0", "[::ffff:1.2.3.4]", "not-an-ip::hello"]) {
      expect(() => limiter.check(host)).not.toThrow();
    }
  });

  it("evicts the oldest window when the key count exceeds 10,000", () => {
    let now = 0;
    const limiter = createRateLimiter({ now: () => now });
    for (let i = 0; i < 30; i++) limiter.check("192.0.2.1");
    for (let i = 0; i < 10_000; i++) {
      now++;
      limiter.check(`198.51.${Math.floor(i / 256)}.${i % 256}`);
    }
    expect(limiter.size()).toBe(10_000);
    expect(limiter.check("192.0.2.1")).toEqual({ allowed: true });
    expect(limiter.size()).toBe(10_000);
  });

  it("cleans expired entries on a later interval and refreshes the checked key", () => {
    let now = 0;
    const limiter = createRateLimiter({ now: () => now });
    expect(limiter.check("192.0.2.1")).toEqual({ allowed: true });
    now = 10 * 60 * 1000;
    expect(limiter.check("192.0.2.2")).toEqual({ allowed: true });
    expect(limiter.size()).toBe(1);
    expect(limiter.check("192.0.2.2")).toEqual({ allowed: true });
  });
});

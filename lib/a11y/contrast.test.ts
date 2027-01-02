import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contrastRatio } from "./contrast";

const STRONG_ACCENT = "#64736e";

describe("strong gray green contrast", () => {
  it("keeps white button text and light-background text at AA", () => {
    const css = readFileSync("app/globals.css", "utf8");
    expect(css).toContain(`--dark-accent-strong: ${STRONG_ACCENT};`);
    expect(contrastRatio("#ffffff", STRONG_ACCENT)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(STRONG_ACCENT, "#ffffff")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(STRONG_ACCENT, "#f5f5f5")).toBeGreaterThanOrEqual(4.5);
  });

  it("rejects malformed colors", () => {
    expect(() => contrastRatio("white", STRONG_ACCENT)).toThrow();
  });

  it("keeps warranty tertiary text readable on both surfaces", () => {
    const css = readFileSync("app/warranty/register/warranty.css", "utf8");
    expect(css).toContain("--text-tertiary: #746e69;");
    expect(contrastRatio("#746e69", "#ffffff")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#746e69", "#f5f3f5")).toBeGreaterThanOrEqual(4.5);
  });
});

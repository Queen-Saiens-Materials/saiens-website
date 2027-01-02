import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { localeAlternates, type SiteLocale } from "./alternates";
import { PAGE_PAIRS, pairedPageAlternates, resolvePairedPage } from "./page-pairs";
import { SITE_URL } from "./social";

describe("page pairs", () => {
  it("resolves every member to its own shared pair", () => {
    for (const pair of PAGE_PAIRS) {
      for (const [locale, pagePath] of Object.entries(pair)) {
        expect(resolvePairedPage(pagePath)).toEqual({ paths: pair, locale });
        const alternates = pairedPageAlternates(pagePath);
        expect(alternates).toEqual(localeAlternates(pair, locale as SiteLocale));
        expect(alternates.canonical).toBe(new URL(pagePath, SITE_URL).href);
        expect(alternates.languages).toMatchObject({ [locale]: alternates.canonical });
        expect(alternates.languages["x-default"]).toBe(new URL(pair["zh-TW"], SITE_URL).href);
      }
    }
  });

  it("never assigns a path to two pairs", () => {
    const paths = PAGE_PAIRS.flatMap((pair) => Object.values(pair));
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("only references existing page routes", () => {
    for (const pair of PAGE_PAIRS) {
      for (const pagePath of Object.values(pair)) {
        expect(fs.existsSync(path.join(process.cwd(), "app", pagePath, "page.tsx"))).toBe(true);
      }
    }
  });

  it("rejects unpaired paths", () => {
    expect(() => pairedPageAlternates("/missing")).toThrow("No locale page pair for /missing");
  });
});

import { describe, expect, it } from "vitest";
import { localeAlternates } from "./alternates";

describe("localeAlternates", () => {
  it("includes every language, x-default and the current canonical", () => {
    const paths = { "zh-TW": "/", ja: "/jp", en: "/usa" };
    expect(localeAlternates(paths, "ja")).toEqual({
      canonical: "https://saiens.tw/jp",
      languages: {
        "zh-TW": "https://saiens.tw/",
        ja: "https://saiens.tw/jp",
        en: "https://saiens.tw/usa",
        "x-default": "https://saiens.tw/",
      },
    });
    expect(localeAlternates(paths, "zh-TW").languages).toEqual(
      localeAlternates(paths, "ja").languages,
    );
  });

  it("rejects a mapping without Chinese or the current locale", () => {
    expect(() => localeAlternates({ ja: "/jp" }, "ja")).toThrow();
    expect(() => localeAlternates({ "zh-TW": "/" }, "en")).toThrow();
  });
});

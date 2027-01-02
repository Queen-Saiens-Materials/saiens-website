import { describe, expect, it } from "vitest";
import { shouldMarkAsTraditionalChinese } from "./text-language";
import content from "../../content/pages/home-usa.json";

describe("shouldMarkAsTraditionalChinese", () => {
  it("marks Han text without Japanese kana", () => {
    expect(shouldMarkAsTraditionalChinese("山恩材料")).toBe(true);
    expect(shouldMarkAsTraditionalChinese("Hello，山恩 Saiens")).toBe(true);
    expect(shouldMarkAsTraditionalChinese("𠀀")).toBe(true);
    expect(shouldMarkAsTraditionalChinese(content.hero.body)).toBe(true);
  });

  it("leaves English, empty text and Japanese with Han unmarked", () => {
    expect(shouldMarkAsTraditionalChinese("Explore our materials.")).toBe(false);
    expect(shouldMarkAsTraditionalChinese("")).toBe(false);
    expect(shouldMarkAsTraditionalChinese("日本語の文章です")).toBe(false);
    expect(shouldMarkAsTraditionalChinese("カタカナと漢字")).toBe(false);
  });
});

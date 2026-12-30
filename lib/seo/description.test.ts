import { describe, expect, it } from "vitest";
import { articleDescription, plainTextExcerpt } from "./description";

describe("plainTextExcerpt", () => {
  it("uses the opening paragraph", () => {
    expect(plainTextExcerpt("第一段介紹。\n\n第二段補充。", 20)).toBe("第一段介紹。第二段補充。");
  });
  it("removes markdown images and link syntax", () => {
    expect(plainTextExcerpt("![圖片](image.jpg) [山恩](https://saiens.tw) **石英石**。", 30)).toBe("山恩 石英石。");
  });
  it("skips photo credits in opening copy", () => {
    expect(plainTextExcerpt("前言\nPhoto Credit：攝影者\n\n正式段落。", 30)).toBe("前言 正式段落。");
  });
  it("removes complete heading lines, including the article's italic kicker", () => {
    expect(plainTextExcerpt("# 主標\n## 小標\n_以空間為載體，在結構裡尋找詩意_\n走進微物設計的接待空間。"))
      .toBe("走進微物設計的接待空間。");
  });
  it("counts Unicode characters without splitting emoji", () => {
    expect(plainTextExcerpt("甲😀乙", 2)).toBe("甲😀…");
  });
  it("removes trailing punctuation before adding an ellipsis", () => {
    expect(plainTextExcerpt("甲乙，丙丁", 3)).toBe("甲乙…");
    expect(plainTextExcerpt("甲乙、丙丁", 3)).toBe("甲乙…");
    expect(plainTextExcerpt("甲乙；丙丁", 3)).toBe("甲乙…");
    expect(plainTextExcerpt("甲乙：丙丁", 3)).toBe("甲乙…");
  });
  it("keeps measurements while removing actual HTML tags", () => {
    expect(plainTextExcerpt("厚度<3cm 且 >1cm。<strong>耐用</strong>"))
      .toContain("厚度<3cm 且 >1cm。");
    expect(plainTextExcerpt("<strong>耐用</strong>")).toBe("耐用");
  });
  it("keeps prose mentioning Photo Credit and removes only the credit line", () => {
    expect(plainTextExcerpt("正文提到 Photo Credit：這個欄位。\n攝影作品／Photo Credit：作者\n後續說明。"))
      .toBe("正文提到 Photo Credit：這個欄位。後續說明。");
  });
  it("removes table rows and dividers and converts nonbreaking spaces", () => {
    expect(plainTextExcerpt("---\n| 材料 | 特性 |\n| --- | --- |\n甲&nbsp;乙\n---\n丙。"))
      .toBe("甲 乙 丙。");
  });
  it("returns empty text for image-only content", () => {
    expect(plainTextExcerpt("![圖](a.jpg)\n\n![](b.png)")).toBe("");
  });
  it("preserves text exactly at the length boundary", () => {
    expect(plainTextExcerpt("一二三四五", 5)).toBe("一二三四五");
    expect(plainTextExcerpt("一二三四五六", 5)).toBe("一二三四五…");
  });
  it("returns empty text for empty input", () => {
    expect(plainTextExcerpt("")).toBe("");
  });
});

describe("articleDescription", () => {
  it("replaces empty and title-only excerpts with body text", () => {
    expect(articleDescription("標題", "", "內文第一句。")).toBe("內文第一句。");
    expect(articleDescription("標題", "標題", "內文第一句。")).toBe("內文第一句。");
  });
  it("keeps a distinct excerpt", () => {
    expect(articleDescription("標題", "現有摘要", "內文")).toBe("現有摘要");
  });
});

import { describe, expect, it } from "vitest";
import { DEFAULT_IMAGE, SITE_NAME, socialMetadata } from "./social";

describe("socialMetadata", () => {
  it("returns complete website cards with shared defaults", () => {
    const result = socialMetadata({ title: "頁面標題", description: "頁面描述" });
    expect(result.openGraph).toEqual({
      title: "頁面標題",
      description: "頁面描述",
      siteName: SITE_NAME,
      locale: "zh_TW",
      type: "website",
      images: [DEFAULT_IMAGE],
    });
    expect(result.twitter).toEqual({
      card: "summary_large_image",
      title: "頁面標題",
      description: "頁面描述",
      images: [DEFAULT_IMAGE],
    });
  });

  it("encodes article image paths as requestable absolute URLs", () => {
    const result = socialMetadata({
      title: "記事",
      description: "説明",
      image: "/images/中文 圖片+1.jpg",
      type: "article",
      publishedTime: "2026-12-30",
      locale: "ja_JP",
    });
    const image = "https://saiens.tw/images/%E4%B8%AD%E6%96%87%20%E5%9C%96%E7%89%87+1.jpg";
    expect(result.openGraph).toEqual({
      title: "記事",
      description: "説明",
      siteName: SITE_NAME,
      locale: "ja_JP",
      type: "article",
      publishedTime: "2026-12-30",
      images: [image],
    });
    expect(result.twitter).toEqual({
      card: "summary_large_image",
      title: "記事",
      description: "説明",
      images: [image],
    });
  });

  it("uses the default image when an article has no thumbnail", () => {
    expect(socialMetadata({ title: "文章", description: "摘要", image: "" }).openGraph?.images)
      .toEqual([DEFAULT_IMAGE]);
  });
});

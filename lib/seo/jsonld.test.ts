import { describe, expect, it } from "vitest";
import { blogPostingJsonLd, organizationJsonLd, showroomsJsonLd, webSiteJsonLd, safeJsonLd } from "./jsonld";

describe("JSON-LD", () => {
  it("uses source values and absolute URLs", () => {
    const organization = organizationJsonLd({ name: "Saiens 山恩", logo: "/logo.png", socialLinks: { instagram: "https://example.com/saiens" } });
    expect(organization).toMatchObject({ "@type": "Organization", url: "https://saiens.tw/", logo: "https://saiens.tw/logo.png", sameAs: ["https://example.com/saiens"] });
    expect(webSiteJsonLd("Saiens 山恩")).toMatchObject({ "@type": "WebSite", inLanguage: "zh-TW" });
    const locations = showroomsJsonLd([{ label: "台北展間 (預約制）", address: "台北市南港區", telLabel: "02-1234", mapUrl: "https://maps.example.com", image: { src: "/room.jpg" } }], organization);
    expect(locations[0]).toMatchObject({ "@type": "LocalBusiness", address: { "@type": "PostalAddress", streetAddress: "台北市南港區", addressCountry: "TW" }, telephone: "02-1234", image: "https://saiens.tw/room.jpg" });
  });

  it("omits invalid dates and missing images", () => {
    const article = blogPostingJsonLd({ title: "文章", date: "2025-02-30", thumbnail: "", path: "/news/a", language: "zh-TW", organization: organizationJsonLd({ name: "Saiens 山恩", logo: "/logo.png", socialLinks: {} }) });
    expect(article).not.toHaveProperty("datePublished");
    expect(article).not.toHaveProperty("image");
    expect(blogPostingJsonLd({ title: "文章", date: "2025-02-28", thumbnail: "/a.jpg", path: "/news/a", language: "zh-TW", organization: article.author }).datePublished).toBe("2025-02-28");
  });

  it("escapes script-closing markup", () => {
    expect(safeJsonLd({ headline: "</script><script>" })).toContain("\\u003c/script>");
    expect(JSON.parse(safeJsonLd({ headline: "</script>" }))).toEqual({ headline: "</script>" });
  });
});

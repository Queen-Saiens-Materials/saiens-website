import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // 內部頁靠頁內 meta noindex 不進索引。這裡刻意不逐條 disallow：
      // robots.txt 是公開檔，列出路徑等於公告網址；而且被 disallow 的頁面爬蟲讀不到 noindex。
      allow: "/",
    },
    sitemap: "https://saiens.tw/sitemap.xml",
  };
}

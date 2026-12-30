import type { Metadata } from "next";

export const SITE_URL = "https://saiens.tw";
export const SITE_NAME = "Saiens 山恩";
export const DEFAULT_IMAGE = `${SITE_URL}/images/1752483347162-YN8Z4OF1BMHYG447WBN7/hero-poster.jpg`;
export const HOME_DESCRIPTION = "Saiens 山恩集團以「科學」結合「美學」，創造兼具實用性與藝術性的材料。結合 Mikado Quartz 帝雉石、QJ Quartz Stone 闊石、Eternos 永恆石，並代理義大利陶板品牌 atlasPLAN 亞特蘭陶瓷薄板，提供客戶全方位的材料。";

interface SocialMetadataInput {
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  locale?: string;
}

/** Return self-contained cards because Next replaces nested metadata objects. */
export function socialMetadata({
  title,
  description,
  image,
  type = "website",
  publishedTime,
  locale = "zh_TW",
}: SocialMetadataInput): Pick<Metadata, "openGraph" | "twitter"> {
  const imageUrl = new URL(image || DEFAULT_IMAGE, SITE_URL).href;
  const common = {
    title,
    description,
    siteName: SITE_NAME,
    locale,
    images: [imageUrl],
  };

  return {
    openGraph: type === "article"
      ? { ...common, type, publishedTime }
      : { ...common, type },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

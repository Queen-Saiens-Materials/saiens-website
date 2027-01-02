import type { LocalePaths } from "./alternates";

export const ARTICLE_PAIRS = [
  ["blog-post01", "blog-post-jp01"],
  ["blog-post02", "blog-post-jp02"],
  ["blog-post04", "blog-post-jp03-g3p3l"],
  ["blog-post06", "blog-post-jp05-lppet"],
  ["blog-post07", "blog-post-jp05-5arr7"],
  ["blog-post08", "blog-post-jp05-5arr7-l4tmc"],
] as const;

export function pairedArticlePaths(region: "tw" | "jp", slug: string): LocalePaths | null {
  const pair = ARTICLE_PAIRS.find(([tw, jp]) => (region === "tw" ? tw : jp) === slug);
  return pair ? { "zh-TW": `/news/${pair[0]}`, ja: `/jp/news/${pair[1]}` } : null;
}

import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ARTICLE_PAIRS, pairedArticlePaths } from "./article-pairs";

describe("ARTICLE_PAIRS", () => {
  it("uses existing, unique slugs in both content directories", () => {
    const tw = ARTICLE_PAIRS.map(([slug]) => slug);
    const jp = ARTICLE_PAIRS.map(([, slug]) => slug);
    expect(new Set([...tw, ...jp]).size).toBe(tw.length + jp.length);
    expect(new Set(tw).size).toBe(tw.length);
    expect(new Set(jp).size).toBe(jp.length);
    for (const [twSlug, jpSlug] of ARTICLE_PAIRS) {
      expect(fs.existsSync(path.join(process.cwd(), "content/blog/tw", `${twSlug}.mdx`))).toBe(true);
      expect(fs.existsSync(path.join(process.cwd(), "content/blog/jp", `${jpSlug}.mdx`))).toBe(true);
      expect(pairedArticlePaths("tw", twSlug)).toEqual({
        "zh-TW": `/news/${twSlug}`,
        ja: `/jp/news/${jpSlug}`,
      });
      expect(pairedArticlePaths("jp", jpSlug)).toEqual(pairedArticlePaths("tw", twSlug));
    }
  });

  it("leaves unpaired articles without language alternates", () => {
    expect(pairedArticlePaths("tw", "blog-post09")).toBeNull();
  });
});

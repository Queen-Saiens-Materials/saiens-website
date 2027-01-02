import { localeAlternates, type LocalePaths, type SiteLocale } from "./alternates";

export const PAGE_PAIRS = [
  { "zh-TW": "/", ja: "/jp", en: "/usa" },
  { "zh-TW": "/news", ja: "/jp/news" },
  { "zh-TW": "/visit-us", ja: "/visit-us-jp" },
  { "zh-TW": "/guarantees-and-warranties", ja: "/japan-guarantees-and-warranties" },
] as const satisfies readonly LocalePaths[];

export function resolvePairedPage(pagePath: string) {
  for (const paths of PAGE_PAIRS) {
    for (const [locale, path] of Object.entries(paths) as [SiteLocale, string][]) {
      if (path === pagePath) return { paths, locale };
    }
  }
  throw new Error(`No locale page pair for ${pagePath}`);
}

export function pairedPageAlternates(pagePath: string) {
  const { paths, locale } = resolvePairedPage(pagePath);
  return localeAlternates(paths, locale);
}

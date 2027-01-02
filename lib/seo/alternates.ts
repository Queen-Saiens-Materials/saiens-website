import { SITE_URL } from "./social";

export type SiteLocale = "zh-TW" | "ja" | "en";
export type LocalePaths = Partial<Record<SiteLocale, string>>;

export function localeAlternates(paths: LocalePaths, current: SiteLocale) {
  if (!paths["zh-TW"] || !paths[current]) {
    throw new Error("Locale alternates require a Chinese path and the current locale path.");
  }

  const languages = Object.fromEntries(
    (Object.entries(paths) as [SiteLocale, string][]).map(([locale, path]) => [
      locale,
      new URL(path, SITE_URL).href,
    ]),
  );

  return {
    canonical: new URL(paths[current], SITE_URL).href,
    languages: { ...languages, "x-default": new URL(paths["zh-TW"], SITE_URL).href },
  };
}

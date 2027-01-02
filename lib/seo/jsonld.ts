import { SITE_URL } from "./social";
import { isValidCalendarDate } from "./calendar-date";

export const SITE_LOGO = "/images/4e5eb5e9-ee4f-4310-8968-239e6d312f1d/logo+white+small.png";

export interface OrganizationInput {
  name: string;
  logo: string;
  socialLinks: Record<string, string>;
}

export function organizationJsonLd({ name, logo, socialLinks }: OrganizationInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    url: `${SITE_URL}/`,
    logo: new URL(logo, SITE_URL).href,
    sameAs: Object.values(socialLinks),
  };
}

export function webSiteJsonLd(name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url: `${SITE_URL}/`,
    inLanguage: "zh-TW",
  };
}

interface ShowroomInput {
  label: string;
  address: string;
  telLabel: string;
  mapUrl: string;
  image: { src: string };
}

export function showroomsJsonLd(showrooms: readonly ShowroomInput[], organization: ReturnType<typeof organizationJsonLd>) {
  return showrooms.map((showroom) => ({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `Saiens 山恩 ${showroom.label.replace(/\s*[(（].*$/, "")}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: showroom.address,
      addressCountry: "TW",
    },
    telephone: showroom.telLabel,
    url: `${SITE_URL}/visit-us`,
    image: new URL(showroom.image.src, SITE_URL).href,
    hasMap: showroom.mapUrl,
    parentOrganization: { "@type": "Organization", name: organization.name, url: organization.url },
  }));
}

interface BlogPostingInput {
  title: string;
  date: string;
  thumbnail: string;
  path: string;
  language: "zh-TW" | "ja";
  organization: ReturnType<typeof organizationJsonLd>;
}

export function blogPostingJsonLd({ title, date, thumbnail, path, language, organization }: BlogPostingInput) {
  const published = isValidCalendarDate(date) ? date : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    ...(published ? { datePublished: published } : {}),
    ...(thumbnail ? { image: new URL(thumbnail, SITE_URL).href } : {}),
    inLanguage: language,
    mainEntityOfPage: new URL(path, SITE_URL).href,
    author: organization,
    publisher: organization,
  };
}

export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

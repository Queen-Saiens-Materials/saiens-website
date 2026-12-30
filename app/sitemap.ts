import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/seo/social";

const STATIC_ROUTES = [
  "/",
  "/jp",
  "/usa",
  "/news",
  "/jp/news",
  "/visit-us",
  "/visit-us-jp",
  "/guarantees-and-warranties",
  "/japan-guarantees-and-warranties",
  "/warranty",
  "/warranty/care",
  "/japan-maintenance-manual",
  "/saiens-salon",
  "/group-events",
  "/taipeibex",
  "/mobius",
  "/mobius-2",
  "/mobius-contact",
  "/mobius-contact02",
  "/fluid-living-landing-page",
  "/fluid-living-registration",
  "/follow-us",
  "/follow-complete",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "/" ? 1 : 0.7,
  }));

  const postEntries = [
    ...getPosts("tw").map((post) => ({
      url: `${SITE_URL}/news/${post.slug}`,
      lastModified: post.date,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    ...getPosts("jp").map((post) => ({
      url: `${SITE_URL}/jp/news/${post.slug}`,
      lastModified: post.date,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];

  return [...staticEntries, ...postEntries];
}

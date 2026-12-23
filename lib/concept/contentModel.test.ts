import { describe, expect, it } from "vitest";

import homeContent from "../../content/pages/home-tw.json";

import {
  buildConceptBrands,
  buildHeroMedia,
  buildNewsContent,
  buildStoryChapters,
  buildTrustContent,
  getContentValue,
  prepareConceptPosts,
  type ChapterImage,
} from "./contentModel";

const brandOrder = ["Brand A 品牌甲", "Brand B 品牌乙"];
const brands = [
  {
    name: "Brand B 品牌乙",
    spec: "324 x 162cm",
    thickness: "1.2cm",
    scope: "牆面",
    features: "耐磨",
    href: "#",
  },
  {
    name: "Brand A 品牌甲",
    spec: "320 x 160cm",
    thickness: "2cm",
    features: "抗污",
    href: "/brand-a",
  },
];

const chapterNames = ["山", "石", "家"];
const chapterImages: ChapterImage[] = [
  { src: "/1.jpg", alt: "一", width: 1, height: 1 },
  { src: "/2.jpg", alt: "二", width: 1, height: 1 },
  { src: "/3.jpg", alt: "三", width: 1, height: 1 },
];
const services = [
  { titleZh: "研發", titleEn: "R&D", bodyZh: "甲", bodyEn: "A" },
  { titleZh: "製造", titleEn: "Making", bodyZh: "乙", bodyEn: "B" },
  { titleZh: "服務", titleEn: "Service", bodyZh: "丙", bodyEn: "C" },
];

describe("buildConceptBrands", () => {
  it("keeps current valid content ordered with the same derived values", () => {
    const result = buildConceptBrands({ brandOrder, brands, products: [] });

    expect(result.warnings).toEqual([]);
    expect(result.brands).toMatchObject([
      {
        name: "Brand A 品牌甲",
        number: "01",
        englishName: "Brand A",
        chineseName: "品牌甲",
        dimensions: {
          width: 320,
          height: 160,
          unit: "cm",
          label: "320\u00a0×\u00a0160\u00a0cm",
        },
        displayThickness: "2\u00a0cm",
      },
      {
        name: "Brand B 品牌乙",
        number: "02",
        dimensions: {
          width: 324,
          height: 162,
          unit: "cm",
          label: "324\u00a0×\u00a0162\u00a0cm",
        },
      },
    ]);
  });

  it("skips a missing brand and renumbers the remaining brands", () => {
    const result = buildConceptBrands({
      brandOrder,
      brands: brands.filter((brand) => brand.name !== "Brand A 品牌甲"),
      products: [],
    });

    expect(result.brands.map(({ name, number }) => ({ name, number }))).toEqual([
      { name: "Brand B 品牌乙", number: "01" },
    ]);
    expect(result.warnings).toContain(
      "[concept] 找不到品牌內容「Brand A 品牌甲」，已略過"
    );
  });

  it("keeps a brand with malformed spec and exposes null dimensions", () => {
    const result = buildConceptBrands({
      brandOrder: ["Brand A 品牌甲"],
      brands: [{ ...brands[1], spec: "大板 320 公分" }],
      products: [],
    });

    expect(result.brands[0]).toMatchObject({
      name: "Brand A 品牌甲",
      spec: "大板 320 公分",
      dimensions: null,
    });
    expect(result.warnings[0]).toContain("spec");
  });

  it("limits malformed spec source text in warnings to 60 characters", () => {
    const malformedSpec = "x".repeat(80);
    const result = buildConceptBrands({
      brandOrder: ["Brand A 品牌甲"],
      brands: [{ ...brands[1], spec: malformedSpec }],
      products: [],
    });

    expect(result.warnings.join("\n")).toContain(`spec「${"x".repeat(60)}」`);
    expect(result.warnings.join("\n")).not.toContain("x".repeat(61));
  });

  it("uses the safe href fallback for a whitespace-only value", () => {
    const result = buildConceptBrands({
      brandOrder: ["Brand A 品牌甲"],
      brands: [{ ...brands[1], href: "   " }],
      products: [],
    });

    expect(result.brands[0].href).toBe("#");
    expect(result.warnings.join("\n")).toContain("href");
  });

  it("returns an empty list when every configured brand is missing", () => {
    const result = buildConceptBrands({ brandOrder, brands: [], products: [] });

    expect(result.brands).toEqual([]);
    expect(result.warnings).toHaveLength(2);
  });

  it("drops a mapped product whose image field is missing", () => {
    const result = buildConceptBrands({
      brandOrder: ["Mikado Quartz 帝雉石"],
      brands: [
        {
          ...brands[1],
          name: "Mikado Quartz 帝雉石",
        },
      ],
      products: [{ code: "MQ-737", name: "Tranquilty Gold" }],
    });

    expect(result.brands[0].product).toBeNull();
    expect(result.warnings.join("\n")).toContain("image");
  });

  it("drops a mapped product whose image contains a query string", () => {
    const result = buildConceptBrands({
      brandOrder: ["Mikado Quartz 帝雉石"],
      brands: [
        {
          ...brands[1],
          name: "Mikado Quartz 帝雉石",
        },
      ],
      products: [
        {
          code: "MQ-737",
          name: "Tranquilty Gold",
          image: "/images/mq-737.jpg?v=2",
        },
      ],
    });

    expect(result.brands[0].product).toBeNull();
    expect(result.warnings.join("\n")).toContain("image");
  });
});

describe("buildStoryChapters", () => {
  it("keeps the current three services paired with the same chapter assets", () => {
    const result = buildStoryChapters({
      services,
      chapterNames,
      chapterImages,
    });

    expect(result.warnings).toEqual([]);
    expect(result.chapters).toEqual(
      services.map((service, index) => ({
        ...service,
        number: `0${index + 1}`,
        chapter: chapterNames[index],
        image: chapterImages[index],
      }))
    );
  });

  it("truncates extra CMS services to the available chapter assets", () => {
    const result = buildStoryChapters({
      services: [...services, services[0]],
      chapterNames,
      chapterImages,
    });

    expect(result.chapters).toHaveLength(3);
    expect(result.chapters.every((chapter) => chapter.image)).toBe(true);
    expect(result.warnings[0]).toContain("oneStopService.services");
  });

  it("returns no chapters when the CMS chapter list is empty", () => {
    const result = buildStoryChapters({
      services: [],
      chapterNames,
      chapterImages,
    });

    expect(result.chapters).toEqual([]);
    expect(result.warnings).toHaveLength(1);
  });

  it("skips a chapter array item that is not an object", () => {
    const result = buildStoryChapters({
      services: [services[0], "invalid", services[2]],
      chapterNames,
      chapterImages,
    });

    expect(result.chapters.map(({ number }) => number)).toEqual(["01", "02"]);
    expect(result.warnings.join("\n")).toContain(
      "oneStopService.services[1] 不是有效物件"
    );
  });
});

describe("prepareConceptPosts", () => {
  const post = {
    slug: "current-post",
    title: "現行文章",
    date: "2025-12-22",
    thumbnail: "/current.jpg",
  };

  it("keeps a current valid post unchanged", () => {
    expect(prepareConceptPosts([post])).toEqual({ posts: [post], warnings: [] });
  });

  it("falls back to the no-image layout when a thumbnail has a query string", () => {
    const result = prepareConceptPosts([
      { ...post, thumbnail: "/current.jpg?v=2" },
    ]);

    expect(result.posts[0].thumbnail).toBe("");
    expect(result.warnings.join("\n")).toContain("thumbnail");
  });

  it("skips missing title or slug and falls back when the cover is invalid", () => {
    const result = prepareConceptPosts([
      post,
      { ...post, slug: "" },
      { ...post, title: "" },
      { ...post, slug: "no-cover", thumbnail: undefined },
    ]);

    expect(result.posts).toEqual([
      post,
      { ...post, slug: "no-cover", thumbnail: "" },
    ]);
    expect(result.warnings).toHaveLength(3);
    expect(result.warnings.join("\n")).toMatch(/slug|title|thumbnail/);
  });
});

describe("other CMS-backed concept content", () => {
  it("uses a safe poster and disables video when hero paths are missing", () => {
    expect(
      buildHeroMedia({
        videoSrc: undefined,
        posterSrc: undefined,
        fallbackPosterSrc: "/fallback.jpg",
      })
    ).toMatchObject({
      media: { videoSrc: null, posterSrc: "/fallback.jpg" },
      warnings: [
        expect.stringContaining("videoSrc"),
        expect.stringContaining("posterSrc"),
      ],
    });
  });

  it("uses the safe poster when the configured poster has a query string", () => {
    const result = buildHeroMedia({
      videoSrc: "/hero.mp4",
      posterSrc: "/hero.jpg?v=2",
      fallbackPosterSrc: "/fallback.jpg",
    });

    expect(result.media).toEqual({
      videoSrc: "/hero.mp4",
      posterSrc: "/fallback.jpg",
    });
    expect(result.warnings.join("\n")).toContain("posterSrc");
  });

  it.each([
    "/hero.jpg#focus",
    " /hero.jpg",
    "/hero.jpg ",
    "/hero.\u0000jpg",
  ])("uses the safe poster for an unsafe image path: %j", (posterSrc) => {
    expect(
      buildHeroMedia({
        videoSrc: "/hero.mp4?v=2",
        posterSrc,
        fallbackPosterSrc: "/fallback.jpg",
      }).media
    ).toEqual({
      videoSrc: "/hero.mp4?v=2",
      posterSrc: "/fallback.jpg",
    });
  });

  it("turns malformed proof and news collections into render-safe values", () => {
    expect(
      buildTrustContent({ body: undefined, certifications: undefined })
    ).toMatchObject({
      content: { body: "", certifications: [] },
    });
    expect(buildNewsContent(undefined)).toMatchObject({
      content: { headingLine1: "", headingLine2: "", subhead: "" },
    });
  });
});

describe("current home-tw content", () => {
  it("produces the expected collections without fallback warnings", () => {
    const currentBrandOrder = [
      "Mikado Quartz 帝雉石",
      "QJ Quartz Stone 闊石",
      "ETERNOS 永恆石",
      "Atlas Plan 亞特蘭石",
    ];
    const brandsResult = buildConceptBrands({
      brandOrder: currentBrandOrder,
      brands: getContentValue(homeContent, ["brands", "items"]),
      products: getContentValue(homeContent, ["products", "items"]),
    });
    const storyResult = buildStoryChapters({
      services: getContentValue(homeContent, ["oneStopService", "services"]),
      chapterNames,
      chapterImages,
    });
    const trustResult = buildTrustContent({
      body: getContentValue(homeContent, ["trustBand", "body"]),
      certifications: getContentValue(homeContent, [
        "qualityAssurance",
        "certifications",
      ]),
    });
    const heroResult = buildHeroMedia({
      videoSrc: getContentValue(homeContent, ["heroBanner", "videoSrc"]),
      posterSrc: getContentValue(homeContent, ["heroBanner", "posterSrc"]),
      fallbackPosterSrc: "/fallback.jpg",
    });
    const newsResult = buildNewsContent(getContentValue(homeContent, ["news"]));
    const warnings = [
      ...brandsResult.warnings,
      ...storyResult.warnings,
      ...trustResult.warnings,
      ...heroResult.warnings,
      ...newsResult.warnings,
    ];

    expect(warnings).toEqual([]);
    expect(brandsResult.brands).toHaveLength(4);
    expect(storyResult.chapters).toHaveLength(3);
    expect(trustResult.content.certifications).toHaveLength(4);
  });
});

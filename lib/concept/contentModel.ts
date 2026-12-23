import { getBrandProductCode, type ProductImage } from "./brandImages";
import {
  formatMeasurements,
  parseSlabSpec,
  type SlabDimensions,
} from "./brandSpecs";

type UnknownRecord = Record<string, unknown>;

const SPEC_WARNING_PREVIEW_LENGTH = 60;
const CONTROL_CHARACTER_PATTERN = /[\u0000-\u001f\u007f-\u009f]/;

export interface ChapterImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ConceptBrand {
  name: string;
  spec: string;
  thickness: string;
  scope?: string;
  features: string;
  href: string;
  number: string;
  englishName: string;
  chineseName: string;
  dimensions: SlabDimensions | null;
  displayThickness: string;
  product: ProductImage | null;
}

export interface ConceptPost {
  slug: string;
  title: string;
  date: string;
  thumbnail: string;
}

interface BuildResult<T> {
  warnings: string[];
  value: T;
}

type NormalizedService = UnknownRecord & {
  titleZh: string;
  titleEn: string;
  bodyZh: string;
  bodyEn: string;
};

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(
  record: UnknownRecord,
  field: string,
  context: string,
  fallback = ""
): BuildResult<string> {
  const value = record[field];
  if (typeof value === "string") return { value, warnings: [] };
  return {
    value: fallback,
    warnings: [`[concept] ${context}缺少有效的 ${field}，已使用安全預設值`],
  };
}

export function getContentValue(source: unknown, path: readonly string[]) {
  return path.reduce<unknown>(
    (value, key) => (isRecord(value) ? value[key] : undefined),
    source
  );
}

function resolveBrandProduct(
  brandName: string,
  products: readonly unknown[]
): BuildResult<ProductImage | null> {
  const code = getBrandProductCode(brandName);
  if (!code) return { value: null, warnings: [] };

  const candidate = products.find(
    (product) => isRecord(product) && product.code === code
  );
  if (!isRecord(candidate)) {
    return {
      value: null,
      warnings: [
        `[concept] 品牌「${brandName}」找不到 products.items 代號「${code}」，已改用預設圖形`,
      ],
    };
  }

  const name = candidate.name;
  const image = candidate.image;
  if (typeof name !== "string" || name.length === 0) {
    return {
      value: null,
      warnings: [
        `[concept] 品牌「${brandName}」的花色「${code}」缺少 name，已改用預設圖形`,
      ],
    };
  }
  if (!isLocalImageSource(image)) {
    return {
      value: null,
      warnings: [
        `[concept] 品牌「${brandName}」的花色「${code}」缺少有效的 image，已改用預設圖形`,
      ],
    };
  }
  return { value: { code, name, image }, warnings: [] };
}

function normalizeBrand(
  name: string,
  source: UnknownRecord,
  products: readonly unknown[]
): BuildResult<Omit<ConceptBrand, "number">> {
  const spec = readString(source, "spec", `品牌「${name}」`);
  const thickness = readString(source, "thickness", `品牌「${name}」`);
  const features = readString(source, "features", `品牌「${name}」`);
  const href = readString(source, "href", `品牌「${name}」`, "#");
  const hasValidHref = href.value.trim().length > 0;
  const scopeValue = source.scope;
  const scope = typeof scopeValue === "string" ? scopeValue : undefined;
  const dimensions = parseSlabSpec(spec.value);
  const product = resolveBrandProduct(name, products);
  const nameParts = name.split(" ");
  const specWarnings =
    spec.warnings.length > 0 || dimensions
      ? []
      : [
          `[concept] 品牌「${name}」的 spec「${spec.value.slice(
            0,
            SPEC_WARNING_PREVIEW_LENGTH
          )}」無法解析，已保留原文字`,
        ];

  return {
    value: {
      name,
      spec: spec.value,
      thickness: thickness.value,
      ...(scope === undefined ? {} : { scope }),
      features: features.value,
      href: hasValidHref ? href.value : "#",
      englishName: nameParts.slice(0, -1).join(" "),
      chineseName: nameParts.at(-1) ?? name,
      dimensions,
      displayThickness: formatMeasurements(thickness.value),
      product: product.value,
    },
    warnings: [
      ...spec.warnings,
      ...thickness.warnings,
      ...features.warnings,
      ...href.warnings,
      ...(href.warnings.length === 0 && !hasValidHref
        ? [`[concept] 品牌「${name}」缺少有效的 href，已使用安全預設值`]
        : []),
      ...specWarnings,
      ...product.warnings,
    ],
  };
}

export function buildConceptBrands({
  brandOrder,
  brands,
  products,
}: {
  brandOrder: readonly string[];
  brands: unknown;
  products: unknown;
}): { brands: ConceptBrand[]; warnings: string[] } {
  const brandItems = Array.isArray(brands) ? brands : [];
  const productItems = Array.isArray(products) ? products : [];
  const matched: Array<{
    brand: Omit<ConceptBrand, "number"> | null;
    warnings: string[];
  }> = brandOrder.map((name) => {
    const source = brandItems.find(
      (item) => isRecord(item) && item.name === name
    );
    if (!isRecord(source)) {
      return {
        brand: null,
        warnings: [`[concept] 找不到品牌內容「${name}」，已略過`],
      };
    }
    const normalized = normalizeBrand(name, source, productItems);
    return { brand: normalized.value, warnings: normalized.warnings };
  });

  return {
    brands: matched
      .flatMap(({ brand }) => (brand ? [brand] : []))
      .map((brand, index) => ({ ...brand, number: `0${index + 1}` })),
    warnings: matched.flatMap(({ warnings }) => warnings),
  };
}

function normalizeService(
  source: unknown,
  sourceIndex: number
): BuildResult<NormalizedService> | null {
  if (!isRecord(source)) return null;
  const context = `oneStopService.services[${sourceIndex}] `;
  const titleZh = readString(source, "titleZh", context);
  const titleEn = readString(source, "titleEn", context);
  const bodyZh = readString(source, "bodyZh", context);
  const bodyEn = readString(source, "bodyEn", context);
  return {
    value: {
      ...source,
      titleZh: titleZh.value,
      titleEn: titleEn.value,
      bodyZh: bodyZh.value,
      bodyEn: bodyEn.value,
    },
    warnings: [
      ...titleZh.warnings,
      ...titleEn.warnings,
      ...bodyZh.warnings,
      ...bodyEn.warnings,
    ],
  };
}

export function buildStoryChapters<TImage extends ChapterImage>({
  services,
  chapterNames,
  chapterImages,
}: {
  services: unknown;
  chapterNames: readonly string[];
  chapterImages: readonly TImage[];
}) {
  const serviceItems = Array.isArray(services) ? services : [];
  const availableCount = Math.min(
    serviceItems.length,
    chapterNames.length,
    chapterImages.length
  );
  const countWarnings =
    serviceItems.length === chapterNames.length &&
    serviceItems.length === chapterImages.length
      ? []
      : [
          `[concept] oneStopService.services 有 ${serviceItems.length} 筆，章節名稱有 ${chapterNames.length} 筆、圖片有 ${chapterImages.length} 筆；只渲染 ${availableCount} 個章節`,
        ];
  const entries: Array<{
    chapter: (NormalizedService & { chapter: string; image: TImage }) | null;
    warnings: string[];
  }> = serviceItems.slice(0, availableCount).map((service, index) => {
    const normalized = normalizeService(service, index);
    if (!normalized) {
      return {
        chapter: null,
        warnings: [
          `[concept] oneStopService.services[${index}] 不是有效物件，已略過`,
        ],
      };
    }
    return {
      chapter: {
        ...normalized.value,
        chapter: chapterNames[index],
        image: chapterImages[index],
      },
      warnings: normalized.warnings,
    };
  });

  return {
    chapters: entries
      .flatMap(({ chapter }) => (chapter ? [chapter] : []))
      .map((chapter, index) => ({ ...chapter, number: `0${index + 1}` })),
    warnings: [
      ...countWarnings,
      ...entries.flatMap(({ warnings }) => warnings),
    ],
  };
}

export function buildHeroMedia({
  videoSrc,
  posterSrc,
  fallbackPosterSrc,
}: {
  videoSrc: unknown;
  posterSrc: unknown;
  fallbackPosterSrc: string;
}) {
  const validVideo = isLocalMediaSource(videoSrc) ? videoSrc : null;
  const validPoster = isLocalImageSource(posterSrc)
    ? posterSrc
    : fallbackPosterSrc;
  return {
    media: { videoSrc: validVideo, posterSrc: validPoster },
    warnings: [
      ...(validVideo
        ? []
        : ["[concept] heroBanner.videoSrc 缺少有效路徑，已停用主視覺影片"]),
      ...(validPoster === posterSrc
        ? []
        : ["[concept] heroBanner.posterSrc 缺少有效路徑，已使用預設圖片"]),
    ],
  };
}

export function buildTrustContent({
  body,
  certifications,
}: {
  body: unknown;
  certifications: unknown;
}) {
  const bodyValue = typeof body === "string" ? body : "";
  const certificationItems = Array.isArray(certifications)
    ? certifications
    : [];
  const entries = certificationItems.map((item, index) => {
    if (
      !isRecord(item) ||
      typeof item.name !== "string" ||
      item.name.length === 0
    ) {
      return {
        certification: null,
        warnings: [
          `[concept] qualityAssurance.certifications[${index}].name 缺漏，已略過`,
        ],
      };
    }
    return {
      certification: {
        name: item.name,
        description:
          typeof item.description === "string" ? item.description : "",
      },
      warnings:
        typeof item.description === "string"
          ? []
          : [
              `[concept] qualityAssurance.certifications[${index}].description 缺漏，已留白`,
            ],
    };
  });
  return {
    content: {
      body: bodyValue,
      certifications: entries.flatMap(({ certification }) =>
        certification ? [certification] : []
      ),
    },
    warnings: [
      ...(typeof body === "string"
        ? []
        : ["[concept] trustBand.body 缺漏，已留白"]),
      ...(Array.isArray(certifications)
        ? []
        : ["[concept] qualityAssurance.certifications 缺漏，已使用空清單"]),
      ...entries.flatMap(({ warnings }) => warnings),
    ],
  };
}

export function buildNewsContent(source: unknown) {
  const record = isRecord(source) ? source : {};
  const fields = ["headingLine1", "headingLine2", "subhead"] as const;
  const values = fields.map((field) => readString(record, field, "news."));
  return {
    content: {
      headingLine1: values[0].value,
      headingLine2: values[1].value,
      subhead: values[2].value,
    },
    warnings: values.flatMap(({ warnings }) => warnings),
  };
}

function isLocalMediaSource(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length > 1 &&
    value.startsWith("/") &&
    !value.startsWith("//")
  );
}

function isLocalImageSource(value: unknown): value is string {
  return (
    isLocalMediaSource(value) &&
    value === value.trim() &&
    !value.includes("?") &&
    !value.includes("#") &&
    !CONTROL_CHARACTER_PATTERN.test(value)
  );
}

export function prepareConceptPosts(posts: readonly unknown[]) {
  const entries = posts.map((post, index) => {
    if (!isRecord(post)) {
      return {
        post: null,
        warnings: [`[concept] 文章清單第 ${index + 1} 筆不是有效物件，已略過`],
      };
    }
    if (typeof post.slug !== "string" || post.slug.trim().length === 0) {
      return {
        post: null,
        warnings: [`[concept] 文章清單第 ${index + 1} 筆缺少 slug，已略過`],
      };
    }
    if (typeof post.title !== "string" || post.title.trim().length === 0) {
      return {
        post: null,
        warnings: [`[concept] 文章「${post.slug}」缺少 title，已略過`],
      };
    }
    const date = typeof post.date === "string" ? post.date : "";
    const thumbnail = isLocalImageSource(post.thumbnail) ? post.thumbnail : "";
    return {
      post: {
        slug: post.slug,
        title: post.title,
        date,
        thumbnail,
      },
      warnings: thumbnail
        ? []
        : [
            `[concept] 文章「${post.slug}」缺少有效的 thumbnail，已改用無圖版型`,
          ],
    };
  });
  return {
    posts: entries.flatMap(({ post }) => (post ? [post] : [])),
    warnings: entries.flatMap(({ warnings }) => warnings),
  };
}

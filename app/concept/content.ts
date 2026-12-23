import homeContent from "@/content/pages/home-tw.json";
import {
  buildConceptBrands,
  buildHeroMedia,
  buildNewsContent,
  buildStoryChapters,
  buildTrustContent,
  getContentValue,
} from "@/lib/concept/contentModel";

export interface ConceptImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  crop?: ResponsiveImageCrop;
  caption?: string;
}

export interface ImageCrop {
  aspect?: string;
  focus: { x: number; y: number; zoom: number };
}

export interface ResponsiveImageCrop {
  desktop: ImageCrop;
  mobile?: ImageCrop;
}

const focus = (x = 50, y = 50, zoom = 1) => ({ x, y, zoom });

function logContentWarnings(warnings: readonly string[]) {
  if (typeof window !== "undefined") return;
  warnings.forEach((warning) => console.warn(warning));
}

export const defaultImageCrop: ResponsiveImageCrop = {
  desktop: { focus: focus() },
};

export const conceptCopy = {
  heroEyebrow: "Saiens 山恩 · Since 2019",
  heroTitle: ["成為每個家", "的祝福。"],
  heroEnglish: "Bless Every Home & Family",
  heroBody: "以科學結合美學，把材料做成家的樣子。",
  mission: "讀懂一個人的生活與嚮往，用對的材料和對的設計，讓家長成他的模樣。",
  missionParts: [
    "讀懂一個人的",
    "生活與嚮往，",
    "用對的材料",
    "和對的設計，",
    "讓家長成",
    "他的模樣。",
  ],
  storyTitle: "從山，到石，到家。",
  spacesTitle: "材料，走進生活的樣子。",
  closingTitle: ["因為每一個家，", "都值得被祝福。"],
} as const;

const heroMediaResult = buildHeroMedia({
  videoSrc: getContentValue(homeContent, ["heroBanner", "videoSrc"]),
  posterSrc: getContentValue(homeContent, ["heroBanner", "posterSrc"]),
  fallbackPosterSrc:
    "/images/1752483347162-YN8Z4OF1BMHYG447WBN7/hero-poster.jpg",
});
logContentWarnings(heroMediaResult.warnings);
export const heroMedia = heroMediaResult.media;

export const missionImage: ConceptImage = {
  src: "/images/1756177085016-Z85QNXPI052E336F5CHS/20240427-DSC02470+PS.jpg",
  alt: "山恩台北展間：白色石紋與黑色亮面地坪交織成 S 形曲線，延伸成一座流線石檯",
  width: 2500,
  height: 3748,
  crop: {
    desktop: { aspect: "3 / 4", focus: focus(50, 62) },
    mobile: { aspect: "4 / 5", focus: focus(50, 62) },
  },
  caption: "山恩台北展間｜Photo: REAE Vision",
};

const chapterNames = ["山", "石", "家"] as const;
const chapterImages: ConceptImage[] = [
  {
    src: "/images/1756176917665-29FL3I2B0DHICBBG1DW4/20240427-DSC02567+PS.jpg",
    alt: "白色拱門前的圓形石檯上擺著三塊白色原石",
    width: 2500,
    height: 3748,
    crop: {
      desktop: { aspect: "16 / 9", focus: focus(58, 100, 1.3) },
      mobile: { aspect: "4 / 3", focus: focus(58, 100, 1.3) },
    },
  },
  {
    src: "/images/1753077778774-MONOBKR61U2M2G0XF471/LINE_ALBUM_221108.jpg",
    alt: "灰藍色石材表面雕出的同心圓弧階梯紋",
    width: 2048,
    height: 1152,
    crop: {
      desktop: { aspect: "16 / 9", focus: focus() },
      mobile: { aspect: "4 / 3", focus: focus() },
    },
  },
  {
    src: "/images/1752483347175-WQ8N0YW2UMK6IFI1EFCS/DSC02248+_1_.jpg",
    alt: "白色紋理石材檯面與背牆的廚房，前方三張深色木吧椅",
    width: 2500,
    height: 1667,
    crop: {
      desktop: { aspect: "16 / 9", focus: focus(50, 62) },
      mobile: { aspect: "4 / 3", focus: focus(50, 62) },
    },
  },
];

const storyResult = buildStoryChapters({
  services: getContentValue(homeContent, ["oneStopService", "services"]),
  chapterNames,
  chapterImages,
});
logContentWarnings(storyResult.warnings);
export const storyChapters = storyResult.chapters;

export const spaceImages: ConceptImage[] = [
  {
    src: "/images/1752483346819-X19EZZDZWEXBNMXDGGW0/_.jpg",
    alt: "車廂內的白色橢圓石桌與酒杯，後方三扇窗外是海景",
    width: 2500,
    height: 2000,
    crop: {
      desktop: { aspect: "4 / 3", focus: focus(50, 60) },
      mobile: { aspect: "4 / 3", focus: focus(50, 60) },
    },
    caption: "鳴日廚房｜Mikado Quartz MQ-L717 Calacatta Fantasy",
  },
  {
    src: "/images/b805bc54-2836-4b75-b2ba-79876e1b3b64/DSC09426.jpg",
    alt: "米色客廳裡的橢圓石面茶几，後方牆上有三個打光的拱形壁龕",
    width: 2500,
    height: 3331,
    crop: {
      desktop: { aspect: "3 / 4", focus: focus(50, 62) },
      mobile: { aspect: "3 / 4", focus: focus(50, 62) },
    },
  },
  {
    src: "/images/1766381421283-50IAX4WVP517852TTVSN/DSC08664.jpg",
    alt: "暗色調餐廳裡的白色圓弧石材吧檯與黃銅吊燈",
    width: 1920,
    height: 1080,
    crop: {
      desktop: { aspect: "16 / 9", focus: focus(55, 50) },
      mobile: { aspect: "16 / 9", focus: focus(55, 50) },
    },
    caption: "Frassi｜QJ Quartz Stone QJ-2203WP Jade Silk",
  },
  {
    src: "/images/1756176951142-LLJ2GVZG46U1W2X15ATI/20240428-DSC02635+PS.jpg",
    alt: "黑底白脈的石材餐桌與兩張黑色餐椅",
    width: 2500,
    height: 3748,
    crop: {
      desktop: { aspect: "3 / 2", focus: focus(50, 100) },
      mobile: { aspect: "3 / 2", focus: focus(50, 100) },
    },
    caption: "山恩台北展間｜Photo: REAE Vision",
  },
  {
    src: "/images/1752483346769-W5J3BKTZ9QWSBTR68TLM/DSC02791-4.jpg",
    alt: "白底淡金棕細紋的石材中島轉角，上方一只黑色圓瓶",
    width: 2500,
    height: 1667,
    crop: {
      desktop: { aspect: "3 / 2", focus: focus(42, 50) },
      mobile: { aspect: "3 / 2", focus: focus(42, 50) },
    },
  },
];

const brandOrder = [
  "Mikado Quartz 帝雉石",
  "QJ Quartz Stone 闊石",
  "ETERNOS 永恆石",
  "Atlas Plan 亞特蘭石",
] as const;

const brandResult = buildConceptBrands({
  brandOrder,
  brands: getContentValue(homeContent, ["brands", "items"]),
  products: getContentValue(homeContent, ["products", "items"]),
});
logContentWarnings(brandResult.warnings);
export const conceptBrands = brandResult.brands;

export const brandImageCrops: Readonly<Record<string, ResponsiveImageCrop>> = {
  "MQ-737": { desktop: { aspect: "2 / 1", focus: focus(50, 76) } },
  "QJ-3L323": { desktop: { aspect: "2 / 1", focus: focus(50, 92) } },
  "ET-6015": { desktop: { aspect: "2 / 1", focus: focus(55, 66, 1.15) } },
};

export const defaultBrandImageCrop: ResponsiveImageCrop = {
  desktop: { aspect: "2 / 1", focus: focus() },
};

export const proofImage: ConceptImage = {
  src: "/images/0dfd31ff-1d98-4b34-b22c-e80ec694fd09/IMG_6405.jpg",
  alt: "深色流線石檯的邊緣特寫：白灰紋檯面與黑色粗面側板之間勾出一道白色曲線",
  width: 2500,
  height: 1875,
  crop: {
    desktop: { focus: focus(68, 50) },
    mobile: { aspect: "2 / 1", focus: focus(60, 45) },
  },
};

export const closingImage: ConceptImage = {
  src: "/images/1752483355394-S7BQJS9E2WDWS4K5L0Z7/20240427-DSC02520+_.jpg",
  alt: "山恩台北展間全景：黑白石材鋪成的 S 形地坪、中央的石桌與落地窗",
  width: 2500,
  height: 1668,
  crop: {
    desktop: { aspect: "16 / 9", focus: focus() },
    mobile: { aspect: "4 / 5", focus: focus(55, 60) },
  },
  caption: "山恩台北展間｜Photo: REAE Vision",
};

const trustResult = buildTrustContent({
  body: getContentValue(homeContent, ["trustBand", "body"]),
  certifications: getContentValue(homeContent, [
    "qualityAssurance",
    "certifications",
  ]),
});
logContentWarnings(trustResult.warnings);
export const trustContent = trustResult.content;

const newsResult = buildNewsContent(getContentValue(homeContent, ["news"]));
logContentWarnings(newsResult.warnings);
export const newsContent = newsResult.content;

export const newsImageCrop: ResponsiveImageCrop = {
  desktop: { aspect: "4 / 5", focus: focus(50, 25) },
};

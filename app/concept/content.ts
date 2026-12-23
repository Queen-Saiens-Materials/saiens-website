import homeContent from "@/content/pages/home-tw.json";
import { getBrandProduct } from "@/lib/concept/brandImages";
import { formatMeasurements, parseSlabSpec } from "@/lib/concept/brandSpecs";

export interface ConceptImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
  caption?: string;
}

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

export const heroMedia = {
  videoSrc: homeContent.heroBanner.videoSrc,
  posterSrc: homeContent.heroBanner.posterSrc,
} as const;

export const missionImage: ConceptImage = {
  src: "/images/1756177085016-Z85QNXPI052E336F5CHS/20240427-DSC02470+PS.jpg",
  alt: "山恩台北展間：白色石紋與黑色亮面地坪交織成 S 形曲線，延伸成一座流線石檯",
  width: 2500,
  height: 3748,
  position: "50% 62%",
  caption: "山恩台北展間｜Photo: REAE Vision",
};

const chapterNames = ["山", "石", "家"] as const;
const chapterImages: ConceptImage[] = [
  {
    src: "/images/1756176917665-29FL3I2B0DHICBBG1DW4/20240427-DSC02567+PS.jpg",
    alt: "白色拱門前的圓形石檯上擺著三塊白色原石",
    width: 2500,
    height: 3748,
    position: "50% 100%",
  },
  {
    src: "/images/1753077778774-MONOBKR61U2M2G0XF471/LINE_ALBUM_221108.jpg",
    alt: "灰藍色石材表面雕出的同心圓弧階梯紋",
    width: 2048,
    height: 1152,
    position: "50% 50%",
  },
  {
    src: "/images/1752483347175-WQ8N0YW2UMK6IFI1EFCS/DSC02248+_1_.jpg",
    alt: "白色紋理石材檯面與背牆的廚房，前方三張深色木吧椅",
    width: 2500,
    height: 1667,
    position: "50% 50%",
  },
];

export const storyChapters = homeContent.oneStopService.services.map(
  (service, index) => ({
    ...service,
    number: `0${index + 1}`,
    chapter: chapterNames[index],
    image: chapterImages[index],
  })
);

export const spaceImages: ConceptImage[] = [
  {
    src: "/images/1752483346819-X19EZZDZWEXBNMXDGGW0/_.jpg",
    alt: "車廂內的白色橢圓石桌與酒杯，後方三扇窗外是海景",
    width: 2500,
    height: 2000,
    position: "50% 56%",
    caption: "鳴日廚房｜Mikado Quartz MQ-L717 Calacatta Fantasy",
  },
  {
    src: "/images/b805bc54-2836-4b75-b2ba-79876e1b3b64/DSC09426.jpg",
    alt: "米色客廳裡的橢圓石面茶几，後方牆上有三個打光的拱形壁龕",
    width: 2500,
    height: 3331,
    position: "50% 54%",
  },
  {
    src: "/images/1766381421283-50IAX4WVP517852TTVSN/DSC08664.jpg",
    alt: "暗色調餐廳裡的白色圓弧石材吧檯與黃銅吊燈",
    width: 1920,
    height: 1080,
    position: "55% 50%",
    caption: "Frassi｜QJ Quartz Stone QJ-2203WP Jade Silk",
  },
  {
    src: "/images/1756176951142-LLJ2GVZG46U1W2X15ATI/20240428-DSC02635+PS.jpg",
    alt: "黑底白脈的石材餐桌，上方是白色碟形吊燈",
    width: 2500,
    height: 3748,
    position: "50% 90%",
    caption: "山恩台北展間｜Photo: REAE Vision",
  },
  {
    src: "/images/1752483346769-W5J3BKTZ9QWSBTR68TLM/DSC02791-4.jpg",
    alt: "白底淡金棕細紋的石材中島轉角，上方一只黑色圓瓶",
    width: 2500,
    height: 1667,
    position: "42% 50%",
  },
];

const brandOrder = [
  "Mikado Quartz 帝雉石",
  "QJ Quartz Stone 闊石",
  "ETERNOS 永恆石",
  "Atlas Plan 亞特蘭石",
] as const;

export const conceptBrands = brandOrder.map((name, index) => {
  const brand = homeContent.brands.items.find((item) => item.name === name);
  if (!brand) throw new Error(`Missing concept brand content: ${name}`);
  const nameParts = brand.name.split(" ");
  return {
    ...brand,
    number: `0${index + 1}`,
    englishName: nameParts.slice(0, -1).join(" "),
    chineseName: nameParts.at(-1) ?? brand.name,
    dimensions: parseSlabSpec(brand.spec),
    displayThickness: formatMeasurements(brand.thickness),
    product: getBrandProduct(brand.name, homeContent.products.items),
  };
});

export const proofImage: ConceptImage = {
  src: "/images/0dfd31ff-1d98-4b34-b22c-e80ec694fd09/IMG_6405.jpg",
  alt: "深色流線石檯的邊緣特寫：白灰紋檯面與黑色粗面側板之間勾出一道白色曲線",
  width: 2500,
  height: 1875,
  position: "52% 50%",
};

export const closingImage: ConceptImage = {
  src: "/images/1752483355394-S7BQJS9E2WDWS4K5L0Z7/20240427-DSC02520+_.jpg",
  alt: "山恩台北展間全景：黑白石材鋪成的 S 形地坪、中央的石桌與落地窗",
  width: 2500,
  height: 1668,
  position: "50% 50%",
  caption: "山恩台北展間｜Photo: REAE Vision",
};

export const trustContent = {
  body: homeContent.trustBand.body,
  certifications: homeContent.qualityAssurance.certifications,
} as const;

export const newsContent = homeContent.news;

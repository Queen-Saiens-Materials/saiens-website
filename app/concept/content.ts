import homeContent from "@/content/pages/home-tw.json";
import { formatMeasurements, parseSlabSpec } from "@/lib/concept/brandSpecs";

export const conceptCopy = {
  heroEyebrow: "Saiens 山恩 · Since 2019",
  heroTitle: ["成為每個家", "的祝福。"],
  heroEnglish: "Bless Every Home & Family",
  heroBody: "以科學結合美學，把材料做成家的樣子。",
  mission:
    "讀懂一個人的生活與嚮往，用對的材料和對的設計，讓家長成他的模樣。",
  missionParts: ["讀懂一個人的", "生活與嚮往，", "用對的材料", "和對的設計，", "讓家長成", "他的模樣。"],
  storyTitle: "從山，到石，到家。",
  closingTitle: ["因為每一個家，", "都值得被祝福。"],
} as const;

const chapterNames = ["山", "石", "家"] as const;

export const storyChapters = homeContent.oneStopService.services.map((service, index) => ({
  ...service,
  number: `0${index + 1}`,
  chapter: chapterNames[index],
}));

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
  const chineseName = nameParts.at(-1) ?? brand.name;
  const englishName = nameParts.slice(0, -1).join(" ");
  return {
    ...brand,
    number: `0${index + 1}`,
    englishName,
    chineseName,
    dimensions: parseSlabSpec(brand.spec),
    displayThickness: formatMeasurements(brand.thickness),
  };
});

export const trustContent = {
  body: homeContent.trustBand.body.replace(/\s+/g, " ").split("因為")[0].trim(),
  certifications: homeContent.qualityAssurance.certifications,
} as const;

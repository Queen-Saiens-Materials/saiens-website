export interface ProductImage {
  code: string;
  name: string;
  image: string;
}

const BRAND_PRODUCT_CODES: Readonly<Record<string, string | null>> = {
  "Mikado Quartz 帝雉石": "MQ-737",
  "QJ Quartz Stone 闊石": "QJ-3L323",
  "ETERNOS 永恆石": "ET-6015",
  "Atlas Plan 亞特蘭石": null,
};

export function getBrandProduct(
  brandName: string,
  products: readonly ProductImage[]
): ProductImage | null {
  const code = BRAND_PRODUCT_CODES[brandName];
  if (!code) return null;
  return products.find((product) => product.code === code) ?? null;
}

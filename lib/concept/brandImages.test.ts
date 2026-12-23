import { describe, expect, it } from "vitest";

import { getBrandProduct, type ProductImage } from "./brandImages";

const products: ProductImage[] = [
  { code: "ET-6015", name: "Calacatta Gold", image: "/et.jpg" },
  { code: "MQ-737", name: "Tranquilty Gold", image: "/mq.jpg" },
  { code: "QJ-3L323", name: "Terrazo", image: "/qj.jpg" },
];

describe("getBrandProduct", () => {
  it.each([
    ["Mikado Quartz 帝雉石", "MQ-737"],
    ["QJ Quartz Stone 闊石", "QJ-3L323"],
    ["ETERNOS 永恆石", "ET-6015"],
    ["Atlas Plan 亞特蘭石", null],
  ])("maps %s to its approved product", (brandName, expectedCode) => {
    expect(getBrandProduct(brandName, products)?.code ?? null).toBe(
      expectedCode
    );
  });

  it("returns null for an unknown brand or missing product", () => {
    expect(getBrandProduct("Unknown", products)).toBeNull();
    expect(
      getBrandProduct(
        "Mikado Quartz 帝雉石",
        products.filter((item) => item.code !== "MQ-737")
      )
    ).toBeNull();
  });

  it("does not depend on product JSON order", () => {
    expect(
      getBrandProduct("QJ Quartz Stone 闊石", [...products].reverse())?.image
    ).toBe("/qj.jpg");
  });
});

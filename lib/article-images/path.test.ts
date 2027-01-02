import path from "node:path";
import { describe, expect, it } from "vitest";
import { isOptimizableArticleImage, resolvePublicImagePath } from "./path";

const publicDir = path.join(process.cwd(), "public");

describe("article image paths", () => {
  it("maps a normal local path into public", () => {
    expect(resolvePublicImagePath("/images/photo.jpg", publicDir)).toBe(
      path.join(publicDir, "images/photo.jpg"),
    );
  });

  it("decodes percent encoding while preserving literal plus signs", () => {
    expect(
      resolvePublicImagePath("/images/%E5%B0%8F%E6%AA%94%20(1)+PS.jpg", publicDir),
    ).toBe(path.join(publicDir, "images/小檔 (1)+PS.jpg"));
    expect(resolvePublicImagePath("/images/a%2Bb%20%281%29.jpg", publicDir)).toBe(
      path.join(publicDir, "images/a+b (1).jpg"),
    );
  });

  it.each(["/images/../private.jpg", "/images/%2e%2e/private.jpg", "/images/%2F..%2Fprivate.jpg", "//other/image.jpg", "/images/%00.jpg"])(
    "rejects unsafe path %s",
    (src) => expect(resolvePublicImagePath(src, publicDir)).toBeNull(),
  );

  it.each(["https://example.com/a.jpg", "data:image/png;base64,AAA", "/images/a.jpg?v=1", "/images/a.jpg#top", "/images/%ZZ.jpg"])(
    "rejects nonlocal or decorated path %s",
    (src) => expect(resolvePublicImagePath(src, publicDir)).toBeNull(),
  );
});

describe("article image optimization eligibility", () => {
  it.each(["jpg", "png", "webp", "avif"])(
    "accepts detected raster format %s",
    (type) => expect(isOptimizableArticleImage(type, `/image.${type}`)).toBe(true),
  );

  it.each(["svg", "gif", "bmp", undefined])(
    "rejects unsupported format %s",
    (type) => expect(isOptimizableArticleImage(type, "/image.png")).toBe(false),
  );
  it("accepts JPEG and uppercase extensions and supported raster bytes despite a mismatched extension", () => {
    expect(isOptimizableArticleImage("jpg", "/image.JPEG")).toBe(true);
    expect(isOptimizableArticleImage("webp", "/image.png")).toBe(true);
  });
  it("rejects extensionless paths", () => {
    expect(isOptimizableArticleImage("webp", "/image")).toBe(false);
  });
});

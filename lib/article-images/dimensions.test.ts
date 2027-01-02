import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getArticleImage, readWebpExifOrientation } from "./dimensions";
import { imageSize } from "image-size";

let publicDir: string;

beforeEach(() => {
  publicDir = fs.mkdtempSync(path.join(os.tmpdir(), "article-images-"));
});

afterEach(() => {
  fs.rmSync(publicDir, { recursive: true, force: true });
  vi.restoreAllMocks();
});

const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9eZn0AAAAASUVORK5CYII=",
  "base64",
);

function writeImage(name: string, data: Buffer): void {
  fs.writeFileSync(path.join(publicDir, name), data);
}

function rotatedPng(orientation: number): Buffer {
  const ihdr = Buffer.from("0000000d494844520000000200000003080200000000000000", "hex");
  const exif = Buffer.from("49492a0008000000010012010300010000000000000000000000", "hex");
  exif.writeUInt16LE(orientation, 18);
  const exifChunk = Buffer.concat([
    Buffer.from([0, 0, 0, exif.length]),
    Buffer.from("eXIf"),
    exif,
    Buffer.alloc(4),
  ]);
  return Buffer.concat([png.subarray(0, 8), ihdr, exifChunk]);
}

function webpWithExif(exif: Buffer | undefined): Buffer {
  const source = fs.readFileSync(path.join(process.cwd(), "public/project-piko/assets/img/craft-oak.webp"));
  if (!exif) return source;
  const length = Buffer.alloc(4);
  length.writeUInt32LE(exif.length);
  const webp = Buffer.concat([source, Buffer.from("EXIF"), length, exif, Buffer.alloc(exif.length % 2)]);
  webp.writeUInt32LE(webp.length - 8, 4);
  return webp;
}

function webpExif(orientation: number, byteOrder: "II" | "MM", prefix = false): Buffer {
  const exif = Buffer.alloc(26);
  exif.write(byteOrder, 0, "ascii");
  if (byteOrder === "II") {
    exif.writeUInt16LE(42, 2);
    exif.writeUInt32LE(8, 4);
    exif.writeUInt16LE(1, 8);
    exif.writeUInt16LE(0x0112, 10);
    exif.writeUInt16LE(3, 12);
    exif.writeUInt32LE(1, 14);
    exif.writeUInt16LE(orientation, 18);
  } else {
    exif.writeUInt16BE(42, 2);
    exif.writeUInt32BE(8, 4);
    exif.writeUInt16BE(1, 8);
    exif.writeUInt16BE(0x0112, 10);
    exif.writeUInt16BE(3, 12);
    exif.writeUInt32BE(1, 14);
    exif.writeUInt16BE(orientation, 18);
  }
  return webpWithExif(prefix ? Buffer.concat([Buffer.from("Exif\0\0"), exif]) : exif);
}

describe("getArticleImage", () => {
  it("reads a normal image", () => {
    writeImage("photo.png", png);
    expect(getArticleImage("/photo.png", publicDir)).toEqual({ width: 1, height: 1, optimizable: true });
  });

  it("does not optimize detected WebP without an extension", () => {
    const source = path.join(process.cwd(), "public/project-piko/assets/img/craft-oak.webp");
    writeImage("extensionless", fs.readFileSync(source));
    expect(getArticleImage("/extensionless", publicDir)).toMatchObject({ optimizable: false });
  });

  it("optimizes a file whose extension disagrees with its supported raster bytes", () => {
    writeImage("wrong.webp", png);
    expect(getArticleImage("/wrong.webp", publicDir)).toMatchObject({ optimizable: true });
  });

  it("accepts a case-insensitive matching raster extension", () => {
    writeImage("photo.PNG", png);
    expect(getArticleImage("/photo.PNG", publicDir)).toMatchObject({ optimizable: true });
  });

  it.each(["II", "MM"] as const)("reads WebP EXIF orientation in %s byte order", (byteOrder) => {
    const normal = webpExif(1, byteOrder, byteOrder === "MM");
    const rotated = webpExif(6, byteOrder, byteOrder === "MM");
    expect(readWebpExifOrientation(normal)).toBe(1);
    expect(readWebpExifOrientation(rotated)).toBe(6);
    expect(imageSize(rotated).orientation).toBeUndefined();
    writeImage("normal.webp", normal);
    writeImage("rotated.webp", rotated);
    expect(getArticleImage("/normal.webp", publicDir)).toMatchObject({ optimizable: true });
    const size = imageSize(rotated);
    expect(getArticleImage("/rotated.webp", publicDir)).toEqual({ width: size.height, height: size.width, optimizable: true });
  });

  it("treats missing or malformed WebP EXIF as unrotated and optimizable", () => {
    const noExif = webpWithExif(undefined);
    const malformed = webpWithExif(Buffer.from("Exif\0\0broken"));
    expect(readWebpExifOrientation(noExif)).toBeUndefined();
    expect(readWebpExifOrientation(malformed)).toBeUndefined();
    writeImage("missing.webp", noExif);
    writeImage("malformed.webp", malformed);
    const size = imageSize(noExif);
    expect(getArticleImage("/missing.webp", publicDir)).toEqual({ width: size.width, height: size.height, optimizable: true });
    expect(getArticleImage("/malformed.webp", publicDir)).toEqual({ width: size.width, height: size.height, optimizable: true });
  });

  it("falls back with a one-line reason for a missing file", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(getArticleImage("/missing.png", publicDir)).toEqual({ optimizable: false });
    expect(warn).toHaveBeenCalledOnce();
    expect(warn.mock.calls[0][0]).toMatch(/^\[article-images\] Could not read \/missing\.png: .+$/);
    expect(warn.mock.calls[0][0]).not.toContain("\n");
  });

  it("rejects traversal and symlinks escaping public", () => {
    const outside = path.join(os.tmpdir(), `outside-${path.basename(publicDir)}.png`);
    fs.writeFileSync(outside, png);
    try {
      fs.symlinkSync(outside, path.join(publicDir, "link.png"));
      expect(getArticleImage("/../outside.png", publicDir)).toEqual({ optimizable: false });
      expect(getArticleImage("/link.png", publicDir)).toEqual({ optimizable: false });
    } finally {
      fs.unlinkSync(outside);
    }
  });

  it.each([5, 6, 7, 8])("swaps dimensions for EXIF orientation %i", (orientation) => {
    writeImage("rotated.png", rotatedPng(orientation));
    expect(getArticleImage("/rotated.png", publicDir)).toEqual({ width: 3, height: 2, optimizable: true });
  });
});

describe("published article images", () => {
  it("optimizes every local Markdown image and records WebP rotations", () => {
    const blogDir = path.join(process.cwd(), "content/blog");
    function markdownFiles(dir: string): string[] {
      return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const file = path.join(dir, entry.name);
        return entry.isDirectory() ? markdownFiles(file) : entry.isFile() && entry.name.endsWith(".mdx") ? [file] : [];
      });
    }
    const files = markdownFiles(blogDir);
    const sources = files.flatMap((file) => [...fs.readFileSync(file, "utf8").matchAll(/!\[[^\]]*\]\((\/[^\s)]+)(?:\s+"[^"]*")?\)/g)].map((match) => match[1]));
    expect(sources.length).toBeGreaterThan(0);
    const publicRoot = path.join(process.cwd(), "public");
    const invalid = sources.filter((src) => {
      const image = getArticleImage(src, publicRoot);
      return !image.optimizable || !image.width || !image.height;
    });
    expect(invalid).toEqual([]);
    const rotatedWebp = sources.filter((src) => {
      const bytes = fs.readFileSync(path.join(publicRoot, src.slice(1)));
      const orientation = imageSize(bytes).type === "webp" ? readWebpExifOrientation(bytes) : undefined;
      return orientation !== undefined && orientation >= 5 && orientation <= 8;
    });
    expect(rotatedWebp).toHaveLength(0);
  });
});

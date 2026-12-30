import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getArticleImage } from "./dimensions";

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

describe("getArticleImage", () => {
  it("reads a normal image", () => {
    writeImage("photo.png", png);
    expect(getArticleImage("/photo.png", publicDir)).toEqual({ width: 1, height: 1, optimizable: true });
  });

  it("optimizes detected WebP without an extension", () => {
    const source = path.join(process.cwd(), "public/project-piko/assets/img/craft-oak.webp");
    writeImage("extensionless", fs.readFileSync(source));
    expect(getArticleImage("/extensionless", publicDir)).toMatchObject({ optimizable: true });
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

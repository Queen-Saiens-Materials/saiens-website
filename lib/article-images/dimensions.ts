import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import { isOptimizableArticleImage, resolvePublicImagePath } from "./path";

type ArticleImage = {
  width?: number;
  height?: number;
  optimizable: boolean;
};

export function getArticleImage(src: string, publicDir = path.join(process.cwd(), "public")): ArticleImage {
  const filePath = resolvePublicImagePath(src, publicDir);
  if (!filePath) return { optimizable: false };

  try {
    const realPath = fs.realpathSync(filePath);
    const relative = path.relative(fs.realpathSync(publicDir), realPath);
    if (!relative || relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
      throw new Error("Image outside public");
    }

    const bytes = fs.readFileSync(realPath);
    const { width: rawWidth, height: rawHeight, orientation, type } = imageSize(bytes);
    const exifOrientation = type === "webp" ? readWebpExifOrientation(bytes) : orientation;
    const rotated = exifOrientation !== undefined && exifOrientation >= 5 && exifOrientation <= 8;
    const width = rotated ? rawHeight : rawWidth;
    const height = rotated ? rawWidth : rawHeight;
    const hasDimensions = Boolean(width && height);
    return {
      width,
      height,
      optimizable: hasDimensions && isOptimizableArticleImage(type, src),
    };
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.warn(`[article-images] Could not read ${src.replace(/[\r\n]+/g, " ")}: ${reason.replace(/[\r\n]+/g, " ")}`);
    return { optimizable: false };
  }
}

/** Read IFD0 Orientation from a WebP EXIF chunk without changing the input bytes. */
export function readWebpExifOrientation(bytes: Buffer): number | undefined {
  if (bytes.length < 12 || bytes.toString("ascii", 0, 4) !== "RIFF" || bytes.toString("ascii", 8, 12) !== "WEBP") return undefined;
  const end = Math.min(bytes.length, bytes.readUInt32LE(4) + 8);
  for (let offset = 12; offset + 8 <= end;) {
    const size = bytes.readUInt32LE(offset + 4);
    if (offset + 8 + size > end) return undefined;
    if (bytes.toString("ascii", offset, offset + 4) === "EXIF") {
      return readTiffOrientation(bytes.subarray(offset + 8, offset + 8 + size));
    }
    offset += 8 + size + (size % 2);
  }
  return undefined;
}

function readTiffOrientation(exif: Buffer): number | undefined {
  const prefix = exif.subarray(0, 6).equals(Buffer.from("Exif\0\0")) ? 6 : 0;
  const bytes = exif.subarray(prefix);
  if (bytes.length < 8) return undefined;
  const order = bytes.toString("ascii", 0, 2);
  if (order !== "II" && order !== "MM") return undefined;
  const uint16 = (offset: number) => order === "II" ? bytes.readUInt16LE(offset) : bytes.readUInt16BE(offset);
  const uint32 = (offset: number) => order === "II" ? bytes.readUInt32LE(offset) : bytes.readUInt32BE(offset);
  if (uint16(2) !== 42) return undefined;
  const ifd = uint32(4);
  if (ifd > bytes.length - 2) return undefined;
  const count = uint16(ifd);
  for (let index = 0; index < count; index++) {
    const entry = ifd + 2 + index * 12;
    if (entry + 12 > bytes.length) return undefined;
    if (uint16(entry) !== 0x0112) continue;
    if (uint16(entry + 2) !== 3 || uint32(entry + 4) !== 1) return undefined;
    const orientation = uint16(entry + 8);
    return orientation >= 1 && orientation <= 8 ? orientation : undefined;
  }
  return undefined;
}

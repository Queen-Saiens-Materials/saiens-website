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

    const { width: rawWidth, height: rawHeight, orientation, type } = imageSize(fs.readFileSync(realPath));
    const rotated = orientation !== undefined && orientation >= 5 && orientation <= 8;
    const width = rotated ? rawHeight : rawWidth;
    const height = rotated ? rawWidth : rawHeight;
    const hasDimensions = Boolean(width && height);
    return {
      width,
      height,
      optimizable: hasDimensions && isOptimizableArticleImage(type),
    };
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.warn(`[article-images] Could not read ${src.replace(/[\r\n]+/g, " ")}: ${reason.replace(/[\r\n]+/g, " ")}`);
    return { optimizable: false };
  }
}

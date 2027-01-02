import path from "node:path";

const RASTER_EXTENSIONS = new Set(["jpg", "jpeg", "png", "webp", "avif"]);
const RASTER_FORMATS = new Set(["jpg", "png", "webp", "avif"]);

/** Map a URL pathname to a file under public without interpreting + as a space. */
export function resolvePublicImagePath(src: string, publicDir: string): string | null {
  if (!src.startsWith("/") || src.startsWith("//") || /[?#\\]/.test(src)) return null;

  let decoded: string;
  try {
    decoded = decodeURIComponent(src);
  } catch {
    return null;
  }

  if (decoded.startsWith("//") || /[?#\\\0]/.test(decoded)) return null;
  if (decoded.split("/").includes("..")) return null;

  const root = path.resolve(publicDir);
  const filePath = path.resolve(root, `.${decoded}`);
  const relative = path.relative(root, filePath);
  return relative && !relative.startsWith(`..${path.sep}`) && relative !== ".." && !path.isAbsolute(relative)
    ? filePath
    : null;
}

/** Production serves a content type from the extension; only extensionless files are rejected by its optimizer. */
export function isOptimizableArticleImage(type: string | undefined, src: string): boolean {
  const extension = /\.([^.\/]+)$/.exec(src)?.[1].toLowerCase();
  return extension !== undefined && RASTER_EXTENSIONS.has(extension) && type !== undefined && RASTER_FORMATS.has(type);
}

import path from "node:path";

const OPTIMIZABLE_FORMATS = new Set(["jpg", "png", "webp", "avif"]);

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

/** Eligibility follows the detected bytes, not a URL suffix. */
export function isOptimizableArticleImage(type: string | undefined): boolean {
  return type !== undefined && OPTIMIZABLE_FORMATS.has(type);
}

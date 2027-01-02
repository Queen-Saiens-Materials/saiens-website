import { existsSync } from "node:fs";
import { basename, join } from "node:path";
import { getMobileVideoSrc } from "./hero-video";

export function existingMobileVideoSrc(
  src: string,
  videosDir = join(process.cwd(), "public", "videos"),
): string | undefined {
  if (!/^\/videos\/[^/]+\.mp4$/.test(src) || src.includes("..")) return undefined;

  const mobileSrc = getMobileVideoSrc(src);
  if (!mobileSrc) return undefined;

  const filePath = join(videosDir, basename(mobileSrc));
  return existsSync(filePath) ? mobileSrc : undefined;
}

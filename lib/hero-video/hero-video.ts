export function getMobileVideoSrc(src: string): string | undefined {
  if (!src.startsWith("/videos/") || src.split("/").includes("..") || !src.endsWith(".mp4")) {
    return undefined;
  }

  return src.replace(/\.mp4$/, "-720.mp4");
}

export function shouldAutoplay(reducedMotion: boolean, saveData: boolean): boolean {
  return !reducedMotion && !saveData;
}

export function selectVideoSrc(
  videoSrc: string,
  mobileVideoSrc: string | undefined,
  smallScreen: boolean,
  allowPlayback: boolean,
): string | undefined {
  if (!allowPlayback) return undefined;
  return smallScreen && mobileVideoSrc ? mobileVideoSrc : videoSrc;
}
